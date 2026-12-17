import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DATA_DIR = path.join(ROOT, '.gallery-data');
const OUT_SOURCES_FILE = path.join(OUT_DATA_DIR, 'reactbits-sources.json');
const OUT_META_FILE = path.join(ROOT, 'src', 'data', 'reactbitsCatalogMeta.ts');
const REF_FILE = path.join(ROOT, 'src', 'data', 'reactbitsReference.ts');

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'component';
}

function camelToLabel(key) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
}

function parseReactBitsReference() {
  const txt = fs.readFileSync(REF_FILE, 'utf8');
  const start = txt.indexOf('export const REACTBITS_REFERENCE');
  const eq = txt.indexOf('= [', start) + 2;
  const end = txt.lastIndexOf('];');
  const jsonText = txt.slice(eq, end + 1);
  return JSON.parse(jsonText);
}

function mapCategoryToCollectionId(category) {
  switch (category) {
    case 'Micro':
      return 'col-interactive-ui';
    case 'Animations':
      return 'col-motion-gsap';
    case 'Backgrounds':
      return 'col-threejs-webgl';
    case 'TextAnimations':
      return 'col-text-animations';
    case 'Components':
    default:
      return 'col-vue-patterns';
  }
}

function mapLibsFromDeps(deps, source) {
  const libs = new Set(['tailwind']);
  const joined = (deps || []).join(' ').toLowerCase();
  if (joined.includes('gsap') || source.includes("'gsap'")) libs.add('gsap');
  if (joined.includes('motion') || source.includes('motion/react') || source.includes('framer-motion')) libs.add('motion');
  if (joined.includes('three') || source.includes("'three'")) libs.add('three');
  if (joined.includes('ogl') || source.includes("'ogl'")) libs.add('ogl');
  if (source.includes('gl_FragColor') || source.includes('createShader')) libs.add('glsl');
  return Array.from(libs).slice(0, 6);
}

function cleanDeps(deps) {
  return (deps || [])
    .map((d) => (d.startsWith('@') ? d.split('@').slice(0, 2).join('@') : d.split('@')[0]))
    .filter(Boolean)
    .join(', ');
}

function inferNumberBounds(key, val) {
  const k = key.toLowerCase();
  if (k.includes('opacity') || k.includes('alpha') || k.includes('blend') || k.includes('mix') || k.includes('randomness') || k.includes('bounciness') || k.includes('gooeyness') || k.includes('wobble')) {
    return { min: 0, max: Math.max(1, Number(val) > 1 ? Math.ceil(val * 2) : 1), step: 0.05 };
  }
  if (k.includes('duration') || k.includes('delay') || k.includes('stagger') || k.includes('speed') || k.includes('time')) {
    if (val >= 50) return { min: 0, max: Math.max(2000, Math.round(val * 3)), step: 10, unit: 'ms' };
    return { min: 0, max: Math.max(5, Number((val * 3).toFixed(1)) || 5), step: 0.05 };
  }
  if (k.includes('width') || k.includes('height') || k.includes('size') || k.includes('radius') || k.includes('gap') || k.includes('spread') || k.includes('padding') || k.includes('distance') || k.includes('offset') || k.includes('fontsize')) {
    if (val > 0 && val <= 4 && k.includes('size')) return { min: 0.25, max: 3, step: 0.05 };
    return { min: 0, max: Math.max(Math.round(val * 2.5) || 100, 40), step: 1, unit: k.includes('fontsize') || k.includes('width') || k.includes('height') || k.includes('radius') || k.includes('gap') ? 'px' : undefined };
  }
  if (k.includes('scale') || k.includes('amplitude') || k.includes('intensity') || k.includes('brightness') || k.includes('glow') || k.includes('strength')) {
    return { min: 0, max: Math.max(4, Math.ceil(val * 3) || 3), step: 0.05 };
  }
  if (k.includes('count') || k.includes('layers') || k.includes('columns') || k.includes('jets') || k.includes('grid')) {
    return { min: 1, max: Math.max(20, Math.round(val * 2.5) || 12), step: 1 };
  }
  if (k.includes('rotation') || k.includes('angle') || k.includes('tilt')) {
    return { min: -180, max: 180, step: 1 };
  }
  if (Number.isInteger(val)) {
    const absMax = Math.max(10, Math.abs(val) * 3 || 20);
    return { min: val < 0 ? -absMax : 0, max: absMax, step: 1 };
  }
  return { min: 0, max: Math.max(5, Math.ceil(val * 3) || 5), step: 0.05 };
}

