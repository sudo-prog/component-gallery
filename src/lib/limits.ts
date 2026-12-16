export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

// Validation constants synchronized verbatim with the gallery data blueprint
export const BLUEPRINT_LIMITS = {
  ID_REGEX: /^[a-zA-Z0-9_-]+$/,
  SLUG_REGEX: /^[a-z0-9-]+$/,
  TITLE_MAX: 120,
  SLUG_MAX: 120,
  COLLECTION_NAME_MAX: 80,
  COLLECTION_SLUG_MAX: 80,
  COLLECTION_DESC_MAX: 240,
  DESC_MAX: 500,
  MARKUP_MAX: 50000,
  CSS_MAX: 30000,
  SCRIPT_MAX: 50000,
  DEPS_MAX: 1000,
  SOURCE_URL_MAX: 500,
  CUSTOM_PROPS_MAX: 20,
  ARRAY_MAX: 10,
  TAG_MAX_LEN: 48,
} as const;

export function sanitizeStringList(items: string[]): string[] {
  return items
    .map((s) => s.trim().slice(0, BLUEPRINT_LIMITS.TAG_MAX_LEN))
    .filter(Boolean)
    .slice(0, BLUEPRINT_LIMITS.ARRAY_MAX);
}