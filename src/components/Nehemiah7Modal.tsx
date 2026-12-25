import React, { useState, useMemo } from 'react';
import { 
  X, ShieldCheck, Users, Coins, BookOpen, Search, 
  Landmark as LandmarkIcon, CheckCircle2, AlertTriangle, 
  Lock, Sun, Home, Compass, UserCheck, ChevronRight, Scroll, Mail
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  NEHEMIAH_7_LEADERS,
  NEHEMIAH_7_SECURITY_PROTOCOL,
  NEHEMIAH_7_URBAN_CONTEXT,
  NEHEMIAH_7_FOUNDING_LEADERS,
  NEHEMIAH_7_CLANS,
  NEHEMIAH_7_TOWNS,
  NEHEMIAH_7_PRIESTS,
  NEHEMIAH_7_LEVITES_AND_MINISTERS,
  NEHEMIAH_7_NETHINIM_CLANS,
  NEHEMIAH_7_SOLOMON_SERVANTS,
  NEHEMIAH_7_NETHINIM_TOTAL,
  NEHEMIAH_7_UNVERIFIED_DATA,
  NEHEMIAH_7_TOTALS,
  NEHEMIAH_7_CONTRIBUTIONS,
  NEHEMIAH_7_CONTRIBUTIONS_TOTALS,
  NEHEMIAH_7_FULL_VERSES,
  CensusItem
} from '../data/nehemiah7Data';

interface Nehemiah7ModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'security' | 'census' | 'stats' | 'treasury' | 'scripture';
  onOpenTextualComparison?: (chapter?: 3 | 4 | 7 | 'all') => void;
  onOpenGmail?: (template?: { subject: string; bodyText: string }) => void;
}

