/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PosterHeader } from './components/PosterHeader';
import { IsometricJerusalemPoster } from './components/IsometricJerusalemPoster';
import { SideLegendPanel } from './components/SideLegendPanel';
import { BuilderCardsPanel } from './components/BuilderCardsPanel';
import { CardDetailModal } from './components/CardDetailModal';
import { TourController } from './components/TourController';
import { Nehemiah7Modal } from './components/Nehemiah7Modal';
import { TextualComparisonModal } from './components/TextualComparisonModal';
import { GmailModal } from './components/GmailModal';
import { BUILDER_CARDS, LANDMARKS } from './data/jerusalemData';
import { BuilderCard, Landmark } from './types';

export default function App() {
  // Layer visibility states
  const [showTopography, setShowTopography] = useState(true);
  const [showWalls, setShowWalls] = useState(true);
  const [showSymbols, setShowSymbols] = useState(true);
  const [showSecurity, setShowSecurity] = useState(true);
  const [showDisputed, setShowDisputed] = useState(true);
  const [showBuilderCards, setShowBuilderCards] = useState(true);
  
  // Selection and modal inspection states
  const [selectedCard, setSelectedCard] = useState<BuilderCard | null>(null);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isBuilderPanelOpen, setIsBuilderPanelOpen] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
  
  // Nehemiah Chapter 7 Modal state
  const [isNehemiah7Open, setIsNehemiah7Open] = useState(false);
  const [nehemiah7Tab, setNehemiah7Tab] = useState<'security' | 'census' | 'stats' | 'treasury' | 'scripture'>('security');

  const handleOpenNehemiah7 = (tab: 'security' | 'census' | 'stats' | 'treasury' | 'scripture' = 'security') => {
    setNehemiah7Tab(tab);
    setIsNehemiah7Open(true);
  };

  // Textual Comparison (MT vs LXX vs Peshitta) Modal state
  const [isTextualComparisonOpen, setIsTextualComparisonOpen] = useState(false);
  const [textualComparisonChapter, setTextualComparisonChapter] = useState<3 | 4 | 7 | 'all'>('all');

  const handleOpenTextualComparison = (chapter: 3 | 4 | 7 | 'all' = 'all') => {
    setTextualComparisonChapter(chapter);
    setIsTextualComparisonOpen(true);
  };

  // Gmail Modal state
  const [isGmailOpen, setIsGmailOpen] = useState(false);
  const [gmailTemplate, setGmailTemplate] = useState<{ subject: string; bodyText: string } | undefined>(undefined);

  const handleOpenGmail = (template?: { subject: string; bodyText: string }) => {
    setGmailTemplate(template);
    setIsGmailOpen(true);
  };
  
  // Calculate optimal zoom scale to fit the 1000x1000 poster cleanly on Phone, Tablet, or Desktop
  const calculateOptimalZoom = React.useCallback(() => {
    if (typeof window === 'undefined') return 1.0;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const paddingX = w < 640 ? 16 : w < 1024 ? 32 : 64;
    const paddingY = w < 640 ? 150 : w < 1024 ? 180 : 190;
    const availableW = Math.max(w - paddingX, 280);
    const availableH = Math.max(h - paddingY, 320);
    const scale = Math.min(availableW / 1000, availableH / 1000);
    return Math.min(Math.max(Number(scale.toFixed(2)), 0.35), 1.25);
  }, []);

  // Poster layout & viewport
  const [isFullscreenPoster, setIsFullscreenPoster] = useState(false);
  const [zoom, setZoom] = useState(() => calculateOptimalZoom());
  const [pan, setPan] = useState({ x: 0, y: 0 });

  // Update initial zoom on screen orientation change or resize
  React.useEffect(() => {
    const handleResize = () => {
      // If at default/fit zoom, adjust smoothly
      setZoom(prev => {
        // If user already zoomed in significantly (> 1.4), keep their zoom
        if (prev > 1.4) return prev;
        return calculateOptimalZoom();
      });
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [calculateOptimalZoom]);

  // Tour Mode
  const [isTourActive, setIsTourActive] = useState(false);
  const [currentTourStep, setCurrentTourStep] = useState(1);

  // Zoom controls
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 3.5));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.35));
  };

  const handleResetView = () => {
    const optimal = calculateOptimalZoom();
    setZoom(optimal);
    setPan({ x: 0, y: 0 });
  };

  // Selecting a builder card
  const handleSelectCard = (card: BuilderCard) => {
    setSelectedCard(card);
    setSelectedLandmark(null);
    // Smoothly pan toward the card's wall coordinates
    const targetX = (500 - card.wallCoord[0]) * zoom;
    const targetY = (500 - card.wallCoord[1]) * zoom;
    setPan({ x: targetX, y: targetY });
  };

  // Selecting a landmark (gate, tower, water source, royal site)
  const handleSelectLandmark = (landmark: Landmark) => {
    setSelectedLandmark(landmark);
    setSelectedCard(null);
    // Pan toward landmark
    const targetX = (500 - landmark.x) * zoom;
    const targetY = (500 - landmark.y) * zoom;
    setPan({ x: targetX, y: targetY });
  };

  // Tour handlers
  const handleStartTour = () => {
    setIsTourActive(true);
    setCurrentTourStep(1);
    const card = BUILDER_CARDS.find(c => c.id === 1);
    if (card) {
      setSelectedCard(card);
      const targetX = (500 - card.wallCoord[0]) * zoom;
      const targetY = (500 - card.wallCoord[1]) * zoom;
      setPan({ x: targetX, y: targetY });
    }
  };

  const handleTourNext = () => {
    if (currentTourStep < 15) {
      const nextStep = currentTourStep + 1;
      setCurrentTourStep(nextStep);
      const card = BUILDER_CARDS.find(c => c.id === nextStep);
      if (card) {
        setSelectedCard(card);
        const targetX = (500 - card.wallCoord[0]) * zoom;
        const targetY = (500 - card.wallCoord[1]) * zoom;
        setPan({ x: targetX, y: targetY });
      }
    }
  };

  const handleTourPrev = () => {
    if (currentTourStep > 1) {
      const prevStep = currentTourStep - 1;
      setCurrentTourStep(prevStep);
      const card = BUILDER_CARDS.find(c => c.id === prevStep);
      if (card) {
        setSelectedCard(card);
        const targetX = (500 - card.wallCoord[0]) * zoom;
        const targetY = (500 - card.wallCoord[1]) * zoom;
        setPan({ x: targetX, y: targetY });
      }
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col bg-[#fbf8f2] text-[#2c2219]">
      {/* Museum Header with Controls */}
      <PosterHeader
        showTopography={showTopography}
        setShowTopography={setShowTopography}
        showWalls={showWalls}
        setShowWalls={setShowWalls}
        showSymbols={showSymbols}
        setShowSymbols={setShowSymbols}
        showSecurity={showSecurity}
        setShowSecurity={setShowSecurity}
        showDisputed={showDisputed}
        setShowDisputed={setShowDisputed}
        showBuilderCards={showBuilderCards}
        setShowBuilderCards={setShowBuilderCards}
        isFullscreenPoster={isFullscreenPoster}
        setIsFullscreenPoster={setIsFullscreenPoster}
        zoom={zoom}
        handleZoomIn={handleZoomIn}
        handleZoomOut={handleZoomOut}
        handleResetView={handleResetView}
        activeCardIndex={selectedCard?.id ?? null}
        onStartTour={handleStartTour}
        onOpenNehemiah7={handleOpenNehemiah7}
        onOpenTextualComparison={handleOpenTextualComparison}
        onOpenGmail={handleOpenGmail}
      />

      {/* Main Canvas Area */}
      <main className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center">
        {/* Isometric SVG Map Engine */}
        <IsometricJerusalemPoster
          showTopography={showTopography}
          showWalls={showWalls}
          showSymbols={showSymbols}
          showSecurity={showSecurity}
          showDisputed={showDisputed}
          showBuilderCards={showBuilderCards}
          selectedCardId={selectedCard?.id ?? null}
          onSelectCard={handleSelectCard}
          onSelectLandmark={handleSelectLandmark}
          zoom={zoom}
          pan={pan}
          setPan={setPan}
          setZoom={setZoom}
          isFullscreenPoster={isFullscreenPoster}
        />

        {/* Floating Side Legend (Right Side) */}
        <SideLegendPanel
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Tour Controller overlay when tour is active */}
        {isTourActive && (
          <TourController
            currentStep={currentTourStep}
            onNext={handleTourNext}
            onPrev={handleTourPrev}
            onClose={() => setIsTourActive(false)}
            onSelectStep={(step) => {
              setCurrentTourStep(step);
              const card = BUILDER_CARDS.find(c => c.id === step);
              if (card) setSelectedCard(card);
            }}
          />
        )}

        {/* Bottom Builder Cards Strip */}
        {showBuilderCards && (
          <BuilderCardsPanel
            activeCardId={selectedCard?.id ?? null}
            onSelectCard={handleSelectCard}
            selectedCategory={selectedCategory}
            isOpen={isBuilderPanelOpen}
            onToggleOpen={() => setIsBuilderPanelOpen(prev => !prev)}
            onOpenNehemiah7={handleOpenNehemiah7}
          />
        )}
      </main>

      {/* Modal for detailed inspection when a card or landmark is selected */}
      <CardDetailModal
        card={selectedCard}
        landmark={selectedLandmark}
        onClose={() => {
          setSelectedCard(null);
          setSelectedLandmark(null);
        }}
        onOpenNehemiah7={handleOpenNehemiah7}
        onOpenTextualComparison={handleOpenTextualComparison}
        onOpenGmail={handleOpenGmail}
      />

      {/* Full Interactive Nehemiah Chapter 7 Modal Explorer */}
      <Nehemiah7Modal
        isOpen={isNehemiah7Open}
        onClose={() => setIsNehemiah7Open(false)}
        initialTab={nehemiah7Tab}
        onOpenTextualComparison={handleOpenTextualComparison}
        onOpenGmail={handleOpenGmail}
      />

      {/* Ancient Text Witnesses Modal: MT vs LXX vs Peshitta (Neh 3, 4, 7) */}
      <TextualComparisonModal
        isOpen={isTextualComparisonOpen}
        onClose={() => setIsTextualComparisonOpen(false)}
        initialChapterFilter={textualComparisonChapter}
        onOpenGmail={handleOpenGmail}
      />

      {/* Gmail Workspace Integration Modal */}
      <GmailModal
        isOpen={isGmailOpen}
        onClose={() => setIsGmailOpen(false)}
        initialTemplate={gmailTemplate}
      />
    </div>
  );
}
