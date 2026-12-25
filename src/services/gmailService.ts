export interface GmailMessageSummary {
  id: string;
  threadId: string;
  snippet?: string;
  subject?: string;
  from?: string;
  to?: string;
  date?: string;
  unread?: boolean;
}

export interface GmailMessageDetail {
  id: string;
  threadId: string;
  snippet: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  bodyText: string;
  labels: string[];
}

const GMAIL_BASE_URL = 'https://gmail.googleapis.com/gmail/v1/users/me';

// Base64URL encoder supporting full Unicode UTF-8
function encodeBase64Url(str: string): string {
  const utf8Bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < utf8Bytes.length; i++) {
    binary += String.fromCharCode(utf8Bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

// Decode Base64URL string to Unicode UTF-8
function decodeBase64Url(base64UrlStr: string): string {
  try {
    const base64 = base64UrlStr
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch (err) {
    console.error('Failed to decode base64url body:', err);
    return '';
  }
}

export async function listGmailMessages(
  token: string,
  query: string = '',
  maxResults: number = 15
): Promise<{ messages: GmailMessageSummary[]; resultSizeEstimate: number }> {
  const url = new URL(`${GMAIL_BASE_URL}/messages`);
  url.searchParams.set('maxResults', maxResults.toString());
  if (query.trim()) {
    url.searchParams.set('q', query.trim());
  }

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to list messages (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const rawList = data.messages || [];

  // Fetch headers for each message concurrently (up to 15)
  const summaries = await Promise.all(
    rawList.map(async (msg: { id: string; threadId: string }) => {
      try {
        const metaRes = await fetch(
          `${GMAIL_BASE_URL}/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Date`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!metaRes.ok) return { id: msg.id, threadId: msg.threadId };
        const metaData = await metaRes.json();
        
        const headers = metaData.payload?.headers || [];
        const getHeader = (name: string) =>
          headers.find((h: any) => h.name.toLowerCase() === name.toLowerCase())?.value || '';

        const isUnread = (metaData.labelIds || []).includes('UNREAD');

        return {
          id: msg.id,
          threadId: msg.threadId,
          snippet: metaData.snippet,
          subject: getHeader('Subject') || '(No Subject)',
          from: getHeader('From'),
          to: getHeader('To'),
          date: getHeader('Date'),
          unread: isUnread,
        };
      } catch {
        return { id: msg.id, threadId: msg.threadId };
      }
    })
  );

  return {
    messages: summaries,
    resultSizeEstimate: data.resultSizeEstimate || summaries.length,
  };
}

export async function getGmailMessage(
  token: string,
  messageId: string
): Promise<GmailMessageDetail> {
  const res = await fetch(`${GMAIL_BASE_URL}/messages/${messageId}?format=full`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to fetch message details: ${errText}`);
  }

  const data = await res.json();
  const headers = data.payload?.headers || [];
  const getHeader = (name: string) =>
    headers.find((h: any) => h.name.toLowerCase() === name.toLowerCase())?.value || '';

  // Extract text body from payload parts
  let bodyText = '';
  if (data.payload?.body?.data) {
    bodyText = decodeBase64Url(data.payload.body.data);
  } else if (data.payload?.parts) {
    const findTextPart = (parts: any[]): string => {
      for (const part of parts) {
        if (part.mimeType === 'text/plain' && part.body?.data) {
          return decodeBase64Url(part.body.data);
        }
        if (part.parts) {
          const nested = findTextPart(part.parts);
          if (nested) return nested;
        }
      }
      return '';
    };
    bodyText = findTextPart(data.payload.parts) || data.snippet || '';
  } else {
    bodyText = data.snippet || '';
  }

  return {
    id: data.id,
    threadId: data.threadId,
    snippet: data.snippet || '',
    subject: getHeader('Subject') || '(No Subject)',
    from: getHeader('From'),
    to: getHeader('To'),
    date: getHeader('Date'),
    bodyText,
    labels: data.labelIds || [],
  };
}

export async function sendGmailEmail(
  token: string,
  to: string,
  subject: string,
  bodyText: string
): Promise<{ id: string; threadId: string }> {
  // Construct RFC 2822 compliant email
  const utf8Subject = `=?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`;
  const emailLines = [
    `To: ${to}`,
    `Subject: ${utf8Subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    bodyText,
  ];

  const raw = encodeBase64Url(emailLines.join('\r\n'));

  const res = await fetch(`${GMAIL_BASE_URL}/messages/send`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to send email (${res.status}): ${errText}`);
  }

  return await res.json();
}

export async function trashGmailMessage(
  token: string,
  messageId: string
): Promise<void> {
  const res = await fetch(`${GMAIL_BASE_URL}/messages/${messageId}/trash`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to trash message (${res.status}): ${errText}`);
  }
}
