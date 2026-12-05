export type TabType = 'roulette' | 'profile' | 'wardrobe' | 'hairstyles' | 'furry' | 'myocs' | 'manage';

export interface OCAttributeImage {
  label: string;
  image: string;
  badge?: string;
  surface?: 'light' | 'dark';
}

export interface OCAttributeValue {
  category: string;
  icon: string;
  groupId: string;
  value: string;
  color: string;
  images?: OCAttributeImage[];
}

export interface HairstyleItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  sections: string[];
  paragraphs: string[];
  images: string[];
  sourceUrl: string;
}

export type AgeGroup = 'crianca' | 'adolescente' | 'jovem-adulto' | 'adulto' | 'idoso';

export interface CategoryGroup {
  id: string;
  name: string;
  icon: string;
  color: string;
  hiddenFromRoulette?: boolean;
}

export interface RouletteItem {
  text: string;
  color: string;
}

export interface RouletteCategory {
  id: string;
  groupId: string;
  name: string;
  icon: string;
  items: RouletteItem[];
}

export interface WardrobePiece {
  name: string;
  image: string;
  cut: string;
  details: string;
  recommendedMaterials: string[];
  hardware: string[];
  styles: string[];
}

export interface WardrobeLayer {
  id: string;
  label: string;
  icon: string;
  order: number;
  desc: string;
  items: WardrobePiece[];
}

export interface MaterialSample {
  name: string;
  image: string;
  category: string;
  behavior: string;
  lightResponse: string;
  compatibleStyles: string[];
}

export interface HardwareProfile {
  name: string;
  image: string;
  closures: string;
  connectors: string;
  reinforcements?: string;
  finish: string;
  compatibleStyles: string[];
}
