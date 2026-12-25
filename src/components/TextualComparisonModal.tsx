import React, { useState, useMemo } from 'react';
import { 
  ANCIENT_TEXT_COMPARISONS, 
  TextualComparisonItem 
} from '../data/ancientTextComparisonData';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  Search, 
  BookOpen, 
  Shield, 
  Scroll, 
  Compass, 
  Layers, 
  Sparkles,
  Info,
  CheckCircle2,
  ExternalLink,
  Mail
} from 'lucide-react';

interface TextualComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialChapterFilter?: 3 | 4 | 7 | 'all';
  onOpenGmail?: (template?: { subject: string; bodyText: string }) => void;
}

export const TextualComparisonModal: React.FC<TextualComparisonModalProps> = ({
  isOpen,
  onClose,
  initialChapterFilter = 'all',
  onOpenGmail
}) => {
  const { isEn } = useLanguage();
  const [selectedChapter, setSelectedChapter] = useState<3 | 4 | 7 | 'all'>(initialChapterFilter);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<TextualComparisonItem | null>(null);

  const filteredItems = useMemo(() => {
    return ANCIENT_TEXT_COMPARISONS.filter(item => {
      // Chapter filter
      if (selectedChapter !== 'all' && item.chapter !== selectedChapter) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = item.titleHe.toLowerCase().includes(query) || item.titleEn.toLowerCase().includes(query);
        const matchRef = item.verseRef.toLowerCase().includes(query);
        const matchMt = item.mt.text.toLowerCase().includes(query) || 
                        item.mt.transliteration.toLowerCase().includes(query) ||
                        item.mt.meaningHe.toLowerCase().includes(query) ||
                        item.mt.meaningEn.toLowerCase().includes(query);
        const matchLxx = item.lxx.greek.toLowerCase().includes(query) || 
                         item.lxx.transliteration.toLowerCase().includes(query) ||
                         item.lxx.meaningHe.toLowerCase().includes(query) ||
                         item.lxx.meaningEn.toLowerCase().includes(query);
        const matchPeshitta = item.peshitta.hebrewScript.toLowerCase().includes(query) || 
                              item.peshitta.syriacScript.toLowerCase().includes(query) ||
                              item.peshitta.transliteration.toLowerCase().includes(query) ||
                              item.peshitta.meaningHe.toLowerCase().includes(query) ||
                              item.peshitta.meaningEn.toLowerCase().includes(query);
        return matchTitle || matchRef || matchMt || matchLxx || matchPeshitta;
      }
      return true;
    });
  }, [selectedChapter, selectedCategory, searchQuery]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      dir={isEn ? 'ltr' : 'rtl'}
    >
      <div 
        className="relative w-full max-w-6xl max-h-[94dvh] flex flex-col bg-[#faf6ee] border-2 border-[#d6c7b0] rounded-2xl shadow-2xl overflow-hidden text-[#2c1e13]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#fbf5eb] via-[#f3e9db] to-[#fbf5eb] px-3.5 sm:px-5 py-3 sm:py-4 border-b border-[#ded0bd] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#eedfcb] border border-[#cbba9f] flex items-center justify-center text-[#854d0e] shadow-inner shrink-0">
              <Scroll className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded bg-[#b45309] text-[#fffbeb] tracking-wider uppercase">
                  {isEn ? 'Philological & Textual Witness' : 'עדות טקסטואלית קדומה'}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#854d0e] font-mono hidden sm:inline">
                  {isEn ? 'Persian Yehud • 445 BCE' : 'יהוד מדינתא • 445 לפנה״ס'}
                </span>
              </div>
              <h2 className={`text-sm sm:text-lg md:text-xl font-bold text-[#2d1b0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                {isEn 
                  ? 'Nehemiah Textual Comparison: MT vs. LXX vs. Peshitta'
                  : 'השוואת נוסחים: נוסח המסורה • תרגום השבעים (LXX) • פשיטתא סורית'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#f0e6d6] hover:bg-[#e4d6c2] active:bg-[#dfd0bd] border border-[#cbba9f] text-[#4a341e] flex items-center justify-center transition-colors shadow-sm shrink-0"
            title={isEn ? 'Close' : 'סגור'}
            aria-label={isEn ? 'Close' : 'סגור'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informational Banner: Strictly Persian Yehud (No Roman/Later Names) */}
        <div className="bg-[#f5ede2] px-5 py-2 border-b border-[#dfd2be] flex items-center justify-between gap-4 text-xs text-[#5c4733]">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#b45309] shrink-0" />
            <p>
              {isEn 
                ? 'Strict Historical Scope: Only authentic Persian-era Yehud terms (445 BCE) & ancient witnesses (Hebrew MT, Greek 2 Esdras, Syriac Peshitta). No Roman or later period names.'
                : 'תחום היסטורי מוקפד: אך ורק מונחי ירושלים בתקופה הפרסית (445 לפנה״ס) והנוסחים הקדומים (מסורה, שבעים בספר עזרא ב׳, ופשיטתא ארמית-סורית). ללא שמות מתקופות מאוחרות.'}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[#854d0e] font-medium shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isEn ? '3 Ancient Witnesses' : '3 נוסחים עתיקים'}</span>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-[#ede2d2] px-5 py-3 border-b border-[#dfd2be] flex flex-wrap items-center justify-between gap-3">
          {/* Chapter Selector */}
          <div className="flex items-center gap-1.5 bg-[#fbf7ee] p-1 rounded-xl border border-[#d6c7b0]">
            <button
              onClick={() => setSelectedChapter('all')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                selectedChapter === 'all'
                  ? 'bg-[#b45309] text-[#fffbeb] shadow'
                  : 'text-[#5c4733] hover:bg-[#ebdcc8]'
              }`}
            >
              {isEn ? 'All Chapters (3, 4, 7)' : 'כל הפרקים (ג׳, ד׳, ז׳)'}
            </button>
            <button
              onClick={() => setSelectedChapter(3)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                selectedChapter === 3
                  ? 'bg-[#b45309] text-[#fffbeb] shadow'
                  : 'text-[#5c4733] hover:bg-[#ebdcc8]'
              }`}
            >
              {isEn ? 'Nehemiah 3 (Walls & Gates)' : 'נחמיה ג׳ (חומות ושערים)'}
            </button>
            <button
              onClick={() => setSelectedChapter(4)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                selectedChapter === 4
                  ? 'bg-[#b45309] text-[#fffbeb] shadow'
                  : 'text-[#5c4733] hover:bg-[#ebdcc8]'
              }`}
            >
              {isEn ? 'Nehemiah 4 (Defense & Weapons)' : 'נחמיה ד׳ (נשק וביטחון)'}
            </button>
            <button
              onClick={() => setSelectedChapter(7)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                selectedChapter === 7
                  ? 'bg-[#b45309] text-[#fffbeb] shadow'
                  : 'text-[#5c4733] hover:bg-[#ebdcc8]'
              }`}
            >
              {isEn ? 'Nehemiah 7 (Citadel & Census)' : 'נחמיה ז׳ (בירה ומפקד)'}
            </button>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className={`w-4 h-4 text-[#854d0e] absolute top-1/2 -translate-y-1/2 ${isEn ? 'left-3' : 'right-3'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search MT, LXX, Peshitta...' : 'חיפוש במסורה, שבעים, פשיטתא...'}
              className={`w-full py-1.5 bg-[#ffffff] border border-[#cbba9f] rounded-xl text-xs text-[#2c1e12] placeholder-[#8c7a65] focus:outline-none focus:border-[#b45309] transition-colors ${
                isEn ? 'pl-9 pr-3' : 'pr-9 pl-3'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute top-1/2 -translate-y-1/2 text-xs text-[#854d0e] hover:text-[#2c1e12] ${isEn ? 'right-3' : 'left-3'}`}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Content Body: Scrollable Comparison Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 max-h-[calc(92vh-190px)]">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 text-[#a89074]">
              <Search className="w-10 h-10 mx-auto mb-3 opacity-40 text-[#d97706]" />
              <p className="text-sm font-semibold">
                {isEn ? 'No comparative entries matched your search.' : 'לא נמצאו רשומות התואמות את החיפוש.'}
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedChapter('all'); setSelectedCategory('all'); }}
                className="mt-3 px-3 py-1.5 rounded-lg bg-[#b45309] text-xs text-[#fffbeb]"
              >
                {isEn ? 'Reset Filters' : 'איפוס סינונים'}
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#d6c7b0] bg-white p-4 shadow-sm hover:border-[#b45309] transition-all"
                >
                  {/* Item Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ebdcc8] mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#b45309] text-[#fef3c7]">
                        {isEn ? `Nehemiah ${item.verseRef}` : `נחמיה ${item.verseRef}`}
                      </span>
                      <h3 className={`text-base sm:text-lg font-bold text-[#2d1b0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                        {isEn ? item.titleEn : item.titleHe}
                      </h3>
                    </div>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#f5ede2] text-[#854d0e] border border-[#d6c7b0] font-mono font-semibold">
                      {item.category.toUpperCase()}
                    </span>
                  </div>

                  {/* 3-Column Witness Grid: MT vs LXX vs Peshitta */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* 1. Masoretic Text (MT) */}
                    <div className="rounded-lg bg-[#fffdfa] p-3 border border-[#d6c7b0] flex flex-col justify-between shadow-xs">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                            {isEn ? 'MT (Masoretic Text)' : 'נוסח המסורה (MT)'}
                          </span>
                          <span className="text-[10px] text-[#854d0e] font-mono">עברית מקראית</span>
                        </div>
                        <div className="text-base sm:text-lg font-bold text-[#2c1d12] font-serif-hebrew mb-1" dir="rtl">
                          {item.mt.text}
                        </div>
                        <div className="text-[11px] font-mono text-[#b45309] mb-1.5" dir="ltr">
                          {item.mt.transliteration}
                        </div>
                      </div>
                      <p className="text-xs text-[#4a3828] pt-2 border-t border-[#f0e4d2] leading-relaxed">
                        {isEn ? item.mt.meaningEn : item.mt.meaningHe}
                      </p>
                    </div>

                    {/* 2. Septuagint (LXX - 2 Esdras) */}
                    <div className="rounded-lg bg-[#f8faff] p-3 border border-[#bfdbfe] flex flex-col justify-between shadow-xs">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-[#eff6ff] text-[#1e40af] border border-[#bfdbfe]">
                            {isEn ? 'LXX (Septuagint)' : 'תרגום השבעים (LXX)'}
                          </span>
                          <span className="text-[10px] text-[#3b82f6] font-mono">יוונית קוינה</span>
                        </div>
                        <div className="text-base sm:text-lg font-bold text-[#1e3a8a] font-serif mb-1" dir="ltr">
                          {item.lxx.greek}
                        </div>
                        <div className="text-[11px] font-mono text-[#2563eb] mb-1.5" dir="ltr">
                          {item.lxx.transliteration}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-[#334155] pt-2 border-t border-[#dbeafe] leading-relaxed">
                          {isEn ? item.lxx.meaningEn : item.lxx.meaningHe}
                        </p>
                        {item.lxx.notes && (
                          <div className="mt-1.5 text-[10.5px] text-[#1d4ed8] italic">
                            {item.lxx.notes}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 3. Peshitta (Syriac) */}
                    <div className="rounded-lg bg-[#f0fdf4] p-3 border border-[#bbf7d0] flex flex-col justify-between shadow-xs">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-[#ecfdf5] text-[#065f46] border border-[#a7f3d0]">
                            {isEn ? 'Peshitta (Syriac)' : 'הפשיטתא (ארמית-סורית)'}
                          </span>
                          <span className="text-[10px] text-[#059669] font-mono">סורית קלאסית</span>
                        </div>
                        {/* Syriac Script */}
                        <div className="text-lg font-bold text-[#065f46] font-mono tracking-wide mb-0.5" dir="rtl">
                          {item.peshitta.syriacScript}
                        </div>
                        {/* Hebrew Square Transliteration */}
                        <div className="text-sm font-bold text-[#047857] font-serif-hebrew mb-1" dir="rtl">
                          {item.peshitta.hebrewScript}
                        </div>
                        <div className="text-[11px] font-mono text-[#059669] mb-1.5" dir="ltr">
                          {item.peshitta.transliteration}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-[#166534] pt-2 border-t border-[#dcfce7] leading-relaxed">
                          {isEn ? item.peshitta.meaningEn : item.peshitta.meaningHe}
                        </p>
                        {item.peshitta.notes && (
                          <div className="mt-1.5 text-[10.5px] text-[#047857] italic">
                            {item.peshitta.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Scholarly Linguistic & Persian Era Synthesis */}
                  <div className="mt-3 pt-2.5 border-t border-[#ebdcc8] flex items-start gap-2 text-xs bg-[#fefce8] p-2.5 rounded-lg text-[#713f12] border border-[#fef08a]">
                    <Sparkles className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#854d0e]">
                        {isEn ? 'Scholarly & Persian Period Context (445 BCE): ' : 'ביאור פילולוגי וההקשר הפרסי (445 לפנה״ס): '}
                      </strong>
                      <span>
                        {isEn ? item.scholarlyNotesEn : item.scholarlyNotesHe}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#f4ebe0] px-5 py-3 border-t border-[#dfd2be] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-[#6e5842]">
            <span className="font-bold text-[#854d0e]">
              {isEn ? `Showing ${filteredItems.length} comparative entries` : `מוצגות ${filteredItems.length} רשומות השוואתיות`}
            </span>
            <span className="mx-2">•</span>
            <span>{isEn ? 'Zero Roman/later period additions' : 'ללא שמות רומיים או מאוחרים'}</span>
          </div>

          <div className="flex items-center gap-2">
            {onOpenGmail && (
              <button
                onClick={() => {
                  const subject = isEn
                    ? 'Textual Comparison: Masoretic Text vs LXX vs Peshitta (Nehemiah)'
                    : 'השוואת נוסחים: מסורה מול שבעים ופשיטתא (נחמיה)';
                  const body = isEn
                    ? `Textual Comparison Findings (Nehemiah 3, 4, 7):\n\n` +
                      `Key Highlights:\n` +
                      `1. Nehemiah 7:2 - MT: 'הַבִּירָה' (Akkadian birtu) | LXX: 'τῆς βιρα' | Peshitta: 'ܒܹܝܪܬܵܐ'\n` +
                      `2. Nehemiah 7:65 - MT: 'הַתִּרְשָׁתָא' (Old Persian tarsata) | LXX: 'αθερσασθα' | Peshitta: 'ܬܝܪܫܬܐ'\n` +
                      `3. Nehemiah 7:70 - MT: 'אֲדַרְכֹּנִים' (Achaemenid gold coins) | LXX: 'χρυסους' | Peshitta: 'ܕܪ̈ܝܟܘܢא'\n\n` +
                      `Shared from Nehemiah's Wall - Ancient Jerusalem 445 BCE App`
                    : `ממצאי השוואת נוסחים עתיקים (נחמיה ג׳, ד׳, ז׳):\n\n` +
                      `דגשים מרכזיים:\n` +
                      `1. נחמיה ז׳:ב׳ - מסורה: 'הַבִּירָה' (אכדית birtu) | שבעים: 'τῆς βιρα' | פשיטתא: 'בֵּירְתָא'\n` +
                      `2. נחמיה ז׳:ס״ה - מסורה: 'הַתִּרְשָׁתָא' (פרסית עתיקה tarsata) | שבעים: 'αθερσασθα' | פשיטתא: 'תירשתא'\n` +
                      `3. נחמיה ז׳:ע׳ - מסורה: 'אֲדַרְכֹּנִים' (מטבעות זהב פרסיים) | שבעים: 'χρυסους' | פשיטתא: 'דריכונא'\n\n` +
                      `שותף מתוך אפליקציית חומת נחמיה - שחזור ירושלים הקדומה 445 לפנה״ס`;

                  onClose();
                  onOpenGmail({ subject, bodyText: body });
                }}
                className="px-3 py-1.5 rounded-lg bg-[#fee2e2] hover:bg-[#fecaca] text-[#991b1b] font-semibold flex items-center gap-1.5 border border-[#fca5a5] transition-colors"
                title={isEn ? "Share via Gmail" : "שלח ממצאי השוואה אלו ב-Gmail"}
              >
                <Mail className="w-3.5 h-3.5 text-[#dc2626]" />
                <span>{isEn ? 'Email Findings' : 'שלח ב-Gmail'}</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-5 py-1.5 rounded-lg bg-[#b45309] hover:bg-[#92400e] text-[#fffbeb] font-medium transition-colors shadow"
            >
              {isEn ? 'Close Window' : 'סגור חלון'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
