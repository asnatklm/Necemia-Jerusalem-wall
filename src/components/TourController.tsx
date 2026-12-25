import React from 'react';
import { BUILDER_CARDS } from '../data/jerusalemData';
import { BuilderCard } from '../types';
import { ChevronLeft, ChevronRight, X, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TourControllerProps {
  currentStep: number;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
  onSelectStep: (step: number) => void;
}

export const TourController: React.FC<TourControllerProps> = ({
  currentStep,
  onNext,
  onPrev,
  onClose,
  onSelectStep
}) => {
  const { isEn } = useLanguage();
  const currentCard = BUILDER_CARDS.find(c => c.id === currentStep) || BUILDER_CARDS[0];

  return (
    <div 
      className={`absolute top-16 sm:top-20 ${isEn ? 'right-2 sm:right-4' : 'left-2 sm:left-4'} z-30 w-[calc(100vw-1rem)] sm:w-96 max-w-sm parchment-card rounded-2xl border-2 border-[#a4845e] shadow-2xl p-3.5 text-[#312519]`}
      dir={isEn ? 'ltr' : 'rtl'}
    >
      <div className="flex items-center justify-between border-b border-[#d8caaf] pb-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#d97706]" />
          <span className="font-bold text-xs font-serif text-[#6b3e15]">
            {isEn 
              ? `Nehemiah's Wall Tour • Section ${currentStep} of 15`
              : `סיור לאורך חומת נחמיה • קטע ${currentStep} מתוך 15`}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-[#e4d6bf] active:bg-[#d8caaf] text-[#6b5640] transition-colors"
          title={isEn ? "End Tour" : "סיום סיור"}
          aria-label={isEn ? "Close tour" : "סגור סיור"}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#e2d4bc] h-1.5 rounded-full overflow-hidden mb-3">
        <div 
          className="bg-[#d97706] h-full transition-all duration-300 rounded-full"
          style={{ width: `${(currentStep / 15) * 100}%` }}
        />
      </div>

      {/* Current Step Content */}
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-sm font-serif text-[#2b1e13]">
            {isEn ? currentCard.sectionTitleEn : currentCard.sectionTitleHe}
          </h4>
          {currentCard.id === 6 && (
            <span className="px-1.5 py-0.5 text-[10px] rounded bg-[#ea580c] text-white font-bold">
              {isEn ? '1,000 Cubits' : '1,000 אמה'}
            </span>
          )}
        </div>
        <div className="text-xs text-[#5e4121] font-semibold">
          {isEn ? `Builder: ${currentCard.buildersEn}` : `בונה: ${currentCard.buildersHe}`}
        </div>
        <p className="text-[11px] text-[#423120] line-clamp-2 leading-tight">
          {isEn ? currentCard.actionEn : currentCard.actionHe}
        </p>
      </div>

      {/* Stepper Controls */}
      <div className="flex items-center justify-between pt-2 border-t border-[#d8caaf]">
        <button
          onClick={onPrev}
          disabled={currentStep === 1}
          className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-medium border transition-colors ${
            currentStep === 1
              ? 'opacity-40 cursor-not-allowed bg-[#ede3ce] border-[#d8caaf] text-[#887460]'
              : 'bg-[#f4ebd9] hover:bg-[#ede0c9] border-[#bba482] text-[#4d3721]'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{isEn ? 'Previous' : 'הקודם'}</span>
        </button>

        <span className="text-[11px] font-mono text-[#786149]">
          {currentStep} / 15
        </span>

        <button
          onClick={onNext}
          disabled={currentStep === 15}
          className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-medium border transition-colors ${
            currentStep === 15
              ? 'opacity-40 cursor-not-allowed bg-[#ede3ce] border-[#d8caaf] text-[#887460]'
              : 'bg-[#b45309] hover:bg-[#92400e] text-white border-[#78350f]'
          }`}
        >
          <span>{isEn ? 'Next' : 'הבא'}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
