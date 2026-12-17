import type { ComponentItem } from '../types/component.ts';
import { REACTBITS_CATALOG_META } from './reactbitsCatalogMeta.ts';
import { STARTER_COMPONENTS } from './starterComponents.ts';

const NOW = Date.now();

const STARTER_BY_SLUG = new Map<string, ComponentItem>();
for (const item of STARTER_COMPONENTS) {
  STARTER_BY_SLUG.set(item.slug, item);
}

export const BUILT_IN_COMPONENTS_239: ComponentItem[] = REACTBITS_CATALOG_META.map((entry, idx) => {
  const curated = STARTER_BY_SLUG.get(entry.slug);
  if (curated) {
    const rating = typeof curated.starRating === 'number' ? curated.starRating : curated.isFavorite ? 5 : 0;
    return {
      ...curated,
      id: entry.id,
      slug: entry.slug,
      collectionId: curated.collectionId || entry.collectionId,
      sourceUrl: curated.sourceUrl || entry.sourceUrl,
      starRating: rating,
      isFavorite: rating > 0,
      isStarter: true,
    };
  }

  return {
    id: entry.id,
    ownerId: 'starter',
    title: entry.title,
    slug: entry.slug,
    description: entry.description,
    framework: entry.framework,
    libraries: entry.libraries,
    tags: entry.tags,
    collectionId: entry.collectionId,
    codeMarkup: '',
    codeCss: '',
    codeScript: '',
    dependencies: entry.dependencies,
    sourceUrl: entry.sourceUrl,
    customProps: entry.customProps,
    demoHints: entry.demoHints,
    previewBg: 'dark',
    isFavorite: false,
    starRating: 0,
    createdAtMs: NOW - (REACTBITS_CATALOG_META.length - idx) * 60000,
    updatedAtMs: NOW - (REACTBITS_CATALOG_META.length - idx) * 60000,
    isStarter: true,
  };
});

export const BUILT_IN_BY_ID = new Map<string, ComponentItem>(
  BUILT_IN_COMPONENTS_239.map((item) => [item.id, item]),
);

export const BUILT_IN_NAME_BY_SLUG = new Map<string, string>(
  REACTBITS_CATALOG_META.map((entry) => [entry.slug, entry.name]),
);
