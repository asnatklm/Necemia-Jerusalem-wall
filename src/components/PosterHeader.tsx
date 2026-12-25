import React from 'react';
import { Eye, Layers, ShieldAlert, Sparkles, ZoomIn, ZoomOut, RotateCcw, Maximize2, Minimize2, Compass, BookOpen, Languages, ShieldCheck, Users, Scroll, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PosterHeaderProps {
  showTopography: boolean;
  setShowTopography: (val: boolean | ((prev: boolean) => boolean)) => void;
  showWalls: boolean;
  setShowWalls: (val: boolean | ((prev: boolean) => boolean)) => void;
  showSymbols: boolean;
  setShowSymbols: (val: boolean | ((prev: boolean) => boolean)) => void;
  showSecurity: boolean;
  setShowSecurity: (val: boolean | ((prev: boolean) => boolean)) => void;
  showDisputed: boolean;
  setShowDisputed: (val: boolean | ((prev: boolean) => boolean)) => void;
  showBuilderCards: boolean;
  setShowBuilderCards: (val: boolean | ((prev: boolean) => boolean)) => void;
  isFullscreenPoster: boolean;
  setIsFullscreenPoster: (val: boolean | ((prev: boolean) => boolean)) => void;
  zoom: number;
  handleZoomIn: () => void;
  handleZoomOut: () => void;
  handleResetView: () => void;
  activeCardIndex: number | null;
  onStartTour: () => void;
  onOpenNehemiah7: (tab?: 'security' | 'census' | 'stats' | 'treasury' | 'scripture') => void;
  onOpenTextualComparison: (chapter?: 3 | 4 | 7 | 'all') => void;
  onOpenGmail: (template?: { subject: string; bodyText: string }) => void;
}

export const PosterHeader: React.FC<PosterHeaderProps> = ({
  showTopography,
  setShowTopography,
  showWalls,
  setShowWalls,
  showSymbols,
  setShowSymbols,
  showSecurity,
  setShowSecurity,
  showDisputed,
  setShowDisputed,
  showBuilderCards,
  setShowBuilderCards,
  isFullscreenPoster,
  setIsFullscreenPoster,
  zoom,
  handleZoomIn,
  handleZoomOut,
  handleResetView,
  onStartTour,
  onOpenNehemiah7,
  onOpenTextualComparison,
  onOpenGmail
}) => {
  const { isEn, toggleLanguage, language } = useLanguage();

  return (
    <header className="relative z-30 border-b border-[#dfd2be] bg-[#faf6ee]/95 backdrop-blur-md text-[#2b1f14] shadow-md">
      {/* Top Banner / Academic Title */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
        
        {/* Title and Period Identification */}
        <div className={`flex items-center gap-3 sm:gap-4 w-full md:w-auto ${isEn ? 'text-left' : 'text-right'}`}>
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg bg-[#f0e4d2] border border-[#ccb89e] flex items-center justify-center text-[#854d0e] shadow-inner shrink-0">
            <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span className="px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded bg-[#f3e5d0] text-[#78350f] border border-[#ccb89e]">
                {isEn ? '445 BCE • Yehud Medinata (Persian Judah)' : '445 לפנה״ס • פחוות יהודה'}
              </span>
              <span className="text-[10px] sm:text-xs text-[#7d674f] hidden md:inline">
                {isEn 
                  ? 'Return to Zion • Reign of Artaxerxes I' 
                  : 'תקופת שיבת ציון • ימי שלטון ארתחשסתא הראשון'}
              </span>
            </div>
            <h1 className={`text-base sm:text-xl lg:text-2xl xl:text-3xl font-bold ${isEn ? 'font-serif' : 'font-serif-hebrew'} text-[#26170c] tracking-wide mt-0.5 truncate sm:overflow-visible sm:whitespace-normal`}>
              {isEn ? "Jerusalem's Wall in the Days of Nehemiah" : 'חומת ירושלים בימי נחמיה'}
            </h1>
            <p className="text-[11px] sm:text-xs text-[#73593d] font-medium hidden sm:block">
              {isEn 
                ? 'Isometric 3D Archaeological & Topographical Reconstruction based on Nehemiah Chapters 3, 4 & 7' 
                : 'שחזור טופוגרפי-ארכיאולוגי תלת-ממדי איזומטרי על פי ספר נחמיה (פרקים ג׳, ד׳, ז׳)'}
            </p>
            <div className="text-[10px] sm:text-xs text-[#854d0e] font-semibold mt-0.5 flex items-center gap-1">
              <span>{isEn ? '© All rights reserved to Asnat Klaiman' : '© כל הזכויות שמורות לאסנת קליימן Asnat Klaiman'}</span>
            </div>
          </div>
        </div>

        {/* Center / Left side: Controls, Zoom, Language Toggle, Layers and Tour */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center md:justify-end w-full md:w-auto">
          {/* Language Switcher */}
          <button
            id="language-toggle-button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#f0e6d6] hover:bg-[#e4d6c2] text-[#4a341e] text-xs font-bold border border-[#c4af90] shadow-sm transition-all active:scale-95"
            title={isEn ? "החלף לעברית (Switch to Hebrew)" : "Switch to English"}
          >
            <Languages className="w-4 h-4 text-[#854d0e]" />
            <span>{isEn ? 'עברית' : 'English'}</span>
          </button>

          {/* Tour Button */}
          <button
            id="start-tour-button"
            onClick={onStartTour}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-gradient-to-r from-[#92400e] to-[#78350f] hover:from-[#a64a13] hover:to-[#8c3d11] text-[#fffbeb] text-xs font-medium border border-[#78350f] shadow-sm transition-all active:scale-95"
            title={isEn ? "Guided tour along all 15 wall construction stations" : "סיור מודרך לאורך 15 תחנות הבנייה של החומה"}
          >
            <BookOpen className="w-4 h-4 text-[#fde047]" />
            <span>{isEn ? 'Wall Tour (1–15)' : 'סיור לאורך החומה (1-15)'}</span>
          </button>

          {/* Nehemiah 7 Full Explorer Button */}
          <button
            id="nehemiah-7-header-button"
            onClick={() => onOpenNehemiah7('security')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-gradient-to-r from-[#b45309] to-[#92400e] hover:from-[#c25e14] hover:to-[#a14912] text-[#fffbeb] text-xs font-bold border border-[#92400e] shadow-sm transition-all active:scale-95"
            title={isEn ? "Nehemiah Chapter 7: City Security, The Citadel & The Great Census" : "נחמיה פרק ז׳: ביצור העיר, שר הבירה ומפקד היחש המלא"}
          >
            <ShieldCheck className="w-4 h-4 text-[#fde047]" />
            <span>{isEn ? 'Nehemiah 7: Security & Census' : 'נחמיה ז׳: ביטחון ומפקד'}</span>
          </button>

          {/* Ancient Texts Comparison Button (LXX & Peshitta) */}
          <button
            id="ancient-texts-comparison-button"
            onClick={() => onOpenTextualComparison('all')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#f0e6d6] hover:bg-[#e4d6c2] text-[#78350f] text-xs font-bold border border-[#c4af90] shadow-sm transition-all active:scale-95"
            title={isEn ? "Compare Nehemiah 3, 4, 7 with Greek Septuagint (LXX) & Syriac Peshitta" : "השוואת נוסחים לנחמיה ג׳, ד׳, ז׳: מסורה מול תרגום השבעים והפשיטתא"}
          >
            <Scroll className="w-4 h-4 text-[#b45309]" />
            <span>{isEn ? 'LXX & Peshitta Texts' : 'השוואת שבעים ופשיטתא'}</span>
          </button>

          {/* Gmail Workspace Integration Button */}
          <button
            id="gmail-header-button"
            onClick={() => onOpenGmail()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#fee2e2] hover:bg-[#fecaca] text-[#991b1b] text-xs font-bold border border-[#fca5a5] shadow-sm transition-all active:scale-95"
            title={isEn ? "Gmail Integration: Access messages, search emails, or send research notes" : "חיבור ל-Gmail: צפייה בהודעות, חיפוש ושליחת מחקרים"}
          >
            <Mail className="w-4 h-4 text-[#dc2626]" />
            <span>{isEn ? 'Gmail' : 'Gmail / דוא״ל'}</span>
          </button>

          {/* Zoom Buttons */}
          <div className="flex items-center bg-[#f2e7d7] border border-[#cebea9] rounded p-0.5 shadow-inner">
            <button
              onClick={handleZoomIn}
              className="p-1.5 hover:bg-[#e3d4c0] rounded text-[#523c26] transition-colors"
              title={isEn ? "Zoom In" : "הגדל תצוגה"}
              aria-label={isEn ? "Zoom in" : "הגדל"}
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono text-[#523c26] select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomOut}
              className="p-1.5 hover:bg-[#e3d4c0] rounded text-[#523c26] transition-colors"
              title={isEn ? "Zoom Out" : "הקטן תצוגה"}
              aria-label={isEn ? "Zoom out" : "הקטן"}
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetView}
              className="p-1.5 hover:bg-[#e3d4c0] rounded text-[#523c26] transition-colors border-r border-[#cebea9]"
              title={isEn ? "Reset View" : "איפוס מיקום"}
              aria-label={isEn ? "Reset view" : "איפוס"}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 16:9 Fullscreen Poster Toggle */}
          <button
            id="fullscreen-poster-toggle"
            onClick={() => setIsFullscreenPoster(p => !p)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-medium transition-all ${
              isFullscreenPoster
                ? 'bg-[#b45309] text-white border-[#92400e]'
                : 'bg-[#f2e7d7] hover:bg-[#e3d4c0] text-[#523c26] border-[#cebea9]'
            }`}
            title={isEn ? "Clean 16:9 Poster Mode" : "מצב פוסטר יחס 16:9 נקי"}
          >
            {isFullscreenPoster ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isEn ? '16:9 Poster' : 'פוסטר 16:9'}</span>
          </button>
        </div>
      </div>

      {/* Layer Visibility Pills */}
      <div className="bg-[#f3e9db] border-t border-[#dfd2be] px-4 py-1.5 overflow-x-auto text-xs">
        <div className="max-w-7xl mx-auto flex items-center gap-2 min-w-max">
          <span className="text-[#6e563e] font-medium px-2 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#854d0e]" />
            {isEn ? 'Layers:' : 'שכבות תצוגה:'}
          </span>

          <button
            onClick={() => setShowTopography(p => !p)}
            className={`px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
              showTopography
                ? 'bg-[#e6d6c0] text-[#2b1b0d] border-[#b49877] shadow-xs'
                : 'bg-[#fcf8f2] text-[#755f48] border-[#dfd2be] hover:bg-[#efe3d1]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
            {isEn ? 'Topography & Valleys' : 'טופוגרפיה וגיאיות'}
          </button>

          <button
            onClick={() => setShowWalls(p => !p)}
            className={`px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
              showWalls
                ? 'bg-[#e6d6c0] text-[#2b1b0d] border-[#b49877] shadow-xs'
                : 'bg-[#fcf8f2] text-[#755f48] border-[#dfd2be] hover:bg-[#efe3d1]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#8b4513]" />
            {isEn ? 'Wall & 1,000 Cubits' : 'חומת נחמיה ואלף אמה'}
          </button>

          <button
            onClick={() => setShowSymbols(p => !p)}
            className={`px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
              showSymbols
                ? 'bg-[#e6d6c0] text-[#2b1b0d] border-[#b49877] shadow-xs'
                : 'bg-[#fcf8f2] text-[#755f48] border-[#dfd2be] hover:bg-[#efe3d1]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#dc2626]" />
            {isEn ? 'Gates, Towers & Waters' : 'שערים, מגדלים ומקורות מים'}
          </button>

          <button
            onClick={() => setShowBuilderCards(p => !p)}
            className={`px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
              showBuilderCards
                ? 'bg-[#e6d6c0] text-[#2b1b0d] border-[#b49877] shadow-xs'
                : 'bg-[#fcf8f2] text-[#755f48] border-[#dfd2be] hover:bg-[#efe3d1]'
            }`}
          >
            <Sparkles className="w-3 h-3 text-[#d97706]" />
            {isEn ? 'Builder Cards (Neh. 3)' : 'כרטיסי הבונים (נחמיה ג׳)'}
          </button>

          <button
            onClick={() => setShowSecurity(p => !p)}
            className={`px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
              showSecurity
                ? 'bg-[#fee2e2] text-[#991b1b] border-[#f87171] shadow-xs'
                : 'bg-[#fcf8f2] text-[#755f48] border-[#dfd2be] hover:bg-[#efe3d1]'
            }`}
          >
            <ShieldAlert className="w-3 h-3 text-[#dc2626]" />
            {isEn ? 'Defense & Enemies (Neh. 4)' : 'מערך ביטחון ואויבים (נחמיה ד׳)'}
          </button>

          <button
            onClick={() => setShowDisputed(p => !p)}
            className={`px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
              showDisputed
                ? 'bg-[#f3e8ff] text-[#6b21a8] border-[#c084fc] shadow-xs'
                : 'bg-[#fcf8f2] text-[#755f48] border-[#dfd2be] hover:bg-[#efe3d1]'
            }`}
          >
            <span className="w-2 h-2 rounded-sm border border-dashed border-[#c084fc]" />
            {isEn ? 'Disputed Areas' : 'אזורים שנויים במחלוקת'}
          </button>

          <button
            id="nehemiah-7-layer-pill"
            onClick={() => onOpenNehemiah7('census')}
            className="px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 bg-[#fef3c7] hover:bg-[#fde68a] text-[#854d0e] border-[#d97706] shadow-xs"
          >
            <Users className="w-3 h-3 text-[#b45309]" />
            <span>{isEn ? 'Neh. 7 Census & Treasury' : 'מפקד ואוצר (נחמיה ז׳)'}</span>
          </button>

          <button
            id="textual-comparison-layer-pill"
            onClick={() => onOpenTextualComparison('all')}
            className="px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 bg-[#f0e6d6] hover:bg-[#e4d6c2] text-[#78350f] border-[#bda282] shadow-xs"
          >
            <Scroll className="w-3 h-3 text-[#b45309]" />
            <span>{isEn ? 'MT • LXX • Peshitta' : 'השוואת נוסחים (שבעים וסורית)'}</span>
          </button>

          <button
            id="gmail-layer-pill"
            onClick={() => onOpenGmail()}
            className="px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 bg-[#fee2e2] hover:bg-[#fecaca] text-[#991b1b] border-[#fca5a5] shadow-xs"
          >
            <Mail className="w-3 h-3 text-[#dc2626]" />
            <span>{isEn ? 'Gmail Messages' : 'Gmail / הודעות'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
