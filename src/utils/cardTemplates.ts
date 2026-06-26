import {
  IndustryType,
  CardStyleType,
  CardLayoutType,
  CanvasPatternType,
  CardTemplateConfig,
} from '../types';

export const INDUSTRIES: IndustryType[] = [
  'Technology',
  'Creative & Design',
  'Medical & Health',
  'Real Estate',
  'Finance & Consulting',
  'Art & Photography',
  'Education & Science',
  'Law & Legal',
  'Culinary & Dining',
  'Music & Media',
];

export const STYLES: CardStyleType[] = [
  'Ultra Minimal',
  'Cyberpunk Neon',
  'Classic Gold',
  'Glassmorphism',
  'Neumorphic Soft',
  'Carbon Tech',
  'Eco Botanical',
  'Retro Grid',
  'Vibrant Pop',
  'Midnight Shadow',
];

export const LAYOUTS: CardLayoutType[] = [
  'Standard Column',
  'Centered Accent',
  'Split Row',
  'Landscape Badge',
  'Compact Minimal',
];

export const PATTERNS: CanvasPatternType[] = [
  'Solid Clean',
  'Mesh Gradient',
  'Tech Grid',
  'Radial Glow',
  'Dotted Texture',
];

// 8 base color palettes that get customized based on style
interface PaletteSeed {
  name: string;
  primary: string; // HEX
  secondary: string; // HEX
  bgBase: string; // e.g. slate-900, stone-950
  textPrimary: string;
  textSecondary: string;
}

export const PALETTES: PaletteSeed[] = [
  {
    name: 'Cobalt Deep',
    primary: '#1e40af',
    secondary: '#3b82f6',
    bgBase: 'slate-900',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-300',
  },
  {
    name: 'Rose Gold',
    primary: '#881337',
    secondary: '#fb7185',
    bgBase: 'zinc-900',
    textPrimary: 'text-stone-50',
    textSecondary: 'text-rose-100/90',
  },
  {
    name: 'Obsidian Emerald',
    primary: '#064e3b',
    secondary: '#10b981',
    bgBase: 'stone-950',
    textPrimary: 'text-zinc-50',
    textSecondary: 'text-emerald-100/95',
  },
  {
    name: 'Midnight Purple',
    primary: '#581c87',
    secondary: '#d8b4fe',
    bgBase: 'neutral-950',
    textPrimary: 'text-white',
    textSecondary: 'text-purple-200',
  },
  {
    name: 'Sunset Orange',
    primary: '#9a3412',
    secondary: '#f97316',
    bgBase: 'neutral-900',
    textPrimary: 'text-amber-50',
    textSecondary: 'text-orange-200',
  },
  {
    name: 'Carbon Steel',
    primary: '#374151',
    secondary: '#9ca3af',
    bgBase: 'gray-950',
    textPrimary: 'text-gray-100',
    textSecondary: 'text-gray-400',
  },
  {
    name: 'Onyx Amber',
    primary: '#78350f',
    secondary: '#fbbf24',
    bgBase: 'black',
    textPrimary: 'text-amber-50',
    textSecondary: 'text-amber-200/90',
  },
  {
    name: 'Sleek Crimson',
    primary: '#991b1b',
    secondary: '#f87171',
    bgBase: 'stone-950',
    textPrimary: 'text-white',
    textSecondary: 'text-red-200',
  },
];

// Generate typography configuration based on style
function getTypography(style: CardStyleType) {
  switch (style) {
    case 'Ultra Minimal':
      return {
        fontClass: 'font-sans tracking-tight',
        titleFontClass: 'font-sans font-normal uppercase tracking-widest',
      };
    case 'Classic Gold':
      return {
        fontClass: 'font-serif',
        titleFontClass: 'font-serif italic font-bold tracking-normal',
      };
    case 'Carbon Tech':
    case 'Cyberpunk Neon':
      return {
        fontClass: 'font-mono text-xs',
        titleFontClass: 'font-mono font-bold tracking-tight uppercase',
      };
    case 'Retro Grid':
      return {
        fontClass: 'font-mono tracking-tight',
        titleFontClass: 'font-sans font-extrabold uppercase italic tracking-wider',
      };
    case 'Vibrant Pop':
      return {
        fontClass: 'font-sans tracking-tight font-medium',
        titleFontClass: 'font-sans font-black tracking-tighter uppercase italic',
      };
    default:
      return {
        fontClass: 'font-sans',
        titleFontClass: 'font-sans font-semibold tracking-tight',
      };
  }
}

