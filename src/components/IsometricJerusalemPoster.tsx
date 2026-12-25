import React, { useState, useRef, useEffect } from 'react';
import { 
  BUILDER_CARDS, 
  DISPUTED_AREAS, 
  HOSTILE_GROUPS, 
  LANDMARKS, 
  SECURITY_ELEMENTS, 
  TOPOGRAPHY_ZONES, 
  WALL_SEGMENTS 
} from '../data/jerusalemData';
import { BuilderCard, Landmark } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ZoomIn, ZoomOut, RotateCcw, Crosshair } from 'lucide-react';

interface IsometricJerusalemPosterProps {
  showTopography: boolean;
  showWalls: boolean;
  showSymbols: boolean;
  showSecurity: boolean;
  showDisputed: boolean;
  showBuilderCards: boolean;
  selectedCardId: number | null;
  onSelectCard: (card: BuilderCard) => void;
  onSelectLandmark: (landmark: Landmark) => void;
  zoom: number;
  pan: { x: number; y: number };
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  setZoom: React.Dispatch<React.SetStateAction<number>>;
  isFullscreenPoster: boolean;
}

export const IsometricJerusalemPoster: React.FC<IsometricJerusalemPosterProps> = ({
  showTopography,
  showWalls,
  showSymbols,
  showSecurity,
  showDisputed,
  showBuilderCards,
  selectedCardId,
  onSelectCard,
  onSelectLandmark,
  zoom,
  pan,
  setPan,
  setZoom,
  isFullscreenPoster
}) => {
  const { isEn } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredLandmark, setHoveredLandmark] = useState<Landmark | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);

  // Mouse pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag with left click
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Wheel zoom handler
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    setZoom(prev => Math.min(Math.max(prev * zoomFactor, 0.5), 3.0));
  };

  // Touch handlers for tablet and mobile
  const [touchStartDist, setTouchStartDist] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - pan.x,
        y: e.touches[0].clientY - pan.y
      });
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDist(dist);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging) {
      setPan({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y
      });
    } else if (e.touches.length === 2 && touchStartDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / touchStartDist;
      setZoom(prev => Math.min(Math.max(prev * ratio, 0.35), 3.5));
      setTouchStartDist(dist);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setTouchStartDist(null);
  };

  return (
    <div 
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full h-full select-none cursor-grab active:cursor-grabbing overflow-hidden parchment-bg touch-none ${
        isFullscreenPoster ? 'aspect-video max-w-full max-h-screen' : ''
      }`}
      dir="rtl"
    >
      {/* Visual Canvas Scale / Map Transform */}
      <div 
        className="w-full h-full flex items-center justify-center transition-transform duration-75"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center'
        }}
      >
        <svg 
          viewBox="0 0 1000 1000" 
          className="w-[1000px] h-[1000px] drop-shadow-2xl overflow-visible"
        >
          <defs>
            {/* Parchment gradient background for poster base */}
            <linearGradient id="posterPaper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffdf9" />
              <stop offset="50%" stopColor="#faf5ea" />
              <stop offset="100%" stopColor="#f3ebd9" />
            </linearGradient>

            {/* Hillside Elevation Shading */}
            <linearGradient id="templeSlope" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fffef9" />
              <stop offset="50%" stopColor="#fcf6ea" />
              <stop offset="100%" stopColor="#f5e8cf" />
            </linearGradient>

            <linearGradient id="cityDavidSlope" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="50%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#fcd34d" />
            </linearGradient>

            <linearGradient id="kidronSteep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ece1ce" />
              <stop offset="100%" stopColor="#dfcfb5" />
            </linearGradient>

            {/* Wall Textures & Patterns */}
            <pattern id="stonePattern" width="12" height="6" patternUnits="userSpaceOnUse">
              <rect width="12" height="6" fill="#846342" />
              <line x1="0" y1="0" x2="12" y2="0" stroke="#5d4329" strokeWidth="0.75" />
              <line x1="0" y1="3" x2="12" y2="3" stroke="#5d4329" strokeWidth="0.75" />
              <line x1="6" y1="0" x2="6" y2="3" stroke="#5d4329" strokeWidth="0.75" />
              <line x1="12" y1="3" x2="12" y2="6" stroke="#5d4329" strokeWidth="0.75" />
              <line x1="0" y1="3" x2="0" y2="6" stroke="#5d4329" strokeWidth="0.75" />
            </pattern>

            <pattern id="orangeStonePattern" width="12" height="6" patternUnits="userSpaceOnUse">
              <rect width="12" height="6" fill="#ea580c" />
              <line x1="0" y1="0" x2="12" y2="0" stroke="#9a3412" strokeWidth="0.8" />
              <line x1="0" y1="3" x2="12" y2="3" stroke="#9a3412" strokeWidth="0.8" />
              <line x1="6" y1="0" x2="6" y2="3" stroke="#9a3412" strokeWidth="0.8" />
              <line x1="12" y1="3" x2="12" y2="6" stroke="#9a3412" strokeWidth="0.8" />
            </pattern>

            {/* Water Wave Pattern */}
            <pattern id="waterRipple" width="16" height="8" patternUnits="userSpaceOnUse">
              <rect width="16" height="8" fill="#3b82f6" />
              <path d="M 0 4 Q 4 1, 8 4 T 16 4" fill="none" stroke="#60a5fa" strokeWidth="0.8" />
            </pattern>

            {/* Garden Foliage Pattern */}
            <pattern id="gardenPattern" width="14" height="14" patternUnits="userSpaceOnUse">
              <rect width="14" height="14" fill="#a7c98f" />
              <circle cx="4" cy="4" r="2.5" fill="#699e4f" />
              <circle cx="11" cy="11" r="2" fill="#52833a" />
              <circle cx="10" cy="4" r="1.5" fill="#7fae64" />
            </pattern>

            {/* Disputed Striped Pattern */}
            <pattern id="disputedPattern" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#a855f7" strokeWidth="2.5" strokeOpacity="0.4" />
            </pattern>

            {/* Drop Shadows */}
            <filter id="mapShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="3" dy="6" stdDeviation="5" floodColor="#2a1f14" floodOpacity="0.25" />
            </filter>
            
            <filter id="wallShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="4" dy="5" stdDeviation="3" floodColor="#1a120b" floodOpacity="0.35" />
            </filter>

            <filter id="glowOrange" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f97316" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* POSTER PARCHMENT BORDER & FRAME */}
          <rect 
            x="30" 
            y="30" 
            width="940" 
            height="940" 
            rx="12" 
            fill="url(#posterPaper)" 
            stroke="#cbbba4" 
            strokeWidth="2.5" 
            filter="url(#mapShadow)"
          />
          <rect 
            x="38" 
            y="38" 
            width="924" 
            height="924" 
            rx="8" 
            fill="none" 
            stroke="#dfd2be" 
            strokeWidth="1" 
            strokeDasharray="6,3" 
          />

          {/* CORNER ROSETTES / ANCIENT ORNAMENTS */}
          {[[45, 45], [955, 45], [45, 955], [955, 955]].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <circle r="6" fill="#a4845e" />
              <circle r="3" fill="#fcf6ec" />
            </g>
          ))}

          {/* TOPOGRAPHIC RELIEF & VALLEYS (LAYER 1) */}
          {showTopography && (
            <g id="topography-relief" className="transition-opacity duration-300">
              {/* Regional Terrain Base Contours */}
              {/* Kidron Valley Deep Channel */}
              <path
                d="M 710 70 C 850 180, 890 340, 830 520 C 780 660, 720 790, 640 910 L 730 920 C 830 790, 890 630, 930 450 C 970 270, 880 120, 770 60 Z"
                fill="url(#kidronSteep)"
                opacity="0.8"
              />

              {/* Tyropoeon (Central Valley) */}
              <path
                d="M 440 210 Q 480 320, 460 480 Q 440 640, 490 790 L 450 820 Q 380 650, 390 480 Q 400 320, 380 220 Z"
                fill="#e4d8c5"
                opacity="0.75"
              />

              {/* Hinnom Valley (South-West) */}
              <path
                d="M 120 540 C 200 640, 260 740, 420 860 C 490 910, 560 930, 590 920 C 530 950, 450 960, 370 910 C 230 820, 160 710, 80 580 Z"
                fill="#ded0bb"
                opacity="0.75"
              />

              {/* Individual Topographic Zones */}
              {TOPOGRAPHY_ZONES.map((zone) => {
                const pointsStr = zone.points.map(([x, y]) => `${x},${y}`).join(' ');
                
                return (
                  <g key={zone.id}>
                    {/* Stepped elevation 3D drop */}
                    {zone.elevation > 0 && (
                      <polygon
                        points={zone.points.map(([x, y]) => `${x},${y + zone.elevation * 0.3}`).join(' ')}
                        fill="#b99e7b"
                        opacity="0.3"
                      />
                    )}

                    {/* Zone surface polygon */}
                    <polygon
                      points={pointsStr}
                      fill={
                        zone.id === 'temple-mount'
                          ? 'url(#templeSlope)'
                          : zone.id === 'city-of-david'
                          ? 'url(#cityDavidSlope)'
                          : zone.id === 'kings-garden-zone'
                          ? 'url(#gardenPattern)'
                          : zone.color
                      }
                      stroke={zone.id === 'temple-mount' ? '#b45309' : '#bfa27a'}
                      strokeWidth={zone.id === 'temple-mount' ? 1.8 : 1}
                      strokeDasharray={zone.id === 'temple-mount' ? '5,2.5' : undefined}
                      className="transition-all hover:brightness-105"
                    />

                    {/* Zone Label - Strictly single language (Hebrew OR English, never together) */}
                    <g transform={`translate(${zone.labelPos[0]}, ${zone.labelPos[1]})`}>
                      <rect
                        x={zone.id === 'temple-mount' ? (isEn ? -48 : -36) : -45}
                        y="-10"
                        width={zone.id === 'temple-mount' ? (isEn ? 96 : 72) : 90}
                        height="19"
                        rx="4"
                        fill="#fffef9"
                        fillOpacity="0.92"
                        stroke={zone.id === 'temple-mount' ? '#b45309' : '#c8b49a'}
                        strokeWidth="0.9"
                        filter="url(#mapShadow)"
                      />
                      <text
                        textAnchor="middle"
                        y="3"
                        className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-bold select-none pointer-events-none`}
                        fontSize={zone.id === 'temple-mount' ? 12 : zone.id === 'city-of-david' ? 13 : 11}
                        fill={
                          zone.id === 'temple-mount'
                            ? '#78350f'
                            : zone.id === 'city-of-david'
                            ? '#5a3d0f'
                            : '#55422d'
                        }
                      >
                        {isEn ? (zone.nameEn || zone.nameHe) : zone.nameHe}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Ancient Stepped Stone Structure of City of David (Area G) */}
              <g transform="translate(630, 480)">
                <polygon points="0,0 35,15 25,60 -10,45" fill="#c49b5c" stroke="#8c6a35" strokeWidth="0.8" />
                <line x1="5" y1="10" x2="30" y2="22" stroke="#684a1e" strokeWidth="0.6" />
                <line x1="2" y1="22" x2="27" y2="34" stroke="#684a1e" strokeWidth="0.6" />
                <line x1="-1" y1="34" x2="24" y2="46" stroke="#684a1e" strokeWidth="0.6" />
                <text x="12" y="72" textAnchor="middle" fontSize="8" fill="#583c18" className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-semibold`}>
                  {isEn ? 'Stepped Stone Structure' : 'המבנה המדורג'}
                </text>
              </g>

              {/* Bright, Distinct, Luminous Second Temple Sanctuary & Courtyard (בית המקדש השני - ימי שיבת ציון ונחמיה) */}
              <g id="second-temple-sanctuary" transform="translate(595, 172)">
                {/* Luminous sacred glow aura */}
                <ellipse cx="0" cy="0" rx="60" ry="40" fill="#fef08a" fillOpacity="0.25" />

                {/* Outer Temple Courtyard Platform (עזרת המקדש) - Bright white/cream limestone with golden rim */}
                <polygon
                  points="-46,-24 46,-24 54,20 -54,20"
                  fill="#fffdf7"
                  stroke="#b45309"
                  strokeWidth="1.6"
                  filter="url(#mapShadow)"
                />
                
                {/* Inner courtyard subtle stone pavement joints */}
                <line x1="-38" y1="-10" x2="38" y2="-10" stroke="#f3e8d2" strokeWidth="0.8" />
                <line x1="-42" y1="4" x2="42" y2="4" stroke="#f3e8d2" strokeWidth="0.8" />
                <line x1="-12" y1="-24" x2="-14" y2="20" stroke="#f3e8d2" strokeWidth="0.8" />
                <line x1="12" y1="-24" x2="14" y2="20" stroke="#f3e8d2" strokeWidth="0.8" />

                {/* Heichal (The Sanctuary Building) - Bright 3D isometric white hewn stone */}
                {/* Heichal base terrace */}
                <polygon points="-30,-18 10,-18 14,0 -26,0" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.2" />
                {/* Heichal main facade */}
                <polygon points="-26,-28 6,-28 10,-8 -22,-8" fill="#ffffff" stroke="#a16207" strokeWidth="1.2" />
                {/* Heichal golden cornice / roofline */}
                <polygon points="-28,-30 8,-30 6,-28 -26,-28" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
                {/* Golden Sanctuary portal & doors */}
                <rect x="-14" y="-22" width="10" height="13" rx="1" fill="#78350f" stroke="#ca8a04" strokeWidth="0.8" />
                <line x1="-9" y1="-22" x2="-9" y2="-9" stroke="#fef08a" strokeWidth="0.8" />

                {/* Altar of Burnt Offering (מזבח העולה) in the courtyard */}
                <g transform="translate(24, -2)">
                  {/* Horned Altar stone body */}
                  <rect x="-7" y="-7" width="14" height="14" rx="1.5" fill="#fef08a" stroke="#b45309" strokeWidth="1.2" />
                  {/* Altar horns on 4 corners */}
                  <rect x="-7" y="-8" width="2.5" height="2.5" fill="#ca8a04" />
                  <rect x="4.5" y="-8" width="2.5" height="2.5" fill="#ca8a04" />
                  <rect x="-7" y="5.5" width="2.5" height="2.5" fill="#ca8a04" />
                  <rect x="4.5" y="5.5" width="2.5" height="2.5" fill="#ca8a04" />
                  {/* Sacred Perpetual Flame / אש תמיד */}
                  <ellipse cx="0" cy="0" rx="3.5" ry="3" fill="#f97316" />
                  <ellipse cx="0" cy="-0.5" rx="2" ry="1.5" fill="#fef08a" />
                  {/* Micro label for the Altar (single language) */}
                  <text
                    x="0"
                    y="14"
                    textAnchor="middle"
                    fontSize="6.5"
                    fill="#78350f"
                    className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-bold select-none pointer-events-none`}
                  >
                    {isEn ? 'The Altar' : 'מזבח העולה'}
                  </text>
                </g>

                {/* Clean, Bright, High-Contrast Sanctuary Label Pill (Strictly Single Language) */}
                <g transform="translate(0, 32)">
                  <rect
                    x={isEn ? "-54" : "-48"}
                    y="-9"
                    width={isEn ? "108" : "96"}
                    height="18"
                    rx="4"
                    fill="#ffffff"
                    stroke="#b45309"
                    strokeWidth="1.4"
                    filter="url(#mapShadow)"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#78350f"
                    className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-extrabold select-none pointer-events-none`}
                  >
                    {isEn ? 'The Second Temple' : 'בית המקדש השני'}
                  </text>
                </g>
              </g>
            </g>
          )}

          {/* DISPUTED AREAS (LAYER 2) */}
          {showDisputed && (
            <g id="disputed-areas" className="transition-opacity duration-300">
              {DISPUTED_AREAS.map((d) => (
                <g key={d.id}>
                  <rect
                    x={d.rect.x}
                    y={d.rect.y}
                    width={d.rect.width}
                    height={d.rect.height}
                    transform={d.rect.rotation ? `rotate(${d.rect.rotation} ${d.rect.x + d.rect.width/2} ${d.rect.y + d.rect.height/2})` : undefined}
                    fill="url(#disputedPattern)"
                    stroke="#9333ea"
                    strokeWidth="2"
                    strokeDasharray="6,4"
                    rx="6"
                    className="opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                  <text
                    x={d.rect.x + d.rect.width / 2}
                    y={d.rect.y + d.rect.height / 2}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#6b21a8"
                    className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-bold select-none pointer-events-none`}
                    style={{ textShadow: '0 1px 3px rgba(255,255,255,0.9)' }}
                  >
                    {isEn ? 'Disputed Wall Route' : 'מיקום שנוי במחלוקת'}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* RECONSTRUCTED WALL SEGMENTS & 1000 CUBITS (LAYER 3) */}
          {showWalls && (
            <g id="wall-segments" filter="url(#wallShadow)" className="transition-opacity duration-300">
              {WALL_SEGMENTS.map((seg) => {
                const isOrange = seg.is1000Cubit;
                const isSelected = selectedCardId === seg.builderCardId;
                const isHovered = hoveredCardId === seg.builderCardId;

                // Wall segment coordinate path
                const x1 = seg.from[0];
                const y1 = seg.from[1];
                const x2 = seg.to[0];
                const y2 = seg.to[1];

                // Isometric wall thickness offset
                const dx = x2 - x1;
                const dy = y2 - y1;
                const len = Math.hypot(dx, dy);
                const nx = (-dy / len) * (isOrange ? 7 : 5.5);
                const ny = (dx / len) * (isOrange ? 7 : 5.5);

                const polygonPoints = `${x1},${y1} ${x2},${y2} ${x2 + nx},${y2 + ny} ${x1 + nx},${y1 + ny}`;

                return (
                  <g 
                    key={seg.id}
                    onClick={() => {
                      if (seg.builderCardId) {
                        const card = BUILDER_CARDS.find(c => c.id === seg.builderCardId);
                        if (card) onSelectCard(card);
                      }
                    }}
                    onMouseEnter={() => setHoveredCardId(seg.builderCardId || null)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    className="cursor-pointer group"
                  >
                    {/* Wall foundation shadow line */}
                    <line
                      x1={x1 + 3}
                      y1={y1 + 4}
                      x2={x2 + 3}
                      y2={y2 + 4}
                      stroke="#22160e"
                      strokeWidth={isOrange ? 12 : 9}
                      strokeOpacity="0.4"
                      strokeLinecap="round"
                    />

                    {/* 3D Wall isometric block */}
                    <polygon
                      points={polygonPoints}
                      fill={isOrange ? 'url(#orangeStonePattern)' : 'url(#stonePattern)'}
                      stroke={
                        isSelected || isHovered
                          ? '#facc15'
                          : isOrange
                          ? '#c2410c'
                          : '#4a331c'
                      }
                      strokeWidth={isSelected || isHovered ? 2.5 : isOrange ? 2 : 1.2}
                      filter={isOrange ? 'url(#glowOrange)' : undefined}
                      className="transition-all"
                    />

                    {/* Wall top walkway highlight */}
                    <line
                      x1={x1 + nx}
                      y1={y1 + ny}
                      x2={x2 + nx}
                      y2={y2 + ny}
                      stroke={isOrange ? '#fed7aa' : '#bfa27a'}
                      strokeWidth="1.5"
                    />

                    {/* Dedicated Callout Badge for 1000 Cubit Section */}
                    {isOrange && (
                      <g transform={`translate(${(x1 + x2)/2 - (isEn ? 55 : 40)}, ${(y1 + y2)/2 - 18})`}>
                        <rect
                          x="-8"
                          y="-10"
                          width={isEn ? 200 : 170}
                          height="24"
                          rx="4"
                          fill="#ea580c"
                          stroke="#7c2d12"
                          strokeWidth="1.5"
                          filter="url(#mapShadow)"
                        />
                        <text
                          x={isEn ? 92 : 77}
                          y="6"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="10"
                          className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-extrabold select-none pointer-events-none`}
                        >
                          {isEn ? '1,000 Cubits: Valley Gate to Dung Gate' : 'אלף אמה משער הגיא אל שער האשפות'}
                        </text>
                        {/* Connecting pointer */}
                        <polygon points={isEn ? "92,14 98,14 95,22" : "77,14 83,14 80,22"} fill="#ea580c" />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* VISUAL SYMBOLS & LANDMARKS (LAYER 4) */}
          {showSymbols && (
            <g id="landmarks-and-symbols" className="transition-opacity duration-300">
              {LANDMARKS.map((item) => {
                const isSelected = hoveredLandmark?.id === item.id;
                
                return (
                  <g 
                    key={item.id}
                    transform={`translate(${item.x}, ${item.y})`}
                    onClick={() => onSelectLandmark(item)}
                    onMouseEnter={() => setHoveredLandmark(item)}
                    onMouseLeave={() => setHoveredLandmark(null)}
                    className="cursor-pointer group"
                  >
                    {/* Expanded invisible hit target for fingers on mobile & tablet */}
                    <circle cx="0" cy="-10" r="22" fill="transparent" />

                    {/* Shadow under symbol */}
                    <ellipse cx="0" cy="3" rx="10" ry="4" fill="#1c130b" fillOpacity="0.3" />

                    {/* SYMBOL 1: Red Diamond = Gate */}
                    {item.symbol === 'gate' && (
                      <g>
                        {/* 3D isometric Gate House Representation */}
                        <rect x="-7" y="-12" width="14" height="14" fill="#583f2a" stroke="#312215" strokeWidth="1" />
                        <rect x="-3" y="-6" width="6" height="8" fill="#26170d" />
                        {/* Red Diamond Symbol Pin */}
                        <polygon
                          points="0,-18 7,-11 0,-4 -7,-11"
                          fill="#dc2626"
                          stroke="#7f1d1d"
                          strokeWidth="1.2"
                          className="group-hover:scale-125 transition-transform"
                        />
                        <circle cx="0" cy="-11" r="1.5" fill="#fef2f2" />
                      </g>
                    )}

                    {/* SYMBOL 2: Yellow Triangle = Tower */}
                    {item.symbol === 'tower' && (
                      <g>
                        {/* 3D Ashlar Tower Block */}
                        <polygon points="-7,-4 7,-4 9,-18 -9,-18" fill="#a48154" stroke="#5d452a" strokeWidth="0.8" />
                        <rect x="-8" y="-22" width="16" height="4" fill="#8c6c43" stroke="#48331d" strokeWidth="0.8" />
                        {/* Yellow Triangle Symbol Pin */}
                        <polygon
                          points="0,-32 8,-18 -8,-18"
                          fill="#eab308"
                          stroke="#854d0e"
                          strokeWidth="1.2"
                          className="group-hover:scale-125 transition-transform"
                        />
                      </g>
                    )}

                    {/* SYMBOL 3: Blue Circle = Water source or Pool */}
                    {item.symbol === 'water' && (
                      <g>
                        <circle
                          cx="0"
                          cy="-6"
                          r="9"
                          fill="url(#waterRipple)"
                          stroke="#1d4ed8"
                          strokeWidth="1.5"
                          className="group-hover:scale-125 transition-transform"
                        />
                        <circle cx="0" cy="-6" r="4" fill="#93c5fd" />
                      </g>
                    )}

                    {/* SYMBOL 4: Green Pentagon = Garden */}
                    {item.symbol === 'garden' && (
                      <g>
                        <polygon
                          points="0,-16 9,-8 6,4 -6,4 -9,-8"
                          fill="#16a34a"
                          stroke="#14532d"
                          strokeWidth="1.5"
                          className="group-hover:scale-125 transition-transform"
                        />
                        <circle cx="0" cy="-5" r="2.5" fill="#86efac" />
                      </g>
                    )}

                    {/* SYMBOL 5: Purple Hexagon = Royal / City of David Site */}
                    {item.symbol === 'royal' && (
                      <g>
                        <polygon
                          points="0,-17 8,-12 8,-2 0,3 -8,-2 -8,-12"
                          fill="#9333ea"
                          stroke="#581c87"
                          strokeWidth="1.5"
                          className="group-hover:scale-125 transition-transform"
                        />
                        <circle cx="0" cy="-7" r="2.5" fill="#f3e8ff" />
                      </g>
                    )}

                    {/* Landmark Text Label (Hebrew / English bilingual) */}
                    <g transform="translate(0, 14)">
                      <rect
                        x={isEn ? "-52" : "-45"}
                        y="-1"
                        width={isEn ? "104" : "90"}
                        height="14"
                        rx="3"
                        fill="#fcf8ed"
                        fillOpacity="0.92"
                        stroke="#b8a183"
                        strokeWidth="0.75"
                      />
                      <text
                        textAnchor="middle"
                        y="10"
                        fontSize={isEn ? "8" : "9"}
                        fill="#271a0f"
                        className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-bold select-none pointer-events-none`}
                      >
                        {isEn ? (item.nameEn || item.nameHe) : item.nameHe}
                      </text>
                    </g>
                  </g>
                );
              })}
            </g>
          )}

          {/* SECURITY LAYER (NEHEMIAH 4) (LAYER 5) */}
          {showSecurity && (
            <g id="security-layer" className="transition-opacity duration-300">
              {/* Workers and Security figurines (bouncing pin guards removed as requested) */}
              {SECURITY_ELEMENTS.filter((sec) => sec.type !== 'guard').map((sec) => (
                <g key={sec.id} transform={`translate(${sec.pos[0]}, ${sec.pos[1] - 8})`}>
                  {sec.type === 'worker_armed' && (
                    <g>
                      {/* Worker with trowel in one hand, spear in the other */}
                      <circle cx="0" cy="-12" r="3" fill="#78350f" />
                      <line x1="0" y1="-9" x2="0" y2="0" stroke="#451a03" strokeWidth="2" />
                      {/* Spear in right hand */}
                      <line x1="2" y1="-7" x2="8" y2="-17" stroke="#1c1917" strokeWidth="1.2" />
                      {/* Trowel in left hand */}
                      <polygon points="-4,-7 -7,-4 -5,-2" fill="#71717a" stroke="#27272a" strokeWidth="0.6" />
                    </g>
                  )}

                  {sec.type === 'family_guard' && (
                    <g>
                      {/* Family members with swords */}
                      <circle cx="-4" cy="-10" r="2.5" fill="#3b82f6" />
                      <line x1="-4" y1="-7.5" x2="-4" y2="0" stroke="#1e3a8a" strokeWidth="1.5" />
                      <circle cx="3" cy="-11" r="2.8" fill="#ec4899" />
                      <line x1="3" y1="-8.2" x2="3" y2="0" stroke="#831843" strokeWidth="1.5" />
                      <line x1="-5" y1="-4" x2="-9" y2="-10" stroke="#0f172a" strokeWidth="1" />
                    </g>
                  )}

                  {sec.type === 'shofar_blower' && (
                    <g>
                      {/* Shofar Watchman beside Nehemiah */}
                      <circle cx="0" cy="-14" r="3.2" fill="#d97706" />
                      <line x1="0" y1="-11" x2="0" y2="0" stroke="#78350f" strokeWidth="2" />
                      {/* Horn/Shofar curve */}
                      <path d="M 2 -12 Q 7 -14, 10 -10" fill="none" stroke="#eab308" strokeWidth="1.8" />
                    </g>
                  )}

                  {/* Security element small caption */}
                  <rect x={isEn ? "-40" : "-35"} y="4" width={isEn ? "80" : "70"} height="11" rx="2" fill="#450a0a" fillOpacity="0.8" />
                  <text
                    x="0"
                    y="12.5"
                    textAnchor="middle"
                    fontSize="7.5"
                    fill="#fecaca"
                    className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-medium select-none pointer-events-none`}
                  >
                    {isEn 
                      ? (sec.type === 'shofar_blower' ? 'Shofar Watch' : 'Armed Builder')
                      : (sec.type === 'shofar_blower' ? 'התוקע בשופר' : 'בונה וחמוש')}
                  </text>
                </g>
              ))}

              {/* Hostile Forces Encampments Outside Walls */}
              {HOSTILE_GROUPS.map((enemy) => (
                <g key={enemy.id} transform={`translate(${enemy.pos[0]}, ${enemy.pos[1]})`}>
                  {/* Danger aura */}
                  <circle cx="0" cy="0" r="24" fill="#ef4444" fillOpacity="0.12" stroke="#dc2626" strokeWidth="0.8" strokeDasharray="3,2" />
                  
                  {/* War Banner / Tent icon */}
                  <polygon points="-12,12 0,-12 12,12" fill="#7f1d1d" stroke="#450a0a" strokeWidth="1.2" />
                  <line x1="0" y1="-12" x2="0" y2="-18" stroke="#000" strokeWidth="1.2" />
                  <polygon points="0,-18 8,-15 0,-12" fill="#dc2626" />

                  {/* Threat Indicator Arrow pointing inwards to Jerusalem center */}
                  <line 
                    x1="0" 
                    y1="0" 
                    x2={enemy.pos[0] > 500 ? -25 : 25} 
                    y2={enemy.pos[1] > 500 ? -20 : 20} 
                    stroke="#dc2626" 
                    strokeWidth="2" 
                    strokeDasharray="4,2" 
                  />

                  {/* Enemy Name Banner */}
                  <g transform="translate(0, 22)">
                    <rect
                      x={isEn ? "-46" : "-40"}
                      y="-8"
                      width={isEn ? "92" : "80"}
                      height="21"
                      rx="4"
                      fill="#450a0a"
                      stroke="#991b1b"
                      strokeWidth="1.2"
                      filter="url(#mapShadow)"
                    />
                    <text
                      textAnchor="middle"
                      y="1"
                      fontSize={isEn ? "8" : "9"}
                      fill="#fef2f2"
                      className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-bold select-none pointer-events-none`}
                    >
                      {isEn ? enemy.leaderEn : enemy.leaderHe}
                    </text>
                    <text
                      textAnchor="middle"
                      y="9.5"
                      fontSize="7"
                      fill="#fca5a5"
                      className="select-none pointer-events-none"
                    >
                      {isEn ? enemy.directionEn : enemy.directionHe}
                    </text>
                  </g>
                </g>
              ))}
            </g>
          )}

          {/* BUILDER CONNECTOR LINES & PINS (LAYER 6) */}
          {showBuilderCards && (
            <g id="builder-pins">
              {BUILDER_CARDS.map((card) => {
                const isSelected = selectedCardId === card.id;
                const isHovered = hoveredCardId === card.id;
                const [cx, cy] = card.wallCoord;

                return (
                  <g 
                    key={card.id}
                    transform={`translate(${cx}, ${cy})`}
                    onClick={() => onSelectCard(card)}
                    className="cursor-pointer"
                  >
                    {/* Expanded invisible hit target for touch devices */}
                    <circle r="20" fill="transparent" />

                    {/* Ring highlight if selected */}
                    {(isSelected || isHovered) && (
                      <circle
                        r="14"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2"
                        strokeDasharray="3,2"
                      />
                    )}

                    {/* Small parchment card badge number */}
                    <circle
                      r="8"
                      fill={card.id === 6 ? '#ea580c' : isSelected ? '#d97706' : '#fffbeb'}
                      stroke={card.id === 6 ? '#9a3412' : '#78350f'}
                      strokeWidth="1.2"
                      filter="url(#mapShadow)"
                    />
                    <text
                      y="3"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="bold"
                      fill={card.id === 6 || isSelected ? '#ffffff' : '#451a03'}
                      className="font-mono select-none pointer-events-none"
                    >
                      {card.id}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* HISTORICAL POSTER COMPASS ROSE & SCALE BAR */}
          <g transform="translate(100, 110)">
            {/* Ancient Compass Rose Orienting North-East */}
            <circle r="36" fill="#f4ebd9" stroke="#8c6a43" strokeWidth="1.5" />
            <circle r="30" fill="none" stroke="#cca97b" strokeWidth="0.8" strokeDasharray="3,2" />
            
            {/* Compass pointers - oriented North-East (towards Temple Mount) */}
            <g transform="rotate(35)">
              <polygon points="0,-28 5,-8 0,0 -5,-8" fill="#991b1b" stroke="#7f1d1d" strokeWidth="0.8" />
              <polygon points="0,28 5,8 0,0 -5,8" fill="#451a03" stroke="#291102" strokeWidth="0.8" />
              <polygon points="-28,0 -8,5 0,0 -8,-5" fill="#78532c" />
              <polygon points="28,0 8,5 0,0 8,-5" fill="#78532c" />
              <circle r="3.5" fill="#fbf2e3" stroke="#52361b" />
            </g>
            <text y="-32" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#7f1d1d" className={isEn ? "font-serif" : "font-serif-hebrew"}>
              {isEn ? 'North (N-NE)' : 'צפון (צפ\'-מז\')'}
            </text>
            <text y="42" textAnchor="middle" fontSize="8" fill="#523b26" className={isEn ? "font-serif" : "font-serif-hebrew"}>
              {isEn ? 'South' : 'דרום'}
            </text>
          </g>

          {/* Scale Bar in Biblical Cubits (אמות) and Meters */}
          <g transform="translate(100, 880)">
            <rect x="-10" y="-18" width={isEn ? 175 : 160} height="38" rx="4" fill="#fbf6eb" stroke="#a3855e" strokeWidth="1" />
            <line x1="0" y1="0" x2="140" y2="0" stroke="#312214" strokeWidth="2.5" />
            <line x1="0" y1="-4" x2="0" y2="4" stroke="#312214" strokeWidth="2.5" />
            <line x1="70" y1="-3" x2="70" y2="3" stroke="#312214" strokeWidth="2" />
            <line x1="140" y1="-4" x2="140" y2="4" stroke="#312214" strokeWidth="2.5" />
            
            <text x="0" y="-7" textAnchor="middle" fontSize="8" fill="#3e2916" className="font-mono">0</text>
            <text x="70" y="-7" textAnchor="middle" fontSize="8" fill="#3e2916" className="font-mono">{isEn ? '250 Cubits' : '250 אמה'}</text>
            <text x="140" y="-7" textAnchor="middle" fontSize="8" fill="#3e2916" className="font-mono">{isEn ? '500 Cubits' : '500 אמה'}</text>
            <text x="70" y="14" textAnchor="middle" fontSize="8" fill="#5e4126" className={`${isEn ? 'font-serif' : 'font-serif-hebrew'} font-medium`}>
              {isEn ? 'Approx. Scale (~250 Meters)' : 'קנה מידה משוער (~250 מטרים)'}
            </text>
          </g>

          {/* Academic Scholarly Label Banner on bottom right */}
          <g transform="translate(800, 915)">
            <text textAnchor="middle" fontSize="9" fill="#695138" className={isEn ? "font-serif" : "font-serif-hebrew"}>
              {isEn 
                ? 'Ancient Jerusalem in Persian Period • City of David & Temple Mount' 
                : 'ירושלים הקדומה בתקופה הפרסית • עיר דוד והר הבית'}
            </text>
            <text y="12" textAnchor="middle" fontSize="7.5" fill="#886f54">
              {isEn 
                ? 'Based on N. Avigad, K. Kenyon, E. Mazar excavations & the Book of Nehemiah' 
                : 'מבוסס על חפירות נחמן אביגד, קתלין קניון, אילת מזר וספר נחמיה'}
            </text>
          </g>
        </svg>
      </div>

      {/* Floating On-Screen Map Navigation Bar (Optimized for Mobile & Tablet thumbs) */}
      <div 
        className="absolute bottom-16 sm:bottom-20 left-3 sm:left-5 z-20 flex flex-col gap-1.5 pointer-events-auto"
        dir="ltr"
      >
        <div className="flex flex-col bg-[#faf6ee]/95 backdrop-blur-md border border-[#cebea9] rounded-xl shadow-lg p-1 text-[#4a341e]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoom(prev => Math.min(prev + 0.2, 3.5));
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg hover:bg-[#ebdcc8] active:bg-[#dfceb7] text-[#4a341e] transition-colors"
            title={isEn ? "Zoom In" : "הגדל תצוגה"}
            aria-label={isEn ? "Zoom in" : "הגדל תצוגה"}
          >
            <ZoomIn className="w-5 h-5 text-[#6b3e15]" />
          </button>

          <div className="w-full h-px bg-[#dfd0be]" />

          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoom(prev => Math.max(prev - 0.2, 0.35));
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg hover:bg-[#ebdcc8] active:bg-[#dfceb7] text-[#4a341e] transition-colors"
            title={isEn ? "Zoom Out" : "הקטן תצוגה"}
            aria-label={isEn ? "Zoom out" : "הקטן תצוגה"}
          >
            <ZoomOut className="w-5 h-5 text-[#6b3e15]" />
          </button>

          <div className="w-full h-px bg-[#dfd0be]" />

          <button
            onClick={(e) => {
              e.stopPropagation();
              setPan({ x: 0, y: 0 });
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg hover:bg-[#ebdcc8] active:bg-[#dfceb7] text-[#4a341e] transition-colors"
            title={isEn ? "Center Map" : "מרכז מפה"}
            aria-label={isEn ? "Center map" : "מרכז מפה"}
          >
            <Crosshair className="w-4 h-4 text-[#854d0e]" />
          </button>
        </div>

        {/* Zoom level badge & quick reset */}
        <div className="flex items-center justify-center bg-[#faf6ee]/90 backdrop-blur-xs border border-[#cebea9] rounded-lg px-2 py-1 shadow-sm text-[11px] font-mono text-[#5c3e23] select-none">
          {Math.round(zoom * 100)}%
        </div>
      </div>
    </div>
  );
};