function extractPropsFromSource(source, componentName) {
  const typeDefs = new Map();
  // Collect inline type aliases e.g. type SplitTextEffect = 'rise' | 'fade' ...
  for (const m of source.matchAll(/(?:export\s+)?type\s+([A-Za-z0-9_]+)\s*=\s*([^;\n]+);/g)) {
    const unionVals = [...m[2].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]);
    if (unionVals.length >= 2 && unionVals.length <= 10) {
      typeDefs.set(m[1], unionVals);
    }
  }

  // Extract Props interface fields
  const ifaceFields = new Map();
  const ifaceMatch = source.match(/interface\s+\w*Props\b[^{]*\{([\s\S]*?)\n\}/);
  if (ifaceMatch) {
    for (const line of ifaceMatch[1].split('\n')) {
      const m = line.trim().match(/^([a-zA-Z0-9_]+)(\??)\s*:\s*([^;]+)/);
      if (m) {
        ifaceFields.set(m[1], { optional: m[2] === '?', typeStr: m[3].trim() });
      }
    }
  }

  // Extract default destructured values
  const defaults = new Map();
  const destructMatch = source.match(/(?:export\s+default\s+function|function|const)\s+[A-Z]\w*[\s\S]{0,120}?\(\s*\{([\s\S]{0,1800}?)\}\s*(?::\s*\w*Props)?\s*\)/);
  if (destructMatch) {
    const body = destructMatch[1];
    for (const rawLine of body.split(/,\s*\n|,(?=\s*[a-zA-Z0-9_]+\s*(?:=|,|\n|$))/)) {
      const eqMatch = rawLine.trim().match(/^([a-zA-Z0-9_]+)\s*=\s*([\s\S]+)$/);
      if (!eqMatch) continue;
      const key = eqMatch[1];
      let val = eqMatch[2].trim().replace(/,$/, '');
      if (val === 'true' || val === 'false') {
        defaults.set(key, val === 'true');
      } else if (/^-?\d+(?:\.\d+)?$/.test(val)) {
        defaults.set(key, Number(val));
      } else if (/^['"][^'"]*['"]$/.test(val)) {
        defaults.set(key, val.slice(1, -1));
      }
    }
  }

  const controls = [];
  const skipKeys = new Set([
    'className', 'wrapperClassName', 'innerClassName', 'style', 'children',
    'onChange', 'onClick', 'onActiveChange', 'onComplete', 'onIndexChange',
    'onItemSelect', 'onItemClick', 'onItemDrop', 'onOpenChange', 'scrollContainerRef',
    'hoveredRef', 'ref', 'key', 'theme', 'lightMode', 'paused', 'dpr',
    'data', 'items', 'images', 'logos', 'renderItem', 'firstContent', 'secondContent',
    'icon', 'doneIcon', 'menu', 'colors', 'colorStops', 'trigger',
  ]);

  const seen = new Set();
  const addCtrl = (ctrl) => {
    if (seen.has(ctrl.key) || controls.length >= 10) return;
    seen.add(ctrl.key);
    controls.push(ctrl);
  };

  // Add editable text/value props first if required or defaulted
  for (const [key, info] of ifaceFields.entries()) {
    if (skipKeys.has(key)) continue;
    const defVal = defaults.get(key);
    if (key === 'text' || key === 'title' || key === 'label' || key === 'doneLabel') {
      const fallback = typeof defVal === 'string' && defVal ? defVal : camelToLabel(componentName);
      addCtrl({
        key,
        label: camelToLabel(key),
        type: 'text',
        value: fallback,
        defaultValue: fallback,
      });
    } else if (key === 'to' && info.typeStr.includes('number')) {
      const num = typeof defVal === 'number' ? defVal : 100;
      addCtrl({
        key,
        label: 'Target',
        type: 'number',
        value: num,
        defaultValue: num,
        min: 0,
        max: Math.max(500, num * 2),
        step: 1,
      });
    }
  }

  // Color & select & boolean & number controls from defaults + interface
  for (const [key, defVal] of defaults.entries()) {
    if (skipKeys.has(key)) continue;
    const info = ifaceFields.get(key);
    const typeStr = info?.typeStr || '';

    if (typeof defVal === 'string') {
      if (/^#[0-9a-fA-F]{3,8}$/.test(defVal) || key.toLowerCase().includes('color')) {
        if (/^#[0-9a-fA-F]{3,8}$/.test(defVal)) {
          addCtrl({
            key,
            label: camelToLabel(key),
            type: 'color',
            value: defVal,
            defaultValue: defVal,
          });
        }
        continue;
      }
      // Check if union type options exist
      let opts = [...typeStr.matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
      if (opts.length < 2 && typeDefs.has(typeStr)) {
        opts = typeDefs.get(typeStr);
      }
      if (opts.length >= 2 && opts.length <= 8) {
        addCtrl({
          key,
          label: camelToLabel(key),
          type: 'select',
          value: defVal,
          defaultValue: defVal,
          options: opts,
        });
      } else if (defVal.length > 0 && defVal.length <= 40 && !key.toLowerCase().includes('class')) {
        addCtrl({
          key,
          label: camelToLabel(key),
          type: 'text',
          value: defVal,
          defaultValue: defVal,
        });
      }
    } else if (typeof defVal === 'number' && Number.isFinite(defVal)) {
      const bounds = inferNumberBounds(key, defVal);
      addCtrl({
        key,
        label: camelToLabel(key),
        type: 'number',
        value: defVal,
        defaultValue: defVal,
        ...bounds,
      });
    } else if (typeof defVal === 'boolean') {
      addCtrl({
        key,
        label: camelToLabel(key),
        type: 'boolean',
        value: defVal,
        defaultValue: defVal,
      });
    }
  }

  // Fallback for props without defaults in destructuring
  for (const [key, info] of ifaceFields.entries()) {
    if (seen.has(key) || skipKeys.has(key) || controls.length >= 10) continue;
    const t = info.typeStr;
    if (t === 'number') {
      const bounds = inferNumberBounds(key, 1);
      addCtrl({ key, label: camelToLabel(key), type: 'number', value: 1, defaultValue: 1, ...bounds });
    } else if (t === 'boolean') {
      addCtrl({ key, label: camelToLabel(key), type: 'boolean', value: true, defaultValue: true });
    }
  }

  return controls;
}

const TEXT_CHILDREN_SLUGS = new Set([
  'glitchtext',
  'fuzzytext',
  'gradienttext',
  'shinytext',
  'scrambledtext',
  'scrollfloat',
  'scrollreveal',
]);

const EFFECT_WRAPPER_SLUGS = new Set([
  'animatedcontent',
  'clickspark',
  'electricborder',
  'fadecontent',
  'glarehover',
  'magnet',
  'starborder',
  'spotlightcard',
  'pixelcard',
  'borderglow',
  'glasssurface',
  'decaycard',
  'tiltedcard',
  'refineframe',
]);

function extractDemoHints(source, slug) {
  const hints = [];
  if (TEXT_CHILDREN_SLUGS.has(slug)) {
    hints.push('childrenText');
  } else if (slug === 'stepper') {
    hints.push('stepperChildren');
  } else if (slug === 'scrollstack') {
    hints.push('scrollStackChildren');
  } else if (slug === 'warmtooltip') {
    hints.push('tooltipTrigger');
  } else if (slug === 'swiperow') {
    hints.push('swipeRowContent');
  } else if (slug === 'gradualblur') {
    hints.push('gradualBlurSample');
  } else if (slug === 'staggeredmenu') {
    hints.push('staggeredMenu');
  } else if (slug === 'modelviewer') {
    hints.push('modelViewer');
  } else if (EFFECT_WRAPPER_SLUGS.has(slug)) {
    hints.push('wrapperContent');
  }

  if (/\bimages\s*[?:]/.test(source)) hints.push('images');
  if (/\blogos\s*[?:]/.test(source)) hints.push('logos');
  if (/\bimageSrc\s*[?:]/.test(source)) hints.push('imageSrc');
  if (/\bavatarUrl\s*[?:=]/.test(source)) hints.push('avatarUrl');
  if (/\bbackImage\s*[?:]/.test(source)) hints.push('holoImages');
  if (/\bsrc\s*[?:]/.test(source) && !/imageSrc/.test(source)) hints.push('src');
  if (/\bfirstContent\s*[?:]/.test(source)) hints.push('splitContent');
  if (/\brenderItem\s*[?:]/.test(source)) hints.push('renderItem');
  if (/\btexts\s*[?:=]/.test(source)) hints.push('texts');
  if (/\bitems\s*[?:]/.test(source) && !/\bitems\s*=\s*DEFAULT_ITEMS/.test(source) && !/\bitems\s*=\s*sample\b/.test(source)) {
    hints.push('items');
  }
  if (/\bto\s*:\s*number/.test(source) || slug === 'countup') hints.push('to');
  if (/\btext\s*[?:]/.test(source) && !/\btext\s*=\s*['"][^'"]+['"]/.test(source)) hints.push('text');
  if (/trigger\s*=\s*['"]view['"]/.test(source) || /rootMargin\s*=\s*['"]-/.test(source)) hints.push('triggerView');
  if (/\btitle\s*[?:]/.test(source) && slug === 'scrollexpand') hints.push('expandTitle');
  return hints;
}

function writeTailwindTokensFile(sourcesMap) {
  const tokenSet = new Set();
  const validClassRe = /^(?:!|-|\[[a-zA-Z-]|[@a-z])[a-zA-Z0-9_:/\-\[\]()#.%!,*]+$/;
  for (const val of Object.values(sourcesMap)) {
    const code = val.codeMarkup || '';
    for (const qm of code.matchAll(/class(?:Name)?\s*=\s*(?:\{`([^`]+)`\}|\{['"]([^'"]+)['"]\}|['"]([^'"]+)['"])/g)) {
      const str = qm[1] || qm[2] || qm[3] || '';
      for (const tok of str.split(/\s+/)) {
        if (tok.length >= 2 && tok.length <= 120 && !tok.includes('${') && validClassRe.test(tok)) {
          tokenSet.add(tok);
        }
      }
    }
    for (const cm of code.matchAll(/(?:const|let)\s+[A-Z0-9_]+(?:CLASS|ROOT|BASE|ROW|PANEL|ITEM|CARD|BUTTON|SLIDE|RING|DOT|THUMB|TRACK|CHIP|PILL|BADGE)[A-Z0-9_]*\s*=\s*[`'"]([^`'"]+)[`'"]/g)) {
      const str = cm[1] || '';
      for (const tok of str.split(/\s+/)) {
        if (tok.length >= 2 && tok.length <= 120 && !tok.includes('${') && validClassRe.test(tok)) {
          tokenSet.add(tok);
        }
      }
    }
    for (const dm of code.matchAll(/\b(?:group-)?(?:data|starting|aria|motion-safe|motion-reduce|supports-\[)[^\s"'`<>(){}]+|\b(?:text|bg|border|ring|shadow|w|h|min-w|min-h|max-w|max-h|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|gap|inset|top|left|right|bottom|rounded|grid-cols|flex|items|justify|translate|scale|rotate|opacity|blur|duration|ease|animate|size|aspect|overflow|z)-\[[^\s"'`<>(){}]+\]!?|\b(?:size|gap|p|px|py|m|mx|my|w|h|rounded|text|bg|border)-(?:[a-z0-9./-]+)!/g)) {
      const tok = dm[0];
      if (tok.length >= 2 && tok.length <= 120 && !tok.includes('${')) {
        tokenSet.add(tok);
      }
    }
  }
  const outTokens = path.join(OUT_DATA_DIR, 'reactbits-tokens.txt');
  fs.writeFileSync(outTokens, Array.from(tokenSet).sort().join('\n'), 'utf8');
  console.log(`Wrote ${tokenSet.size} class tokens -> ${outTokens}`);
}

async function main() {
  const refs = parseReactBitsReference();
  console.log(`Loaded ${refs.length} entries from reactbitsReference.ts`);

  const useLocal = process.argv.includes('--local') && fs.existsSync(OUT_SOURCES_FILE);
  const existingSources = useLocal ? JSON.parse(fs.readFileSync(OUT_SOURCES_FILE, 'utf8')) : null;
  const sourcesMap = existingSources || {};
  const metaList = [];

  for (let i = 0; i < refs.length; i += 24) {
    const batch = refs.slice(i, i + 24);
    const fetched = await Promise.all(
      batch.map(async (entry) => {
        const slug = slugify(entry.name);
        if (existingSources?.[slug]?.codeMarkup) {
          return {
            entry,
            codeMarkup: existingSources[slug].codeMarkup,
            depsList: (existingSources[slug].dependencies || '').split(',').map((s) => s.trim()).filter(Boolean),
          };
        }
        const url = `https://reactbits.dev/r/${entry.name}-TS-TW.json`;
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Failed to fetch ${url}: ${res.status}`);
        }
        const json = await res.json();
        return {
          entry,
          codeMarkup: json.files?.[0]?.content || '',
          depsList: json.dependencies || [],
        };
      }),
    );

    for (const { entry, codeMarkup, depsList } of fetched) {
      const slug = slugify(entry.name);
      const deps = cleanDeps(depsList);
      const libraries = mapLibsFromDeps(depsList, codeMarkup);
      const customProps = extractPropsFromSource(codeMarkup, entry.name);
      const demoHints = extractDemoHints(codeMarkup, slug);
      const title = entry.name.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

      sourcesMap[slug] = {
        name: entry.name,
        codeMarkup,
        dependencies: deps,
      };

      metaList.push({
        id: `rb-${slug}`,
        name: entry.name,
        title,
        slug,
        description: entry.description,
        framework: 'react',
        libraries,
        tags: entry.tags.slice(0, 8),
        collectionId: mapCategoryToCollectionId(entry.category),
        dependencies: deps,
        sourceUrl: entry.docsUrl,
        customProps,
        demoHints,
        category: entry.category,
      });
    }
    if (!useLocal) console.log(`Processed ${Math.min(i + 24, refs.length)}/${refs.length}`);
  }

  fs.mkdirSync(OUT_DATA_DIR, { recursive: true });
  fs.writeFileSync(OUT_SOURCES_FILE, JSON.stringify(sourcesMap), 'utf8');
  writeTailwindTokensFile(sourcesMap);

  const metaTs = `// Auto-generated metadata catalog for all ${metaList.length} reactbits.dev components
import type { CustomPropControl, FrameworkId } from '../types/component.ts';

export interface ReactBitsCatalogEntry {
  id: string;
  name: string;
  title: string;
  slug: string;
  description: string;
  framework: FrameworkId;
  libraries: string[];
  tags: string[];
  collectionId: string;
  dependencies: string;
  sourceUrl: string;
  customProps: CustomPropControl[];
  demoHints: string[];
  category: 'Animations' | 'Backgrounds' | 'TextAnimations' | 'Components' | 'Micro';
}

export const REACTBITS_CATALOG_META: ReactBitsCatalogEntry[] = ${JSON.stringify(metaList, null, 2)};
`;

  fs.writeFileSync(OUT_META_FILE, metaTs, 'utf8');
  console.log(`Wrote ${Object.keys(sourcesMap).length} sources -> ${OUT_SOURCES_FILE}`);
  console.log(`Wrote ${metaList.length} catalog entries -> ${OUT_META_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
