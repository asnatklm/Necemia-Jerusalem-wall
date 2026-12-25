import React, { useState, useEffect, useCallback } from 'react';
import { 
  X, Mail, Send, Inbox, Trash2, RefreshCw, Search, 
  CheckCircle2, AlertTriangle, ArrowLeft, LogOut, FileText, 
  ExternalLink, User as UserIcon, ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  getAccessToken 
} from '../services/googleAuth';
import { 
  listGmailMessages, 
  getGmailMessage, 
  sendGmailEmail, 
  trashGmailMessage,
  GmailMessageSummary, 
  GmailMessageDetail 
} from '../services/gmailService';
import { User } from 'firebase/auth';

interface GmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTemplate?: {
    subject: string;
    bodyText: string;
  };
}

export const GmailModal: React.FC<GmailModalProps> = ({
  isOpen,
  onClose,
  initialTemplate
}) => {
  const { isEn } = useLanguage();

  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // View state
  const [activeTab, setActiveTab] = useState<'inbox' | 'compose'>('inbox');
  
  // Inbox state
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [inboxError, setInboxError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<GmailMessageDetail | null>(null);
  const [loadingMessageDetail, setLoadingMessageDetail] = useState(false);

  // Compose state
  const [toField, setToField] = useState('');
  const [subjectField, setSubjectField] = useState('');
  const [bodyField, setBodyField] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState<string | null>(null);
  const [composeError, setComposeError] = useState<string | null>(null);

  // Confirmation modal state (MANDATORY for mutating operations)
  const [confirmationDialog, setConfirmationDialog] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    confirmText: string;
    isDestructive: boolean;
    onConfirm: () => void;
  } | null>(null);

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = initAuth((user, accessToken) => {
      setCurrentUser(user);
      setToken(accessToken);
    });
    return () => unsubscribe();
  }, []);

  // Update compose fields if an initial template is provided
  useEffect(() => {
    if (initialTemplate) {
      setSubjectField(initialTemplate.subject);
      setBodyField(initialTemplate.bodyText);
      setActiveTab('compose');
    }
  }, [initialTemplate]);

  // Load Messages from Gmail
  const loadMessages = useCallback(async (authToken: string, query = '') => {
    setLoadingMessages(true);
    setInboxError(null);
    try {
      const res = await listGmailMessages(authToken, query, 15);
      setMessages(res.messages);
    } catch (err: any) {
      console.error('Error loading messages:', err);
      setInboxError(err.message || 'Failed to load messages from Gmail');
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  // When token is available and tab is inbox, fetch messages
  useEffect(() => {
    if (isOpen && token && activeTab === 'inbox' && !selectedMessage) {
      loadMessages(token, searchQuery);
    }
  }, [isOpen, token, activeTab, loadMessages]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const result = await googleSignIn();
      setCurrentUser(result.user);
      setToken(result.accessToken);
      loadMessages(result.accessToken);
    } catch (err: any) {
      console.error('Sign-in failed:', err);
      setAuthError(err.message || 'Failed to sign in with Google');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setCurrentUser(null);
    setToken(null);
    setMessages([]);
    setSelectedMessage(null);
  };

  const handleSelectMessage = async (msgId: string) => {
    if (!token) return;
    setLoadingMessageDetail(true);
    try {
      const detail = await getGmailMessage(token, msgId);
      setSelectedMessage(detail);
    } catch (err: any) {
      console.error('Error loading message detail:', err);
      alert(err.message || 'Failed to load message content');
    } finally {
      setLoadingMessageDetail(false);
    }
  };

  // Trigger Send with Explicit User Confirmation (MANDATORY)
  const handleRequestSend = () => {
    if (!toField.trim()) {
      setComposeError(isEn ? 'Please specify a recipient email address.' : 'נא להזין כתובת נמען.');
      return;
    }
    if (!subjectField.trim()) {
      setComposeError(isEn ? 'Please specify a subject.' : 'נא להזין נושא להודעה.');
      return;
    }
    setComposeError(null);

    setConfirmationDialog({
      isOpen: true,
      title: isEn ? 'Confirm Send Email' : 'אישור שליחת דוא״ל',
      description: isEn 
        ? `Are you sure you want to send this email to "${toField}" with subject "${subjectField}"?`
        : `האם ברצונך לשלוח הודעת דוא״ל זו אל "${toField}" בנושא "${subjectField}"?`,
      confirmText: isEn ? 'Send Email' : 'שלח הודעה',
      isDestructive: false,
      onConfirm: async () => {
        setConfirmationDialog(null);
        await executeSend();
      },
    });
  };

  const executeSend = async () => {
    if (!token) return;
    setIsSending(true);
    setSendSuccess(null);
    setComposeError(null);
    try {
      await sendGmailEmail(token, toField.trim(), subjectField.trim(), bodyField);
      setSendSuccess(isEn ? 'Email sent successfully!' : 'ההודעה נשלחה בהצלחה!');
      setToField('');
      setSubjectField('');
      setBodyField('');
      // Reload inbox in background
      loadMessages(token);
    } catch (err: any) {
      console.error('Send error:', err);
      setComposeError(err.message || 'Failed to send email');
    } finally {
      setIsSending(false);
    }
  };

  // Trigger Trash with Explicit User Confirmation (MANDATORY)
  const handleRequestTrash = (msg: GmailMessageSummary | GmailMessageDetail) => {
    setConfirmationDialog({
      isOpen: true,
      title: isEn ? 'Move Message to Trash?' : 'העברת הודעה לאשפה?',
      description: isEn
        ? `Are you sure you want to move the email "${msg.subject || '(No Subject)'}" from ${msg.from || 'Unknown'} to the Trash?`
        : `האם להעביר לאשפה את ההודעה "${msg.subject || '(ללא נושא)'}" מאת ${msg.from || 'לא ידוע'}?`,
      confirmText: isEn ? 'Move to Trash' : 'העבר לאשפה',
      isDestructive: true,
      onConfirm: async () => {
        setConfirmationDialog(null);
        await executeTrash(msg.id);
      },
    });
  };

  const executeTrash = async (msgId: string) => {
    if (!token) return;
    try {
      await trashGmailMessage(token, msgId);
      if (selectedMessage?.id === msgId) {
        setSelectedMessage(null);
      }
      setMessages((prev) => prev.filter((m) => m.id !== msgId));
    } catch (err: any) {
      console.error('Trash error:', err);
      alert(err.message || 'Failed to trash message');
    }
  };

  // Insert archaeological templates
  const insertTemplate = (type: 'ch3' | 'ch7' | 'texts') => {
    if (type === 'ch3') {
      setSubjectField(isEn ? 'Nehemiah 3: Jerusalem Wall Builders & Gates Study' : 'נחמיה ג׳: בוני חומת ירושלים ושעריה - מחקר ארכיאולוגי');
      setBodyField(
        isEn
          ? `Archaeological Summary of Nehemiah Chapter 3 (445 BCE):\n\n` +
            `• The Reconstruction of the Wall encompassed 10 principal gates, starting from the Sheep Gate in the northeast, down to the Valley Gate, Dung Gate, Fountain Gate, and circling to the Water and Horse Gates.\n` +
            `• Key builders included Eliashib the High Priest, the Tekoites (despite their nobles not putting their necks to the work), Shallum ruler of the district of Mizpah, and various merchant & goldsmith guilds.\n` +
            `• Notable structural features: The Broad Wall (approx. 7m thick fortification), the Tower of the Ovens, and the Pool of Shelah by the King's Garden.\n\n` +
            `Generated from the Ancient Jerusalem 445 BCE Reconstruction Poster.`
          : `סיכום ארכיאולוגי של נחמיה פרק ג׳ (445 לפנה״ס):\n\n` +
            `• שחזור חומת ירושלים כלל 10 שערים מרכזיים, החל משער הצאן בצפון-מזרח, דרך שער הגיא, שער האשפות, שער העין, וחזרה לשער המים ושער הסוסים.\n` +
            `• בין הבונים: אלישיב הכהן הגדול, התקועים (שאציליהם סירבו לעבוד), שלום שר פלך מצפה, וגילדות צורפים ורוקחים.\n` +
            `• אלמנטים בולטים: החומה הרחבה (כ-7 מ׳ עובי), מגדל התנורים, ובריכת השלח ליד גן המלך.\n\n` +
            `הופק באמצעות מפת שחזור ירושלים הקדומה 445 לפנה״ס.`
      );
    } else if (type === 'ch7') {
      setSubjectField(isEn ? 'Nehemiah 7: Security Protocols & Census Analysis' : 'נחמיה ז׳: מפקד השבים וסדרי הביטחון בירושלים');
      setBodyField(
        isEn
          ? `Analysis of Nehemiah Chapter 7 (Persian Yehud Period):\n\n` +
            `• Security Appointments: Hanani (Nehemiah's brother) and Hananiah the Commander of the Citadel (Sar HaBirah / סַר הַבִּירָה) were appointed over Jerusalem.\n` +
            `• Gate Protocol: The gates of Jerusalem were ordered NOT to be opened until the sun is hot, with guards stationed opposite their own homes.\n` +
            `• The Great Census: Total congregation of 42,360 returnees, plus 7,337 male and female servants, and 245 singing men and women.\n` +
            `• Treasury Contributions: The Tirshatha (Nehemiah) contributed 1,000 gold Darics (אֲדַרְכֹּנִים), 50 basins, and 530 priestly garments.\n\n` +
            `Generated from the Ancient Jerusalem 445 BCE Reconstruction Poster.`
          : `ניתוח נחמיה פרק ז׳ (תקופת פחוות יהוד הפרסית):\n\n` +
            `• מנהיגות ביטחונית: מינוי חנני אחי נחמיה וחנניה שר הבירה על ירושלים.\n` +
            `• פקודת השערים: לא יפתחו שערי ירושלים עד חם השמש, והעמדת משמרות איש נגד ביתו.\n` +
            `• מפקד השבים הגדול: כל הקהל כאחד 42,360 איש, מלבד עבדיהם ואמהותיהם 7,337, ומשוררים ומשוררות 245.\n` +
            `• תרומות האוצר: התרשתא תרם 1,000 דרכמוני זהב (אֲדַרְכֹּנִים), 50 מזרקות, ו-530 כותנות כהנים.\n\n` +
            `הופק באמצעות מפת שחזור ירושלים הקדומה 445 לפנה״ס.`
      );
    } else {
      setSubjectField(isEn ? 'Textual Comparison: MT vs. LXX vs. Peshitta (Nehemiah 3, 4, 7)' : 'השוואת נוסחים: מסורה מול שבעים ופשיטתא (נחמיה ג׳, ד׳, ז׳)');
      setBodyField(
        isEn
          ? `Ancient Textual Witnesses Comparison (Nehemiah):\n\n` +
            `• Birah Citadel (Neh 7:2): MT reads 'הַבִּירָה' (from Akkadian birtu), LXX translates 'τῆς βιρα' (transliteration reflecting Achaemenid term), and Peshitta renders 'ܒܹܝܪܬܵܐ' (Birtha).\n` +
            `• Tirshatha Title (Neh 7:65): MT 'הַתִּרְשָׁתָא' (Old Persian tarsata 'the feared/revered governor'), LXX renders 'αθερσασθα' (transliterated title), Peshitta 'ܬܝܪܫܬܐ'.\n` +
            `• Gold Darics (Neh 7:70): MT 'אֲדַרְכֹּנִים' (Achaemenid gold coins depicting the Great King), LXX 'χρυσοῦς', Peshitta 'ܕܪ̈ܝܟܘܢܐ'.\n\n` +
            `Generated from the Ancient Jerusalem 445 BCE Reconstruction Poster.`
          : `השוואת עדי נוסח קדומים לספר נחמיה:\n\n` +
            `• שר הבירה (נחמיה ז׳:ב׳): מסורה 'הַבִּירָה' (מקור אכדי birtu), תרגום השבעים 'τῆς βιρα' (תעתיק מדויק למונח המנהלי הפרסי), פשיטתא 'בֵּירְתָא'.\n` +
            `• התרשתא (נחמיה ז׳:ס״ה): מסורה 'הַתִּרְשָׁתָא' (מפרסית עתיקה tarsata - המושל המורם/הנערץ), השבעים 'αθερσασθα', פשיטתא 'תירשתא'.\n` +
            `• אֲדַרְכֹּנִים (נחמיה ז׳:ע׳): מסורה 'אֲדַרְכֹּנִים' (מטבעות זהב פרסיים הנושאים את דמות המלך), שבעים 'χρυσοῦς', פשיטתא 'דריכונא'.\n\n` +
            `הופק באמצעות מפת שחזור ירושלים הקדומה 445 לפנה״ס.`
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#1c130b] text-[#fbf6e9] border-2 border-[#b45309] rounded-2xl shadow-2xl overflow-hidden font-sans"
        dir={isEn ? 'ltr' : 'rtl'}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#29170b] via-[#3d2411] to-[#201208] border-b border-[#78350f]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#b45309]/30 border border-[#f59e0b]/50 flex items-center justify-center text-[#fde047]">
              <Mail className="w-5 h-5 text-[#ea4335]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#fde047] flex items-center gap-2">
                <span>{isEn ? 'Gmail Integration' : 'חיבור ל-Gmail'}</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#372111] text-[#fed7aa] border border-[#78350f]">
                  Google Workspace
                </span>
              </h2>
              <p className="text-[11px] text-[#fed7aa]/80">
                {isEn 
                  ? 'Access your inbox, search messages, or share archaeological study notes via Gmail' 
                  : 'צפייה בתיבת הדוא״ל, חיפוש הודעות ושליחת מחקרים ורשימות שחזור ישירות מ-Gmail'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentUser && (
              <div className="flex items-center gap-2 bg-[#150c05] px-2.5 py-1 rounded-full border border-[#522d10] text-[11px]">
                {currentUser.photoURL ? (
                  <img 
                    src={currentUser.photoURL} 
                    alt={currentUser.displayName || ''} 
                    className="w-5 h-5 rounded-full border border-[#f59e0b]/40" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <UserIcon className="w-4 h-4 text-[#facc15]" />
                )}
                <span className="text-[#fef3c7] max-w-[120px] truncate hidden sm:inline">
                  {currentUser.email}
                </span>
                <button
                  onClick={handleSignOut}
                  title={isEn ? 'Sign out' : 'התנתק'}
                  className="text-[#f87171] hover:text-[#ef4444] p-0.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="p-1.5 text-[#d5c3aa] hover:text-[#ffffff] hover:bg-[#3d2411] rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection Bar (when signed in) */}
        {currentUser && token && (
          <div className="flex items-center justify-between px-5 py-2 bg-[#221309] border-b border-[#522d10]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedMessage(null);
                  setActiveTab('inbox');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'inbox'
                    ? 'bg-[#b45309] text-white shadow'
                    : 'bg-[#150c05] text-[#fed7aa] hover:bg-[#2c1a0e] border border-[#522d10]'
                }`}
              >
                <Inbox className="w-3.5 h-3.5" />
                <span>{isEn ? 'Inbox' : 'דואר נכנס'}</span>
              </button>

              <button
                onClick={() => setActiveTab('compose')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'compose'
                    ? 'bg-[#b45309] text-white shadow'
                    : 'bg-[#150c05] text-[#fed7aa] hover:bg-[#2c1a0e] border border-[#522d10]'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isEn ? 'Compose / Share Note' : 'חיבור הודעה / שיתוף מחקר'}</span>
              </button>
            </div>

            {activeTab === 'inbox' && !selectedMessage && (
              <button
                onClick={() => token && loadMessages(token, searchQuery)}
                disabled={loadingMessages}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1a0f07] hover:bg-[#2c1a0e] text-[#fde047] text-xs border border-[#522d10] disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${loadingMessages ? 'animate-spin' : ''}`} />
                <span>{isEn ? 'Refresh' : 'רענן'}</span>
              </button>
            )}
          </div>
        )}

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#160e07] space-y-4">
          
          {/* Sign In View (if not authenticated) */}
          {!currentUser || !token ? (
            <div className="flex flex-col items-center justify-center py-10 px-4 text-center max-w-lg mx-auto bg-[#201309] border border-[#6b3513] rounded-2xl p-6 shadow-xl">
              <div className="w-16 h-16 rounded-full bg-[#2e1a0d] border border-[#b45309] flex items-center justify-center mb-4 text-[#ea4335]">
                <Mail className="w-8 h-8" />
              </div>

              <h3 className="text-lg font-bold text-[#fde047] mb-2">
                {isEn ? 'Connect with Gmail' : 'התחברות ל-Gmail'}
              </h3>

              <p className="text-xs sm:text-sm text-[#fed7aa] leading-relaxed mb-6">
                {isEn
                  ? 'Sign in with your Google account to browse recent emails, search your messages, or compose and email ancient Jerusalem reconstruction findings directly from the app.'
                  : 'התחבר עם חשבון Google שלך כדי לצפות בהודעות דוא״ל אחרונות, לחפש הודעות, או לשלוח בדוא״ל סיכומי שחזור ומחקר ארכיאולוגי על ירושלים הקדומה.'}
              </p>

              {authError && (
                <div className="w-full mb-4 p-3 rounded-lg bg-red-950/60 border border-red-700 text-red-200 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Official Google Sign-in styled button as specified in SKILL.md */}
              <button 
                id="gmail-official-signin-button"
                onClick={handleSignIn}
                disabled={isSigningIn}
                className="flex items-center justify-center gap-3 px-6 py-2.5 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-800 text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-300 disabled:opacity-60"
              >
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
                <span>{isSigningIn ? (isEn ? 'Connecting...' : 'מתחבר...') : (isEn ? 'Sign in with Google' : 'התחבר עם Google')}</span>
              </button>

              <p className="mt-4 text-[10.5px] text-[#a88252]">
                {isEn 
                  ? 'Access and permissions are handled securely via official Google Workspace OAuth.' 
                  : 'הגישה וההרשאות מנוהלות בצורה מאובטחת באמצעות Google Workspace OAuth הרשמי.'}
              </p>
            </div>
          ) : (
            <>
              {/* Authenticated View: Tab 1 (Inbox) */}
              {activeTab === 'inbox' && (
                <div>
                  {selectedMessage ? (
                    /* Detailed Message Viewer */
                    <div className="bg-[#201309] p-4 rounded-xl border border-[#522d10] space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-[#522d10]">
                        <button
                          onClick={() => setSelectedMessage(null)}
                          className="flex items-center gap-1.5 text-xs text-[#fde047] hover:underline"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Back to Messages' : 'חזרה להודעות'}</span>
                        </button>

                        <button
                          onClick={() => handleRequestTrash(selectedMessage)}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-950/60 hover:bg-red-900/80 text-red-200 text-xs border border-red-800 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Move to Trash' : 'העבר לאשפה'}</span>
                        </button>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#fde047]">
                          {selectedMessage.subject}
                        </h3>
                        <div className="text-xs text-[#fed7aa]/80 flex flex-wrap gap-x-4 gap-y-1">
                          <div>
                            <span className="text-[#a88252]">{isEn ? 'From: ' : 'מאת: '}</span>
                            <span className="text-[#fef3c7] font-medium">{selectedMessage.from}</span>
                          </div>
                          {selectedMessage.date && (
                            <div>
                              <span className="text-[#a88252]">{isEn ? 'Date: ' : 'תאריך: '}</span>
                              <span className="text-[#fef3c7]">{selectedMessage.date}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Message Body */}
                      <div className="p-4 rounded-lg bg-[#140c06] border border-[#3d2411] text-xs text-[#fdf4dc] leading-relaxed whitespace-pre-wrap max-h-[50vh] overflow-y-auto font-mono select-text">
                        {selectedMessage.bodyText || (isEn ? '(No message body)' : '(אין תוכן להודעה)')}
                      </div>
                    </div>
                  ) : (
                    /* Message List & Search */
                    <div className="space-y-3">
                      {/* Search Bar */}
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-[#a88252] absolute top-1/2 -translate-y-1/2 left-3 rtl:left-auto rtl:right-3 pointer-events-none" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && token && loadMessages(token, searchQuery)}
                            placeholder={isEn ? 'Search emails (e.g. from:sender, label:unread)...' : 'חיפוש באימייל...'}
                            className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2 rounded-lg bg-[#201309] border border-[#522d10] text-[#fef3c7] text-xs placeholder-[#8c6b45] focus:outline-none focus:border-[#b45309]"
                          />
                        </div>
                        <button
                          onClick={() => token && loadMessages(token, searchQuery)}
                          className="px-4 py-2 rounded-lg bg-[#b45309] hover:bg-[#92400e] text-white text-xs font-bold transition-colors"
                        >
                          {isEn ? 'Search' : 'חפש'}
                        </button>
                      </div>

                      {inboxError && (
                        <div className="p-3 rounded-lg bg-red-950/60 border border-red-700 text-red-200 text-xs flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                          <span>{inboxError}</span>
                        </div>
                      )}

                      {/* Message List Cards */}
                      {loadingMessages ? (
                        <div className="flex flex-col items-center justify-center py-12 text-[#a88252] space-y-2">
                          <RefreshCw className="w-6 h-6 animate-spin text-[#f59e0b]" />
                          <span className="text-xs">{isEn ? 'Loading messages...' : 'טוען הודעות מ-Gmail...'}</span>
                        </div>
                      ) : messages.length === 0 ? (
                        <div className="text-center py-12 text-[#a88252] text-xs bg-[#201309] rounded-xl border border-[#522d10]">
                          {isEn ? 'No messages found.' : 'לא נמצאו הודעות.'}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {messages.map((msg) => (
                            <div
                              key={msg.id}
                              onClick={() => handleSelectMessage(msg.id)}
                              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                                msg.unread
                                  ? 'bg-[#28180d] border-[#b45309] text-[#ffffff] shadow'
                                  : 'bg-[#1b1007] border-[#3d2411] text-[#fed7aa] hover:bg-[#25160b]'
                              }`}
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 mb-1">
                                  <span className={`text-xs truncate ${msg.unread ? 'font-bold text-[#fde047]' : 'text-[#fed7aa]'}`}>
                                    {msg.from || (isEn ? 'Unknown' : 'לא ידוע')}
                                  </span>
                                  <span className="text-[10px] text-[#a88252] shrink-0">
                                    {msg.date ? new Date(msg.date).toLocaleDateString() : ''}
                                  </span>
                                </div>
                                <div className="text-xs font-semibold text-[#fef08a] truncate mb-0.5">
                                  {msg.subject || (isEn ? '(No Subject)' : '(ללא נושא)')}
                                </div>
                                <div className="text-[11px] text-[#a88252] truncate">
                                  {msg.snippet || ''}
                                </div>
                              </div>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRequestTrash(msg);
                                }}
                                title={isEn ? 'Move to trash' : 'העבר לאשפה'}
                                className="p-1.5 text-[#8c6b45] hover:text-red-400 hover:bg-red-950/40 rounded transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Authenticated View: Tab 2 (Compose / Share Note) */}
              {activeTab === 'compose' && (
                <div className="bg-[#201309] p-4 rounded-xl border border-[#522d10] space-y-4">
                  {/* Quick Preset Research Snippets */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-[#fde047] flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#f59e0b]" />
                      <span>{isEn ? 'Insert Research Summary Template:' : 'הכנסת תקציר מחקר ארכיאולוגי מהאפליקציה:'}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => insertTemplate('ch3')}
                        className="px-2.5 py-1 rounded bg-[#160e07] hover:bg-[#2e1a0e] text-[#fcd34d] text-[11px] border border-[#6b3513] transition-colors"
                      >
                        {isEn ? 'Nehemiah 3: Wall & Gates' : 'נחמיה ג׳: שערים ובוני החומה'}
                      </button>
                      <button
                        type="button"
                        onClick={() => insertTemplate('ch7')}
                        className="px-2.5 py-1 rounded bg-[#160e07] hover:bg-[#2e1a0e] text-[#fcd34d] text-[11px] border border-[#6b3513] transition-colors"
                      >
                        {isEn ? 'Nehemiah 7: Security & Census' : 'נחמיה ז׳: מפקד ואבטחה'}
                      </button>
                      <button
                        type="button"
                        onClick={() => insertTemplate('texts')}
                        className="px-2.5 py-1 rounded bg-[#160e07] hover:bg-[#2e1a0e] text-[#fcd34d] text-[11px] border border-[#6b3513] transition-colors"
                      >
                        {isEn ? 'MT • LXX • Peshitta Findings' : 'השוואת נוסחי מקרא'}
                      </button>
                    </div>
                  </div>

                  {sendSuccess && (
                    <div className="p-3 rounded-lg bg-emerald-950/70 border border-emerald-700 text-emerald-200 text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>{sendSuccess}</span>
                    </div>
                  )}

                  {composeError && (
                    <div className="p-3 rounded-lg bg-red-950/60 border border-red-700 text-red-200 text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{composeError}</span>
                    </div>
                  )}

                  {/* To Field */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[#fed7aa]">
                      {isEn ? 'To (Recipient Email):' : 'נמען (כתובת דוא״ל):'}
                    </label>
                    <input
                      type="email"
                      value={toField}
                      onChange={(e) => setToField(e.target.value)}
                      placeholder="recipient@example.com"
                      className="w-full px-3 py-2 rounded-lg bg-[#140c06] border border-[#522d10] text-[#fef3c7] text-xs placeholder-[#7c5b36] focus:outline-none focus:border-[#b45309]"
                    />
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[#fed7aa]">
                      {isEn ? 'Subject:' : 'נושא ההודעה:'}
                    </label>
                    <input
                      type="text"
                      value={subjectField}
                      onChange={(e) => setSubjectField(e.target.value)}
                      placeholder={isEn ? 'Study notes, thoughts, or reconstruction analysis' : 'נושא ההודעה'}
                      className="w-full px-3 py-2 rounded-lg bg-[#140c06] border border-[#522d10] text-[#fef3c7] text-xs placeholder-[#7c5b36] focus:outline-none focus:border-[#b45309]"
                    />
                  </div>

                  {/* Body Field */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[#fed7aa]">
                      {isEn ? 'Message Body:' : 'תוכן ההודעה:'}
                    </label>
                    <textarea
                      rows={8}
                      value={bodyField}
                      onChange={(e) => setBodyField(e.target.value)}
                      placeholder={isEn ? 'Type your message or insert research notes above...' : 'כתוב את תוכן ההודעה...'}
                      className="w-full px-3 py-2 rounded-lg bg-[#140c06] border border-[#522d10] text-[#fef3c7] text-xs placeholder-[#7c5b36] focus:outline-none focus:border-[#b45309] leading-relaxed"
                    />
                  </div>

                  {/* Send Action Button */}
                  <div className="flex items-center justify-end pt-2">
                    <button
                      id="gmail-send-email-button"
                      type="button"
                      onClick={handleRequestSend}
                      disabled={isSending}
                      className="flex items-center gap-2 px-5 py-2 rounded-lg bg-[#b45309] hover:bg-[#92400e] active:scale-95 text-[#fffbeb] text-xs font-bold shadow-lg transition-all disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSending ? (isEn ? 'Sending...' : 'שולח...') : (isEn ? 'Send via Gmail' : 'שלח באמצעות Gmail')}</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>

        {/* Footer */}
        <div className="bg-[#29170b] px-5 py-3 border-t border-[#522d10] flex items-center justify-between text-[11px] text-[#fed7aa]/70">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>
              {isEn 
                ? 'All operations (sending or trashing emails) require your explicit confirmation.' 
                : 'כל פעולה (שליחה או מחיקה) דורשת אישור מפורש מראש.'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="px-3 py-1 rounded bg-[#160e07] hover:bg-[#2e1a0e] text-[#fde047] border border-[#522d10] transition-colors"
          >
            {isEn ? 'Close' : 'סגור'}
          </button>
        </div>
      </div>

      {/* MANDATORY Explicit User Confirmation Dialog for Mutating Operations */}
      {confirmationDialog && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div 
            className="w-full max-w-md bg-[#24150b] border-2 border-[#b45309] rounded-xl shadow-2xl p-5 text-[#fef3c7] font-sans"
            dir={isEn ? 'ltr' : 'rtl'}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`p-2 rounded-lg ${confirmationDialog.isDestructive ? 'bg-red-950/80 text-red-400 border border-red-800' : 'bg-amber-950/80 text-amber-400 border border-amber-800'}`}>
                {confirmationDialog.isDestructive ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </div>
              <h4 className="text-sm font-bold text-[#fde047]">
                {confirmationDialog.title}
              </h4>
            </div>

            <p className="text-xs text-[#fed7aa] leading-relaxed mb-5">
              {confirmationDialog.description}
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmationDialog(null)}
                className="px-3 py-1.5 rounded-lg bg-[#180e07] hover:bg-[#2b180d] text-[#fed7aa] text-xs border border-[#522d10] transition-colors"
              >
                {isEn ? 'Cancel' : 'ביטול'}
              </button>

              <button
                type="button"
                onClick={confirmationDialog.onConfirm}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold shadow transition-all ${
                  confirmationDialog.isDestructive
                    ? 'bg-red-700 hover:bg-red-800 text-white'
                    : 'bg-[#b45309] hover:bg-[#92400e] text-white'
                }`}
              >
                {confirmationDialog.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
