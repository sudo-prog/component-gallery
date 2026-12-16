import type { CustomPropControl, FrameworkId, PreviewBackdrop } from '../types/component.ts';
import { classifyComponentWithRag, suggestFallbackPropsFromArchetype } from './reactbitsRag.ts';

export interface AnalyzedComponentSetup {
  title: string;
  slug: string;
  description: string;
  framework: FrameworkId;
  libraries: string[];
  tags: string[];
  suggestedCategory: string;
  codeMarkup: string;
  codeCss: string;
  codeScript: string;
  dependencies: string;
  sourceUrl?: string;
  customProps: CustomPropControl[];
  previewBg: PreviewBackdrop;
}

export function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'component'
  );
}

function toTitleCase(raw: string): string {
  return raw
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function detectFramework(code: string): FrameworkId {
  const s = code;
  if (/from\s+['"]react-native['"]|StyleSheet\.create\s*\(/.test(s)) {
    return 'react-native';
  }
  if (/precision\s+(highp|mediump|lowp)\s+float|gl_FragColor|gl_Position/.test(s)) {
    return 'webgl';
  }
  if (/from\s+['"]three['"]|new\s+THREE\.|THREE\.WebGLRenderer|OrbitControls/.test(s)) {
    return 'threejs';
  }
  if (
    /<template[\s>][\s\S]*<\/template>/i.test(s) &&
    /defineProps|createApp|<script\s+setup|v-if=|@click=/.test(s)
  ) {
    return 'vue';
  }
  if (/<script[\s>][\s\S]*export\s+let\s+|on:click=|bind:value=|\$:/.test(s)) {
    return 'svelte';
  }
  if (
    /from\s+['"]react['"]|export\s+default\s+function|className=|useState\s*\(|useEffect\s*\(|useRef\s*\(/.test(
      s,
    )
  ) {
    return 'react';
  }
  if (/getContext\s*\(\s*['"]webgl/.test(s)) {
    return 'webgl';
  }
  return 'html';
}

export function detectLibraries(code: string, framework: FrameworkId): string[] {
  const libs = new Set<string>();
  if (
    /class(Name)?\s*=\s*["'`][^"'`]*\b(flex|grid|px-|py-|bg-|text-|rounded-|border-|dark:|hover:|items-|justify-|gap-)/.test(
      code,
    ) ||
    /@tailwindcss|cdn\.tailwindcss/.test(code)
  ) {
    libs.add('tailwind');
  }
  if (/from\s+['"]gsap['"]|gsap\.(to|from|fromTo|timeline|set)\b/.test(code)) {
    libs.add('gsap');
  }
  if (/from\s+['"]three['"]|\bTHREE\./.test(code) || framework === 'threejs') {
    libs.add('three');
  }
  if (/gl_FragColor|uniform\s+(float|vec2|vec3|vec4)/.test(code) || framework === 'webgl') {
    libs.add('glsl');
  }
  if (/from\s+['"]lucide-react['"]/.test(code)) {
    libs.add('lucide');
  }
  if (/from\s+['"](framer-motion|motion\/react)['"]/.test(code)) {
    libs.add('motion');
  }
  if (
    /<style[\s>]/i.test(code) ||
    (!libs.has('tailwind') && /\{[\s\S]*?:[\s\S]*?;[\s\S]*?\}/.test(code) && framework === 'html')
  ) {
    libs.add('vanilla-css');
  }
  return Array.from(libs).slice(0, 10);
}

export function extractImportsAndDeps(code: string, libraries: string[]): string {
  const deps = new Set<string>();
  const importRe = /import\s+(?:[\s\S]*?from\s+)?['"]([^'"]+)['"]/g;
  let match: RegExpExecArray | null;
  while ((match = importRe.exec(code)) !== null) {
    const pkg = match[1];
    if (
      pkg.startsWith('.') ||
      pkg.startsWith('/') ||
      pkg === 'react' ||
      pkg === 'react-dom' ||
      pkg === 'react-dom/client'
    ) {
      continue;
    }
    if (pkg.startsWith('@')) {
      const parts = pkg.split('/');
      deps.add(parts.slice(0, 2).join('/'));
    } else {
      deps.add(pkg.split('/')[0]);
    }
  }
  if (libraries.includes('tailwind')) deps.add('tailwindcss');
  if (libraries.includes('gsap')) deps.add('gsap');
  if (libraries.includes('three')) deps.add('three');
  if (libraries.includes('lucide')) deps.add('lucide-react');
  if (libraries.includes('motion')) deps.add('framer-motion');
  return Array.from(deps).join(', ').slice(0, 1000);
}

function unwrapHtmlDocumentShell(rawHtml: string): string {
  let out = rawHtml.trim();
  // Remove leading HTML banner comment lines if full HTML doc
  if (/<!doctype\s+html/i.test(out) || /<html[\s>]/i.test(out)) {
    out = out.replace(/<!doctype[^>]*>/gi, '');
    out = out.replace(/<\/?html[^>]*>/gi, '');
    out = out.replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '');
    out = out.replace(/<\/?body[^>]*>/gi, '');
  }
  return out.trim();
}

export function splitSections(
  code: string,
  framework: FrameworkId,
): { codeMarkup: string; codeCss: string; codeScript: string } {
  const trimmed = code.trim();

  if (framework === 'html' || framework === 'vue' || framework === 'svelte') {
    let css = '';
    let script = '';
    let markup = trimmed;

    const styleMatches = [...trimmed.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
    if (styleMatches.length > 0) {
      css = styleMatches.map((m) => m[1].trim()).join('\n\n');
      markup = markup.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').trim();
    }

    if (framework === 'html') {
      const scriptMatches = [...trimmed.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
      if (scriptMatches.length > 0) {
        script = scriptMatches
          .map((m) => m[1].trim())
          .filter(Boolean)
          .join('\n\n');
        markup = markup.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').trim();
      }
      markup = unwrapHtmlDocumentShell(markup);

      // Remove top HTML file attribution comment if it only wraps the document
      markup = markup.replace(/^<!--[\s\S]*?-->\s*/g, '').trim();

      const looksLikePureCss =
        !/<[a-z][\s\S]*>/i.test(trimmed) &&
        /[.#@a-zA-Z][\w\s,.:>+~[\]-]*\{[\s\S]*\}/.test(trimmed);
      if (looksLikePureCss) {
        css = trimmed;
        markup = '<div class="demo-surface">Preview Element</div>';
      }
    } else if (framework === 'vue') {
      const scriptMatch = trimmed.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
      if (scriptMatch) {
        script = scriptMatch[1].trim();
        markup = markup.replace(/<script[^>]*>[\s\S]*?<\/script>/i, '').trim();
      }
    }

    return { codeMarkup: markup, codeCss: css, codeScript: script };
  }

  if (framework === 'threejs') {
    const htmlOverlay = trimmed.match(/<div[\s\S]*<\/div>/i)?.[0] || '';
    const cleanedScript = htmlOverlay ? trimmed.replace(htmlOverlay, '').trim() : trimmed;
    return {
      codeMarkup: htmlOverlay,
      codeCss: '',
      codeScript: cleanedScript,
    };
  }

  if (framework === 'webgl') {
    const isJsSetup = /getContext\s*\(/.test(trimmed);
    return {
      codeMarkup: isJsSetup ? '' : trimmed,
      codeCss: '',
      codeScript: isJsSetup ? trimmed : '',
    };
  }

  return {
    codeMarkup: trimmed,
    codeCss: '',
    codeScript: '',
  };
}

function extractTitleAndDescription(
  code: string,
  codeScript: string,
  sourceUrl: string | undefined,
  framework: FrameworkId,
  libraries: string[],
): { title: string; description: string; inferredSourceUrl?: string } {
  let title = '';
  let description = '';
  let inferredSourceUrl = sourceUrl?.trim() || undefined;
  let urlDomain: string | undefined;

  // Check top HTML attribution comment for title / sourceUrl (e.g. <!-- Goo Menu, by ... (https://...) -->)
  const htmlTopComment = code.match(/^\s*<!--([\s\S]*?)-->/);
  if (htmlTopComment) {
    const body = htmlTopComment[1].trim();
    const embeddedUrl = body.match(/https?:\/\/[^\s)]+/i)?.[0];
    if (embeddedUrl && !inferredSourceUrl) {
      inferredSourceUrl = embeddedUrl;
    }
    const beforeComma = body.split(',')[0]?.trim();
    if (beforeComma && beforeComma.length >= 2 && beforeComma.length <= 48) {
      title = beforeComma;
    }
  }

  if (inferredSourceUrl) {
    try {
      const parsed = new URL(
        inferredSourceUrl.startsWith('http') ? inferredSourceUrl : `https://${inferredSourceUrl}`,
      );
      urlDomain = parsed.hostname.replace(/^www\./, '');
      const segments = parsed.pathname.split('/').filter(Boolean);
      const lastSeg = segments[segments.length - 1];
      if (!title && lastSeg && !/^(index|docs|components?)$/i.test(lastSeg)) {
        title = toTitleCase(lastSeg.replace(/\.(tsx|jsx|html|vue|svelte)$/i, ''));
      }
    } catch {
      // ignore invalid URL
    }
  }

  // Check JSDoc or script header comments
  const jsdocMatch = code.match(/\/\*\*([\s\S]*?)\*\//);
  if (jsdocMatch) {
    const lines = jsdocMatch[1]
      .split('\n')
      .map((l) => l.replace(/^\s*\*\s?/, '').trim())
      .filter((l) => l && !l.startsWith('@'));
    if (lines.length > 0 && !description) {
      description = lines.slice(0, 2).join(' ');
    }
  }

  if (!description && codeScript) {
    // Look for blocks of // comments introducing the component (like // Goo Menu\n// A + button...)
    const scriptCommentBlocks = [...codeScript.matchAll(/(?:^[ \t]*\/\/.*\n?)+/gm)];
    for (const blk of scriptCommentBlocks) {
      const lines = blk[0]
        .split('\n')
        .map((l) => l.replace(/^\s*\/\/\s?/, '').trim())
        .filter(
          (l) =>
            l &&
            !/^(Tiny spring engine|tokens from|theme:|slow motion|npm install|@license)/i.test(l),
        );
      if (lines.length >= 2) {
        // First short line might match title; join remaining descriptive lines
        const descLines =
          title && lines[0].toLowerCase() === title.toLowerCase() ? lines.slice(1) : lines;
        const joined = descLines.join(' ').trim();
        if (joined.length >= 20 && joined.length <= 280) {
          description = joined;
          break;
        }
      }
    }
  }

  if (!title) {
    const titleTag = code.match(/<title>([^<]+)<\/title>/i);
    const exportFn = code.match(/export\s+default\s+function\s+([A-Z][A-Za-z0-9_]*)/);
    const constComp = code.match(
      /(?:export\s+)?const\s+([A-Z][A-Za-z0-9_]*)\s*(?::\s*[^=]+)?=\s*(?:\(|React\.memo)/,
    );
    const fnComp = code.match(/function\s+([A-Z][A-Za-z0-9_]*)\s*\(/);
    const candidate = titleTag?.[1] || exportFn?.[1] || constComp?.[1] || fnComp?.[1];
    if (candidate) {
      title = toTitleCase(candidate);
    }
  }

  if (!title) {
    title =
      framework === 'webgl'
        ? 'Custom Fragment Shader'
        : framework === 'threejs'
          ? 'Three.js 3D Scene'
          : 'Imported Component';
  }

  if (!description) {
    const fwLabel =
      framework === 'threejs'
        ? 'Three.js 3D'
        : framework === 'webgl'
          ? 'WebGL GLSL'
          : framework === 'react-native'
            ? 'React Native'
            : framework === 'html'
              ? 'Interactive HTML/JS'
              : framework.charAt(0).toUpperCase() + framework.slice(1);
    const libPart = libraries.filter((l) => l !== 'vanilla-css').slice(0, 2);
    const libStr = libPart.length > 0 ? ` built with ${libPart.join(', ')}` : '';
    const originPart = urlDomain ? ` from ${urlDomain}` : '';
    description = `${fwLabel} component${libStr}${originPart}.`;
  }

  return {
    title: title.slice(0, 120),
    description: description.slice(0, 500),
    inferredSourceUrl,
  };
}

function inferPropControl(key: string, rawVal: string): CustomPropControl | null {
  const val = rawVal.trim();
  const label = toTitleCase(key.replace(/^u_/, ''));

  if (val === 'true' || val === 'false') {
    const boolVal = val === 'true';
    return {
      key,
      label,
      type: 'boolean',
      value: boolVal,
      defaultValue: boolVal,
    };
  }

  if (/^['"]#[0-9a-fA-F]{3,8}['"]$/.test(val) || /^#[0-9a-fA-F]{3,8}$/.test(val)) {
    const hex = val.replace(/['"]/g, '');
    return {
      key,
      label,
      type: 'color',
      value: hex,
      defaultValue: hex,
    };
  }

  if (/^-?\d+(\.\d+)?$/.test(val)) {
    const num = Number(val);
    const isSmall = Math.abs(num) <= 5;
    const min = num < 0 ? Math.floor(num * 2) : 0;
    const max =
      num === 0
        ? 10
        : isSmall
          ? Math.max(5, Math.ceil(num * 3))
          : Math.ceil(num * 2.5);
    const step = isSmall && (!Number.isInteger(num) || num <= 2) ? 0.1 : 1;
    return {
      key,
      label,
      type: 'number',
      value: num,
      defaultValue: num,
      min,
      max,
      step,
    };
  }

  if (/^['"][^'"]{1,60}['"]$/.test(val)) {
    const str = val.slice(1, -1);
    return {
      key,
      label,
      type: 'text',
      value: str,
      defaultValue: str,
    };
  }

  return null;
}

// Generic theme/typography boilerplate CSS variable names that should NOT become static customProps
const THEME_OR_BOILERPLATE_VAR_RE =
  /^--(stage|card|surface|bg|background|fg|foreground|fill-\d+|line|border.*|text.*|muted.*|chip-text|white|black|inverse|on-inverse|rim|focus-rim|glow|sh|font|fs-|fw-|r-|av-|p[123]|green|orange|red|yellow|blue|purple|pink|heart|on-green|object)/i;

function extractBraceBlocks(css: string, selectorPrefixRe: RegExp): string[] {
  const blocks: string[] = [];
  const re = new RegExp(selectorPrefixRe.source, 'gi');
  let m: RegExpExecArray | null;
  while ((m = re.exec(css)) !== null) {
    const startBrace = css.indexOf('{', m.index);
    if (startBrace === -1) continue;
    let depth = 1;
    let i = startBrace + 1;
    while (i < css.length && depth > 0) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') depth--;
      i++;
    }
    blocks.push(css.slice(m.index, i));
  }
  return blocks;
}

function cleanVarLabel(varName: string): string {
  // Turn "--goo-toast-ms" -> "Toast Duration", "--goo-out" -> "Out Spring", "--goo-blur" -> "Goo Blur"
  const clean = varName.replace(/^--/, '');
  const parts = clean.split('-').filter(Boolean);
  // Drop redundant prefix when 2+ parts and prefix is generic/component slug (e.g. goo-radius -> Radius)
  const trimmed =
    parts.length >= 2 && /^(goo|dock|island|hold|slider|deck|input|pull|tile|lens|select|ticket|wheel|trend|nav|count)$/i.test(parts[0]) && parts[1] !== 'blur'
      ? parts.slice(1)
      : parts;
  let label = toTitleCase(trimmed.join(' '));
  label = label.replace(/\bMs\b$/i, 'Duration');
  return label;
}

function smartRangeForNumericVar(
  name: string,
  val: number,
  rawUnit?: string,
): { min: number; max: number; step: number; unit?: string } {
  const lower = name.toLowerCase();
  if (/blur/.test(lower)) {
    return { min: 0, max: Math.max(24, Math.ceil(val * 2)), step: 1 };
  }
  if (/radius|dist|spread/.test(lower)) {
    return {
      min: Math.max(24, Math.floor(val * 0.4)),
      max: Math.max(180, Math.ceil(val * 1.8)),
      step: 2,
      unit: rawUnit,
    };
  }
  if (/stagger|delay/.test(lower)) {
    return { min: 0, max: Math.max(150, Math.ceil(val * 3)), step: 5, unit: rawUnit };
  }
  if (/ms$|duration|toast/.test(lower)) {
    return { min: 600, max: Math.max(5000, Math.ceil(val * 2)), step: 100, unit: rawUnit };
  }
  if (/size|width|height|MS$|BS$/i.test(lower)) {
    return {
      min: Math.max(20, Math.floor(val * 0.5)),
      max: Math.max(120, Math.ceil(val * 1.8)),
      step: 2,
      unit: rawUnit || 'px',
    };
  }
  if (val <= 2 && !Number.isInteger(val)) {
    return { min: 0, max: Math.max(3, Math.ceil(val * 3)), step: 0.05, unit: rawUnit };
  }
  return {
    min: val < 0 ? Math.floor(val * 2) : 0,
    max: val === 0 ? 10 : Math.max(10, Math.ceil(val * 2.5)),
    step: val <= 5 ? 0.1 : 1,
    unit: rawUnit,
  };
}

function splitTopLevelArrayItems(arrayBody: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let inQuote: string | null = null;
  let current = '';
  for (let i = 0; i < arrayBody.length; i++) {
    const ch = arrayBody[i];
    const prev = i > 0 ? arrayBody[i - 1] : '';
    if (inQuote) {
      current += ch;
      if (ch === inQuote && prev !== '\\') inQuote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      current += ch;
      continue;
    }
    if (ch === '[' || ch === '{' || ch === '(') depth++;
    else if (ch === ']' || ch === '}' || ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      if (current.trim()) items.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) items.push(current.trim());
  return items;
}

export function extractCustomProps(
  code: string,
  codeCss: string,
  codeScript: string,
  framework: FrameworkId,
): CustomPropControl[] {
  const controls = new Map<string, CustomPropControl>();
  const jsAndMarkup = codeScript || code;

  // 1. React destructured default props: ({ speed = 1.2, color = '#3b82f6', showGlow = true })
  if (framework === 'react') {
    const destructuredMatch = code.match(
      /\(\s*\{([\s\S]{1,1000}?)\}\s*(?::\s*[\w<>[\]{}|&\s,]+)?\)\s*(?:=>|\{)/,
    );
    if (destructuredMatch) {
      const body = destructuredMatch[1];
      const propRe = /\b([a-zA-Z_]\w*)\s*=\s*([^,\n}]+)/g;
      let m: RegExpExecArray | null;
      while ((m = propRe.exec(body)) !== null) {
        if (/^(children|className|style|ref|on[A-Z]\w*)$/.test(m[1])) continue;
        const ctrl = inferPropControl(m[1], m[2]);
        if (ctrl && !controls.has(ctrl.key)) controls.set(ctrl.key, ctrl);
      }
    }
  }

  // 2. GLSL uniforms: uniform float u_speed;
  if (framework === 'webgl') {
    const uniRe = /uniform\s+(float|vec3)\s+(u_[a-zA-Z0-9_]+)\s*;/g;
    let um: RegExpExecArray | null;
    while ((um = uniRe.exec(code)) !== null) {
      const uType = um[1];
      const uName = um[2];
      if (uName === 'u_time' || uName === 'u_resolution' || uName === 'u_mouse') continue;
      if (uType === 'float') {
        controls.set(uName, {
          key: uName,
          label: toTitleCase(uName.replace(/^u_/, '')),
          type: 'number',
          value: 1,
          defaultValue: 1,
          min: 0.1,
          max: 4,
          step: 0.1,
        });
      } else if (uType === 'vec3') {
        controls.set(uName, {
          key: uName,
          label: toTitleCase(uName.replace(/^u_/, '')),
          type: 'color',
          value: '#9280ff',
          defaultValue: '#9280ff',
        });
      }
    }
  }

  // 3. JS Sizing & Structural Constants (e.g. const OX = 210, OY = 250, BS = 48, MS = 64;)
  const validJsSources = [codeScript, framework === 'react' || framework === 'threejs' ? code : '']
    .filter(Boolean)
    .join('\n');

  if (validJsSources) {
    // Match `const A = 1, B = 2;` or `let size = 48;`
    const declRe = /\b(?:const|let)\s+([^;\n]+);/g;
    let dm: RegExpExecArray | null;
    while ((dm = declRe.exec(validJsSources)) !== null) {
      const stmt = dm[1];
      if (/^\[|\{/.test(stmt.trim())) continue;
      const parts = stmt.split(',');
      for (const part of parts) {
        const kv = part.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(\d+(?:\.\d+)?)\s*$/);
        if (!kv) continue;
        const varName = kv[1];
        const num = Number(kv[2]);
        // Skip internal coordinates / indices / constants
        if (/^(OX|OY|CX|CY|X0|Y0|PAD|FPS|SUB|MAX|MIN|PI|TAU|E|I|J|K)$/i.test(varName)) continue;

        let friendlyLabel = '';
        if (varName === 'MS') friendlyLabel = 'Button Size';
        else if (varName === 'BS') friendlyLabel = 'Bubble Size';
        else if (
          /^(buttonSize|mainSize|bubbleSize|size|width|height|radius|gap|spacing|speed|duration|stagger|amplitude|pointSize|blur|pull|tilt|zoom)$/i.test(
            varName,
          )
        ) {
          friendlyLabel = toTitleCase(varName);
        }

        if (friendlyLabel) {
          const range = smartRangeForNumericVar(varName, num, 'px');
          const key = `js:${varName}`;
          if (!controls.has(key)) {
            controls.set(key, {
              key,
              label: friendlyLabel,
              type: 'number',
              value: num,
              defaultValue: num,
              min: range.min,
              max: range.max,
              step: range.step,
              unit: /speed|zoom|amplitude|stagger|blur/i.test(varName) ? undefined : range.unit,
            });
          }
        }
      }
    }

    // Detect interactive action/item arrays mapped into DOM elements using balanced bracket scanning
    const arrHeadRe = /\bconst\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*\[/g;
    let am: RegExpExecArray | null;
    while ((am = arrHeadRe.exec(validJsSources)) !== null) {
      const arrName = am[1];
      if (/^(timers|comps|listeners|slowListeners|home|SAMPLES)$/i.test(arrName)) continue;

      const openIdx = am.index + am[0].length - 1;
      let depth = 0;
      let inQuote: string | null = null;
      let closeIdx = -1;
      for (let idx = openIdx; idx < validJsSources.length && idx - openIdx < 5000; idx++) {
        const ch = validJsSources[idx];
        const prev = idx > 0 ? validJsSources[idx - 1] : '';
        if (inQuote) {
          if (ch === inQuote && prev !== '\\') inQuote = null;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') {
          inQuote = ch;
          continue;
        }
        if (ch === '[') depth++;
        else if (ch === ']') {
          depth--;
          if (depth === 0) {
            closeIdx = idx;
            break;
          }
        }
      }
      if (closeIdx === -1) continue;
      const arrBody = validJsSources.slice(openIdx + 1, closeIdx);
      if (arrBody.trim().length < 10) continue;
      if (!new RegExp(`\\b${arrName}\\.(map|forEach)\\b`).test(validJsSources)) continue;
      const items = splitTopLevelArrayItems(arrBody);
      if (items.length < 2 || items.length > 10) continue;
      if (items.every((it) => /^-?\d+(\.\d+)?$/.test(it))) continue;

      let countLabel = 'Items';
      if (/ACT|ACTION|BTN|BUB/i.test(arrName) || /\.gbtn\b|\.bub\b|bubs/.test(validJsSources)) {
        countLabel = 'Sub Buttons';
      } else if (/CARD/i.test(arrName)) {
        countLabel = 'Cards';
      } else if (/TAB/i.test(arrName)) {
        countLabel = 'Tabs';
      }

      const key = `jsCount:${arrName}`;
      if (!controls.has(key)) {
        controls.set(key, {
          key,
          label: countLabel,
          type: 'number',
          value: items.length,
          defaultValue: items.length,
          min: 1,
          max: Math.max(6, items.length),
          step: 1,
        });
      }
      break;
    }
  }

  // 4. Referenced CSS Variables (ONLY variables actually used in active CSS or JS!)
  const cssSource = codeCss || code;
  if (cssSource) {
    // Identify theme-adaptive variables declared in dark/light theme selectors so we NEVER lock them!
    const themeBlocks = extractBraceBlocks(
      cssSource,
      /(?::root\s*\[data-theme[^\]]*\]|\.theme-(?:dark|light)|html\.dark|\.dark\s*\{)/,
    );
    const themeAdaptiveVars = new Set<string>();
    for (const tb of themeBlocks) {
      for (const m of tb.matchAll(/--([a-zA-Z0-9-]+)\s*:/g)) {
        themeAdaptiveVars.add(`--${m[1]}`);
      }
    }

    // Build activeCss by removing :root / .theme-* / [data-av*] declaration blocks
    let activeCss = cssSource;
    const declBlocks = extractBraceBlocks(
      cssSource,
      /(?::root(?:\[[^\]]*\])?|\.theme-(?:dark|light)|\[data-av[^\]]*\])/,
    );
    for (const blk of declBlocks) {
      activeCss = activeCss.replace(blk, '');
    }

    // Find vars referenced in activeCss via var(--x) OR in JS via spring/num/token/getPropertyValue('--x')
    const usedCssVars = new Set<string>();
    for (const m of activeCss.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)/g)) {
      usedCssVars.add(m[1]);
    }
    for (const m of jsAndMarkup.matchAll(/(?:spring|num|token|getPropertyValue)\(\s*['"](--[a-zA-Z0-9-]+)['"]/g)) {
      usedCssVars.add(m[1]);
    }

    // Parse all declared CSS vars (preferring :root values)
    const declaredVars = new Map<string, string>();
    for (const m of cssSource.matchAll(/--([a-zA-Z0-9-]+)\s*:\s*([^;}\n]+)/g)) {
      const k = `--${m[1]}`;
      if (!declaredVars.has(k)) {
        declaredVars.set(k, m[2].trim());
      }
    }

    for (const varKey of usedCssVars) {
      if (themeAdaptiveVars.has(varKey)) continue;
      if (THEME_OR_BOILERPLATE_VAR_RE.test(varKey)) continue;
      const rawVal = declaredVars.get(varKey);
      if (!rawVal) continue;

      // Spring stiffness+damping pair: e.g. "230 15"
      const springPair = rawVal.match(/^(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/);
      if (springPair) {
        // Keep primary in/out springs; skip secondary release/toast micro springs so radius/blur stay visible
        if (/(?:release|toast)/i.test(varKey)) continue;
        const stiffness = Number(springPair[1]);
        controls.set(varKey, {
          key: varKey,
          label: cleanVarLabel(varKey) + (/spring/i.test(cleanVarLabel(varKey)) ? '' : ' Spring'),
          type: 'number',
          value: stiffness,
          defaultValue: stiffness,
          min: 80,
          max: Math.max(700, Math.ceil(stiffness * 1.6)),
          step: 10,
        });
        continue;
      }

      const numUnit = rawVal.match(/^(-?\d+(?:\.\d+)?)(px|rem|em|ms|s|%)?$/);
      if (numUnit) {
        const n = Number(numUnit[1]);
        const range = smartRangeForNumericVar(varKey, n, numUnit[2]);
        controls.set(varKey, {
          key: varKey,
          label: cleanVarLabel(varKey),
          type: 'number',
          value: n,
          defaultValue: n,
          min: range.min,
          max: range.max,
          step: range.step,
          unit: numUnit[2], // Keep exact unit parity with original CSS var (unitless stays unitless)
        });
        continue;
      }

      const ctrl = inferPropControl(varKey, rawVal);
      if (ctrl) {
        ctrl.key = varKey;
        ctrl.label = cleanVarLabel(varKey);
        controls.set(varKey, ctrl);
      }
    }
  }

  return Array.from(controls.values()).slice(0, 10);
}

export function analyzeComponentCode(
  code: string,
  options?: {
    sourceUrl?: string;
    defaultBackdrop?: PreviewBackdrop;
  },
): AnalyzedComponentSetup | null {
  const trimmed = (code || '').trim();
  if (!trimmed) return null;

  const framework = detectFramework(trimmed);
  const libraries = detectLibraries(trimmed, framework);
  const { codeMarkup, codeCss, codeScript } = splitSections(trimmed, framework);
  const dependencies = extractImportsAndDeps(trimmed, libraries);
  const { title, description, inferredSourceUrl } = extractTitleAndDescription(
    trimmed,
    codeScript,
    options?.sourceUrl,
    framework,
    libraries,
  );

  // Strip :root token library blocks before passing code to RAG signal matcher so unrelated token comments don't pollute tags
  const cssWithoutRoot = codeCss.replace(/:root\s*\{[\s\S]*?\}/g, '');
  const ragCode = [codeMarkup, cssWithoutRoot, codeScript].filter(Boolean).join('\n') || trimmed;

  const rag = classifyComponentWithRag({
    code: ragCode,
    title,
    description,
    sourceUrl: inferredSourceUrl,
    framework,
    libraries,
  });

  const extractedProps = extractCustomProps(trimmed, codeCss, codeScript, framework);
  const customProps = suggestFallbackPropsFromArchetype(rag.detectedArchetypes, extractedProps);

  // Default preview background matches active UI theme unless caller didn't specify
  const previewBg: PreviewBackdrop = options?.defaultBackdrop ?? 'dark';

  return {
    title,
    slug: slugify(title),
    description:
      description.length < 30 && rag.descriptionHint ? rag.descriptionHint : description,
    framework,
    libraries,
    tags: rag.tags,
    suggestedCategory: rag.suggestedCategory,
    codeMarkup,
    codeCss,
    codeScript,
    dependencies,
    sourceUrl: inferredSourceUrl,
    customProps,
    previewBg,
  };
}
