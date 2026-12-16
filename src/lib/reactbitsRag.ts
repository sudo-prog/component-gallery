import { REACTBITS_REFERENCE, type ReactBitsRefEntry } from '../data/reactbitsReference.ts';
import type { CustomPropControl, FrameworkId } from '../types/component.ts';

export interface ReactBitsRagMatch {
  entry: ReactBitsRefEntry;
  score: number;
  reasons: string[];
}

export interface RagClassificationResult {
  matches: ReactBitsRagMatch[];
  suggestedCategory: string;
  tags: string[];
  descriptionHint?: string;
  detectedArchetypes: string[];
}

const REDUNDANT_NOISE_TAGS = new Set([
  'html',
  'css',
  'js',
  'javascript',
  'typescript',
  'tsx',
  'jsx',
  'react',
  'vue',
  'svelte',
  'react-native',
  'threejs',
  'webgl',
  'vanilla-css',
  'tailwind',
  'tailwindcss',
  'component',
  'components',
  'code',
  'demo',
  'example',
  'preview',
  'study',
  'studies',
  'motion-studies',
  'designbookmark',
  'reactbits',
  'ui',
  'web',
  'app',
  'http',
  'https',
  'www',
  'com',
  'dev',
  'org',
  'io',
  'net',
  'docs',
  'index',
  'src',
  'get-started',
  'imported',
  'custom',
  'reusable',
  'style',
  'styles',
  'script',
  'markup',
  'body',
  'head',
  'title',
  'var',
  'const',
  'function',
  'return',
  'div',
  'span',
]);

function normalizeToken(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .map((t) => t.replace(/^-+|-+$/g, ''))
    .filter((t) => t.length >= 2 && !REDUNDANT_NOISE_TAGS.has(t));
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      dp[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : Math.min(prev + 1, dp[j] + 1, dp[j - 1] + 1);
      prev = tmp;
    }
  }
  return dp[n];
}

function scoreEntryForTerm(entry: ReactBitsRefEntry, term: string): { score: number; reason?: string } {
  const nameLower = entry.name.toLowerCase();
  const compactName = nameLower.replace(/[^a-z0-9]/g, '');
  const compactTerm = term.replace(/[^a-z0-9]/g, '');
  const catLower = entry.category.toLowerCase();
  const descLower = entry.description.toLowerCase();
  const tagsLower = entry.tags.map((t) => t.toLowerCase());

  if (!compactTerm) return { score: 0 };

  if (nameLower === term || compactName === compactTerm) {
    return { score: 100, reason: 'exact-name' };
  }
  if (nameLower.startsWith(term) || compactName.startsWith(compactTerm)) {
    return { score: 86, reason: 'name-prefix' };
  }
  if (nameLower.includes(term) || compactName.includes(compactTerm)) {
    return { score: 74, reason: 'name-match' };
  }
  if (tagsLower.some((t) => t === term || t.replace(/[^a-z0-9]/g, '') === compactTerm)) {
    return { score: 68, reason: 'tag-exact' };
  }
  if (tagsLower.some((t) => t.includes(term) || term.includes(t))) {
    return { score: 52, reason: 'tag-partial' };
  }
  if (catLower.includes(term)) {
    return { score: 36, reason: 'category' };
  }
  if (descLower.includes(term)) {
    return { score: 28, reason: 'description' };
  }
  if (compactTerm.length >= 4 && compactName.length >= 4) {
    const dist = levenshtein(compactName, compactTerm);
    const maxDist = compactTerm.length <= 5 ? 1 : 2;
    if (dist <= maxDist) {
      return { score: 18, reason: 'fuzzy-name' };
    }
  }
  return { score: 0 };
}

