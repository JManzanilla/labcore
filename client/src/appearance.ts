export type ThemeMode = 'light' | 'dark';

export type BrandPreset =
  | 'sky'
  | 'teal'
  | 'indigo'
  | 'emerald'
  | 'blue'
  | 'cyan'
  | 'slate'
  | 'violet'
  | 'rose'
  | 'amber'
  | 'mint'
  | 'ocean';

export interface AppearanceConfig {
  theme: ThemeMode;
  preset: BrandPreset;
  radius: number;
  surface: 'solid';
}

export interface PresetStyle {
  label: string;
  swatch: string;      // Color de muestra para el selector
  gradient: string;    // Logo y botón principal
  sidebarBg: string;   // Fondo suave del menú lateral (modo claro)
  sidebarBorder: string;
  softBg: string;      // Píldora activa del menú
  softText: string;    // Texto activo del menú
  cardHover: string;   // Contorno y sombra suave al pasar el mouse por tarjetas
}

export const DEFAULT_APPEARANCE: AppearanceConfig = {
  theme: 'light',
  preset: 'sky',
  radius: 16,
  surface: 'solid',
};

export const BRAND_PRESETS: Record<BrandPreset, PresetStyle> = {
  sky: {
    label: 'Azul LabCore',
    swatch: '#0284c7',
    gradient: 'from-sky-400 to-sky-600',
    sidebarBg: 'bg-[#DFEEFC]',
    sidebarBorder: 'border-[#C3DAF0]',
    softBg: 'bg-white/85 dark:bg-sky-500/15',
    softText: 'text-[#0369A1] dark:text-sky-300',
    cardHover: 'hover:border-sky-400/70 hover:shadow-sky-500/10 dark:hover:border-sky-400/50',
  },
  teal: {
    label: 'Verde Agua Clínico',
    swatch: '#0d9488',
    gradient: 'from-teal-400 to-teal-600',
    sidebarBg: 'bg-[#DDF3F1]',
    sidebarBorder: 'border-[#B9E2DE]',
    softBg: 'bg-white/85 dark:bg-teal-500/15',
    softText: 'text-teal-700 dark:text-teal-300',
    cardHover: 'hover:border-teal-400/70 hover:shadow-teal-500/10 dark:hover:border-teal-400/50',
  },
  blue: {
    label: 'Azul Médico',
    swatch: '#2563eb',
    gradient: 'from-blue-400 to-blue-600',
    sidebarBg: 'bg-[#E1EAFC]',
    sidebarBorder: 'border-[#C2D4F6]',
    softBg: 'bg-white/85 dark:bg-blue-500/15',
    softText: 'text-blue-700 dark:text-blue-300',
    cardHover: 'hover:border-blue-400/70 hover:shadow-blue-500/10 dark:hover:border-blue-400/50',
  },
  indigo: {
    label: 'Índigo Diagnóstico',
    swatch: '#4f46e5',
    gradient: 'from-indigo-400 to-indigo-600',
    sidebarBg: 'bg-[#E6E7FA]',
    sidebarBorder: 'border-[#CBCDF0]',
    softBg: 'bg-white/85 dark:bg-indigo-500/15',
    softText: 'text-indigo-700 dark:text-indigo-300',
    cardHover: 'hover:border-indigo-400/70 hover:shadow-indigo-500/10 dark:hover:border-indigo-400/50',
  },
  cyan: {
    label: 'Cian Laboratorio',
    swatch: '#0891b2',
    gradient: 'from-cyan-400 to-cyan-600',
    sidebarBg: 'bg-[#DCF2F7]',
    sidebarBorder: 'border-[#B7E1EA]',
    softBg: 'bg-white/85 dark:bg-cyan-500/15',
    softText: 'text-cyan-700 dark:text-cyan-300',
    cardHover: 'hover:border-cyan-400/70 hover:shadow-cyan-500/10 dark:hover:border-cyan-400/50',
  },
  emerald: {
    label: 'Esmeralda Salud',
    swatch: '#059669',
    gradient: 'from-emerald-400 to-emerald-600',
    sidebarBg: 'bg-[#DEF3EA]',
    sidebarBorder: 'border-[#BBE3D2]',
    softBg: 'bg-white/85 dark:bg-emerald-500/15',
    softText: 'text-emerald-700 dark:text-emerald-300',
    cardHover: 'hover:border-emerald-400/70 hover:shadow-emerald-500/10 dark:hover:border-emerald-400/50',
  },
  ocean: {
    label: 'Océano Profundo',
    swatch: '#0369a1',
    gradient: 'from-sky-500 to-blue-700',
    sidebarBg: 'bg-[#DCE8F2]',
    sidebarBorder: 'border-[#BACFE1]',
    softBg: 'bg-white/85 dark:bg-sky-500/15',
    softText: 'text-sky-800 dark:text-sky-300',
    cardHover: 'hover:border-sky-500/70 hover:shadow-blue-600/10 dark:hover:border-sky-400/50',
  },
  slate: {
    label: 'Pizarra Ejecutiva',
    swatch: '#475569',
    gradient: 'from-slate-500 to-slate-700',
    sidebarBg: 'bg-[#E8EDF2]',
    sidebarBorder: 'border-[#CBD5E1]',
    softBg: 'bg-white/90 dark:bg-slate-700/60',
    softText: 'text-slate-800 dark:text-slate-200',
    cardHover: 'hover:border-slate-400/80 hover:shadow-slate-500/10 dark:hover:border-slate-500/60',
  },
  violet: {
    label: 'Violeta Biotecnología',
    swatch: '#7c3aed',
    gradient: 'from-violet-400 to-violet-600',
    sidebarBg: 'bg-[#ECE7FA]',
    sidebarBorder: 'border-[#D5CAF1]',
    softBg: 'bg-white/85 dark:bg-violet-500/15',
    softText: 'text-violet-700 dark:text-violet-300',
    cardHover: 'hover:border-violet-400/70 hover:shadow-violet-500/10 dark:hover:border-violet-400/50',
  },
  mint: {
    label: 'Menta Fresca',
    swatch: '#14b8a6',
    gradient: 'from-teal-300 to-emerald-500',
    sidebarBg: 'bg-[#E0F5F0]',
    sidebarBorder: 'border-[#BFE6DD]',
    softBg: 'bg-white/85 dark:bg-teal-500/15',
    softText: 'text-teal-800 dark:text-teal-300',
    cardHover: 'hover:border-teal-400/70 hover:shadow-emerald-500/10 dark:hover:border-teal-300/50',
  },
  rose: {
    label: 'Rosa Clínica',
    swatch: '#e11d48',
    gradient: 'from-rose-400 to-rose-600',
    sidebarBg: 'bg-[#FBE7EC]',
    sidebarBorder: 'border-[#F2C9D3]',
    softBg: 'bg-white/85 dark:bg-rose-500/15',
    softText: 'text-rose-700 dark:text-rose-300',
    cardHover: 'hover:border-rose-400/70 hover:shadow-rose-500/10 dark:hover:border-rose-400/50',
  },
  amber: {
    label: 'Ámbar Cálido',
    swatch: '#d97706',
    gradient: 'from-amber-400 to-amber-600',
    sidebarBg: 'bg-[#FAF0DD]',
    sidebarBorder: 'border-[#EED9B3]',
    softBg: 'bg-white/85 dark:bg-amber-500/15',
    softText: 'text-amber-800 dark:text-amber-300',
    cardHover: 'hover:border-amber-400/70 hover:shadow-amber-500/10 dark:hover:border-amber-400/50',
  },
};
  