import type { ComponentCollection, ComponentItem } from '../types/component.ts';

export interface GalleryStore {
  collections: ComponentCollection[];
  components: ComponentItem[];
  updatedAtMs: number;
}

export { getGalleryStore, saveGalleryStore, isGitHubBacked } from './githubStore.ts';
