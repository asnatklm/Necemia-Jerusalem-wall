import React, { useState } from 'react';
import { LEGEND_CATEGORIES, HOSTILE_GROUPS } from '../data/jerusalemData';
import { ShieldAlert, BookOpen, ChevronLeft, ChevronRight, HelpCircle, Info, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SideLegendPanelProps {
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  onSelectLandmarkById?: (id: string) => void;
}

export const SideLegendPanel: React.FC<SideLegendPanelProps> = ({
  selectedCategory,
  setSelectedCategory
}) => {
  const { isEn } = useLanguage();
  // Automatically collapse on mobile & tablet by default so the map is unobstructed
  const [isCollapsed, setIsCollapsed] = useState(() => 
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [activeTab, setActiveTab] = useState<'symbols' | 'builders' | 'security'>('symbols');

  if (isCollapsed) {
    return (
      <div className={`absolute top-3 sm:top-4 ${isEn ? 'right-3 sm:right-5' : 'right-3 sm:right-5'} z-20`}>
        <button
          onClick={() => setIsCollapsed(false)}
          className="flex items-center gap-2 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#faf5ec]/95 backdrop-blur-md text-[#332214] border border-[#d6c7b2] shadow-lg hover:bg-[#f0e8dc] active:scale-95 transition-all text-xs font-bold"
          title={isEn ? "Open Map Legend & Guide" : "פתח מקרא ומפתח"}
        >
          <BookOpen className="w-4 h-4 text-[#b45309]" />
          <span>{isEn ? 'Map Legend' : 'מקרא ומפתח'}</span>
          {isEn ? <ChevronRight className="w-4 h-4 text-[#854d0e]" /> : <ChevronLeft className="w-4 h-4 text-[#854d0e]" />}
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Mobile dimming backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-xs z-30 md:hidden animate-fade-in"
        onClick={() => setIsCollapsed(true)}
      />

      <aside 
        className={`fixed md:absolute top-2 sm:top-4 ${isEn ? 'right-2 sm:right-4' : 'right-2 sm:right-4'} bottom-16 md:bottom-4 w-[calc(100vw-1rem)] sm:w-88 md:w-92 z-40 flex flex-col parchment-card rounded-2xl border border-[#d4c3ab] shadow-2xl overflow-hidden text-[#312519] transition-all`}
        dir={isEn ? 'ltr' : 'rtl'}
      >
        {/* Header with Title and Collapse button */}
        <div className="bg-gradient-to-r from-[#fbf5eb] to-[#f3e8d7] text-[#332214] px-4 py-3 border-b border-[#ded0bd] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#b45309]" />
            <h2 className="text-sm font-bold font-serif tracking-wide text-[#332214]">
              {isEn ? 'Map Legend & Builder Guilds' : 'מקרא, סמלים וקבוצות הבונים'}
            </h2>
          </div>
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1.5 rounded-lg hover:bg-[#e8dbca] active:bg-[#ded0bd] text-[#786149] transition-colors"
            title={isEn ? "Minimize Legend" : "מזער מקרא"}
            aria-label={isEn ? "Close legend" : "סגור מקרא"}
          >
            {isEn ? <ChevronRight className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

      {/* Tabs */}
      <div className="flex border-b border-[#cbbb9e] bg-[#ede1cb] text-xs font-semibold shrink-0">
        <button
          onClick={() => setActiveTab('symbols')}
          className={`flex-1 py-2 text-center transition-colors border-r border-[#cbbb9e] ${
            activeTab === 'symbols'
              ? 'bg-[#fbf7ee] text-[#5e3814] border-b-2 border-b-[#a66a2a]'
              : 'text-[#6e5d4a] hover:bg-[#e4d6be]'
          }`}
        >
          {isEn ? 'Symbols' : 'מערכת הסמלים'}
        </button>
        <button
          onClick={() => setActiveTab('builders')}
          className={`flex-1 py-2 text-center transition-colors border-r border-[#cbbb9e] ${
            activeTab === 'builders'
              ? 'bg-[#fbf7ee] text-[#5e3814] border-b-2 border-b-[#a66a2a]'
              : 'text-[#6e5d4a] hover:bg-[#e4d6be]'
          }`}
        >
          {isEn ? 'Builders' : 'סיעת הבונים'}
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`flex-1 py-2 text-center transition-colors ${
            activeTab === 'security'
              ? 'bg-[#fbf7ee] text-[#8b1e1e] border-b-2 border-b-[#b91c1c]'
              : 'text-[#6e5d4a] hover:bg-[#e4d6be]'
          }`}
        >
          {isEn ? 'Security (Neh. 4)' : 'ביטחון (נחמיה ד׳)'}
        </button>
      </div>

      {/* Content area with smooth scroll */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs">
        
        {/* TAB 1: VISUAL SYMBOL SYSTEM */}
        {activeTab === 'symbols' && (
          <div className="space-y-3.5">
            <div>
              <h3 className="text-xs font-bold text-[#623c16] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#b07d38]" />
                {isEn ? 'Visual Iconography Key' : 'מערכת הסימולים החזותיים'}
              </h3>
              <div className="space-y-2 bg-[#f4ebd9]/80 p-2.5 rounded-lg border border-[#d3c2a3]">
                {/* Red diamond = Gate */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <div className="w-3.5 h-3.5 bg-[#dc2626] rotate-45 border border-[#7f1d1d] shadow-sm" />
                  </div>
                  <div>
                    <span className="font-bold text-[#8b1e1e]">{isEn ? 'Red Diamond:' : 'רומבוס אדום:'}</span>{' '}
                    <span>{isEn ? 'City Wall Gate (Sheep Gate, Fish Gate, Valley Gate, etc.)' : 'שער בחומה (שער הצאן, שער הדגים, שער הגיא ועוד)'}</span>
                  </div>
                </div>

                {/* Yellow triangle = Tower */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <div 
                      className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[13px] border-b-[#eab308] drop-shadow-sm" 
                    />
                  </div>
                  <div>
                    <span className="font-bold text-[#854d0e]">{isEn ? 'Yellow Triangle:' : 'משולש צהוב:'}</span>{' '}
                    <span>{isEn ? 'Watchtower & Fortification (Tower of Hundred, Hananel, Ovens)' : 'מגדל שמירה וביצור (מגדל המאה, חננאל, התנורים)'}</span>
                  </div>
                </div>

                {/* Blue circle = Water source / Pool */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#2563eb] border border-[#1e40af] shadow-sm" />
                  </div>
                  <div>
                    <span className="font-bold text-[#1d4ed8]">{isEn ? 'Blue Circle:' : 'עיגול כחול:'}</span>{' '}
                    <span>{isEn ? 'Spring or Water Pool (Gihon Spring, Pool of Shelah/Siloam)' : 'מקור מים / בריכה (הגיחון, בריכת שלח/השילוח)'}</span>
                  </div>
                </div>

                {/* Green pentagon = Garden */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 fill-[#16a34a] stroke-[#14532d]" viewBox="0 0 24 24">
                      <polygon points="12,2 22,9.5 18,21 6,21 2,9.5" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-bold text-[#15803d]">{isEn ? 'Green Pentagon:' : 'מחומש ירוק:'}</span>{' '}
                    <span>{isEn ? "King's Garden / Royal Irrigated Orchard" : 'גן המלך / בוסתן שלחין פורה'}</span>
                  </div>
                </div>

                {/* Purple hexagon = Royal site */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 fill-[#9333ea] stroke-[#581c87]" viewBox="0 0 24 24">
                      <polygon points="12,2 21,7.2 21,17.8 12,23 3,17.8 3,7.2" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-bold text-[#7e22ce]">{isEn ? 'Purple Hexagon:' : 'משושה סגול:'}</span>{' '}
                    <span>{isEn ? 'Royal Site in City of David (Tombs of David, House of the Mighty)' : 'אתר מלכותי בעיר דוד (קברי דוד, בית הגיבורים)'}</span>
                  </div>
                </div>

                {/* Brown thick line = Wall */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <div className="w-4 h-1.5 bg-[#6d4c2b] rounded-sm shadow-sm" />
                  </div>
                  <div>
                    <span className="font-bold text-[#57391a]">{isEn ? 'Thick Brown Line:' : 'קו חום עבה:'}</span>{' '}
                    <span>{isEn ? "Nehemiah's Reconstructed Wall Route" : 'חומת נחמיה המשוחזרת (תוואי החומה)'}</span>
                  </div>
                </div>

                {/* Orange thick line = 1,000 cubit section */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <div className="w-4 h-2 bg-[#ea580c] rounded-sm shadow-sm border border-[#9a3412]" />
                  </div>
                  <div>
                    <span className="font-bold text-[#c2410c]">{isEn ? 'Thick Orange Line:' : 'קו כתום עבה:'}</span>{' '}
                    <span>{isEn ? '"1,000 Cubits" from Valley Gate to Dung Gate' : 'קטע ״אלף אמה״ משער הגיא אל שער האשפות'}</span>
                  </div>
                </div>

                {/* Dashed purple rectangle = Disputed */}
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <div className="w-4 h-3 rounded-sm border-2 border-dashed border-[#9333ea] bg-[#f3e8ff]/50" />
                  </div>
                  <div>
                    <span className="font-bold text-[#6b21a8]">{isEn ? 'Dashed Purple Box:' : 'מלבן מקווקו סגול:'}</span>{' '}
                    <span>{isEn ? 'Scholarly Disputed Wall Extent (Western Hill)' : 'מיקום שנוי במחלוקת מחקרית (הגבעה המערבית)'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ancient Topography Key */}
            <div className="border-t border-[#d4c5a9] pt-3">
              <h3 className="text-xs font-bold text-[#623c16] mb-1.5">
                {isEn ? 'Ancient Topography (445 BCE)' : 'טופוגרפיה קדומה (445 לפנה״ס)'}
              </h3>
              <p className="text-[11px] text-[#5a4834] leading-relaxed mb-2">
                {isEn 
                  ? 'Do not confuse with Ottoman or Medieval walls. In the Persian period, the city contracted strictly to the ancient historic eastern ridge:'
                  : "אין להשוות לחומות העות'מאניות או למבנה ימי הביניים. העיר הצטמצמה לאחר חורבן בית ראשון אל הרכסים ההיסטוריים:"}
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                <div className="p-1.5 rounded bg-[#e8ddf0] border border-[#cbbed6]">
                  <span className="font-bold text-[#581c87]">{isEn ? 'Temple Mount' : 'הר הבית'}</span>
                  <p className="text-[10px] text-[#4a3559]">{isEn ? 'Light purple, elevated in NE' : 'סגול בהיר, מוגבה בצפון-מזרח'}</p>
                </div>
                <div className="p-1.5 rounded bg-[#e7c88d]/50 border border-[#cbb075]">
                  <span className="font-bold text-[#785419]">{isEn ? 'City of David & Ophel' : 'עיר דוד והעופל'}</span>
                  <p className="text-[10px] text-[#63491e]">{isEn ? 'Narrow ochre ridge southward' : 'שלוחת אוכר צרה דרומה'}</p>
                </div>
                <div className="p-1.5 rounded bg-[#dfd3bd] border border-[#c4b69c]">
                  <span className="font-bold text-[#453727]">{isEn ? 'Kidron Valley' : 'נחל קדרון'}</span>
                  <p className="text-[10px] text-[#453727]">{isEn ? 'Deep steep gorge to the East' : 'ערוץ עמוק ותלול במזרח'}</p>
                </div>
                <div className="p-1.5 rounded bg-[#ded1ba] border border-[#c2b399]">
                  <span className="font-bold text-[#453727]">{isEn ? 'Tyropoeon & Hinnom' : 'הגיא המרכזי והינום'}</span>
                  <p className="text-[10px] text-[#453727]">{isEn ? 'Valleys bounding West & South' : 'עמקים ממערב ומדרום'}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BUILDER CATEGORIES */}
        {activeTab === 'builders' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-[#623c16]">
                {isEn ? 'Builder Guilds & Sectors (Neh. 3)' : 'קבוצות וסיעות הבונים (נחמיה ג׳)'}
              </h3>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="text-[10px] text-[#b45309] hover:underline"
                >
                  {isEn ? 'Clear Filter' : 'נקה סינון'}
                </button>
              )}
            </div>
            <p className="text-[11px] text-[#614e3b]">
              {isEn 
                ? 'Click on any guild to filter and highlight its assigned wall sections:' 
                : 'לחץ על קטגוריה כדי לסנן ולהדגיש את הקטעים שנבנו על ידה:'}
            </p>

            <div className="space-y-1.5">
              {LEGEND_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                    className={`w-full ${isEn ? 'text-left' : 'text-right'} p-2 rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-[#fbf1dc] border-[#a0662a] shadow-md ring-1 ring-[#a0662a]'
                        : 'bg-[#f4ebd9]/60 hover:bg-[#faefe0] border-[#d8caaF]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-1.5">
                        <span 
                          className="w-2.5 h-2.5 rounded-full shrink-0" 
                          style={{ backgroundColor: cat.color }} 
                        />
                        <span className="font-bold text-[#3d2712] text-xs">
                          {isEn ? cat.nameEn : cat.nameHe}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#e7d8bf] text-[#4d3a24]">
                        {cat.count} {isEn ? 'sections' : 'קטעים'}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-[#544330] line-clamp-2 leading-tight">
                      {isEn ? cat.descEn : cat.descHe}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: NEHEMIAH 4 SECURITY & HOSTILE GROUPS */}
        {activeTab === 'security' && (
          <div className="space-y-3">
            <div className="p-2.5 rounded-lg bg-[#fae8e8] border border-[#f87171]/40 text-[#7f1d1d]">
              <div className="flex items-center gap-1.5 font-bold mb-1">
                <ShieldAlert className="w-4 h-4 text-[#dc2626]" />
                <span>{isEn ? 'Defense & Armament Strategy (Neh. 4)' : 'מערך הביטחון והחימוש (נחמיה פרק ד׳)'}</span>
              </div>
              <p className="text-[11px] text-[#991b1b] leading-relaxed italic">
                {isEn 
                  ? '"Every one with one of his hands wrought in the work, and with the other hand held a weapon... And he that sounded the trumpet was by me."'
                  : '״הַבּוֹנִים אִישׁ חַרְבּוֹ אֲסוּרִים עַל מָתְנָיו וּבוֹנִים, וְהַתּוֹקֵעַ בַּשּׁוֹפָר אֶצְלִי... בְּיָדוֹ הָאַחַת עֹשֶׂה בַמְּלָאכָה וְאַחַת מַחֲזֶקֶת הַשָּׁלַח״'}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold text-[#623c16] mb-1.5">
                {isEn ? 'Tactical Defense Elements:' : 'אלמנטים במערך ההגנה:'}
              </h3>
              <ul className="space-y-1 text-[11px] text-[#4d3a24] list-disc list-inside bg-[#f4ebd9]/60 p-2 rounded border border-[#d8caaf]">
                {isEn ? (
                  <>
                    <li><strong className="text-[#854d0e]">Armed Builders:</strong> Trowel in one hand, spear/sword ready in the other.</li>
                    <li><strong className="text-[#854d0e]">Tower Sentinels:</strong> 24/7 vigil atop Hananel, Hundred, & Ovens towers.</li>
                    <li><strong className="text-[#854d0e]">Family Guard Units:</strong> Clans stationed armed opposite their own homes.</li>
                    <li><strong className="text-[#854d0e]">Shofar Watchman:</strong> Beside Nehemiah to sound instant alarm for reinforcements.</li>
                  </>
                ) : (
                  <>
                    <li><strong className="text-[#854d0e]">בנאים חמושים:</strong> מחזיקים כלי בנייה ביד אחת ושלח/רומח ביד השנייה.</li>
                    <li><strong className="text-[#854d0e]">שומרים על המגדלים:</strong> תצפית רצופה ממגדלי חננאל, המאה והתנורים.</li>
                    <li><strong className="text-[#854d0e]">משפחות שומרות:</strong> גברים, נשים ובני נוער חמושים בחרבות מול בתיהם.</li>
                    <li><strong className="text-[#854d0e]">התוקע בשופר:</strong> סמוך לנחמיה להזעקת תגבורת מיידית לנקודת הפרצה.</li>
                  </>
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-[#991b1b] mb-1.5 flex items-center gap-1">
                <span>{isEn ? 'Hostile Regional Threats Surrounding the Wall:' : 'איומי האויבים סביב החומה:'}</span>
              </h3>
              <div className="space-y-1.5">
                {HOSTILE_GROUPS.map((enemy) => (
                  <div key={enemy.id} className="p-2 rounded bg-[#fff0f0] border border-[#fca5a5] text-[11px]">
                    <div className="flex items-center justify-between font-bold text-[#b91c1c]">
                      <span>{isEn ? enemy.leaderEn : enemy.leaderHe}</span>
                      <span className="text-[10px] text-[#7f1d1d] font-normal">({isEn ? enemy.directionEn : enemy.directionHe})</span>
                    </div>
                    <p className="text-[10.5px] text-[#552525] mt-0.5">
                      {isEn ? enemy.threatDescriptionEn : enemy.threatDescriptionHe}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer Quote */}
      <div className="bg-[#ede1cb] px-3 py-2 border-t border-[#cbbb9e] text-[10px] text-[#63513e] text-center shrink-0">
        {isEn 
          ? 'Nehemiah 4:15: "We returned all of us to the wall, every one unto his work."' 
          : 'נחמיה ד׳, ט״ו: ״וַנָּשָׁב כֻּלָּנוּ אֶל הַחוֹמָה אִישׁ אֶל מְלַאכְתּוֹ״'}
      </div>
    </aside>
    </>
  );
};
