
export type Priority = 'now' | 'next' | 'later' | null;

export interface WardrobePiece {
  id: string;
  name: string;
  category: 'hat' | 'layer' | 'top' | 'pants' | 'shoes';
  colorHex: string;
  colorName: string;
  owned: boolean;
  inCart: boolean;
  price?: number;
  priority?: Priority;
}

export const COLORS = {
  black: '#0d0d0d',
  charcoal: '#3d3d3d',
  navy: '#1a2f4a',
  white: '#fafafa',
  olive: '#4a5240',
  forest: '#1e3d31',
  saffron: '#c9962b',
  terracotta: '#a85a3c',
  wine: '#5c2434',
  grey: '#9ca3af',
  denim: '#3b5879', // Medium wash
  khaki: '#c2b280',
};

export const WARDROBE_DATA: WardrobePiece[] = [
  // HATS
  { id: 'h1', name: 'Realtree Camo', category: 'hat', colorHex: COLORS.olive, colorName: 'Camo', owned: true, inCart: false },
  { id: 'h2', name: 'Khaki Dad Hat', category: 'hat', colorHex: COLORS.khaki, colorName: 'Khaki', owned: true, inCart: false },
  { id: 'h3', name: 'Navy Alaskan Bowl', category: 'hat', colorHex: COLORS.navy, colorName: 'Navy', owned: true, inCart: false },
  { id: 'h4', name: 'Black Dad Hat', category: 'hat', colorHex: COLORS.black, colorName: 'Black', owned: true, inCart: false },
  { id: 'h5', name: 'White Hat', category: 'hat', colorHex: COLORS.white, colorName: 'White', owned: true, inCart: false },
  { id: 'h6', name: 'Braves Hat', category: 'hat', colorHex: COLORS.navy, colorName: 'Navy', owned: true, inCart: false },
  
  // LAYERS
  { id: 'l1', name: 'Charcoal Overshirt', category: 'layer', colorHex: COLORS.charcoal, colorName: 'Charcoal', owned: false, inCart: false, price: 80, priority: 'next' },
  { id: 'l2', name: 'Olive Chore Coat', category: 'layer', colorHex: COLORS.olive, colorName: 'Olive', owned: false, inCart: false, price: 120, priority: 'later' },
  { id: 'l3', name: 'Navy Bomber', category: 'layer', colorHex: COLORS.navy, colorName: 'Navy', owned: true, inCart: false },
  { id: 'l4', name: 'Black Bomber', category: 'layer', colorHex: COLORS.black, colorName: 'Black', owned: false, inCart: false, price: 100, priority: 'later' },
  { id: 'l5', name: 'Saffron Hoodie', category: 'layer', colorHex: COLORS.saffron, colorName: 'Saffron', owned: true, inCart: false },
  { id: 'l6', name: 'Grey Crewneck', category: 'layer', colorHex: COLORS.grey, colorName: 'Grey', owned: true, inCart: false },
  { id: 'l7', name: 'Woodland Sweater', category: 'layer', colorHex: COLORS.forest, colorName: 'Forest', owned: false, inCart: true, price: 59, priority: 'now' },
  { id: 'l8', name: 'Wine Crewneck', category: 'layer', colorHex: COLORS.wine, colorName: 'Wine', owned: false, inCart: false, priority: 'later' },
  { id: 'l9', name: 'No Layer', category: 'layer', colorHex: 'transparent', colorName: 'None', owned: true, inCart: false },

  // TOPS
  { id: 't1', name: 'Sage Green Tee', category: 'top', colorHex: '#8da399', colorName: 'Sage', owned: true, inCart: false },
  { id: 't2', name: 'Navy Button Down', category: 'top', colorHex: COLORS.navy, colorName: 'Navy', owned: true, inCart: false },
  { id: 't3', name: 'Tan Striped Shirt', category: 'top', colorHex: '#d2b48c', colorName: 'Tan', owned: true, inCart: false },
  { id: 't4', name: 'White Tee', category: 'top', colorHex: COLORS.white, colorName: 'White', owned: false, inCart: false, price: 15, priority: 'next' },
  { id: 't5', name: 'Black Tee', category: 'top', colorHex: COLORS.black, colorName: 'Black', owned: false, inCart: false, price: 15, priority: 'next' },
  { id: 't6', name: 'Saffron Tee', category: 'top', colorHex: COLORS.saffron, colorName: 'Saffron', owned: false, inCart: false, price: 20, priority: 'next' },
  { id: 't7', name: 'Terracotta Tee', category: 'top', colorHex: COLORS.terracotta, colorName: 'Terracotta', owned: false, inCart: false, price: 20, priority: 'next' },
  { id: 't8', name: 'Olive Tee', category: 'top', colorHex: COLORS.olive, colorName: 'Olive', owned: false, inCart: false, priority: 'next' },

  // PANTS
  { id: 'p1', name: 'Black Drawstring', category: 'pants', colorHex: COLORS.black, colorName: 'Black', owned: true, inCart: false },
  { id: 'p2', name: 'Black Chinos', category: 'pants', colorHex: COLORS.black, colorName: 'Black', owned: false, inCart: true, price: 69, priority: 'now' },
  { id: 'p3', name: 'Medium Wash Denim', category: 'pants', colorHex: COLORS.denim, colorName: 'Denim', owned: false, inCart: false, price: 90, priority: 'later' },

  // SHOES
  { id: 's1', name: 'Nike SB (B&W)', category: 'shoes', colorHex: COLORS.black, colorName: 'Black/White', owned: true, inCart: false },
  { id: 's2', name: 'White Air Forces', category: 'shoes', colorHex: COLORS.white, colorName: 'White', owned: true, inCart: false },
  { id: 's3', name: 'Nike Blazer Low 77', category: 'shoes', colorHex: COLORS.white, colorName: 'White', owned: true, inCart: false },
  { id: 's4', name: 'Reebok Club C', category: 'shoes', colorHex: '#e5e5e5', colorName: 'White/Grey', owned: false, inCart: true, price: 71, priority: 'now' },
  { id: 's5', name: 'Nike Court Shot', category: 'shoes', colorHex: COLORS.white, colorName: 'White', owned: false, inCart: true, price: 80, priority: 'now' },
  { id: 's6', name: 'Black Loafers', category: 'shoes', colorHex: COLORS.black, colorName: 'Black', owned: false, inCart: false, price: 150, priority: 'later' },
];

export interface Preset {
  name: string;
  pieces: {
    hat?: string;
    layer?: string;
    top: string;
    pants: string;
    shoes: string;
  }
}

export const PRESETS: Preset[] = [
  {
    name: 'Earth Tones',
    pieces: { hat: 'h1', layer: 'l2', top: 't4', pants: 'p3', shoes: 's4' }
  },
  {
    name: 'All Black + Pop',
    pieces: { hat: 'h4', layer: 'l4', top: 't6', pants: 'p1', shoes: 's1' }
  },
  {
    name: 'Workwear',
    pieces: { hat: 'h2', layer: 'l2', top: 't3', pants: 'p3', shoes: 's6' }
  },
  {
    name: 'Clean Minimal',
    pieces: { hat: 'h5', layer: 'l9', top: 't4', pants: 'p2', shoes: 's2' }
  },
  {
    name: 'Forest + Saffron',
    pieces: { hat: 'h1', layer: 'l7', top: 't6', pants: 'p3', shoes: 's4' }
  },
  {
    name: 'Navy Stack',
    pieces: { hat: 'h3', layer: 'l3', top: 't2', pants: 'p3', shoes: 's5' }
  }
];
