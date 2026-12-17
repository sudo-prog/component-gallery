import { transform } from 'sucrase';
import { ComponentItem, CustomPropControl, PreviewBackdrop } from '../types/component';
import { ensureSandboxRuntime } from './sandboxRuntime';

function escapeClosingScript(code: string): string {
  return code.replace(/<\/script>/gi, '<\\/script>');
}

export function buildPropsRecord(customProps?: CustomPropControl[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!customProps) return out;
  for (const p of customProps) {
    out[p.key] = p.value;
  }
  return out;
}

function getBackdropStyles(backdrop: PreviewBackdrop): {
  htmlClass: string;
  themeAttr: 'dark' | 'light';
  bodyCss: string;
} {
  if (backdrop === 'light') {
    return {
      htmlClass: '',
      themeAttr: 'light',
      bodyCss: 'background-color: #ffffff; color: #111113;',
    };
  }
  if (backdrop === 'grid') {
    return {
      htmlClass: 'dark',
      themeAttr: 'dark',
      bodyCss: `
        background-color: #0b0b0c;
        color: #fafafa;
        background-image:
          radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
        background-size: 20px 20px;
      `,
    };
  }
  return {
    htmlClass: 'dark',
    themeAttr: 'dark',
    bodyCss: 'background-color: #0b0b0c; color: #fafafa;',
  };
}

function getParentStylesheetsHtml(): string {
  if (typeof document === 'undefined') return '';
  const tags: string[] = [];
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach((el) => {
    if (el.tagName === 'STYLE') {
      tags.push(`<style>${el.textContent || ''}</style>`);
    } else if (el.tagName === 'LINK') {
      const href = el.getAttribute('href');
      if (href && !href.includes('fonts.googleapis')) {
        const abs = new URL(href, window.location.origin).href;
        tags.push(`<link rel="stylesheet" href="${abs}" />`);
      }
    }
  });
  return tags.join('\n');
}

function extractSpringDampingMap(codeCss: string): Record<string, string> {
  const map: Record<string, string> = {};
  if (!codeCss) return map;
  const re = /(--[a-zA-Z0-9-]+)\s*:\s*(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*[;}]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(codeCss)) !== null) {
    if (!map[m[1]]) map[m[1]] = m[3];
  }
  return map;
}

const EXTRA_ACTION_ITEMS = [
  `['Share', '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.3 13.3 7.4 4.4M15.7 6.3 8.3 10.7"/>', 'Link shared']`,
  `['Save', '<path d="M6 4h12v17l-6-4-6 4z"/>', 'Saved item']`,
];