/**
 * Maps a single 1-based index (1 to 10000) directly to a rich CardTemplateConfig
 * mathematically, creating exactly 10,000 distinct visual template types.
 */
export function getTemplateById(id: number): CardTemplateConfig {
  // Clamp boundaries to [1, 10000]
  const validId = Math.max(1, Math.min(10000, id));
  const t = validId - 1;

  // Modulo math mapping to ensure even distribution
  const industryIdx = t % INDUSTRIES.length;
  const styleIdx = Math.floor(t / INDUSTRIES.length) % STYLES.length;
  const layoutIdx = Math.floor(t / (INDUSTRIES.length * STYLES.length)) % LAYOUTS.length;
  const patternIdx = Math.floor(t / (INDUSTRIES.length * STYLES.length * LAYOUTS.length)) % PATTERNS.length;
  const paletteIdx = Math.floor(t / (INDUSTRIES.length * STYLES.length * LAYOUTS.length * PATTERNS.length)) % PALETTES.length;

  const industry = INDUSTRIES[industryIdx];
  const style = STYLES[styleIdx];
  const layout = LAYOUTS[layoutIdx];
  const pattern = PATTERNS[patternIdx];
  const activePalette = PALETTES[paletteIdx];

  const typography = getTypography(style);

  // Customize the palette classes & styling depending on the theme style
  let customPalette = {
    name: `${activePalette.name} x ${style}`,
    primary: activePalette.primary,
    secondary: activePalette.secondary,
    cardBg: `bg-${activePalette.bgBase}/95 backdrop-blur-sm`,
    textPrimary: activePalette.textPrimary,
    textSecondary: activePalette.textSecondary,
    border: 'border-white/10',
    glow: 'shadow-2xl shadow-black/50',
  };

  // Overlay specific visual aesthetics based on the major vibe "style"
  switch (style) {
    case 'Ultra Minimal':
      customPalette.cardBg = 'bg-white border border-neutral-200/80 shadow-sm';
      customPalette.primary = '#171717';
      customPalette.secondary = '#737373';
      customPalette.textPrimary = 'text-neutral-900';
      customPalette.textSecondary = 'text-neutral-500';
      customPalette.border = 'border-neutral-100';
      customPalette.glow = 'shadow-xs';
      break;

    case 'Cyberpunk Neon':
      // Overwrite with fluorescent neon colors
      const neonGlows = [
        'shadow-[0_0_15px_rgba(236,72,153,0.4)]',
        'shadow-[0_0_15px_rgba(34,211,238,0.4)]',
        'shadow-[0_0_15px_rgba(168,85,247,0.4)]',
        'shadow-[0_0_15px_rgba(244,63,94,0.4)]',
      ];
      customPalette.cardBg = 'bg-slate-950 border border-pink-500/30';
      customPalette.primary = '#0f172a';
      customPalette.secondary = paletteIdx % 2 === 0 ? '#ec4899' : '#06b6d4'; // neon pink or neon cyan
      customPalette.textPrimary = 'text-white font-mono';
      customPalette.textSecondary = paletteIdx % 2 === 0 ? 'text-pink-300' : 'text-cyan-300';
      customPalette.border = 'border-pink-500/20';
      customPalette.glow = neonGlows[paletteIdx % neonGlows.length];
      break;

    case 'Classic Gold':
      customPalette.cardBg = 'bg-neutral-950 border-2 border-amber-500/30';
      customPalette.primary = '#171717';
      customPalette.secondary = '#fbbf24'; // beautiful amber gold
      customPalette.textPrimary = 'text-amber-100 font-serif';
      customPalette.textSecondary = 'text-amber-300/70 font-serif';
      customPalette.border = 'border-amber-500/20';
      customPalette.glow = 'shadow-[0_4px_25px_rgba(251,191,36,0.15)]';
      break;

    case 'Glassmorphism':
      customPalette.cardBg = 'bg-white/10 backdrop-blur-md border border-white/20';
      customPalette.textPrimary = 'text-white';
      customPalette.textSecondary = 'text-white/70';
      customPalette.border = 'border-white/20';
      customPalette.glow = 'shadow-[0_8px_32px_0_rgba(31,135,244,0.12)]';
      break;

    case 'Neumorphic Soft':
      customPalette.cardBg = 'bg-[#e0e5ec] shadow-[9px_9px_16px_rgba(163,177,198,0.6),_-9px_-9px_16px_rgba(255,255,255,0.7)]';
      customPalette.primary = '#e0e5ec';
      customPalette.secondary = '#3b82f6';
      customPalette.textPrimary = 'text-slate-800';
      customPalette.textSecondary = 'text-slate-500';
      customPalette.border = 'border-slate-100/50';
      customPalette.glow = 'shadow-xs';
      break;

    case 'Carbon Tech':
      customPalette.cardBg = 'bg-neutral-900 border border-neutral-700/80 shadow-[0_0_20px_rgba(100,116,139,0.15)]';
      customPalette.textPrimary = 'text-zinc-50';
      customPalette.textSecondary = 'text-emerald-400';
      customPalette.secondary = '#10b981';
      customPalette.border = 'border-neutral-800';
      customPalette.glow = 'shadow-2xl';
      break;

    case 'Eco Botanical':
      customPalette.cardBg = 'bg-stone-50 border border-emerald-800/10 shadow-md';
      customPalette.primary = '#15803d'; // green-700
      customPalette.secondary = '#16a34a';
      customPalette.textPrimary = 'text-emerald-950 font-sans';
      customPalette.textSecondary = 'text-stone-600 font-sans';
      customPalette.border = 'border-stone-100';
      customPalette.glow = 'shadow-emerald-950/5';
      break;

    case 'Retro Grid':
      customPalette.cardBg = 'bg-indigo-950 border border-indigo-400/40';
      customPalette.secondary = '#f472b6'; // hot pink
      customPalette.textPrimary = 'text-cyan-200';
      customPalette.textSecondary = 'text-indigo-200';
      customPalette.border = 'border-indigo-500/20';
      customPalette.glow = 'shadow-[5px_5px_0px_0px_rgba(244,114,182,1)]';
      break;

    case 'Vibrant Pop':
      customPalette.cardBg = 'bg-yellow-100 border-4 border-black';
      customPalette.primary = '#fef08a';
      customPalette.secondary = '#ef4444'; // intense red
      customPalette.textPrimary = 'text-neutral-950 font-bold';
      customPalette.textSecondary = 'text-neutral-800 font-medium';
      customPalette.border = 'border-black';
      customPalette.glow = 'shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]';
      break;

    case 'Midnight Shadow':
      customPalette.cardBg = 'bg-zinc-950 border border-zinc-800';
      customPalette.primary = '#18181b';
      customPalette.secondary = '#f4f4f5';
      customPalette.textPrimary = 'text-zinc-50';
      customPalette.textSecondary = 'text-zinc-500';
      customPalette.border = 'border-zinc-900';
      customPalette.glow = 'shadow-[0_10px_30px_rgba(0,0,0,0.8)]';
      break;
  }

  return {
    templateId: validId,
    industry,
    style,
    layout,
    pattern,
    colorPalette: customPalette,
    typography,
  };
}

