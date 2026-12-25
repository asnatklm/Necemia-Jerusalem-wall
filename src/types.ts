export type SymbolType = 
  | 'gate'          // Red diamond
  | 'tower'         // Yellow triangle
  | 'water'         // Blue circle
  | 'garden'        // Green pentagon
  | 'royal'         // Purple hexagon
  | 'disputed';     // Dashed purple rectangle

export interface GeoFeature {
  id: string;
  nameHe: string;
  nameEn?: string;
  type: 'sacred' | 'ophel' | 'city_of_david' | 'valley' | 'hill';
  color: string;
  points: [number, number][]; // Isometric grid coordinates
  elevation: number;
  labelPos: [number, number];
  descriptionHe: string;
  descriptionEn?: string;
}

export interface Landmark {
  id: string;
  nameHe: string;
  nameEn?: string;
  symbol: SymbolType;
  x: number;
  y: number;
  elevation: number;
  isDisputed?: boolean;
  notesHe?: string;
  notesEn?: string;
}

export interface WallSegment {
  id: string;
  sectionNumber?: number;
  nameHe: string;
  nameEn?: string;
  from: [number, number, number]; // [x, y, elevation]
  to: [number, number, number];
  is1000Cubit?: boolean; // Orange thick segment
  isDisputed?: boolean;
  builderCardId?: number;
}

export interface BuilderCard {
  id: number;
  sectionTitleHe: string;
  sectionTitleEn: string;
  buildersHe: string;
  buildersEn: string;
  actionHe: string;
  actionEn: string;
  biblicalRef: string;
  biblicalRefEn: string;
  category: 'priests' | 'families' | 'craftsmen' | 'district_rulers' | 'women' | 'individuals' | 'settlements';
  settlementOrigin?: string;
  settlementOriginEn?: string;
  featuresIncludedHe: string[];
  featuresIncludedEn: string[];
  isHighlighted?: boolean;
  wallCoord: [number, number];
}

export interface HostileGroup {
  id: string;
  leaderHe: string;
  leaderEn: string;
  titleHe: string;
  titleEn: string;
  directionHe: string;
  directionEn: string;
  pos: [number, number];
  threatDescriptionHe: string;
  threatDescriptionEn: string;
}

export interface SecurityElement {
  id: string;
  type: 'guard' | 'worker_armed' | 'family_guard' | 'shofar_blower';
  pos: [number, number, number]; // [x, y, z]
  labelHe: string;
  labelEn: string;
  verseRefHe: string;
  verseRefEn: string;
}

export interface DisputedArea {
  id: string;
  nameHe: string;
  nameEn: string;
  rect: { x: number; y: number; width: number; height: number; rotation?: number };
  scholarlyNoteHe: string;
  scholarlyNoteEn: string;
}
