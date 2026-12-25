import React, { useRef, useEffect } from 'react';
import { BUILDER_CARDS } from '../data/jerusalemData';
import { BuilderCard } from '../types';
import { Sparkles, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BuilderCardsPanelProps {
  activeCardId: number | null;
  onSelectCard: (card: BuilderCard) => void;
  selectedCategory: string | null;
  isOpen: boolean;
  onToggleOpen: () => void;
  onOpenNehemiah7?: (tab?: 'security' | 'census' | 'stats' | 'treasury' | 'scripture') => void;
}

export const BuilderCardsPanel: React.FC<BuilderCardsPanelProps> = ({
  activeCardId,
  onSelectCard,
  selectedCategory,
  isOpen,
  onToggleOpen,
  onOpenNehemiah7
}) => {
  const { isEn } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to active card
  useEffect(() => {
    if (activeCardRef.current && scrollRef.current) {
      activeCardRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }, [activeCardId]);

  const filteredCards = selectedCategory
    ? BUILDER_CARDS.filter(c => c.category === selectedCategory)
    : BUILDER_CARDS;

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-20 transition-transform duration-300 ${
        isOpen ? 'translate-y-0' : 'translate-y-[calc(100%-2.5rem)]'
      }`}
      dir={isEn ? 'ltr' : 'rtl'}
    >
      {/* Pull tab / bar */}
      <div className="flex justify-center">
        <button
          id="toggle-builder-cards-button"
          onClick={onToggleOpen}
          className="px-3 sm:px-5 py-2 sm:py-1.5 rounded-t-xl bg-[#f5ede0] text-[#4a341e] text-xs font-bold border-t border-x border-[#cdbeaa] shadow-md flex items-center gap-2 hover:bg-[#ece0cf] active:scale-98 transition-all min-h-[40px]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#b45309]" />
          <span className="truncate max-w-[200px] sm:max-w-none">
            {isEn 
              ? `Builder Cards • Nehemiah 3 (${filteredCards.length})`
              : `כרטיסי הבונים • נחמיה ג׳ (${filteredCards.length})`}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#e6d6c0] text-[#332214] font-medium">
            {isOpen ? (isEn ? 'Collapse ▼' : 'מזער ✕') : (isEn ? 'Expand ▲' : 'הרחב ▲')}
          </span>
        </button>
      </div>

      {/* Parchment Cards Strip */}
      <div className="bg-[#faf6ee]/95 backdrop-blur-md border-t border-[#ded1be] px-2 sm:px-4 py-2.5 sm:py-3 shadow-2xl">
        <div className="max-w-7xl mx-auto relative flex items-center">
          {/* Scroll arrow left */}
          <button
            onClick={scrollLeft}
            className="hidden sm:flex absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#f0e6d6] border border-[#cbbb9e] text-[#4a341e] items-center justify-center shadow-md hover:bg-[#e4d6c2] transition-colors"
            title={isEn ? "Scroll left" : "גלול שמאלה"}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards container */}
          <div 
            ref={scrollRef}
            className="flex items-stretch gap-2.5 sm:gap-3 overflow-x-auto py-1 px-2 sm:px-8 scroll-smooth no-scrollbar touch-pan-x"
            style={{ scrollbarWidth: 'none' }}
          >
            {filteredCards.map((card) => {
              const isActive = activeCardId === card.id;
              const is1000Cubits = card.id === 6;

              return (
                <div
                  key={card.id}
                  ref={isActive ? activeCardRef : null}
                  onClick={() => onSelectCard(card)}
                  className={`w-64 sm:w-72 md:w-80 shrink-0 rounded-xl p-3 sm:p-3.5 cursor-pointer transition-all border flex flex-col justify-between ${
                    isEn ? 'text-left' : 'text-right'
                  } ${
                    isActive
                      ? is1000Cubits
                        ? 'bg-gradient-to-br from-[#ffedd5] to-[#fed7aa] border-[#ea580c] ring-2 ring-[#ea580c] shadow-xl scale-[1.02]'
                        : 'bg-gradient-to-br from-[#fefae0] to-[#faedcd] border-[#b45309] ring-2 ring-[#d97706] shadow-xl scale-[1.02]'
                      : is1000Cubits
                      ? 'bg-[#fff7ed] hover:bg-[#ffedd5] border-[#fdba74]'
                      : 'parchment-card hover:bg-[#faf4e6] border-[#d4c5a9]'
                  }`}
                >
                  <div>
                    {/* Top row: Section Number & Badge */}
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-xs font-black ${
                        isEn ? 'font-serif' : 'font-serif-hebrew'
                      } ${
                        is1000Cubits ? 'text-[#c2410c]' : 'text-[#78350f]'
                      }`}>
                        {isEn ? card.sectionTitleEn : card.sectionTitleHe}
                      </span>
                      
                      {is1000Cubits ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ea580c] text-white">
                          {isEn ? '1,000 Cubits' : 'מודגש בכתום'}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#e9dcbe] text-[#523d24] font-medium">
                          {isEn 
                            ? (card.settlementOriginEn ? `${card.settlementOriginEn} Dist.` : 'Nehemiah 3')
                            : (card.settlementOrigin ? `פלך ${card.settlementOrigin}` : 'נחמיה ג׳')}
                        </span>
                      )}
                    </div>

                    {/* Builders Name */}
                    <div className="font-bold text-xs text-[#2b1f13] mb-1 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#9a6735] shrink-0" />
                      <span className="line-clamp-1">{isEn ? card.buildersEn : card.buildersHe}</span>
                    </div>

                    {/* Action */}
                    <p className="text-[11px] text-[#483726] leading-snug mb-2 line-clamp-2">
                      {isEn ? card.actionEn : card.actionHe}
                    </p>
                  </div>

                  {/* Bottom: Biblical Reference & Feature Tags */}
                  <div className="pt-2 border-t border-[#e2d4bc] text-[10.5px]">
                    <div className="flex items-center justify-between text-[#684c2f]">
                      <span className="italic truncate text-[10px] max-w-[160px]">
                        {isEn 
                          ? card.biblicalRefEn.split(':')[0] 
                          : card.biblicalRef.split(':')[0]}
                      </span>
                      <span className="flex items-center gap-1 text-[#a26829] font-medium hover:underline text-[10.5px] shrink-0">
                        <MapPin className="w-3 h-3" />
                        {isEn ? 'Show on Wall' : 'הצג בחומה'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Special Nehemiah 7 Card */}
            {onOpenNehemiah7 && (
              <div
                onClick={() => onOpenNehemiah7('security')}
                className={`w-72 sm:w-80 shrink-0 rounded-xl p-3.5 cursor-pointer transition-all border flex flex-col justify-between bg-gradient-to-br from-[#fef9c3] to-[#fef08a] hover:from-[#fef08a] hover:to-[#fde047] border-[#d97706] ring-1 ring-[#d97706]/40 shadow-md ${
                  isEn ? 'text-left' : 'text-right'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#b45309] text-[#fffbeb]">
                      {isEn ? 'Nehemiah 7 Finale' : 'נחמיה פרק ז׳ • ביצור ומפקד'}
                    </span>
                    <span className="text-[10px] text-[#92400e] font-mono font-bold">
                      {isEn ? 'Neh. 7:1–73' : 'פס׳ א׳–ע״ג'}
                    </span>
                  </div>

                  <h4 className={`text-sm font-bold text-[#78350f] ${isEn ? 'font-serif' : 'font-serif-hebrew'} line-clamp-1`}>
                    {isEn ? 'The Fortified City & The Great Census' : 'נעילת השערים, חנניה שר הבירה ומפקד היחש'}
                  </h4>

                  <div className="text-[11px] font-semibold text-[#92400e] mt-1">
                    {isEn ? 'Hanani, Hananiah, Gatekeepers & 42,360 Returnees' : 'חנני, חנניה שר הבירה, שוערי השערים ו-42,360 עולים'}
                  </div>

                  <p className="text-[11px] text-[#713f12] mt-1 line-clamp-2 leading-relaxed">
                    {isEn 
                      ? 'Doors installed, gatekeepers stationed until midday sun, full genealogy records, 8,136 beasts, and 41,000 gold drachmas in temple offerings.'
                      : 'הדלתות הועמדו, השערים ננעלו עד חום השמש, נפקדו כל 42,360 העולים, 8,136 ראשי בהמה, ו-41,000 דרכמוני זהב לאוצר המלאכה.'}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#fde047] text-[10.5px]">
                  <div className="flex items-center justify-between text-[#854d0e]">
                    <span className="italic text-[10px] font-medium">
                      {isEn ? 'Neh. 7:1–73' : 'נחמיה ז׳, א׳–ע״ג'}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-[#92400e] hover:underline text-[10.5px]">
                      <Sparkles className="w-3 h-3 text-[#b45309]" />
                      {isEn ? 'Open Chapter 7 ➜' : 'פתח פרק ז׳ ➜'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Scroll arrow right */}
          <button
            onClick={scrollRight}
            className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#f0e6d6] border border-[#cbbb9e] text-[#4a341e] flex items-center justify-center shadow-md hover:bg-[#e4d6c2] transition-colors"
            title={isEn ? "Scroll right" : "גלול ימינה"}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