/**
 * Filter a dynamic subset from the 10,000 range based on criteria
 */
export function filterTemplates({
  industry,
  style,
  layout,
  searchQuery,
  limit = 24,
  offset = 0,
}: {
  industry?: IndustryType | 'All';
  style?: CardStyleType | 'All';
  layout?: CardLayoutType | 'All';
  searchQuery?: string;
  limit?: number;
  offset?: number;
}) {
  const resultIds: number[] = [];
  const searchLower = searchQuery?.toLowerCase().trim() || '';

  // We scan through the 10,000 array using mathematical checks
  // This is lightning fast as it is mathematical and doesn't load 10,000 objects in memory!
  for (let i = 1; i <= 10000; i++) {
    const t = i - 1;

    // Check industry
    if (industry && industry !== 'All') {
      const idx = t % INDUSTRIES.length;
      if (INDUSTRIES[idx] !== industry) continue;
    }

    // Check style
    if (style && style !== 'All') {
      const idx = Math.floor(t / INDUSTRIES.length) % STYLES.length;
      if (STYLES[idx] !== style) continue;
    }

    // Check layout
    if (layout && layout !== 'All') {
      const idx = Math.floor(t / (INDUSTRIES.length * STYLES.length)) % LAYOUTS.length;
      if (LAYOUTS[idx] !== layout) continue;
    }

    // Search query matches
    if (searchLower) {
      const template = getTemplateById(i);
      const isMatch =
        template.industry.toLowerCase().includes(searchLower) ||
        template.style.toLowerCase().includes(searchLower) ||
        template.layout.toLowerCase().includes(searchLower) ||
        `#${i}`.includes(searchLower) ||
        `card ${i}`.includes(searchLower) ||
        template.colorPalette.name.toLowerCase().includes(searchLower);

      if (!isMatch) continue;
    }

    resultIds.push(i);
  }

  const paginatedIds = resultIds.slice(offset, offset + limit);

  return {
    total: resultIds.length,
    ids: paginatedIds,
  };
}