function splitTopLevelItems(body: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let inQuote: string | null = null;
  let current = '';
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    const prev = i > 0 ? body[i - 1] : '';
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

function applyHtmlJsRuntimeOverrides(
  codeMarkup: string,
  codeCss: string,
  codeScript: string,
  props: Record<string, unknown>,
): { markup: string; css: string; script: string } {
  let markup = codeMarkup || '';
  let css = codeCss || '';
  let script = codeScript || '';

  for (const [key, val] of Object.entries(props)) {
    if (key.startsWith('js:')) {
      const varName = key.slice(3);
      const numVal = Number(val);
      if (Number.isFinite(numVal)) {
        // Patch `BS = 48` or `MS = 64` or `const size = 48` cleanly
        const assignRe = new RegExp(`(\\b${varName}\\s*=\\s*)(-?\\d+(?:\\.\\d+)?)`, 'g');
        script = script.replace(assignRe, `$1${numVal}`);

        if (varName === 'MS') {
          css += `\n.main { height: ${numVal}px !important; }`;
        } else if (varName === 'BS') {
          css += `\n.bub { width: ${numVal}px !important; height: ${numVal}px !important; }`;
        }
      }
    } else if (key.startsWith('jsCount:')) {
      const arrName = key.slice(8);
      const targetCount = Math.max(1, Math.min(8, Math.round(Number(val) || 4)));
      const headRe = new RegExp(`\\bconst\\s+${arrName}\\s*=\\s*\\[`);
      const headMatch = headRe.exec(script);
      if (headMatch) {
        const openIdx = headMatch.index + headMatch[0].length - 1;
        let depth = 0;
        let inQuote: string | null = null;
        let closeIdx = -1;
        for (let idx = openIdx; idx < script.length; idx++) {
          const ch = script[idx];
          const prev = idx > 0 ? script[idx - 1] : '';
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
        if (closeIdx > openIdx) {
          const body = script.slice(openIdx + 1, closeIdx);
          const items = splitTopLevelItems(body);
          let nextItems = items.slice(0, targetCount);
          let extraIdx = 0;
          while (nextItems.length < targetCount && items.length > 0) {
            if (items[0].startsWith('[')) {
              nextItems.push(EXTRA_ACTION_ITEMS[extraIdx % EXTRA_ACTION_ITEMS.length]);
            } else {
              nextItems.push(items[extraIdx % items.length]);
            }
            extraIdx++;
          }
          script =
            script.slice(0, openIdx + 1) +
            `\n  ${nextItems.join(',\n  ')}\n` +
            script.slice(closeIdx);

          // Also recompute radial angle array `const home = [-160, ...].map(...)` if count != 4
          if (targetCount !== 4) {
            const angles =
              targetCount === 1
                ? [-90]
                : Array.from({ length: targetCount }, (_, i) =>
                    Math.round(-160 + (140 * i) / (targetCount - 1)),
                  );
            script = script.replace(
              /(const\s+home\s*=\s*)\[[^\]]+\](\.map\()/,
              `$1${JSON.stringify(angles)}$2`,
            );
          }
        }
      }
    } else if (key === '--goo-blur') {
      const numVal = Number(val);
      if (Number.isFinite(numVal)) {
        markup = markup.replace(
          /(<feGaussianBlur[^>]*\bstdDeviation=")[^"]*(")/i,
          `$1${numVal}$2`,
        );
      }
    }
  }

  return { markup, css, script };
}

function buildPropsBridgeScript(
  initialProps: Record<string, unknown>,
  customProps: CustomPropControl[] | undefined,
  themeAttr: 'dark' | 'light',
  codeCss: string,
): string {
  const unitsMap: Record<string, string> = {};
  if (customProps) {
    for (const p of customProps) {
      if (p.unit) unitsMap[p.key] = p.unit;
    }
  }
  const springDampingMap = extractSpringDampingMap(codeCss);

  return `
<script>
  (function () {
    var units = ${JSON.stringify(unitsMap)};
    var springDampings = ${JSON.stringify(springDampingMap)};

    function applyTheme(next) {
      var mode = next === 'light' ? 'light' : 'dark';
      window.__GALLERY_THEME__ = mode;
      document.documentElement.dataset.theme = mode;
      document.documentElement.style.colorScheme = mode;
      if (mode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    // Ensure embedded components reading localStorage.getItem('ms-theme') respect sandbox theme
    try {
      var origGetItem = Storage.prototype.getItem;
      Storage.prototype.getItem = function (k) {
        if (k === 'ms-theme' || k === 'gallery_theme') {
          return window.__GALLERY_THEME__ || '${themeAttr}';
        }
        return origGetItem.apply(this, arguments);
      };
    } catch (_) {}

    applyTheme('${themeAttr}');

    function applyCssVars(props) {
      if (!props) return;
      var rootStyle = document.documentElement.style;
      Object.keys(props).forEach(function (k) {
        if (k.indexOf('js:') === 0 || k.indexOf('jsCount:') === 0) return;
        var val = props[k];
        var formatted;
        if (springDampings[k] && typeof val === 'number') {
          formatted = String(val) + ' ' + springDampings[k];
        } else {
          formatted = units[k] ? String(val) + units[k] : String(val);
        }
        var varName = k.indexOf('--') === 0 ? k : '--' + k;
        rootStyle.setProperty(varName, formatted);
        if (k === '--goo-blur') {
          var blurEl = document.getElementById('gooBlur');
          if (blurEl) blurEl.setAttribute('stdDeviation', String(val));
        }
      });
    }

    window.__GALLERY_PROPS__ = ${JSON.stringify(initialProps)};
    applyCssVars(window.__GALLERY_PROPS__);

    window.addEventListener('message', function (e) {
      if (!e.data) return;
      if (e.data.type === 'GALLERY_PROPS_UPDATE') {
        window.__GALLERY_PROPS__ = e.data.props || {};
        applyCssVars(window.__GALLERY_PROPS__);
        window.dispatchEvent(new CustomEvent('gallery:props', { detail: window.__GALLERY_PROPS__ }));
      } else if (e.data.type === 'GALLERY_THEME_UPDATE') {
        applyTheme(e.data.theme);
        window.postMessage({ type: 'motion:theme', theme: e.data.theme }, '*');
      }
    });
  })();
</script>
`;
}

const REQUIRE_BRIDGE_SCRIPT = `
<script>
  (function () {
    function sendErr(msg) {
      try {
        window.parent.postMessage({ type: 'GALLERY_SANDBOX_ERROR', message: String(msg) }, '*');
      } catch (_) {}
    }
    window.__sendSandboxError = sendErr;
    window.addEventListener('error', function (e) {
      sendErr(e.message || (e.error && e.error.message) || 'Runtime error');
    });
    window.addEventListener('unhandledrejection', function (e) {
      sendErr((e.reason && e.reason.message) || String(e.reason || 'Unhandled promise rejection'));
    });

    window.require = function (id) {
      var rt = window.parent && window.parent.__GALLERY_RUNTIME__;
      if (rt && Object.prototype.hasOwnProperty.call(rt, id)) {
        return rt[id];
      }
      throw new Error('Package "' + id + '" is not available in the local preview runtime. Available: react, lucide-react, gsap, three.');
    };

    var rt = window.parent && window.parent.__GALLERY_RUNTIME__;
    if (rt) {
      if (rt.gsap && rt.gsap.default) window.gsap = rt.gsap.default;
      if (rt.three && rt.three.default) window.THREE = rt.three.default;
    }
  })();
</script>
`;

function compileToCommonJs(source: string, isJsx: boolean): { code: string; error?: string } {
  try {
    const res = transform(source, {
      transforms: isJsx ? ['typescript', 'jsx', 'imports'] : ['typescript', 'imports'],
      jsxRuntime: 'classic',
      jsxPragma: 'React.createElement',
      jsxFragmentPragma: 'React.Fragment',
      production: true,
    });
    return { code: res.code };
  } catch (err) {
    return {
      code: '',
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export function buildSandboxHtml(
  component: Pick<
    ComponentItem,
    'framework' | 'libraries' | 'codeMarkup' | 'codeCss' | 'codeScript' | 'customProps' | 'demoHints' | 'title' | 'slug'
  >,
  backdrop: PreviewBackdrop,
  initialPropsOverride?: Record<string, unknown>,
  compact = false,
): string {
  ensureSandboxRuntime();
  const { htmlClass, themeAttr, bodyCss } = getBackdropStyles(backdrop);
  const initialProps = initialPropsOverride ?? buildPropsRecord(component.customProps);
  const demoHints = component.demoHints || [];
  const useTailwind = component.libraries.includes('tailwind');
  const parentStyles = getParentStylesheetsHtml();

  const effectiveHtml =
    component.framework === 'html'
      ? applyHtmlJsRuntimeOverrides(
          component.codeMarkup || '',
          component.codeCss || '',
          component.codeScript || '',
          initialProps,
        )
      : {
          markup: component.codeMarkup || '',
          css: component.codeCss || '',
          script: component.codeScript || '',
        };

  const tailwindPlayScript = useTailwind
    ? `<script>window.tailwind = window.tailwind || {}; window.tailwind.config = { darkMode: 'class' };</script>
       <script async src="https://cdn.tailwindcss.com" onerror="/* offline fallback uses bundled parent styles */"></script>`
    : '';

  const compactScaleCss = compact
    ? `
      body { overflow: hidden; }
      #root { transform: scale(0.82); transform-origin: center center; }
    `
    : '';

  const baseHead = `
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${tailwindPlayScript}
    ${parentStyles}
    ${REQUIRE_BRIDGE_SCRIPT}
    ${buildPropsBridgeScript(initialProps, component.customProps, themeAttr, effectiveHtml.css)}
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        min-height: 100vh;
        width: 100%;
        max-width: 100%;
        overflow-x: hidden;
        font-family: "Geist", ui-sans-serif, system-ui, -apple-system, sans-serif;
        ${bodyCss}
      }
      ${compactScaleCss}
      ${effectiveHtml.css}
    </style>
  `;

  if (component.framework === 'react') {
    const combinedSource = [component.codeScript?.trim(), component.codeMarkup?.trim()]
      .filter(Boolean)
      .join('\n\n');

    const { code: compiledJs, error: compileError } = compileToCommonJs(combinedSource, true);

    // These are BUILD-TIME checks on the component source. They must be
    // computed here and serialised into the iframe JS - referencing
    // combinedSource inside the generated template would evaluate it in the
    // browser, where it does not exist ("combinedSource is not defined").
    const usesLightModeProp = /\blightMode\b/.test(combinedSource);
    const usesThemeProp = /\btheme\b\s*[=?:]/.test(combinedSource);

    if (compileError) {
      return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>${baseHead}</head>
  <body class="min-h-screen flex items-center justify-center ${compact ? 'p-2' : 'p-6'}">
    <pre style="color:#f87171;font-family:monospace;font-size:12px;white-space:pre-wrap;padding:16px;">${compileError.replace(/</g, '&lt;')}</pre>
    <script>window.__sendSandboxError(${JSON.stringify(compileError)});</script>
  </body>
</html>`;
    }

    return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>${baseHead}</head>
  <body class="min-h-screen flex items-center justify-center ${compact ? 'p-2' : 'p-5'}">
    <div id="root" class="w-full flex items-center justify-center"></div>
    <script>
      (function () {
        try {
          var ReactMod = window.require('react');
          var React = ReactMod.default || ReactMod;
          window.React = React;
          var ReactDOMClient = window.require('react-dom/client');
          var exports = {};
          var module = { exports: exports };
          var fn = new Function('require', 'module', 'exports', 'React', ${JSON.stringify(compiledJs)});
          fn(window.require, module, exports, React);

          var Comp =
            (module.exports && (module.exports.default || module.exports)) ||
            exports.default;

          if (typeof Comp !== 'function') {
            var candidate = Object.values(exports).find(function (v) { return typeof v === 'function'; });
            Comp = candidate;
          }

          if (typeof Comp !== 'function') {
            throw new Error('Export a default React component (export default function ...) to preview.');
          }

          var DEMO_HINTS = ${JSON.stringify(demoHints)};
          var COMP_TITLE = ${JSON.stringify(component.title || 'React Bits')};
          var COMP_SLUG = ${JSON.stringify(component.slug || '')};
          var USES_LIGHT_MODE = ${JSON.stringify(usesLightModeProp)};
          var USES_THEME_PROP = ${JSON.stringify(usesThemeProp)};
          var liveTheme = 'dark';
          var DEMO_SVGS = [
            makeSvgPoster('Aurora Flow', '#4f46e5', '#0ea5e9'),
            makeSvgPoster('Velvet Depth', '#9333ea', '#ec4899'),
            makeSvgPoster('Signal Grid', '#0f766e', '#22d3ee'),
            makeSvgPoster('Solar Flare', '#ea580c', '#facc15'),
          ];

          function makeSvgPoster(title, bg1, bg2) {
            var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">' +
              '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="' + bg1 + '"/><stop offset="100%" stop-color="' + bg2 + '"/>' +
              '</linearGradient></defs>' +
              '<rect width="600" height="420" rx="28" fill="url(#g)"/>' +
              '<circle cx="460" cy="120" r="90" fill="rgba(255,255,255,0.12)"/>' +
              '<circle cx="150" cy="310" r="110" fill="rgba(255,255,255,0.08)"/>' +
              '<text x="48" y="362" fill="rgba(255,255,255,0.88)" font-family="system-ui,sans-serif" font-size="28" font-weight="600">' + title + '</text>' +
              '</svg>';
            return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
          }

          function buildDemoExtras(props, currentTheme) {
            var isLight = currentTheme === 'light';
            var out = {};
            if (USES_LIGHT_MODE && props.lightMode === undefined) {
              out.lightMode = isLight;
            }
            if (USES_THEME_PROP && props.theme === undefined) {
              out.theme = currentTheme;
            }
            if (DEMO_HINTS.indexOf('triggerView') !== -1) {
              if (props.trigger === undefined) out.trigger = 'load';
              if (props.rootMargin === undefined) out.rootMargin = '0px';
            }
            if (DEMO_HINTS.indexOf('texts') !== -1 && !props.texts) {
              out.texts = ['Motion', 'Shaders', 'Micro', 'Studio'];
            }
            if (DEMO_HINTS.indexOf('text') !== -1 && !props.text) {
              out.text = COMP_TITLE || 'React Bits';
            }
            if (DEMO_HINTS.indexOf('expandTitle') !== -1 && !props.title) {
              out.title = 'Scroll to Expand';
            }
            if (DEMO_HINTS.indexOf('to') !== -1 && props.to === undefined) {
              out.to = 128;
            }
            if (DEMO_HINTS.indexOf('images') !== -1 && (!props.images || !props.images.length)) {
              out.images = DEMO_SVGS;
            }
            if (DEMO_HINTS.indexOf('imageSrc') !== -1 && !props.imageSrc) {
              out.imageSrc = DEMO_SVGS[0];
            }
            if (DEMO_HINTS.indexOf('avatarUrl') !== -1 && !props.avatarUrl) {
              out.avatarUrl = DEMO_SVGS[0];
            }
            if (DEMO_HINTS.indexOf('holoImages') !== -1) {
              if (!props.image) out.image = DEMO_SVGS[0];
              if (!props.backImage) out.backImage = DEMO_SVGS[1];
            }
            if (DEMO_HINTS.indexOf('src') !== -1 && !props.src) {
              out.src = DEMO_SVGS[0];
            }
            if (DEMO_HINTS.indexOf('logos') !== -1 && (!props.logos || !props.logos.length)) {
              out.logos = [
                { node: React.createElement('span', { className: 'font-semibold tracking-tight px-3' }, 'React') },
                { node: React.createElement('span', { className: 'font-semibold tracking-tight px-3' }, 'Motion') },
                { node: React.createElement('span', { className: 'font-semibold tracking-tight px-3' }, 'GSAP') },
                { node: React.createElement('span', { className: 'font-semibold tracking-tight px-3' }, 'Three') },
                { node: React.createElement('span', { className: 'font-semibold tracking-tight px-3' }, 'GLSL') },
              ];
            }
            if (DEMO_HINTS.indexOf('items') !== -1 && (!props.items || !props.items.length)) {
              out.items = [
                { id: '1', label: 'Motion', title: 'Motion', value: 'motion', img: DEMO_SVGS[0], height: 220 },
                { id: '2', label: 'Shaders', title: 'Shaders', value: 'shaders', img: DEMO_SVGS[1], height: 260 },
                { id: '3', label: 'Controls', title: 'Controls', value: 'controls', img: DEMO_SVGS[2], height: 200 },
              ];
            }
            if (DEMO_HINTS.indexOf('staggeredMenu') !== -1) {
              if (!props.logoUrl) out.logoUrl = DEMO_SVGS[0];
              if (!props.items || !props.items.length) {
                out.items = [
                  { label: 'Home', ariaLabel: 'Home', link: '#home' },
                  { label: 'Work', ariaLabel: 'Work', link: '#work' },
                  { label: 'Studio', ariaLabel: 'Studio', link: '#studio' },
                  { label: 'Contact', ariaLabel: 'Contact', link: '#contact' },
                ];
              }
            }
            if (DEMO_HINTS.indexOf('modelViewer') !== -1) {
              if (!props.url) out.url = 'https://model.local/demo.glb';
              if (!props.intro) out.intro = 'none';
            }
            if (DEMO_HINTS.indexOf('splitContent') !== -1) {
              if (!props.firstContent) {
                out.firstContent = React.createElement('img', {
                  src: DEMO_SVGS[0],
                  alt: 'Primary layer',
                  className: 'w-full h-full object-cover'
                });
              }
              if (!props.secondContent) {
                out.secondContent = React.createElement('img', {
                  src: DEMO_SVGS[1],
                  alt: 'Revealed layer',
                  className: 'w-full h-full object-cover'
                });
              }
            }
            if (DEMO_HINTS.indexOf('renderItem') !== -1 && !props.renderItem) {
              out.renderItem = function (item, idx) {
                return React.createElement('div', {
                  key: idx,
                  className: 'px-4 py-2.5 rounded-xl border border-current/15 text-xs font-medium'
                }, (item && (item.label || item.title)) || ('Item ' + (idx + 1)));
              };
            }
            if (DEMO_HINTS.indexOf('childrenText') !== -1 && !props.children) {
              out.children = COMP_SLUG === 'scrambledtext' || COMP_SLUG === 'scrollreveal'
                ? 'Smooth motion and crisp typography in every frame.'
                : (COMP_TITLE || 'React Bits');
            }
            return out;
          }

          function LiveHost() {
            var state = React.useState(function () { return window.__GALLERY_PROPS__ || {}; });
            var liveProps = state[0];
            var setLiveProps = state[1];
            var themeState = React.useState(function () { return window.__GALLERY_THEME__ || '${themeAttr}'; });
            var liveTheme = themeState[0];
            var setLiveTheme = themeState[1];

            React.useEffect(function () {
              function onProps(ev) {
                setLiveProps(Object.assign({}, ev.detail || {}));
              }
              function onTheme(ev) {
                setLiveTheme(ev.detail === 'light' ? 'light' : 'dark');
              }
              window.addEventListener('gallery:props', onProps);
              window.addEventListener('gallery:theme', onTheme);
              return function () {
                window.removeEventListener('gallery:props', onProps);
                window.removeEventListener('gallery:theme', onTheme);
              };
            }, []);

            var merged = Object.assign({}, buildDemoExtras(liveProps, liveTheme), liveProps);
            return React.createElement(Comp, merged);
          }

          var root = ReactDOMClient.createRoot(document.getElementById('root'));
          root.render(React.createElement(LiveHost));
        } catch (err) {
          var msg = (err && err.message) ? err.message : String(err);
          window.__sendSandboxError(msg);
          document.getElementById('root').innerHTML =
            '<pre style="color:#f87171;font-family:monospace;font-size:12px;white-space:pre-wrap;padding:16px;">' +
            msg.replace(/</g, '&lt;') + '</pre>';
        }
      })();
    </script>
  </body>
</html>`;
  }

  if (component.framework === 'threejs') {
    const { code: compiledJs, error: compileError } = compileToCommonJs(
      component.codeScript || '',
      false,
    );

    if (compileError) {
      return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>${baseHead}</head>
  <body class="min-h-screen flex items-center justify-center p-6">
    <pre style="color:#f87171;font-family:monospace;font-size:12px;white-space:pre-wrap;padding:16px;">${compileError.replace(/</g, '&lt;')}</pre>
    <script>window.__sendSandboxError(${JSON.stringify(compileError)});</script>
  </body>
</html>`;
    }

    return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>
    ${baseHead}
    <style>
      body { overflow: hidden; height: 100vh; width: 100vw; position: relative; }
      canvas { display: block; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    ${component.codeMarkup || ''}
    <script>
      (function () {
        try {
          var exports = {};
          var module = { exports: exports };
          var fn = new Function('require', 'module', 'exports', ${JSON.stringify(compiledJs)});
          fn(window.require, module, exports);
        } catch (err) {
          window.__sendSandboxError((err && err.message) ? err.message : String(err));
        }
      })();
    </script>
  </body>
</html>`;
  }

  if (component.framework === 'webgl') {
    const hasCustomJs =
      (component.codeScript || '').includes('getContext(') ||
      (component.codeScript || '').includes('createShader');

    if (hasCustomJs) {
      const { code: compiledJs } = compileToCommonJs(component.codeScript || '', false);
      return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>
    ${baseHead}
    <style>body { overflow: hidden; height: 100vh; width: 100vw; } canvas { display: block; width: 100%; height: 100%; }</style>
  </head>
  <body>
    <canvas id="gl-canvas"></canvas>
    <script>
      (function () {
        try {
          var exports = {};
          var module = { exports: exports };
          var fn = new Function('require', 'module', 'exports', ${JSON.stringify(compiledJs)});
          fn(window.require, module, exports);
        } catch (err) {
          window.__sendSandboxError((err && err.message) ? err.message : String(err));
        }
      })();
    </script>
  </body>
</html>`;
    }

    const fragSource = (component.codeMarkup || '').trim() || `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  gl_FragColor = vec4(uv, 0.5 + 0.5 * sin(u_time), 1.0);
}`;

    return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>
    ${baseHead}
    <style>
      body { overflow: hidden; height: 100vh; width: 100vw; }
      canvas { display: block; width: 100vw; height: 100vh; }
    </style>
  </head>
  <body>
    <canvas id="gl-canvas"></canvas>
    <script>
      (function () {
        try {
          const canvas = document.getElementById('gl-canvas');
          const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
          if (!gl) {
            throw new Error('WebGL is not supported in this browser.');
          }
          const vertSrc = \`
            attribute vec2 a_position;
            void main() {
              gl_Position = vec4(a_position, 0.0, 1.0);
            }
          \`;
          const fragSrc = ${JSON.stringify(fragSource)};

          function compile(type, src) {
            const s = gl.createShader(type);
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
              const log = gl.getShaderInfoLog(s);
              gl.deleteShader(s);
              throw new Error('Shader compile error: ' + log);
            }
            return s;
          }

          function hexToRgb(hex) {
            const clean = String(hex || '#8b5cf6').replace('#', '');
            const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
            const n = parseInt(full, 16);
            if (Number.isNaN(n)) return [0.54, 0.36, 0.96];
            return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
          }

          const prog = gl.createProgram();
          gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertSrc));
          gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragSrc));
          gl.linkProgram(prog);
          if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            throw new Error('Program link error: ' + gl.getProgramInfoLog(prog));
          }
          gl.useProgram(prog);

          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
          const posLoc = gl.getAttribLocation(prog, 'a_position');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const uTime = gl.getUniformLocation(prog, 'u_time');
          const uRes = gl.getUniformLocation(prog, 'u_resolution');
          const uMouse = gl.getUniformLocation(prog, 'u_mouse');
          let mouseX = 0.5, mouseY = 0.5;
          window.addEventListener('pointermove', (e) => {
            mouseX = e.clientX / Math.max(1, window.innerWidth);
            mouseY = 1.0 - e.clientY / Math.max(1, window.innerHeight);
          });

          function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
            canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
            gl.viewport(0, 0, canvas.width, canvas.height);
          }
          window.addEventListener('resize', resize);
          resize();

          const start = performance.now();
          function frame(now) {
            const t = (now - start) * 0.001;
            if (uTime) gl.uniform1f(uTime, t);
            if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
            if (uMouse) gl.uniform2f(uMouse, mouseX, mouseY);

            const props = window.__GALLERY_PROPS__ || {};
            Object.keys(props).forEach((key) => {
              const loc = gl.getUniformLocation(prog, key);
              if (!loc) return;
              const v = props[key];
              if (typeof v === 'number') {
                gl.uniform1f(loc, v);
              } else if (typeof v === 'boolean') {
                gl.uniform1f(loc, v ? 1.0 : 0.0);
              } else if (typeof v === 'string' && v.startsWith('#')) {
                const rgb = hexToRgb(v);
                gl.uniform3f(loc, rgb[0], rgb[1], rgb[2]);
              }
            });

            gl.drawArrays(gl.TRIANGLES, 0, 6);
            requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        } catch (err) {
          window.__sendSandboxError((err && err.message) ? err.message : String(err));
        }
      })();
    </script>
  </body>
</html>`;
  }

  if (component.framework === 'vue') {
    const rawMarkup = component.codeMarkup || '';
    const templateMatch = rawMarkup.match(/<template[^>]*>([\s\S]*?)<\/template>/i);
    const templateContent = templateMatch ? templateMatch[1].trim() : rawMarkup;

    return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>
    ${baseHead}
    <script type="importmap">
      { "imports": { "vue": "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js" } }
    </script>
  </head>
  <body class="min-h-screen flex items-center justify-center p-6">
    <div id="app" class="w-full flex items-center justify-center"></div>
    <script type="module">
      import * as Vue from 'vue';
      const template = ${JSON.stringify(templateContent)};
      const userScript = ${JSON.stringify(component.codeScript || 'return {};')};
      try {
        const liveState = Vue.reactive({ ...(window.__GALLERY_PROPS__ || {}) });
        window.addEventListener('gallery:props', (ev) => {
          Object.assign(liveState, ev.detail || {});
        });
        const fn = new Function('Vue', 'galleryProps', userScript + '\\nreturn typeof componentConfig !== "undefined" ? componentConfig : {};');
        const config = fn(Vue, liveState) || {};
        config.template = template;
        const origData = typeof config.data === 'function' ? config.data : () => ({});
        config.data = function () {
          return { ...origData.call(this), galleryProps: liveState };
        };
        Vue.createApp(config).mount('#app');
      } catch (err) {
        window.__sendSandboxError(err?.message || String(err));
      }
    </script>
  </body>
</html>`;
  }

  if (component.framework === 'html') {
    const { code: compiledJs } = compileToCommonJs(effectiveHtml.script, false);
    return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>
    ${baseHead}
  </head>
  <body class="min-h-screen flex items-center justify-center ${compact ? 'p-2' : 'p-6'}" style="position:relative;">
    <div id="root" class="w-full flex items-center justify-center">${effectiveHtml.markup}</div>
    <script>
      (function () {
        try {
          var exports = {};
          var module = { exports: exports };
          var fn = new Function('require', 'module', 'exports', ${JSON.stringify(compiledJs)});
          fn(window.require, module, exports);
        } catch (err) {
          window.__sendSandboxError((err && err.message) ? err.message : String(err));
        }
      })();
    </script>
  </body>
</html>`;
  }

  return `<!doctype html>
<html lang="en" class="${htmlClass}" data-theme="${themeAttr}">
  <head>${baseHead}</head>
  <body class="min-h-screen flex items-center justify-center p-6">
    <div style="max-width:420px;text-align:center;padding:24px;border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
      <p style="font-weight:600;margin:0 0 8px 0;font-size:15px;">Target: ${escapeClosingScript(component.framework)}</p>
      <p style="margin:0;font-size:13px;opacity:0.75;line-height:1.5;">
        Source code is ready to inspect, copy, or export directly into your ${escapeClosingScript(component.framework)} project.
      </p>
    </div>
  </body>
</html>`;
}