export const Nehemiah7Modal: React.FC<Nehemiah7ModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'security',
  onOpenTextualComparison,
  onOpenGmail
}) => {
  const { isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'security' | 'census' | 'stats' | 'treasury' | 'scripture'>(initialTab);
  
  // Census filter states
  const [censusFilter, setCensusFilter] = useState<'all' | 'clans' | 'towns' | 'priests' | 'levites' | 'nethinim' | 'unverified'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [verseSearch, setVerseSearch] = useState('');

  // Combine census items for filtering
  const allCensusItems = useMemo(() => {
    return [
      ...NEHEMIAH_7_CLANS,
      ...NEHEMIAH_7_TOWNS,
      ...NEHEMIAH_7_PRIESTS,
      ...NEHEMIAH_7_LEVITES_AND_MINISTERS
    ];
  }, []);

  const filteredCensus = useMemo(() => {
    return allCensusItems.filter(item => {
      const matchesCategory = 
        censusFilter === 'all' ? true :
        censusFilter === 'clans' ? item.category === 'clan' :
        censusFilter === 'towns' ? item.category === 'town' :
        censusFilter === 'priests' ? item.category === 'priest' :
        censusFilter === 'levites' ? ['levite', 'singer', 'gatekeeper'].includes(item.category) :
        true;

      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        !searchQuery ||
        item.nameHe.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.verses.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [allCensusItems, censusFilter, searchQuery]);

  const filteredVerses = useMemo(() => {
    if (!verseSearch) return NEHEMIAH_7_FULL_VERSES;
    const q = verseSearch.toLowerCase();
    return NEHEMIAH_7_FULL_VERSES.filter(v => 
      v.he.toLowerCase().includes(q) || 
      v.en.toLowerCase().includes(q) ||
      v.verseNum.toString().includes(q)
    );
  }, [verseSearch]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-5 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-5xl h-[94dvh] sm:h-[92vh] max-h-[920px] bg-[#faf6ee] border-2 border-[#d6c7b0] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#2d2116]"
        dir={isEn ? 'ltr' : 'rtl'}
      >
        {/* Top Modal Header */}
        <div className="p-3 sm:p-4 sm:px-6 bg-[#f5ecdd] border-b border-[#dfd0be] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#eedfcb] border border-[#cbba9f] flex items-center justify-center text-[#854d0e] shadow-inner shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded bg-[#b45309] text-[#fffbeb] font-mono font-semibold">
                  {isEn ? 'Nehemiah Chapter 7' : 'ספר נחמיה • פרק ז׳'}
                </span>
                <span className="text-[10px] sm:text-xs text-[#786149] hidden sm:inline">
                  {isEn ? '445 BCE • Completion, Security & Census' : 'סיום החומה, משמר השוערים ומפקד שבי ציון'}
                </span>
              </div>
              <h2 className={`text-sm sm:text-lg md:text-xl font-bold ${isEn ? 'font-serif' : 'font-serif-hebrew'} text-[#26170c]`}>
                {isEn 
                  ? "The Secured City: Gatekeepers, The Citadel & The Great Census" 
                  : "ביצור ירושלים: שוערי השערים, שר הבירה ומפקד היחש"}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 text-[#6d563e] hover:text-[#1e1308] hover:bg-[#e4d6c2] rounded-lg transition-colors"
            title={isEn ? 'Close' : 'סגור'}
            aria-label={isEn ? 'Close' : 'סגור'}
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#d6c7b0] bg-[#ede2d2] px-2 sm:px-6 overflow-x-auto no-scrollbar shrink-0 touch-pan-x">
          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'security'
                ? 'border-[#b45309] text-[#78350f] bg-[#faf6ee]'
                : 'border-transparent text-[#6d563e] hover:text-[#1e1308]'
            }`}
          >
            <Lock className="w-4 h-4 text-[#b45309]" />
            {isEn ? '1. City Security & The Citadel' : 'א. ביטחון העיר, שר הבירה והשערים'}
          </button>

          <button
            onClick={() => setActiveTab('census')}
            className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'census'
                ? 'border-[#b45309] text-[#78350f] bg-[#faf6ee]'
                : 'border-transparent text-[#6d563e] hover:text-[#1e1308]'
            }`}
          >
            <Users className="w-4 h-4 text-[#2563eb]" />
            {isEn ? '2. The Census of Returnees' : 'ב. מפקד שבי ציון (ספר היחש)'}
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'stats'
                ? 'border-[#b45309] text-[#78350f] bg-[#faf6ee]'
                : 'border-transparent text-[#6d563e] hover:text-[#1e1308]'
            }`}
          >
            <UserCheck className="w-4 h-4 text-[#059669]" />
            {isEn ? '3. Community & Livestock Totals' : 'ג. סיכום העדה, הרכוש והבהמות'}
          </button>

          <button
            onClick={() => setActiveTab('treasury')}
            className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'treasury'
                ? 'border-[#b45309] text-[#78350f] bg-[#faf6ee]'
                : 'border-transparent text-[#6d563e] hover:text-[#1e1308]'
            }`}
          >
            <Coins className="w-4 h-4 text-[#d97706]" />
            {isEn ? '4. The Building Treasury' : 'ד. אוצר התרומות למלאכה'}
          </button>

          <button
            onClick={() => setActiveTab('scripture')}
            className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'scripture'
                ? 'border-[#b45309] text-[#78350f] bg-[#faf6ee]'
                : 'border-transparent text-[#6d563e] hover:text-[#1e1308]'
            }`}
          >
            <BookOpen className="w-4 h-4 text-[#db2777]" />
            {isEn ? '5. Full Biblical Text (Verses 1-73)' : 'ה. הטקסט המקראי המלא (פס׳ א׳–ע״ג)'}
          </button>

          {onOpenTextualComparison && (
            <button
              onClick={() => onOpenTextualComparison(7)}
              className="flex items-center gap-1.5 px-3 py-1.5 my-2 mr-2 ml-auto rounded-lg bg-[#fef3c7] hover:bg-[#fde68a] text-[#854d0e] text-xs font-bold border border-[#f59e0b] shadow-xs transition-all whitespace-nowrap shrink-0"
              title={isEn ? "Compare Nehemiah 7 with Septuagint (LXX) & Peshitta" : "השוואת נוסחים לנחמיה ז׳: תרגום השבעים והפשיטתא"}
            >
              <Scroll className="w-3.5 h-3.5 text-[#b45309]" />
              <span>{isEn ? 'LXX & Peshitta (Ch. 7)' : 'השוואת שבעים ופשיטתא'}</span>
            </button>
          )}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

          {/* TAB 1: SECURITY, GATES & CITADEL */}
          {activeTab === 'security' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Introduction Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#f7efe3] to-[#efe2cf] border border-[#d6c5af] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#854d0e] font-semibold mb-1">
                    <ShieldCheck className="w-4 h-4 text-[#b45309]" />
                    {isEn ? 'Nehemiah 7:1–4 • Security Directives' : 'נחמיה ז׳, א׳–ד׳ • פקודת ההגנה של ירושלים'}
                  </div>
                  <h3 className={`text-base sm:text-lg font-bold text-[#2d1a0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                    {isEn 
                      ? 'Securing the Closed City: Gatekeepers, Sentinels & The Citadel Fortress' 
                      : 'הגנת העיר הנעולה: שוערי השערים, חנניה שר הבירה ומשמר הבתים'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5f4935] mt-1 max-w-3xl leading-relaxed">
                    {isEn 
                      ? 'With the wall finished in 52 days and doors hung on their hinges, Nehemiah established a revolutionary military and civil security network over Jerusalem under trusted leadership.' 
                      : 'עם סיום החומה תוך 52 יום והצבת הדלתות על צירהן, הקים נחמיה רשת ביטחון צבאית ואזרחית חסרת פשרות להגנה על ירושלים, בפיקודם של אנשי אמון ויראי אל.'}
                  </p>
                </div>
              </div>

              {/* Leadership Spotlight: Hanani and Hananiah Sar HaBirah */}
              <div>
                <h4 className="text-sm font-bold text-[#854d0e] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <LandmarkIcon className="w-4 h-4 text-[#b45309]" />
                  {isEn ? 'Jerusalem Command Appointed (Nehemiah 7:2)' : 'הנהגת ירושלים והמצודה (נחמיה ז׳, ב׳)'}
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {NEHEMIAH_7_LEADERS.map((leader) => (
                    <div 
                      key={leader.id}
                      className="p-4 rounded-xl bg-white border border-[#d6c7b0] hover:border-[#b45309] transition-all flex flex-col justify-between shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                            {isEn ? leader.titleEn : leader.titleHe}
                          </span>
                          <span className="text-xs text-[#786149]">
                            {isEn ? 'Nehemiah 7:2' : 'נחמיה ז׳, ב׳'}
                          </span>
                        </div>

                        <h5 className={`text-base font-bold text-[#2d1b0e] ${isEn ? 'font-serif' : 'font-serif-hebrew'} mb-2`}>
                          {isEn ? leader.leaderEn : leader.leaderHe}
                        </h5>

                        <blockquote className="p-2.5 rounded-lg bg-[#faf5ec] border-r-2 border-[#b45309] text-xs text-[#4a3520] italic mb-3 font-serif">
                          "{isEn ? leader.verseEn : leader.verseHe}"
                        </blockquote>

                        <p className="text-xs text-[#523d29] leading-relaxed mb-3">
                          {isEn ? leader.descriptionEn : leader.descriptionHe}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#ebdcc9] flex items-center gap-2 text-xs text-[#166534]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#16a34a]" />
                        <span>{isEn ? leader.characteristicsEn : leader.characteristicsHe}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* The 4 Gate & Guard Rules */}
              <div>
                <h4 className="text-sm font-bold text-[#854d0e] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#b45309]" />
                  {isEn ? 'The 4 Rigid Security Protocols (Nehemiah 7:1–3)' : 'ארבעת עקרונות פקודת הביטחון (נחמיה ז׳, א׳–ג׳)'}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {NEHEMIAH_7_SECURITY_PROTOCOL.map((rule, idx) => (
                    <div 
                      key={rule.id}
                      className="p-4 rounded-xl bg-white border border-[#d6c7b0] hover:border-[#b45309] transition-all shadow-xs"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-[#fef3c7] text-[#92400e] font-bold text-xs flex items-center justify-center shrink-0 border border-[#fde68a]">
                          {idx + 1}
                        </span>
                        <h5 className={`text-sm font-bold text-[#2d1a0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                          {isEn ? rule.titleEn : rule.titleHe}
                        </h5>
                      </div>

                      <blockquote className="p-2 rounded bg-[#faf5ec] text-xs text-[#543b24] italic mb-2 border border-[#ebdcc9]">
                        "{isEn ? rule.verseTextEn : rule.verseTextHe}"
                      </blockquote>

                      <p className="text-xs text-[#5c4632] leading-relaxed mb-2">
                        {isEn ? rule.explanationEn : rule.explanationHe}
                      </p>

                      <div className="text-xs text-[#166534] bg-[#f0fdf4] px-2.5 py-1 rounded border border-[#bbf7d0] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{isEn ? rule.practicalApplicationEn : rule.practicalApplicationHe}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Urban & Demographic Challenge */}
              <div className="p-4 rounded-xl bg-[#fef2f2] border border-[#fca5a5] flex flex-col sm:flex-row items-start gap-4 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#fee2e2] border border-[#f87171] flex items-center justify-center text-[#b91c1c] shrink-0">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#b91c1c] uppercase tracking-wider">
                    {isEn ? 'The Urban Dilemma • Nehemiah 7:4' : 'האתגר הדמוגרפי והאורבני • נחמיה ז׳, ד׳'}
                  </span>
                  <h4 className={`text-base font-bold text-[#7f1d1d] ${isEn ? 'font-serif' : 'font-serif-hebrew'} mt-0.5`}>
                    "{isEn ? NEHEMIAH_7_URBAN_CONTEXT.verseEn : NEHEMIAH_7_URBAN_CONTEXT.verseHe}"
                  </h4>
                  <p className="text-xs text-[#450a0a] leading-relaxed mt-2">
                    {isEn ? NEHEMIAH_7_URBAN_CONTEXT.insightEn : NEHEMIAH_7_URBAN_CONTEXT.insightHe}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CENSUS OF RETURNEES */}
          {activeTab === 'census' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Census Intro & Search Bar */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#d6c7b0] shadow-xs">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#2563eb]" />
                  <div>
                    <span className="text-xs text-[#786149]">
                      {isEn ? 'Nehemiah 7:5–65' : 'נחמיה ז׳, ה׳–ס״ה'}
                    </span>
                    <h4 className={`text-sm font-bold text-[#2d1b0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                      {isEn ? 'Register of the Genealogy of the Returnees' : 'ספר היחש של עולי בבל הראשונים'}
                    </h4>
                  </div>
                </div>

                {/* Search Input */}
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-[#8a7258] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isEn ? 'Search clan, town, priest, verse...' : 'חיפוש משפחה, עיר, כהן, פסוק...'}
                    className="w-full pl-9 pr-3 py-1.5 bg-[#faf5ec] border border-[#d6c7b0] rounded-lg text-xs text-[#2d1b0d] placeholder-[#8a7258] focus:outline-none focus:border-[#b45309]"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8a7258] hover:text-[#1e1308]"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {[
                  { id: 'all', labelHe: 'הכל', labelEn: 'All Records', count: allCensusItems.length },
                  { id: 'clans', labelHe: 'משפחות ישראל', labelEn: 'Clans of Israel', count: NEHEMIAH_7_CLANS.length },
                  { id: 'towns', labelHe: 'ערי יהודה ובנימין', labelEn: 'Towns & Settlements', count: NEHEMIAH_7_TOWNS.length },
                  { id: 'priests', labelHe: 'הכהנים', labelEn: 'Priests (4 Houses)', count: NEHEMIAH_7_PRIESTS.length },
                  { id: 'levites', labelHe: 'לויים, משוררים ושוערי שערים', labelEn: 'Levites, Singers, Gatekeepers', count: NEHEMIAH_7_LEVITES_AND_MINISTERS.length },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setCensusFilter(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      censusFilter === tab.id
                        ? 'bg-[#b45309] text-white font-bold shadow-xs'
                        : 'bg-white text-[#634e3a] hover:bg-[#faf5ec] border border-[#d6c7b0]'
                    }`}
                  >
                    {isEn ? tab.labelEn : tab.labelHe} ({tab.count})
                  </button>
                ))}
              </div>

              {/* Census Table / Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredCensus.map(item => (
                  <div 
                    key={item.id}
                    className="p-3 rounded-xl bg-white border border-[#d6c7b0] hover:border-[#b45309] transition-all flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                          item.category === 'clan' ? 'bg-[#fef3c7] text-[#92400e] border border-[#fde68a]' :
                          item.category === 'town' ? 'bg-[#eff6ff] text-[#1e40af] border border-[#bfdbfe]' :
                          item.category === 'priest' ? 'bg-[#fdf2f8] text-[#9d174d] border border-[#fbcfe8]' :
                          'bg-[#ecfdf5] text-[#065f46] border border-[#a7f3d0]'
                        }`}>
                          {isEn 
                            ? (item.category === 'clan' ? 'Clan' : item.category === 'town' ? 'Town' : item.category === 'priest' ? 'Priest' : 'Ministry')
                            : (item.category === 'clan' ? 'משפחה' : item.category === 'town' ? 'יישוב' : item.category === 'priest' ? 'כהונה' : 'לויים')}
                        </span>
                        <span className="text-[11px] text-[#8a7258] font-mono">
                          {isEn ? `v. ${item.verses}` : `פס׳ ${item.verses}`}
                        </span>
                      </div>

                      <h5 className={`text-sm font-bold text-[#2d1b0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                        {isEn ? item.nameEn : item.nameHe}
                      </h5>
                      
                      {isEn && (
                        <p className="text-[11px] text-[#6d5540] font-serif-hebrew mt-0.5">
                          {item.nameHe}
                        </p>
                      )}

                      {item.detailsHe && (
                        <p className="text-[11px] text-[#634f3c] mt-1.5 leading-relaxed">
                          {isEn ? (item.detailsEn || item.detailsHe) : item.detailsHe}
                        </p>
                      )}
                    </div>

                    {item.count !== undefined && (
                      <div className="mt-3 pt-2 border-t border-[#ebdcc9] flex items-center justify-between">
                        <span className="text-[11px] text-[#786149]">
                          {isEn ? 'Count' : 'מניין נפשות'}
                        </span>
                        <span className="text-sm font-bold text-[#b45309] font-mono">
                          {item.count.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Temple Servants (Nethinim) & Solomon's Servants Section */}
              <div className="p-4 rounded-xl bg-white border border-[#d6c7b0] space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-xs rounded bg-[#fef3c7] text-[#92400e] font-bold border border-[#fde68a]">
                      {isEn ? 'Nethinim & Solomon\'s Servants' : 'הנתינים ובני עבדי שלמה'}
                    </span>
                    <span className="text-xs text-[#786149]">
                      {isEn ? 'Nehemiah 7:46–60' : 'נחמיה ז׳, מ״ו–ס׳'}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-[#b45309] font-mono">
                    {NEHEMIAH_7_NETHINIM_TOTAL.count} {isEn ? 'People' : 'נפש'}
                  </span>
                </div>

                <p className="text-xs text-[#523d29] leading-relaxed">
                  {isEn ? NEHEMIAH_7_NETHINIM_TOTAL.noteEn : NEHEMIAH_7_NETHINIM_TOTAL.noteHe}
                </p>

                {/* Clan tag pills */}
                <div>
                  <span className="text-[11px] text-[#786149] block mb-1.5 font-semibold">
                    {isEn ? '32 Nethinim Families:' : '32 בתי אבות הנתינים:'}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {NEHEMIAH_7_NETHINIM_CLANS.map((clan, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#faf5ec] border border-[#d6c7b0] text-[#4a3520]">
                        {clan}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] text-[#786149] block mb-1.5 font-semibold">
                    {isEn ? '10 Solomon\'s Servants Families:' : '10 בתי עבדי שלמה:'}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {NEHEMIAH_7_SOLOMON_SERVANTS.map((serv, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#faf5ec] border border-[#d6c7b0] text-[#4a3520]">
                        {serv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Unverified Lineage & The Priesthood Exclusion Decree */}
              <div className="p-4 rounded-xl bg-[#fff5f5] border border-[#fca5a5] space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-[#b91c1c]">
                  <AlertTriangle className="w-4 h-4" />
                  <h4 className="text-sm font-bold">
                    {isEn 
                      ? 'The Unverified Lineage & The Urim and Thummim Decree (Nehemiah 7:61–65)' 
                      : 'חסרי היחש ופסיקת האורים ותומים של התרשתא (נחמיה ז׳, ס״א–ס״ה)'}
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#521b1b]">
                  <div className="p-3 rounded-lg bg-white border border-[#fecaca]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-[#b91c1c]">
                        {isEn ? '642 Israelites Without Register' : '642 איש ללא מגילת יוחסין'}
                      </span>
                      <span className="text-[11px] font-mono text-[#991b1b]">פס׳ ס״א–ס״ב</span>
                    </div>
                    <p className="text-[11px] text-[#6b2121] mb-1">
                      {isEn ? NEHEMIAH_7_UNVERIFIED_DATA.layPersons.originEn : NEHEMIAH_7_UNVERIFIED_DATA.layPersons.originHe}
                    </p>
                    <p className="text-[11px] text-[#7f1d1d]">
                      {isEn ? NEHEMIAH_7_UNVERIFIED_DATA.layPersons.issueEn : NEHEMIAH_7_UNVERIFIED_DATA.layPersons.issueHe}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-[#fecaca]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-[#b91c1c]">
                        {isEn ? 'Priestly Families Excluded' : 'הכהנים המעוכבים מקודש הקדשים'}
                      </span>
                      <span className="text-[11px] font-mono text-[#991b1b]">פס׳ ס״ג–ס״ה</span>
                    </div>
                    <p className="text-[11px] text-[#6b2121] mb-1">
                      {isEn ? NEHEMIAH_7_UNVERIFIED_DATA.priestlyFamilies.familiesEn : NEHEMIAH_7_UNVERIFIED_DATA.priestlyFamilies.familiesHe}
                    </p>
                    <blockquote className="text-[11px] italic text-[#7f1d1d] bg-[#fee2e2] p-2 rounded mb-1">
                      "{isEn ? NEHEMIAH_7_UNVERIFIED_DATA.priestlyFamilies.decreeEn : NEHEMIAH_7_UNVERIFIED_DATA.priestlyFamilies.decreeHe}"
                    </blockquote>
                    <p className="text-[11px] text-[#7f1d1d]">
                      {isEn ? NEHEMIAH_7_UNVERIFIED_DATA.priestlyFamilies.significanceEn : NEHEMIAH_7_UNVERIFIED_DATA.priestlyFamilies.significanceHe}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COMMUNITY & LIVESTOCK TOTALS */}
          {activeTab === 'stats' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Grand Population Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-white border border-[#d6c7b0] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-[#854d0e] font-semibold uppercase tracking-wider">
                      {isEn ? 'Nehemiah 7:66' : 'נחמיה ז׳, ס״ו'}
                    </span>
                    <h4 className="text-sm font-bold text-[#2d1b0d] mt-0.5">
                      {isEn ? 'The Whole Congregation' : 'כל הקהל כאחד'}
                    </h4>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#b45309] font-mono">
                      {NEHEMIAH_7_TOTALS.assemblyCount.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#786149] block mt-1">
                      {isEn ? 'Free citizens of Judah & Benjamin' : 'בני ישראל החופשיים'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5c4632] border-t border-[#ebdcc9] pt-2 italic">
                    "{isEn ? NEHEMIAH_7_TOTALS.assemblyVerseEn : NEHEMIAH_7_TOTALS.assemblyVerseHe}"
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white border border-[#d6c7b0] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-[#065f46] font-semibold uppercase tracking-wider">
                      {isEn ? 'Nehemiah 7:67' : 'נחמיה ז׳, ס״ז'}
                    </span>
                    <h4 className="text-sm font-bold text-[#2d1b0d] mt-0.5">
                      {isEn ? 'Menservants & Maidservants' : 'עבדים ושפחות'}
                    </h4>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#059669] font-mono">
                      {NEHEMIAH_7_TOTALS.servantsCount.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#786149] block mt-1">
                      {isEn ? 'Attendants & domestic staff' : 'משרתים וסגל עזר'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5c4632] border-t border-[#ebdcc9] pt-2 italic">
                    "{isEn ? NEHEMIAH_7_TOTALS.servantsVerseEn : NEHEMIAH_7_TOTALS.servantsVerseHe}"
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white border border-[#d6c7b0] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-[#9d174d] font-semibold uppercase tracking-wider">
                      {isEn ? 'Nehemiah 7:67' : 'נחמיה ז׳, ס״ז'}
                    </span>
                    <h4 className="text-sm font-bold text-[#2d1b0d] mt-0.5">
                      {isEn ? 'Singing Men & Women' : 'משוררים ומשוררות'}
                    </h4>
                  </div>
                  <div className="my-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#db2777] font-mono">
                      {NEHEMIAH_7_TOTALS.singersCount.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#786149] block mt-1">
                      {isEn ? 'Professional vocalists & musicians' : 'משוררי הלל ונגינה'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5c4632] border-t border-[#ebdcc9] pt-2 italic">
                    "{isEn ? NEHEMIAH_7_TOTALS.singersVerseEn : NEHEMIAH_7_TOTALS.singersVerseHe}"
                  </p>
                </div>
              </div>

              {/* Combined Population Sum */}
              <div className="p-3 rounded-xl bg-[#faf5ec] border border-[#d6c7b0] flex items-center justify-between text-xs text-[#4a3520] shadow-xs">
                <span className="font-medium">
                  {isEn 
                    ? 'Total Population in Judah Province (Assembly + Servants):' 
                    : 'סה״כ אוכלוסיית שבי ציון ביהודה (קהל + עבדים):'}
                </span>
                <span className="text-base font-bold text-[#b45309] font-mono">
                  {(NEHEMIAH_7_TOTALS.assemblyCount + NEHEMIAH_7_TOTALS.servantsCount).toLocaleString()} {isEn ? 'Souls' : 'נפש'}
                </span>
              </div>

              {/* Livestock & Pack Animals (Nehemiah 7:68–69) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-[#854d0e] uppercase tracking-wider">
                    {isEn ? 'Livestock & Pack Animals (Nehemiah 7:68–69)' : 'הבהמות והרכוש (נחמיה ז׳, ס״ח–ס״ט)'}
                  </h4>
                  <span className="text-xs text-[#786149] font-mono">
                    {isEn ? `Total: ${NEHEMIAH_7_TOTALS.totalLivestock.toLocaleString()} animals` : `סה״כ: ${NEHEMIAH_7_TOTALS.totalLivestock.toLocaleString()} ראשי בהמה`}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {NEHEMIAH_7_TOTALS.livestock.map(animal => (
                    <div 
                      key={animal.nameEn}
                      className="p-4 rounded-xl bg-white border border-[#d6c7b0] text-center shadow-xs"
                    >
                      <span className="text-2xl block mb-1">
                        {animal.icon === 'horse' ? '🐎' : animal.icon === 'mule' ? '🫏' : animal.icon === 'camel' ? '🐫' : '🐴'}
                      </span>
                      <h5 className={`text-sm font-bold text-[#2d1b0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                        {isEn ? animal.nameEn : animal.nameHe}
                      </h5>
                      <span className="text-xl font-bold text-[#b45309] font-mono mt-1 block">
                        {animal.count.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* The 12 Founding Leaders of the Return */}
              <div>
                <h4 className="text-sm font-bold text-[#854d0e] uppercase tracking-wider mb-3">
                  {isEn ? 'The 12 Return Leaders (Nehemiah 7:7)' : '12 מנהיגי השיבה הראשונים (נחמיה ז׳, ז׳)'}
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {NEHEMIAH_7_FOUNDING_LEADERS.map((leader, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-white border border-[#d6c7b0] shadow-xs">
                      <span className="text-[10px] text-[#b45309] font-mono block font-bold">#{i + 1}</span>
                      <h6 className={`text-xs font-bold text-[#2d1b0d] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                        {isEn ? leader.nameEn : leader.nameHe}
                      </h6>
                      <span className="text-[10px] text-[#786149] block mt-0.5">
                        {isEn ? leader.titleEn : leader.titleHe}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: THE BUILDING TREASURY & OFFERINGS */}
          {activeTab === 'treasury' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-[#2e2011] border border-[#d97706] text-center">
                  <span className="text-xs text-[#fcd34d] block font-semibold">
                    {isEn ? 'Total Gold Drachmas' : 'סה״כ דרכמוני זהב'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#fbbf24] font-mono mt-1 block">
                    {NEHEMIAH_7_CONTRIBUTIONS_TOTALS.totalGoldDrachmas.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#b89f81] mt-0.5 block">
                    {isEn ? '~350 kg gold' : 'כ-350 ק״ג זהב'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#202738] border border-[#60a5fa] text-center">
                  <span className="text-xs text-[#93c5fd] block font-semibold">
                    {isEn ? 'Total Silver Minas' : 'סה״כ מנים כסף'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#e2e8f0] font-mono mt-1 block">
                    {NEHEMIAH_7_CONTRIBUTIONS_TOTALS.totalSilverMinas.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#94a3b8] mt-0.5 block">
                    {isEn ? '~2.1 tons silver' : 'כ-2.1 טונות כסף'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#2e1526] border border-[#ec4899] text-center">
                  <span className="text-xs text-[#f472b6] block font-semibold">
                    {isEn ? 'Priestly Garments' : 'כותנות כהנים'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#f9a8d4] font-mono mt-1 block">
                    {NEHEMIAH_7_CONTRIBUTIONS_TOTALS.totalPriestlyGarments.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#d4b0c6] mt-0.5 block">
                    {isEn ? 'Sacred tunics' : 'בגדי קודש ושרת'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#132c25] border border-[#10b981] text-center">
                  <span className="text-xs text-[#6ee7b7] block font-semibold">
                    {isEn ? 'Sacred Basins' : 'מזרקות קודש'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#a7f3d0] font-mono mt-1 block">
                    {NEHEMIAH_7_CONTRIBUTIONS_TOTALS.totalBasins.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#99c9b5] mt-0.5 block">
                    {isEn ? 'For temple altar service' : 'לעבודת המקדש'}
                  </span>
                </div>
              </div>

              {/* Detailed Breakdown by Donor Groups */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[#e6b976] uppercase tracking-wider">
                  {isEn ? 'Donation Portions (Nehemiah 7:70–72)' : 'פירוט התרומות לאוצר המלאכה (נחמיה ז׳, ע׳–ע״ב)'}
                </h4>

                <div className="space-y-3">
                  {NEHEMIAH_7_CONTRIBUTIONS.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-xl bg-[#231810] border border-[#543b21] hover:border-[#a37943] transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 pb-2 border-b border-[#3b2716]">
                        <div>
                          <span className="text-[11px] text-[#9c8469] font-mono">
                            {isEn ? `Nehemiah ${item.verses}` : `נחמיה ${item.verses}`}
                          </span>
                          <h5 className={`text-base font-bold text-[#faeada] ${isEn ? 'font-serif' : 'font-serif-hebrew'}`}>
                            {isEn ? item.donorEn : item.donorHe}
                          </h5>
                        </div>

                        <div className="flex items-center gap-3 flex-wrap text-xs">
                          <span className="px-2.5 py-1 rounded bg-[#3d2b18] text-[#fbbf24] font-mono font-bold border border-[#694821]">
                            🪙 {item.goldDrachmas.toLocaleString()} {isEn ? 'Gold Drachmas' : 'דרכמוני זהב'}
                          </span>

                          {item.silverMinas && (
                            <span className="px-2.5 py-1 rounded bg-[#1e293b] text-[#cbd5e1] font-mono font-bold border border-[#334155]">
                              🥈 {item.silverMinas.toLocaleString()} {isEn ? 'Silver Minas' : 'מנה כסף'}
                            </span>
                          )}

                          {item.priestlyGarments && (
                            <span className="px-2.5 py-1 rounded bg-[#3b123b] text-[#f472b6] font-mono font-bold border border-[#581c58]">
                              👘 {item.priestlyGarments} {isEn ? 'Garments' : 'כותנות'}
                            </span>
                          )}

                          {item.basins && (
                            <span className="px-2.5 py-1 rounded bg-[#064e3b] text-[#6ee7b7] font-mono font-bold border border-[#065f46]">
                              🥣 {item.basins} {isEn ? 'Basins' : 'מזרקות'}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[#b89f81] leading-relaxed">
                        {isEn ? item.notesEn : item.notesHe}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Historical Context Callout */}
              <div className="p-4 rounded-xl bg-[#261d15] border border-[#78532b] text-xs text-[#c4ad91] leading-relaxed">
                <span className="font-bold text-[#fce4ba] block mb-1">
                  {isEn ? 'Historical & Monetary Significance:' : 'המשמעות הכלכלית וההיסטורית:'}
                </span>
                {isEn 
                  ? 'A drachma was a Persian gold daric weighing ~8.4 grams with the stamped image of the Great King. Nehemiah led by personal philanthropic example, providing the necessary funds for temple rituals, wall maintenance, and equipping the priestly courses before the seventh month assembly.'
                  : 'דרכמון (דריק פרסי) שקל כ-8.4 גרם זהב טהור עם דמות המלך הפרסי. נחמיה שימש דוגמה אישית עילאית בתרומתו האישית, ואיפשר רכש כלים, כותנות לקראת התייצבות הכהנים, ותחזוקת שערי ירושלים לקראת מעמד קריאת התורה בראש השנה בחודש השביעי (פרק ח׳).'}
              </div>
            </div>
          )}

          {/* TAB 5: SCRIPTURE TEXT VERSES 1–73 */}
          {activeTab === 'scripture' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Verse Search Bar */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#241a12] border border-[#543b22]">
                <BookOpen className="w-5 h-5 text-[#f472b6] shrink-0" />
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#8a7157] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={verseSearch}
                    onChange={(e) => setVerseSearch(e.target.value)}
                    placeholder={isEn ? 'Search text or enter verse number (1-73)...' : 'חיפוש בטקסט או מספר פסוק (1–73)...'}
                    className="w-full pl-9 pr-3 py-1.5 bg-[#17100b] border border-[#4d361f] rounded-lg text-xs text-[#eddcc4] placeholder-[#7d674f] focus:outline-none focus:border-[#d49e4e]"
                  />
                </div>
                {verseSearch && (
                  <button 
                    onClick={() => setVerseSearch('')}
                    className="text-xs text-[#a38a70] hover:text-white px-2 py-1"
                  >
                    {isEn ? 'Clear' : 'נקה'}
                  </button>
                )}
              </div>

              {/* Verses List */}
              <div className="space-y-2.5">
                {filteredVerses.map(v => (
                  <div 
                    key={v.verseNum}
                    id={`verse-${v.verseNum}`}
                    className="p-3.5 rounded-xl bg-[#21160e] border border-[#422e1a] hover:border-[#8f6838] transition-all flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-6 h-6 rounded-full bg-[#3d2916] text-[#e8ba74] text-xs font-bold font-mono flex items-center justify-center border border-[#694825]">
                        {v.verseNum}
                      </span>
                      <span className="text-[11px] text-[#8c745a]">
                        {isEn ? `Nehemiah 7:${v.verseNum}` : `נחמיה ז׳, ${v.verseNum}`}
                      </span>
                    </div>

                    {/* Hebrew Text */}
                    <p className="text-sm font-serif-hebrew text-[#f7ecd7] leading-relaxed select-text" dir="rtl">
                      {v.he}
                    </p>

                    {/* English Translation */}
                    <p className="text-xs font-serif text-[#bda286] leading-relaxed select-text border-t border-[#332213] pt-1.5" dir="ltr">
                      {v.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="p-3 sm:px-6 bg-[#211811] border-t border-[#4d361e] flex flex-wrap items-center justify-between gap-2 text-xs text-[#a89073] shrink-0">
          <span>
            {isEn 
              ? 'Complete record based on Masoretic Text • Persian Yehud Medinata (445 BCE)' 
              : 'נוסח המסורה המלא • פחוות יהודה בתקופה הפרסית (445 לפנה״ס)'}
          </span>
          <div className="flex items-center gap-2">
            {onOpenGmail && (
              <button
                onClick={() => {
                  const subject = isEn 
                    ? 'Nehemiah 7: Security Protocols & Census Analysis' 
                    : 'נחמיה ז׳: מפקד השבים וסדרי הביטחון בירושלים';
                  const body = isEn
                    ? `Nehemiah 7 Study Summary (445 BCE):\n\n- Security: Hanani & Hananiah (Sar HaBirah / Commander of Citadel)\n- Gate Orders: Do not open gates until sun is hot\n- Census: 42,360 assembly, 7,337 servants, 245 singers\n- Contributions: 1,000 gold darics (אדרכנים), 50 basins, 530 priestly garments\n\nShared from Nehemiah's Wall - Ancient Jerusalem 445 BCE App`
                    : `תקציר נחמיה פרק ז׳ (445 לפנה״ס):\n\n- ביטחון: חנני אחי נחמיה וחנניה שר הבירה\n- פקודת השערים: לא יפתחו עד חם השמש\n- מפקד: כל הקהל כאחד 42,360, עבדים 7,337, משוררים 245\n- אוצר: 1,000 אדרכוני זהב, 50 מזרקות, 530 כתנות כהנים\n\nשותף מתוך אפליקציית חומת נחמיה - שחזור ירושלים הקדומה 445 לפנה״ס`;

                  onClose();
                  onOpenGmail({ subject, bodyText: body });
                }}
                className="px-3 py-1.5 rounded-lg bg-[#381c15] hover:bg-[#4d251c] text-[#fca5a5] font-semibold flex items-center gap-1.5 border border-[#dc2626]/60 transition-colors"
                title={isEn ? "Share via Gmail" : "שלח תקציר מחקר זה ב-Gmail"}
              >
                <Mail className="w-3.5 h-3.5 text-[#ef4444]" />
                <span>{isEn ? 'Email Notes' : 'שלח ב-Gmail'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-[#3d2b1a] hover:bg-[#523a23] text-[#fcd38d] font-semibold transition-colors"
            >
              {isEn ? 'Close Window' : 'סגור חלון'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
