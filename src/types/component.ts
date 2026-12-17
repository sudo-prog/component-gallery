export type FrameworkId =
  | 'react'
  | 'threejs'
  | 'webgl'
  | 'html'
  | 'vue'
  | 'svelte'
  | 'react-native';

export type PreviewBackdrop = 'dark' | 'light' | 'grid';

export type CustomPropType = 'number' | 'color' | 'boolean' | 'text' | 'select';

export interface CustomPropControl {
  key: string;
  label: string;
  type: CustomPropType;
  value: number | string | boolean;
  defaultValue: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  unit?: string;
}

export interface ComponentCollection {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ComponentItem {
  id: string;
  ownerId: string;
  title: string;
  slug: string;
  description: string;
  framework: FrameworkId;
  libraries: string[];
  tags: string[];
  collectionId?: string;
  codeMarkup: string;
  codeCss: string;
  codeScript: string;
  dependencies: string;
  sourceUrl?: string;
  customProps?: CustomPropControl[];
  demoHints?: string[];
  previewBg: PreviewBackdrop;
  isFavorite: boolean;
  starRating?: number;
  createdAtMs: number;
  updatedAtMs: number;
  isStarter?: boolean;
}

export interface FrameworkMeta {
  id: FrameworkId;
  label: string;
  fileExt: string;
  markupLabel: string;
  scriptLabel: string;
  livePreviewSupported: boolean;
}

export const FRAMEWORKS: FrameworkMeta[] = [
  {
    id: 'react',
    label: 'React',
    fileExt: 'tsx',
    markupLabel: 'Component (TSX)',
    scriptLabel: 'Helpers (TS)',
    livePreviewSupported: true,
  },
  {
    id: 'threejs',
    label: 'Three.js',
    fileExt: 'ts',
    markupLabel: 'Overlay (HTML)',
    scriptLabel: 'Scene (JS/TS)',
    livePreviewSupported: true,
  },
  {
    id: 'webgl',
    label: 'WebGL / GLSL',
    fileExt: 'glsl',
    markupLabel: 'Fragment Shader',
    scriptLabel: 'WebGL Setup (JS)',
    livePreviewSupported: true,
  },
  {
    id: 'html',
    label: 'HTML / JS',
    fileExt: 'html',
    markupLabel: 'Markup (HTML)',
    scriptLabel: 'Script (JS)',
    livePreviewSupported: true,
  },
  {
    id: 'vue',
    label: 'Vue 3',
    fileExt: 'vue',
    markupLabel: 'Template / SFC',
    scriptLabel: 'Setup Script',
    livePreviewSupported: true,
  },
  {
    id: 'svelte',
    label: 'Svelte',
    fileExt: 'svelte',
    markupLabel: 'Markup',
    scriptLabel: 'Script',
    livePreviewSupported: false,
  },
  {
    id: 'react-native',
    label: 'React Native',
    fileExt: 'tsx',
    markupLabel: 'Component (TSX)',
    scriptLabel: 'Styles / Utils',
    livePreviewSupported: false,
  },
];

export const COMMON_LIBRARIES: { id: string; label: string; pkg?: string }[] = [
  { id: 'tailwind', label: 'Tailwind CSS', pkg: 'tailwindcss' },
  { id: 'gsap', label: 'GSAP', pkg: 'gsap' },
  { id: 'three', label: 'Three.js', pkg: 'three' },
  { id: 'glsl', label: 'GLSL Shaders' },
  { id: 'lucide', label: 'Lucide Icons', pkg: 'lucide-react' },
  { id: 'motion', label: 'Motion', pkg: 'framer-motion' },
  { id: 'vanilla-css', label: 'Vanilla CSS' },
];

export function getFrameworkMeta(id: FrameworkId): FrameworkMeta {
  return FRAMEWORKS.find((f) => f.id === id) ?? FRAMEWORKS[0];
}

export function slugify(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'component';
}

export function toPascalCase(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('') || 'Component';
}
