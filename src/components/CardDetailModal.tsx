import React from 'react';
import { BuilderCard, Landmark } from '../types';
import { X, BookOpen, MapPin, Shield, Users, Compass, Scroll, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ANCIENT_TEXT_COMPARISONS } from '../data/ancientTextComparisonData';

interface CardDetailModalProps {
  card: BuilderCard | null;
  landmark: Landmark | null;
  onClose: () => void;
  onOpenNehemiah7?: (tab?: 'security' | 'census' | 'stats' | 'treasury' | 'scripture') => void;
  onOpenTextualComparison?: (chapter?: 3 | 4 | 7 | 'all') => void;
  onOpenGmail?: (template?: { subject: string; bodyText: string }) => void;
}

export const CardDetailModal: React.FC<CardDetailModalProps> = ({
  card,
  landmark,
  onClose,
  onOpenNehemiah7,
  onOpenTextualComparison,
  onOpenGmail
}) => {
  const { isEn } = useLanguage();
  if (!card && !landmark) return null;

  // Find textual comparison item if matches this card or landmark
  const matchedComparison = ANCIENT_TEXT_COMPARISONS.find(item => {
    if (landmark) {
      if (landmark.id === 'sheep-gate' && item.id === 'ch3-sheep-gate') return true;
      if (landmark.id === 'fish-gate' && item.id === 'ch3-fish-gate') return true;
      if (landmark.id === 'old-gate' && item.id === 'ch3-old-gate') return true;
      if (landmark.id === 'valley-gate' && item.id === 'ch3-valley-gate') return true;
      if (landmark.id === 'dung-gate' && item.id === 'ch3-dung-gate') return true;
      if (landmark.id === 'fountain-gate' && item.id === 'ch3-fountain-gate') return true;
      if (landmark.id === 'water-gate' && item.id === 'ch3-water-gate') return true;
      if (landmark.id === 'horse-gate' && item.id === 'ch3-horse-gate') return true;
      if (landmark.id === 'inspection-gate' && item.id === 'ch3-inspection-gate') return true;
      if (landmark.id === 'broad-wall' && item.id === 'ch3-broad-wall') return true;
      if (landmark.id === 'birah-citadel' && item.id === 'ch7-birah-citadel') return true;
      if (landmark.id === 'siloam-pool' && item.id === 'ch3-pool-shelah') return true;
    }
    if (card) {
      if (card.id === 1 && item.id === 'ch3-sheep-gate') return true;
      if (card.id === 2 && item.id === 'ch3-fish-gate') return true;
      if (card.id === 3 && item.id === 'ch3-old-gate') return true;
      if (card.id === 4 && item.id === 'ch3-broad-wall') return true;
      if (card.id === 5 && item.id === 'ch3-tower-ovens') return true;
      if (card.id === 6 && item.id === 'ch3-thousand-cubits') return true;
      if (card.id === 7 && item.id === 'ch3-dung-gate') return true;
      if (card.id === 8 && item.id === 'ch3-fountain-gate') return true;
      if (card.id === 9 && item.id === 'ch3-house-heroes') return true;
      if (card.id === 12 && item.id === 'ch3-water-gate') return true;
      if (card.id === 13 && item.id === 'ch3-horse-gate') return true;
      if (card.id === 14 && item.id === 'ch3-inspection-gate') return true;
      if (card.id === 15 && item.id === 'ch3-corner-upper-room') return true;
    }
    return false;
  });

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm"
      dir={isEn ? 'ltr' : 'rtl'}
      onClick={onClose}
    >
      <div 
        className="w-full max-w-lg max-h-[90dvh] parchment-card rounded-2xl border-2 border-[#d6c7b0] shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#fbf4eb] to-[#f0e3d1] text-[#2c1d12] p-3.5 sm:p-4 flex items-center justify-between border-b border-[#dfd0be] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#f0e3d0] border border-[#cbba9f] flex items-center justify-center text-[#854d0e] shrink-0">
              {card ? <BookOpen className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold font-serif text-[#26170c]">
                {card 
                  ? (isEn ? card.sectionTitleEn : card.sectionTitleHe)
                  : (isEn ? (landmark?.nameEn || landmark?.nameHe) : landmark?.nameHe)}
              </h3>
              <span className="text-[10.5px] sm:text-[11px] text-[#786149]">
                {card 
                  ? (isEn ? 'Wall Construction Record • Nehemiah Chapter 3' : 'תיעוד מפעל הבנייה • נחמיה פרק ג׳')
                  : (isEn ? 'Archaeological Site • 445 BCE' : landmark?.nameEn || 'אתר ארכיאולוגי 445 לפנה״ס')}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#e4d6c2] active:bg-[#d8caaf] text-[#6d563e] transition-colors"
            title={isEn ? "Close" : "סגור"}
            aria-label={isEn ? "Close" : "סגור"}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-3.5 sm:p-5 space-y-4 flex-1 overflow-y-auto text-xs text-[#312519] overscroll-contain">
          
          {/* If it's a Builder Card */}
          {card && (
            <>
              {/* Special Orange banner for 1000 Cubits */}
              {card.id === 6 && (
                <div className="p-3 rounded-xl bg-[#fff7ed] border border-[#ea580c] text-[#9a3412]">
                  <div className="font-bold flex items-center gap-1.5 text-sm mb-1">
                    <span className="w-3 h-3 rounded-full bg-[#ea580c]" />
                    <span>
                      {isEn 
                        ? '1,000 Cubits Section (Valley Gate to Dung Gate)' 
                        : 'מקטע אלף אמה (משער הגיא אל שער האשפות)'}
                    </span>
                  </div>
                  <p className="text-[11.5px] leading-relaxed">
                    {isEn 
                      ? 'The longest continuous section assigned to a single cohort (Hanun & inhabitants of Zanoah). 1,000 cubits spans ~450–500 meters along the steep western slope facing the Tyropoeon / Central Valley.'
                      : 'זהו המקטע הארוך ביותר שנמסר לקבוצה בודדת (חנון ויושבי זנוח). 1,000 אמות מקבילות לכ-450–500 מטרים לאורך המדרון המערבי התלול הפונה לגיא.'}
                  </p>
                </div>
              )}

              {/* Builders Identity */}
              <div className="bg-[#f5ecdc] p-3 rounded-xl border border-[#d8caaF]">
                <div className="flex items-center gap-1.5 text-[#7c4d1f] font-bold mb-1">
                  <Users className="w-4 h-4" />
                  <span>{isEn ? 'Builders & Overseers:' : 'הבונים והאחראים על המלאכה:'}</span>
                </div>
                <div className="text-sm font-serif font-bold text-[#271b10] pr-1">
                  {isEn ? card.buildersEn : card.buildersHe}
                </div>
                {(card.settlementOrigin || card.settlementOriginEn) && (
                  <div className="mt-1 text-[11px] text-[#6b4a24]">
                    {isEn ? 'Geographic District: ' : 'מוצא גיאוגרפי: '}
                    <span className="font-semibold">{isEn ? card.settlementOriginEn : card.settlementOrigin}</span>
                  </div>
                )}
              </div>

              {/* Action Performed */}
              <div className="space-y-1">
                <span className="font-bold text-[#5c3e1e]">
                  {isEn ? 'Action & Elements Rebuilt:' : 'הפעולה והאלמנטים שנבנו:'}
                </span>
                <p className="text-[#3a2c1d] leading-relaxed text-xs p-2.5 rounded-lg bg-[#fcf9f2] border border-[#e5d9c5]">
                  {isEn ? card.actionEn : card.actionHe}
                </p>
              </div>

              {/* Biblical Verse */}
              <div className="p-3 rounded-xl bg-[#ede3ce] border border-[#cbbb9e]">
                <span className="font-bold text-[#623c16] block mb-1">
                  {isEn ? 'Biblical Scripture:' : 'נוסח המקרא:'}
                </span>
                <blockquote className="italic font-serif text-xs text-[#2e2014] leading-relaxed">
                  {isEn ? card.biblicalRefEn : card.biblicalRef}
                </blockquote>
              </div>

              {/* Key Features Included */}
              <div>
                <span className="font-bold text-[#5c3e1e] block mb-1.5">
                  {isEn ? 'Key Landmarks in this Section:' : 'מוקדים כלולים במקטע זה:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(isEn ? card.featuresIncludedEn : card.featuresIncludedHe).map((f, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full bg-[#dfceb0] text-[#3e2c19] text-[11px] font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* If it's a Landmark (Gate/Tower/Water/Royal) */}
          {landmark && (
            <>
              <div className="bg-[#f5ecdc] p-3 rounded-xl border border-[#d8caaF]">
                <div className="flex items-center gap-1.5 text-[#7c4d1f] font-bold mb-1">
                  <Compass className="w-4 h-4" />
                  <span>{isEn ? 'Archaeological Classification:' : 'סיווג ארכיאולוגי:'}</span>
                </div>
                <div className="text-xs text-[#2b1f13]">
                  {landmark.symbol === 'gate' && (isEn ? 'Fortified City Gate — Cedar doors, bronze locks, and heavy crossbars' : 'שער בחומה המבוצרת — דלתות עץ ארז, מנעולי ברונזה ובריחים')}
                  {landmark.symbol === 'tower' && (isEn ? 'Ashlar Watchtower from Iron Age II / Persian Period' : 'מגדל שמירה אשלארי מתקופת הברזל / שיבת ציון')}
                  {landmark.symbol === 'water' && (isEn ? 'Living Spring / Ancient Urban Water Reservoir' : 'מקור מים חיים / מאגר מים עירוני קדום')}
                  {landmark.symbol === 'garden' && (isEn ? 'Fertile Royal Orchard Irrigated by Canal Waters' : 'בוסתן מלכותי פורה שהושקה במי שלחין')}
                  {landmark.symbol === 'royal' && (isEn ? 'First Temple Era Royal Compound in the City of David' : 'אתר ממלכתי בעיר דוד מתקופת בית ראשון')}
                </div>
              </div>

              {(landmark.notesEn || landmark.notesHe) && (
                <div className="p-3 rounded-xl bg-[#fcf9f2] border border-[#e5d9c5]">
                  <span className="font-bold text-[#623c16] block mb-1">
                    {isEn ? 'Historical & Topographical Context:' : 'הסבר היסטורי-טופוגרפי:'}
                  </span>
                  <p className="text-xs text-[#3a2c1d] leading-relaxed">
                    {isEn ? landmark.notesEn : landmark.notesHe}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Ancient Textual Comparison (MT vs LXX vs Peshitta) */}
          {matchedComparison && (
            <div className="p-3 rounded-xl bg-[#251910] border border-[#92400e] text-[#fef3c7] shadow-md">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#fde047]">
                  <Scroll className="w-3.5 h-3.5 text-[#f59e0b]" />
                  <span>{isEn ? 'Ancient Text Witnesses (MT • LXX • Peshitta)' : 'עדות הנוסחים העתיקים (מסורה • שבעים • פשיטתא)'}</span>
                </div>
                {onOpenTextualComparison && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenTextualComparison(matchedComparison.chapter);
                    }}
                    className="text-[10.5px] text-[#fbbf24] hover:underline flex items-center gap-1"
                  >
                    <span>{isEn ? 'Compare All' : 'השווה הכל'}</span>
                    <span>➜</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 text-[11px] mb-2">
                {/* MT */}
                <div className="bg-[#170f08] p-2 rounded border border-[#6b4725]">
                  <div className="text-[9.5px] font-bold text-[#d97706] mb-0.5">MT מסורה</div>
                  <div className="font-bold font-serif-hebrew text-xs text-[#fef08a] truncate" dir="rtl">
                    {matchedComparison.mt.text}
                  </div>
                  <div className="text-[9.5px] font-mono text-[#a88252] truncate" dir="ltr">
                    {matchedComparison.mt.transliteration}
                  </div>
                </div>

                {/* LXX */}
                <div className="bg-[#121622] p-2 rounded border border-[#2b3954]">
                  <div className="text-[9.5px] font-bold text-[#60a5fa] mb-0.5">LXX שבעים</div>
                  <div className="font-bold font-serif text-xs text-[#bfdbfe] truncate" dir="ltr">
                    {matchedComparison.lxx.greek}
                  </div>
                  <div className="text-[9.5px] font-mono text-[#93c5fd] truncate" dir="ltr">
                    {matchedComparison.lxx.transliteration}
                  </div>
                </div>

                {/* Peshitta */}
                <div className="bg-[#0f1d16] p-2 rounded border border-[#1b4332]">
                  <div className="text-[9.5px] font-bold text-[#34d399] mb-0.5">Peshitta פשיטתא</div>
                  <div className="font-bold font-serif-hebrew text-xs text-[#6ee7b7] truncate" dir="rtl">
                    {matchedComparison.peshitta.hebrewScript}
                  </div>
                  <div className="text-[9.5px] font-mono text-[#10b981] truncate" dir="ltr">
                    {matchedComparison.peshitta.transliteration}
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-[#fed7aa] bg-[#1a1109] p-1.5 rounded leading-relaxed">
                <span className="font-bold text-[#fde047]">
                  {isEn ? 'Linguistic Note: ' : 'הערה לשונית: '}
                </span>
                {isEn ? matchedComparison.scholarlyNotesEn : matchedComparison.scholarlyNotesHe}
              </div>
            </div>
          )}

          {/* Persian Era Construction Note */}
          <div className="pt-2 border-t border-[#d8caaF] text-[10.5px] text-[#69553f] leading-relaxed">
            <strong className="text-[#4e361d]">
              {isEn ? 'Historical Context (445 BCE): ' : 'הקשר היסטורי (445 לפנה״ס): '}
            </strong>
            {isEn 
              ? 'The wall reconstruction was completed in just 52 days (Neh. 6:15: "So the wall was finished on the twenty-fifth day of Elul, in fifty-two days") amidst constant military siege threats by surrounding provincial governors.'
              : 'מלאכת בניית החומה הושלמה בתוך 52 יום בלבד (נחמיה ו׳, ט״ו: ״וַתִּשְׁלַם הַחוֹמָה בְּעֶשְׂרִים וַחֲמִשָּׁה לֶאֱלוּל לַחֲמִשִּׁים וּשְׁנַיִם יוֹם״) תחת איום צבאי מתמיד של מושלי הסביבה.'}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#ede1cb] px-4 py-2.5 border-t border-[#cbbb9e] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {onOpenTextualComparison && (
              <button
                onClick={() => {
                  onClose();
                  onOpenTextualComparison(card ? 3 : 7);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#2c1d11] hover:bg-[#3d2917] text-[#fde68a] font-medium text-xs border border-[#855629] flex items-center gap-1.5 transition-colors"
              >
                <Scroll className="w-3.5 h-3.5 text-[#f59e0b]" />
                <span>{isEn ? 'LXX & Peshitta' : 'השוואת שבעים ופשיטתא'}</span>
              </button>
            )}

            {onOpenNehemiah7 && (
              <button
                onClick={() => {
                  onClose();
                  onOpenNehemiah7(landmark?.id === 'birah-citadel' ? 'security' : 'census');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#b45309] hover:bg-[#92400e] text-[#fffbeb] font-medium text-xs shadow flex items-center gap-1.5 transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{isEn ? 'Nehemiah 7' : 'נחמיה ז׳'}</span>
              </button>
            )}

            {onOpenGmail && (
              <button
                onClick={() => {
                  const title = isEn 
                    ? (card ? card.sectionTitleEn : landmark?.nameEn || 'Landmark') 
                    : (card ? card.sectionTitleHe : landmark?.nameHe || 'אתר');
                  const desc = isEn
                    ? (card ? `${card.buildersEn} — ${card.actionEn}` : landmark?.notesEn || '')
                    : (card ? `${card.buildersHe} — ${card.actionHe}` : landmark?.notesHe || '');
                  const verse = card ? (isEn ? card.biblicalRefEn : card.biblicalRef) : '';
                  
                  const templateSubject = isEn 
                    ? `Nehemiah Study Note: ${title}` 
                    : `מחקר נחמיה: ${title}`;
                  const templateBody = isEn
                    ? `Item: ${title}\n${verse ? `Biblical Reference: ${verse}\n` : ''}\nDescription & Context:\n${desc}\n\nShared from Nehemiah's Wall - Ancient Jerusalem 445 BCE App`
                    : `נושא: ${title}\n${verse ? `מקור מקראי: ${verse}\n` : ''}\nתיאור והקשר ארכיאולוגי:\n${desc}\n\nשותף מתוך אפליקציית חומת נחמיה - שחזור ירושלים הקדומה 445 לפנה״ס`;

                  onClose();
                  onOpenGmail({
                    subject: templateSubject,
                    bodyText: templateBody
                  });
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#fee2e2] hover:bg-[#fecaca] text-[#991b1b] font-medium text-xs border border-[#fca5a5] flex items-center gap-1.5 transition-colors"
                title={isEn ? "Share note via Gmail" : "שלח תקציר מחקר זה ב-Gmail"}
              >
                <Mail className="w-3.5 h-3.5 text-[#dc2626]" />
                <span>{isEn ? 'Email Note' : 'שלח ב-Gmail'}</span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#f0e4d2] text-[#4a341e] hover:bg-[#e4d6c2] border border-[#cbba9f] transition-colors font-semibold text-xs shadow-sm"
          >
            {isEn ? 'Close' : 'סגור'}
          </button>
        </div>
      </div>
    </div>
  );
};