export function queryReactBitsRag(query: string, limit = 8): ReactBitsRagMatch[] {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    return REACTBITS_REFERENCE.slice(0, limit).map((entry) => ({
      entry,
      score: 1,
      reasons: ['catalog'],
    }));
  }

  const terms = tokenize(clean);
  if (terms.length === 0) return [];

  const scored: ReactBitsRagMatch[] = [];

  for (const entry of REACTBITS_REFERENCE) {
    let total = 0;
    let hits = 0;
    const reasons = new Set<string>();

    for (const term of terms) {
      const res = scoreEntryForTerm(entry, term);
      if (res.score > 0) {
        total += res.score;
        hits++;
        if (res.reason) reasons.add(res.reason);
      }
    }

    if (hits > 0) {
      const coverageBonus = hits === terms.length ? 25 : 0;
      const finalScore = Math.round((total / terms.length) + coverageBonus + hits * 6);
      scored.push({
        entry,
        score: finalScore,
        reasons: Array.from(reasons),
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

interface SemanticSignal {
  tag: string;
  archetype?: string;
  pattern: RegExp;
  weight: number;
}

const SEMANTIC_SIGNALS: SemanticSignal[] = [
  { tag: 'gooey', archetype: 'goo-menu', pattern: /\bgoo\b|feGaussianBlur|#goo|goo-layer|gooBlur/i, weight: 10 },
  { tag: 'menu', archetype: 'menu', pattern: /\b(menu|popover|dropdown|sub-?buttons?|radial-menu)\b|aria-expanded/i, weight: 8 },
  { tag: 'toast', pattern: /\btoast\b|toasting|toastTimer/i, weight: 8 },
  { tag: 'spring', archetype: 'spring-physics', pattern: /\bspring\s*\(|stiffness|damping|animateMotion|framer-motion|elastic\.out/i, weight: 8 },
  { tag: 'svg-filter', pattern: /<feGaussianBlur|<feColorMatrix|<filter\s+id=/i, weight: 7 },
  { tag: 'magnetic', archetype: 'magnetic', pattern: /\bmagnetic\b|magnet|pointermove.*getBoundingClientRect|pull\b/i, weight: 8 },
  { tag: 'ribbon', archetype: 'chart', pattern: /\bribbon\b|sparkline|polyline|token usage|scrub/i, weight: 8 },
  { tag: 'chart', archetype: 'chart', pattern: /\b(chart|graph|waveform|telemetry|metrics?|area-chart)\b/i, weight: 7 },
  { tag: 'dock', archetype: 'dock', pattern: /\bdock\b|magnif|fisheye/i, weight: 8 },
  { tag: 'switch', archetype: 'toggle', pattern: /role=["']switch["']|\btoggle\b|squish-switch/i, weight: 8 },
  { tag: 'button', archetype: 'button', pattern: /<button\b|role=["']button["']|\bhold-?button\b|\bcta\b/i, weight: 5 },
  { tag: 'card', archetype: 'card', pattern: /\b(card|tilt|spotlight|bento|flip-card)\b/i, weight: 6 },
  { tag: 'modal', archetype: 'overlay', pattern: /\b(modal|dialog|drawer|command-?palette|sheet)\b/i, weight: 7 },
  { tag: 'carousel', archetype: 'carousel', pattern: /\b(carousel|slider|swipe|deck|stack)\b/i, weight: 7 },
  { tag: 'particles', archetype: 'particles', pattern: /\b(particles?|confetti|sparks?|pointsMaterial)\b/i, weight: 8 },
  { tag: 'shader', archetype: 'shader', pattern: /\b(gl_FragColor|shader|aurora|glsl|fragment|uniform\s+float)\b/i, weight: 9 },
  { tag: '3d', archetype: 'three', pattern: /\b(THREE\.|PerspectiveCamera|TorusKnot|OrbitControls|MeshPhysicalMaterial)\b/i, weight: 8 },
  { tag: 'text', archetype: 'text-animation', pattern: /\b(split-?text|blur-?text|typewriter|decrypted|scramble|marquee|shiny-?text)\b/i, weight: 7 },
  { tag: 'counter', archetype: 'counter', pattern: /\b(counter|odometer|rolling-?number|count-?up)\b/i, weight: 8 },
  { tag: 'drag', pattern: /\b(setPointerCapture|pointerdown|draggable|drag)\b/i, weight: 5 },
  { tag: 'tooltip', pattern: /\b(tooltip|popover|hover-card)\b|\.tip\b/i, weight: 4 },
  { tag: 'timeline', pattern: /\b(timeline|scrubber|playhead|chapter|trim)\b/i, weight: 7 },
  { tag: 'loader', pattern: /\b(spinner|skeleton|progress|loading)\b/i, weight: 6 },
];

const CATEGORY_MAP: Record<ReactBitsRefEntry['category'], string> = {
  Micro: 'Micro Interactions',
  Animations: 'Animations',
  Backgrounds: 'Backgrounds & 3D',
  TextAnimations: 'Text Animations',
  Components: 'Components',
};

export function classifyComponentWithRag(input: {
  code: string;
  title: string;
  description?: string;
  sourceUrl?: string;
  framework: FrameworkId;
  libraries: string[];
}): RagClassificationResult {
  const { code, title, description = '', sourceUrl, framework, libraries } = input;
  const combinedText = `${title}\n${description}\n${code.slice(0, 14000)}`;

  // 1. Collect strong domain/functional cues from code + title
  const detectedSignals: { tag: string; weight: number; archetype?: string }[] = [];
  const archetypes = new Set<string>();

  for (const sig of SEMANTIC_SIGNALS) {
    if (sig.pattern.test(combinedText)) {
      detectedSignals.push({ tag: sig.tag, weight: sig.weight, archetype: sig.archetype });
      if (sig.archetype) archetypes.add(sig.archetype);
    }
  }

  // 2. Build a concise query for ReactBits RAG lookup (title + top cues + URL slug)
  const urlSlugTerms: string[] = [];
  if (sourceUrl) {
    try {
      const parsed = new URL(sourceUrl.startsWith('http') ? sourceUrl : `https://${sourceUrl}`);
      const segments = parsed.pathname.split('/').filter(Boolean);
      const last = segments[segments.length - 1];
      if (last && !REDUNDANT_NOISE_TAGS.has(last.toLowerCase())) {
        urlSlugTerms.push(...tokenize(last));
      }
    } catch {
      // ignore invalid URL
    }
  }

  const queryTerms = Array.from(
    new Set([
      ...tokenize(title),
      ...urlSlugTerms,
      ...detectedSignals
        .sort((a, b) => b.weight - a.weight)
        .slice(0, 4)
        .map((s) => s.tag),
    ]),
  ).join(' ');

  const matches = queryReactBitsRag(queryTerms, 5);
  const topMatch = matches[0];

  // 3. Determine ReactBits-aligned collection category
  let suggestedCategory = 'Components';
  if (framework === 'webgl' || framework === 'threejs' || libraries.includes('glsl')) {
    suggestedCategory = 'Backgrounds & 3D';
  } else if (archetypes.has('text-animation')) {
    suggestedCategory = 'Text Animations';
  } else if (
    archetypes.has('goo-menu') ||
    archetypes.has('spring-physics') ||
    archetypes.has('button') ||
    archetypes.has('toggle') ||
    archetypes.has('chart')
  ) {
    suggestedCategory = 'Micro Interactions';
  } else if (topMatch && topMatch.score >= 55) {
    suggestedCategory = CATEGORY_MAP[topMatch.entry.category] || 'Components';
  } else if (libraries.includes('gsap') || libraries.includes('motion')) {
    suggestedCategory = 'Animations';
  }

  // 4. Construct clean, non-redundant tag list (max 5-6 concise tags, ReactBits Micro style)
  const tagScores = new Map<string, number>();
  const addTagScore = (raw: string, score: number) => {
    const clean = normalizeToken(raw);
    if (
      !clean ||
      clean.length < 2 ||
      clean.length > 22 ||
      REDUNDANT_NOISE_TAGS.has(clean)
    ) {
      return;
    }
    tagScores.set(clean, Math.max(tagScores.get(clean) ?? 0, score));
  };

  // Words from component title (e.g., "Goo Menu" -> "goo", "menu")
  for (const w of tokenize(title)) {
    // Prefer "gooey" over stub "goo" when SVG goo filter is present
    if (w === 'goo' && archetypes.has('goo-menu')) {
      addTagScore('gooey', 100);
    } else {
      addTagScore(w, 82);
    }
  }

  // Functional semantic cues actually detected in code
  for (const sig of detectedSignals) {
    addTagScore(sig.tag, 70 + sig.weight);
  }

  // Enrich from top ReactBits reference match ONLY when match is genuinely close
  if (topMatch && topMatch.score >= 65) {
    for (const refTag of topMatch.entry.tags.slice(0, 4)) {
      // Only adopt tags from RAG that don't contradict or add noise
      if (refTag !== 'ai' && refTag !== 'agent') {
        addTagScore(refTag, 50);
      }
    }
  }

  // Category micro tag if helpful and room remains
  if (suggestedCategory === 'Micro Interactions') {
    addTagScore('micro', 45);
  }

  const finalTags = Array.from(tagScores.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
    .filter((tag, idx, arr) => {
      // Deduplicate prefix variants like "goo" + "gooey" -> keep "gooey"
      if (tag === 'goo' && arr.includes('gooey')) return false;
      if (tag === 'svg' && arr.includes('svg-filter')) return false;
      return idx < 6;
    })
    .slice(0, 6);

  return {
    matches,
    suggestedCategory,
    tags: finalTags,
    descriptionHint: topMatch && topMatch.score >= 85 ? topMatch.entry.description : undefined,
    detectedArchetypes: Array.from(archetypes),
  };
}

export function buildRagSchemaContext(category?: string): {
  totalComponents: number;
  categories: Record<string, number>;
  sampleTags: string[];
} {
  const categories: Record<string, number> = {};
  const tagSet = new Set<string>();
  for (const item of REACTBITS_REFERENCE) {
    categories[item.category] = (categories[item.category] ?? 0) + 1;
    if (!category || item.category.toLowerCase() === category.toLowerCase()) {
      for (const t of item.tags) tagSet.add(t);
    }
  }
  return {
    totalComponents: REACTBITS_REFERENCE.length,
    categories,
    sampleTags: Array.from(tagSet).slice(0, 40),
  };
}

export function suggestFallbackPropsFromArchetype(
  archetypes: string[],
  existingProps: CustomPropControl[],
): CustomPropControl[] {
  if (existingProps.length > 0) return existingProps;
  if (archetypes.includes('three')) {
    return [
      { key: 'speed', label: 'Rotation Speed', type: 'number', value: 1, defaultValue: 1, min: 0, max: 4, step: 0.1 },
    ];
  }
  return existingProps;
}
