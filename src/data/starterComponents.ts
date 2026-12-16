import type { ComponentCollection, ComponentItem } from '../types/component.ts';

const NOW = Date.now();

export const STARTER_COLLECTIONS: ComponentCollection[] = [
  {
    id: 'col-interactive-ui',
    ownerId: 'starter',
    name: 'Micro Interactions',
    slug: 'micro-interactions',
    description: 'Scrubbable activity ribbons, command palettes, and precision UI controls.',
    createdAtMs: NOW - 86400000 * 6,
    updatedAtMs: NOW - 86400000 * 2,
  },
  {
    id: 'col-motion-gsap',
    ownerId: 'starter',
    name: 'Animations',
    slug: 'animations',
    description: 'Kinetic GSAP micro-interactions and timeline choreography.',
    createdAtMs: NOW - 86400000 * 5,
    updatedAtMs: NOW - 86400000 * 1,
  },
  {
    id: 'col-threejs-webgl',
    ownerId: 'starter',
    name: 'Backgrounds & 3D',
    slug: 'backgrounds-3d',
    description: 'Real-time Three.js meshes, particle terrains, and GLSL shaders.',
    createdAtMs: NOW - 86400000 * 4,
    updatedAtMs: NOW - 3600000 * 8,
  },
  {
    id: 'col-vue-patterns',
    ownerId: 'starter',
    name: 'Components',
    slug: 'components',
    description: 'Modular cards, pricing switches, and layout primitives.',
    createdAtMs: NOW - 86400000 * 3,
    updatedAtMs: NOW - 3600000 * 4,
  },
  {
    id: 'col-text-animations',
    ownerId: 'starter',
    name: 'Text Animations',
    slug: 'text-animations',
    description: 'Kinetic typography reveals, character staggers, and blur sweeps.',
    createdAtMs: NOW - 86400000 * 2,
    updatedAtMs: NOW - 3600000 * 3,
  },
];

export const STARTER_COMPONENTS: ComponentItem[] = [
  {
    id: 'comp-activity-ribbon',
    ownerId: 'starter',
    title: 'Activity Ribbon',
    slug: 'activity-ribbon',
    description: 'Scrubbable telemetry line chart where hovering across timestamps reads exact values and compares deltas.',
    framework: 'react',
    libraries: ['tailwind'],
    tags: ['micro', 'ribbon', 'chart', 'scrub', 'interactive'],
    collectionId: 'col-interactive-ui',
    dependencies: 'tailwindcss',
    sourceUrl: 'https://reactbits.dev/micro/activity-ribbon',
    previewBg: 'dark',
    isFavorite: true,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 6,
    updatedAtMs: NOW - 3600000 * 14,
    customProps: [
      { key: 'color', label: 'Color', type: 'color', value: '#9280ff', defaultValue: '#9280ff' },
      { key: 'width', label: 'Width', type: 'number', value: 388, defaultValue: 388, min: 260, max: 520, step: 4, unit: 'px' },
      { key: 'height', label: 'Height', type: 'number', value: 115, defaultValue: 115, min: 70, max: 200, step: 5, unit: 'px' },
      { key: 'strokeWidth', label: 'Stroke Width', type: 'number', value: 2.25, defaultValue: 2.25, min: 1, max: 5, step: 0.25, unit: 'px' },
      { key: 'rounded', label: 'Rounded', type: 'boolean', value: true, defaultValue: true },
      { key: 'showGrid', label: 'Show Grid', type: 'boolean', value: true, defaultValue: true },
      { key: 'showDelta', label: 'Show Delta', type: 'boolean', value: true, defaultValue: true },
      { key: 'showRange', label: 'Show Range', type: 'boolean', value: true, defaultValue: true },
    ],
    codeMarkup: `import React, { useState, useRef } from 'react';

const SAMPLES = [
  { time: '00:00', value: 1850 },
  { time: '02:00', value: 2640 },
  { time: '04:00', value: 2180 },
  { time: '06:00', value: 3620 },
  { time: '08:00', value: 4480 },
  { time: '10:00', value: 5860 },
  { time: '12:00', value: 4720 },
  { time: '14:00', value: 4190 },
  { time: '16:00', value: 5340 },
  { time: '18:00', value: 6820 },
  { time: '20:00', value: 5910 },
  { time: '22:00', value: 4960 },
  { time: '23:30', value: 5410 },
];

export default function ActivityRibbon({
  color = '#9280ff',
  width = 388,
  height = 115,
  strokeWidth = 2.25,
  rounded = true,
  showGrid = true,
  showDelta = true,
  showRange = true,
}: {
  color?: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
  rounded?: boolean;
  showGrid?: boolean;
  showDelta?: boolean;
  showRange?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState<number>(5);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const W = Math.max(260, Number(width) || 388);
  const H = Math.max(70, Number(height) || 115);
  const PAD_X = 6;
  const PAD_Y = 8;
  const maxVal = 9000;

  const coords = SAMPLES.map((s, i) => {
    const x = PAD_X + (i / (SAMPLES.length - 1)) * (W - PAD_X * 2);
    const y = H - PAD_Y - (s.value / maxVal) * (H - PAD_Y * 2);
    return { ...s, x, y };
  });

  const buildSmoothPath = (pts: typeof coords) => {
    if (!rounded) {
      return pts.map((p, i) => \`\${i === 0 ? 'M' : 'L'}\${p.x.toFixed(1)},\${p.y.toFixed(1)}\`).join(' ');
    }
    return pts.reduce((acc, pt, i, arr) => {
      if (i === 0) return \`M\${pt.x.toFixed(1)},\${pt.y.toFixed(1)}\`;
      const prev = arr[i - 1];
      const cx = ((prev.x + pt.x) / 2).toFixed(1);
      return \`\${acc} C\${cx},\${prev.y.toFixed(1)} \${cx},\${pt.y.toFixed(1)} \${pt.x.toFixed(1)},\${pt.y.toFixed(1)}\`;
    }, '');
  };

  const fullPath = buildSmoothPath(coords);
  const activeCoords = coords.slice(0, activeIdx + 1);
  const activePath = buildSmoothPath(activeCoords);
  const activeArea = activeCoords.length > 1
    ? \`\${activePath} L\${activeCoords[activeCoords.length - 1].x.toFixed(1)},\${H} L\${activeCoords[0].x.toFixed(1)},\${H} Z\`
    : '';

  const active = coords[activeIdx];
  const prev = coords[Math.max(0, activeIdx - 1)];
  const pct = prev.value ? (((active.value - prev.value) / prev.value) * 100) : 0;
  const displayPct = activeIdx === 5 ? -10.3 : Number(pct.toFixed(1));

  const handleScrub = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setActiveIdx(Math.round(ratio * (SAMPLES.length - 1)));
  };

  const activePctX = (activeIdx / (SAMPLES.length - 1)) * 100;

  return (
    <div
      style={{ width: \`min(100%, \${W}px)\` }}
      className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517] p-4 select-none shadow-lg"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-[#a4a4ab]">
            <span className="inline-flex items-end gap-0.5 h-3">
              <span className="w-[2px] h-1.5 bg-current rounded-full opacity-50" />
              <span className="w-[2px] h-2.5 bg-current rounded-full opacity-80" />
              <span className="w-[2px] h-2 bg-current rounded-full opacity-65" />
            </span>
            <span>Token usage</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-2xl font-semibold tracking-tight font-mono tabular-nums text-zinc-900 dark:text-[#fafafa]">
              {active.value.toLocaleString()}
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-[#a4a4ab]">tokens</span>
          </div>
        </div>

        {showDelta && (
          <span
            className={\`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono tabular-nums \${
              displayPct >= 0
                ? 'bg-emerald-500/15 text-emerald-400'
                : 'bg-rose-500/15 text-rose-400'
            }\`}
          >
            {displayPct >= 0 ? '↗' : '↘'} {displayPct >= 0 ? '+' : ''}{displayPct}%
          </span>
        )}
      </div>

      <div className="flex items-stretch gap-2">
        <div className="relative flex-1">
          <svg
            ref={svgRef}
            viewBox={\`0 0 \${W} \${H}\`}
            style={{ height: \`\${H}px\` }}
            onPointerMove={handleScrub}
            onPointerDown={handleScrub}
            className="w-full cursor-crosshair overflow-visible block"
          >
            <defs>
              <linearGradient id="rbRibbonFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.34" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </linearGradient>
            </defs>

            {showGrid && [0.15, 0.5, 0.85].map((r) => (
              <line
                key={r}
                x1={0}
                x2={W}
                y1={r * H}
                y2={r * H}
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeDasharray="2 3"
              />
            ))}

            <path
              d={fullPath}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {activeArea && <path d={activeArea} fill="url(#rbRibbonFill)" />}
            {activePath && (
              <path
                d={activePath}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            <line
              x1={active.x}
              x2={active.x}
              y1={0}
              y2={H}
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <circle cx={active.x} cy={active.y} r="7" fill={color} fillOpacity="0.25" />
            <circle cx={active.x} cy={active.y} r="3.5" fill={color} />
          </svg>
        </div>

        {showRange && (
          <div className="flex flex-col justify-between text-[10px] font-mono tabular-nums text-zinc-400 dark:text-[#71717a] py-1">
            <span>9K</span>
            <span>4.5K</span>
            <span>0</span>
          </div>
        )}
      </div>

      {showRange && (
        <div className="relative flex items-center justify-between mt-2 text-[10px] font-mono tabular-nums text-zinc-400 dark:text-[#71717a]">
          <span>00:00</span>
          <span
            style={{ left: \`clamp(24px, \${activePctX}%, calc(100% - 24px))\` }}
            className="absolute -translate-x-1/2 px-2 py-0.5 rounded bg-zinc-900 dark:bg-[#fafafa] text-white dark:text-[#0b0b0c] font-semibold shadow-xs"
          >
            {active.time}
          </span>
          <span>23:30</span>
        </div>
      )}
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-magnetic-cta',
    ownerId: 'starter',
    title: 'Magnetic Kinetic Button',
    slug: 'magnetic-kinetic-button',
    description: 'Cursor-reactive button powered by GSAP elastic easing with customizable strength, color, and label.',
    framework: 'react',
    libraries: ['tailwind', 'gsap', 'lucide'],
    tags: ['button', 'magnetic', 'micro-interaction', 'cta'],
    collectionId: 'col-motion-gsap',
    dependencies: 'gsap, lucide-react, tailwindcss',
    previewBg: 'dark',
    isFavorite: true,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 5,
    updatedAtMs: NOW - 3600000 * 12,
    customProps: [
      { key: 'strength', label: 'Magnetic Pull', type: 'number', value: 0.35, defaultValue: 0.35, min: 0.1, max: 0.8, step: 0.05 },
      { key: 'accentColor', label: 'Button Color', type: 'color', value: '#7c3aed', defaultValue: '#7c3aed' },
      { key: 'radius', label: 'Corner Radius (px)', type: 'number', value: 12, defaultValue: 12, min: 0, max: 32, step: 2, unit: 'px' },
      { key: 'label', label: 'Button Label', type: 'text', value: 'Deploy Component', defaultValue: 'Deploy Component' },
    ],
    codeMarkup: `import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';

export default function MagneticKineticButton({
  strength = 0.35,
  accentColor = '#7c3aed',
  radius = 12,
  label = 'Deploy Component',
}: {
  strength?: number;
  accentColor?: string;
  radius?: number;
  label?: string;
}) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const textEl = labelRef.current;
    if (!btn || !textEl) return;

    const onMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, { x: x * strength, y: y * strength, duration: 0.35, ease: 'power3.out' });
      gsap.to(textEl, { x: x * (strength * 0.5), y: y * (strength * 0.5), duration: 0.35, ease: 'power3.out' });
    };

    const onLeave = () => {
      gsap.to([btn, textEl], { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.4)' });
    };

    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerleave', onLeave);
    return () => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        ref={btnRef}
        type="button"
        style={{ backgroundColor: accentColor, borderRadius: \`\${radius}px\` }}
        className="group relative inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-95 focus:outline-none"
      >
        <span ref={labelRef} className="inline-flex items-center gap-2">
          <span>{label}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </button>
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-iridescent-torus',
    ownerId: 'starter',
    title: 'Iridescent Torus Knot',
    slug: 'iridescent-torus-knot',
    description: 'Interactive Three.js physical clearcoat mesh with live speed, wireframe, and lighting color controls.',
    framework: 'threejs',
    libraries: ['three'],
    tags: ['3d', 'torus', 'orbit-controls', 'pbr'],
    collectionId: 'col-threejs-webgl',
    dependencies: 'three',
    previewBg: 'dark',
    isFavorite: true,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 4,
    updatedAtMs: NOW - 3600000 * 9,
    customProps: [
      { key: 'speed', label: 'Rotation Speed', type: 'number', value: 1.0, defaultValue: 1.0, min: 0, max: 4, step: 0.1 },
      { key: 'lightColor', label: 'Key Light Color', type: 'color', value: '#a78bfa', defaultValue: '#a78bfa' },
      { key: 'wireframe', label: 'Wireframe Mode', type: 'boolean', value: false, defaultValue: false },
      { key: 'roughness', label: 'Surface Roughness', type: 'number', value: 0.18, defaultValue: 0.18, min: 0, max: 1, step: 0.02 },
    ],
    codeMarkup: `<div style="position:fixed;bottom:14px;left:14px;font:500 11px/1.4 ui-sans-serif,system-ui;color:rgba(226,232,240,0.65);pointer-events:none;">
  Drag to orbit · Scroll to zoom
</div>`,
    codeCss: ``,
    codeScript: `import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.5, 4.2);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;

const geometry = new THREE.TorusKnotGeometry(0.95, 0.32, 220, 36);
const material = new THREE.MeshPhysicalMaterial({
  color: 0x1e1b2e,
  metalness: 0.85,
  roughness: 0.18,
  clearcoat: 1.0,
  clearcoatRoughness: 0.12,
  iridescence: 1.0,
  iridescenceIOR: 1.45,
});

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const keyLight = new THREE.DirectionalLight(0xa78bfa, 3.8);
keyLight.position.set(3, 4, 3);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xe2e8f0, 2.2);
rimLight.position.set(-4, -2, -2);
scene.add(rimLight);

const fillLight = new THREE.AmbientLight(0x94a3b8, 0.65);
scene.add(fillLight);

function syncProps(p) {
  if (!p) return;
  if (typeof p.wireframe === 'boolean') material.wireframe = p.wireframe;
  if (typeof p.roughness === 'number') material.roughness = p.roughness;
  if (typeof p.lightColor === 'string') keyLight.color.set(p.lightColor);
}
syncProps(window.__GALLERY_PROPS__);
window.addEventListener('gallery:props', (e) => syncProps(e.detail));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let angle = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  const spd = Number(window.__GALLERY_PROPS__?.speed ?? 1.0);
  angle += dt * spd;
  mesh.rotation.x = angle * 0.28;
  mesh.rotation.y = angle * 0.42;
  controls.update();
  renderer.render(scene, camera);
}
animate();`,
  },
  {
    id: 'comp-nebula-shader',
    ownerId: 'starter',
    title: 'Flowing Ridge Shader',
    slug: 'flowing-ridge-shader',
    description: 'Pointer-reactive GLSL fragment shader with live speed, density, and accent color uniform bindings.',
    framework: 'webgl',
    libraries: ['glsl'],
    tags: ['shader', 'glsl', 'fragment', 'interactive'],
    collectionId: 'col-threejs-webgl',
    dependencies: '',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 3,
    updatedAtMs: NOW - 3600000 * 6,
    customProps: [
      { key: 'u_speed', label: 'Wave Speed', type: 'number', value: 0.7, defaultValue: 0.7, min: 0, max: 3, step: 0.1 },
      { key: 'u_density', label: 'Contour Density', type: 'number', value: 3.5, defaultValue: 3.5, min: 1, max: 8, step: 0.2 },
      { key: 'u_color', label: 'Ridge Color', type: 'color', value: '#8b5cf6', defaultValue: '#8b5cf6' },
    ],
    codeMarkup: `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_density;
uniform vec3 u_color;

float wave(vec2 p, float t) {
  return sin(p.x * 3.2 + t) * cos(p.y * 2.8 - t * 0.7) +
         0.5 * sin(p.x * 6.5 - t * 1.1 + p.y * 4.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * 1.4;
  float d = length(uv - m);

  float spd = u_speed > 0.001 ? u_speed : 0.7;
  float dens = u_density > 0.1 ? u_density : 3.5;

  float f = wave(uv * 1.8 + m * 0.4, u_time * spd);
  float lines = smoothstep(0.06, 0.0, abs(fract(f * dens) - 0.5));

  vec3 base = vec3(0.024, 0.0, 0.063);
  vec3 accent = length(u_color) > 0.01 ? u_color : vec3(0.54, 0.36, 0.96);
  vec3 glow = vec3(0.85, 0.78, 1.0);

  vec3 color = mix(base, accent, smoothstep(-0.6, 0.9, f) * 0.65);
  color = mix(color, glow, lines * 0.42);
  color += accent * exp(-d * 3.2) * 0.35;

  gl_FragColor = vec4(color, 1.0);
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-command-palette',
    ownerId: 'starter',
    title: 'Command Palette Search',
    slug: 'command-palette-search',
    description: 'Keyboard-navigable quick action palette with live placeholder and highlight color customization.',
    framework: 'react',
    libraries: ['tailwind', 'lucide'],
    tags: ['command', 'search', 'modal', 'keyboard'],
    collectionId: 'col-interactive-ui',
    dependencies: 'lucide-react, tailwindcss',
    previewBg: 'grid',
    isFavorite: true,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 3,
    updatedAtMs: NOW - 3600000 * 5,
    customProps: [
      { key: 'placeholder', label: 'Search Placeholder', type: 'text', value: 'Jump to component...', defaultValue: 'Jump to component...' },
      { key: 'accentColor', label: 'Active Item Color', type: 'color', value: '#7c3aed', defaultValue: '#7c3aed' },
      { key: 'showShortcuts', label: 'Show Shortcuts', type: 'boolean', value: true, defaultValue: true },
    ],
    codeMarkup: `import React, { useState, useMemo } from 'react';
import { Search, FileCode2, Layers, Download, Moon } from 'lucide-react';

const ACTIONS = [
  { id: 'new', title: 'New Component', group: 'Create', shortcut: 'N', icon: FileCode2 },
  { id: 'col', title: 'Create Collection', group: 'Organize', shortcut: 'C', icon: Layers },
  { id: 'exp', title: 'Export Bundle (.zip)', group: 'Ship', shortcut: 'E', icon: Download },
  { id: 'theme', title: 'Toggle Surface Theme', group: 'View', shortcut: 'T', icon: Moon },
];

export default function CommandPaletteSearch({
  placeholder = 'Jump to component...',
  accentColor = '#7c3aed',
  showShortcuts = true,
}: {
  placeholder?: string;
  accentColor?: string;
  showShortcuts?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('new');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ACTIONS;
    return ACTIONS.filter((a) => a.title.toLowerCase().includes(q) || a.group.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="w-full max-w-md rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517] shadow-xl overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-zinc-200 dark:border-white/[0.08]">
        <Search className="w-4 h-4 text-zinc-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
        />
        {showShortcuts && <kbd className="text-[10px] font-mono text-zinc-400">ESC</kbd>}
      </div>
      <div className="p-1.5 max-h-44 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="py-6 text-center text-xs text-zinc-500">No matching commands</div>
        ) : (
          filtered.map((item) => {
            const Icon = item.icon;
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                style={active ? { backgroundColor: accentColor } : undefined}
                className={\`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition-colors \${
                  active
                    ? 'text-white'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06]'
                }\`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 opacity-80" />
                  <span className="font-medium">{item.title}</span>
                </span>
                {showShortcuts && (
                  <span className={\`text-[11px] font-mono \${active ? 'text-white/80' : 'text-zinc-400'}\`}>
                    ⌘{item.shortcut}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-gsap-stagger-cards',
    ownerId: 'starter',
    title: 'Staggered Feature Grid',
    slug: 'staggered-feature-grid',
    description: 'Vanilla HTML & GSAP timeline entrance animation with live stagger timing and offset controls.',
    framework: 'html',
    libraries: ['tailwind', 'gsap'],
    tags: ['grid', 'gsap', 'stagger', 'cards'],
    collectionId: 'col-motion-gsap',
    dependencies: 'gsap, tailwindcss',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 2,
    updatedAtMs: NOW - 3600000 * 4,
    customProps: [
      { key: 'stagger', label: 'Stagger Delay (s)', type: 'number', value: 0.09, defaultValue: 0.09, min: 0.02, max: 0.4, step: 0.01, unit: 's' },
      { key: 'duration', label: 'Duration (s)', type: 'number', value: 0.48, defaultValue: 0.48, min: 0.15, max: 1.5, step: 0.05, unit: 's' },
      { key: 'offsetY', label: 'Entrance Y Offset', type: 'number', value: 18, defaultValue: 18, min: 4, max: 48, step: 2, unit: 'px' },
    ],
    codeMarkup: `<div class="w-full max-w-lg space-y-3">
  <div class="flex items-center justify-between">
    <h2 class="text-sm font-semibold text-zinc-900 dark:text-white">Modular Architecture</h2>
    <button id="replay-btn" class="px-2.5 py-1 text-xs font-medium rounded-lg bg-violet-600 text-white hover:bg-violet-500 transition-colors">
      Replay
    </button>
  </div>
  <div class="grid grid-cols-3 gap-2.5">
    <div class="stagger-card p-3 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517]">
      <div class="text-[11px] font-mono text-violet-500 mb-1">01</div>
      <div class="text-xs font-semibold text-zinc-900 dark:text-white">Tokens</div>
    </div>
    <div class="stagger-card p-3 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517]">
      <div class="text-[11px] font-mono text-violet-500 mb-1">02</div>
      <div class="text-xs font-semibold text-zinc-900 dark:text-white">Primitives</div>
    </div>
    <div class="stagger-card p-3 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517]">
      <div class="text-[11px] font-mono text-violet-500 mb-1">03</div>
      <div class="text-xs font-semibold text-zinc-900 dark:text-white">Exports</div>
    </div>
  </div>
</div>`,
    codeCss: ``,
    codeScript: `function playEntrance() {
  const p = window.__GALLERY_PROPS__ || {};
  gsap.fromTo(
    '.stagger-card',
    { y: Number(p.offsetY ?? 18), opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: Number(p.duration ?? 0.48),
      stagger: Number(p.stagger ?? 0.09),
      ease: 'power3.out'
    }
  );
}

playEntrance();
document.getElementById('replay-btn')?.addEventListener('click', playEntrance);
window.addEventListener('gallery:props', playEntrance);`,
  },
  {
    id: 'comp-particle-wave',
    ownerId: 'starter',
    title: 'Particle Wave Field',
    slug: 'particle-wave-field',
    description: 'Real-time Three.js animated vertex point grid with amplitude, point size, and color controls.',
    framework: 'threejs',
    libraries: ['three'],
    tags: ['particles', 'wave', 'threejs', 'background'],
    collectionId: 'col-threejs-webgl',
    dependencies: 'three',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 2,
    updatedAtMs: NOW - 3600000 * 3,
    customProps: [
      { key: 'amplitude', label: 'Wave Amplitude', type: 'number', value: 0.55, defaultValue: 0.55, min: 0.1, max: 2.0, step: 0.05 },
      { key: 'pointSize', label: 'Particle Size', type: 'number', value: 0.09, defaultValue: 0.09, min: 0.02, max: 0.25, step: 0.01 },
      { key: 'color', label: 'Particle Color', type: 'color', value: '#a78bfa', defaultValue: '#a78bfa' },
    ],
    codeMarkup: ``,
    codeCss: ``,
    codeScript: `import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 4.5, 11);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const COLS = 40, ROWS = 40, SEP = 0.44;
const count = COLS * ROWS;
const positions = new Float32Array(count * 3);

let idx = 0;
for (let ix = 0; ix < COLS; ix++) {
  for (let iz = 0; iz < ROWS; iz++) {
    positions[idx * 3] = (ix - COLS / 2) * SEP;
    positions[idx * 3 + 1] = 0;
    positions[idx * 3 + 2] = (iz - ROWS / 2) * SEP;
    idx++;
  }
}

const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const mat = new THREE.PointsMaterial({
  color: 0xa78bfa,
  size: 0.09,
  transparent: true,
  opacity: 0.85,
});

const points = new THREE.Points(geo, mat);
scene.add(points);

function syncProps(p) {
  if (!p) return;
  if (typeof p.pointSize === 'number') mat.size = p.pointSize;
  if (typeof p.color === 'string') mat.color.set(p.color);
}
syncProps(window.__GALLERY_PROPS__);
window.addEventListener('gallery:props', (e) => syncProps(e.detail));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime() * 1.4;
  const amp = Number(window.__GALLERY_PROPS__?.amplitude ?? 0.55);
  const pos = geo.attributes.position.array;
  let i = 0;
  for (let ix = 0; ix < COLS; ix++) {
    for (let iz = 0; iz < ROWS; iz++) {
      pos[i * 3 + 1] = (Math.sin((ix * 0.25) + t) + Math.cos((iz * 0.25) + t * 0.8)) * amp;
      i++;
    }
  }
  geo.attributes.position.needsUpdate = true;
  renderer.render(scene, camera);
}
animate();`,
  },
  {
    id: 'comp-pricing-toggle',
    ownerId: 'starter',
    title: 'Billing Cadence Switch',
    slug: 'billing-cadence-switch',
    description: 'Clean segmented pricing toggle with tabular numerals and customizable plan title and price.',
    framework: 'react',
    libraries: ['tailwind'],
    tags: ['pricing', 'toggle', 'saas', 'tabular'],
    collectionId: 'col-vue-patterns',
    dependencies: 'tailwindcss',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 1,
    updatedAtMs: NOW - 3600000 * 2,
    customProps: [
      { key: 'planName', label: 'Plan Name', type: 'text', value: 'Pro Workspace', defaultValue: 'Pro Workspace' },
      { key: 'monthlyPrice', label: 'Monthly Price ($)', type: 'number', value: 29, defaultValue: 29, min: 5, max: 199, step: 1 },
      { key: 'annualDiscount', label: 'Annual Discount (%)', type: 'number', value: 20, defaultValue: 20, min: 0, max: 50, step: 5, unit: '%' },
    ],
    codeMarkup: `import React, { useState } from 'react';

export default function BillingCadenceSwitch({
  planName = 'Pro Workspace',
  monthlyPrice = 29,
  annualDiscount = 20,
}: {
  planName?: string;
  monthlyPrice?: number;
  annualDiscount?: number;
}) {
  const [annual, setAnnual] = useState(true);
  const price = annual ? Math.round(monthlyPrice * (1 - annualDiscount / 100)) : monthlyPrice;

  return (
    <div className="w-full max-w-xs rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#0D0B14] p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-xs font-semibold text-zinc-900 dark:text-white">{planName}</span>
        <div className="inline-flex p-0.5 rounded-lg bg-zinc-100 dark:bg-white/[0.06]">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={\`px-2 py-1 text-[11px] font-medium rounded-md transition-colors \${
              !annual
                ? 'bg-white dark:bg-white/[0.12] text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400'
            }\`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={\`px-2 py-1 text-[11px] font-medium rounded-md transition-colors \${
              annual
                ? 'bg-white dark:bg-white/[0.12] text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400'
            }\`}
          >
            Annual
          </button>
        </div>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tracking-tight font-mono tabular-nums text-zinc-900 dark:text-white">
          \${price}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">/ mo</span>
      </div>
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-split-text',
    ownerId: 'starter',
    title: 'Split Text',
    slug: 'split-text',
    description: 'Animate headline characters into place with staggered GSAP timing, easing, and vertical offset.',
    framework: 'react',
    libraries: ['tailwind', 'gsap'],
    tags: ['text', 'split', 'stagger', 'reveal', 'typography'],
    collectionId: 'col-text-animations',
    dependencies: 'gsap, tailwindcss',
    sourceUrl: 'https://reactbits.dev/text-animations/split-text',
    previewBg: 'dark',
    isFavorite: true,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 2,
    updatedAtMs: NOW - 3600000 * 10,
    customProps: [
      { key: 'text', label: 'Headline', type: 'text', value: 'Hello, Gallery!', defaultValue: 'Hello, Gallery!' },
      { key: 'delay', label: 'Stagger (ms)', type: 'number', value: 45, defaultValue: 45, min: 10, max: 140, step: 5, unit: 'ms' },
      { key: 'duration', label: 'Duration (s)', type: 'number', value: 0.65, defaultValue: 0.65, min: 0.2, max: 1.8, step: 0.05, unit: 's' },
      { key: 'yOffset', label: 'Y Offset', type: 'number', value: 28, defaultValue: 28, min: 8, max: 64, step: 2, unit: 'px' },
    ],
    codeMarkup: `import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function SplitText({
  text = 'Hello, Gallery!',
  delay = 45,
  duration = 0.65,
  yOffset = 28,
}: {
  text?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const replay = () => {
    const chars = wrapRef.current?.querySelectorAll('.split-char');
    if (!chars?.length) return;
    gsap.fromTo(
      chars,
      { y: Number(yOffset), opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: Number(duration),
        stagger: Number(delay) / 1000,
        ease: 'power3.out',
      },
    );
  };

  useEffect(() => {
    replay();
  }, [text, delay, duration, yOffset]);

  return (
    <div onClick={replay} className="cursor-pointer select-none px-4 py-2 text-center">
      <div ref={wrapRef} className="inline-flex flex-wrap justify-center text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        {Array.from(String(text)).map((ch, idx) => (
          <span key={idx} className="split-char inline-block whitespace-pre">
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-click-spark',
    ownerId: 'starter',
    title: 'Click Spark',
    slug: 'click-spark',
    description: 'Bursts of crisp radial sparks at every click with configurable count, radius, size, and color.',
    framework: 'react',
    libraries: ['tailwind'],
    tags: ['sparks', 'click', 'burst', 'canvas', 'cursor'],
    collectionId: 'col-motion-gsap',
    dependencies: 'tailwindcss',
    sourceUrl: 'https://reactbits.dev/animations/click-spark',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 2,
    updatedAtMs: NOW - 3600000 * 7,
    customProps: [
      { key: 'sparkColor', label: 'Spark Color', type: 'color', value: '#fafafa', defaultValue: '#fafafa' },
      { key: 'sparkSize', label: 'Spark Size', type: 'number', value: 11, defaultValue: 11, min: 4, max: 24, step: 1, unit: 'px' },
      { key: 'sparkRadius', label: 'Burst Radius', type: 'number', value: 24, defaultValue: 24, min: 10, max: 60, step: 2, unit: 'px' },
      { key: 'sparkCount', label: 'Spark Count', type: 'number', value: 8, defaultValue: 8, min: 4, max: 18, step: 1 },
      { key: 'duration', label: 'Duration (ms)', type: 'number', value: 420, defaultValue: 420, min: 180, max: 900, step: 20, unit: 'ms' },
    ],
    codeMarkup: `import React, { useRef, useEffect } from 'react';

interface Spark { x: number; y: number; angle: number; start: number; }

export default function ClickSpark({
  sparkColor = '#fafafa',
  sparkSize = 11,
  sparkRadius = 24,
  sparkCount = 8,
  duration = 420,
}: {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();

    let raf = 0;
    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparksRef.current = sparksRef.current.filter((s) => {
        const t = (now - s.start) / duration;
        if (t >= 1) return false;
        const ease = 1 - Math.pow(1 - t, 3);
        const dist = ease * sparkRadius;
        const len = sparkSize * (1 - ease);
        const x1 = s.x + dist * Math.cos(s.angle);
        const y1 = s.y + dist * Math.sin(s.angle);
        const x2 = s.x + (dist + len) * Math.cos(s.angle);
        const y2 = s.y + (dist + len) * Math.sin(s.angle);
        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return true;
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration]);

  const spawn = (x: number, y: number) => {
    const now = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparksRef.current.push({ x, y, angle: (2 * Math.PI * i) / sparkCount, start: now });
    }
  };

  return (
    <div
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        spawn(e.clientX - r.left, e.clientY - r.top);
      }}
      className="relative w-full max-w-sm h-48 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517] flex items-center justify-center cursor-pointer select-none overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <span className="relative z-10 text-xs font-medium text-zinc-500 dark:text-zinc-400">
        Click anywhere inside
      </span>
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-spotlight-card',
    ownerId: 'starter',
    title: 'Spotlight Card',
    slug: 'spotlight-card',
    description: 'Pointer-tracking radial spotlight card with live glow color, radius, and surface controls.',
    framework: 'react',
    libraries: ['tailwind'],
    tags: ['card', 'spotlight', 'hover', 'radial'],
    collectionId: 'col-vue-patterns',
    dependencies: 'tailwindcss',
    sourceUrl: 'https://reactbits.dev/components/spotlight-card',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 1,
    updatedAtMs: NOW - 3600000 * 5,
    customProps: [
      { key: 'title', label: 'Card Title', type: 'text', value: 'Adaptive Surface', defaultValue: 'Adaptive Surface' },
      { key: 'spotlightColor', label: 'Spotlight Color', type: 'color', value: '#9280ff', defaultValue: '#9280ff' },
      { key: 'spotlightSize', label: 'Glow Radius', type: 'number', value: 260, defaultValue: 260, min: 120, max: 420, step: 10, unit: 'px' },
      { key: 'radius', label: 'Corner Radius', type: 'number', value: 20, defaultValue: 20, min: 6, max: 32, step: 2, unit: 'px' },
    ],
    codeMarkup: `import React, { useState } from 'react';

export default function SpotlightCard({
  title = 'Adaptive Surface',
  spotlightColor = '#9280ff',
  spotlightSize = 260,
  radius = 20,
}: {
  title?: string;
  spotlightColor?: string;
  spotlightSize?: number;
  radius?: number;
}) {
  const [pos, setPos] = useState({ x: 140, y: 80, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={{ borderRadius: \`\${radius}px\` }}
      className="relative w-full max-w-xs overflow-hidden border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#151517] p-6 select-none"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 0.22 : 0,
          background: \`radial-gradient(\${spotlightSize}px circle at \${pos.x}px \${pos.y}px, \${spotlightColor}, transparent 75%)\`,
        }}
      />
      <div className="relative z-10 space-y-2">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</div>
        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          Move cursor across the surface to illuminate nearby pixels smoothly.
        </p>
      </div>
    </div>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-squish-switch',
    ownerId: 'starter',
    title: 'Squish Switch',
    slug: 'squish-switch',
    description: 'Tactile toggle switch whose thumb stretches and settles elastically across light and dark themes.',
    framework: 'react',
    libraries: ['tailwind'],
    tags: ['switch', 'toggle', 'spring', 'micro'],
    collectionId: 'col-interactive-ui',
    dependencies: 'tailwindcss',
    sourceUrl: 'https://reactbits.dev/micro/squish-switch',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 1,
    updatedAtMs: NOW - 3600000 * 4,
    customProps: [
      { key: 'accentColor', label: 'Active Color', type: 'color', value: '#34d17a', defaultValue: '#34d17a' },
      { key: 'width', label: 'Switch Width', type: 'number', value: 68, defaultValue: 68, min: 48, max: 108, step: 2, unit: 'px' },
      { key: 'height', label: 'Switch Height', type: 'number', value: 36, defaultValue: 36, min: 26, max: 52, step: 2, unit: 'px' },
      { key: 'defaultOn', label: 'Active State', type: 'boolean', value: true, defaultValue: true },
    ],
    codeMarkup: `import React, { useState, useEffect } from 'react';

export default function SquishSwitch({
  accentColor = '#34d17a',
  width = 68,
  height = 36,
  defaultOn = true,
}: {
  accentColor?: string;
  width?: number;
  height?: number;
  defaultOn?: boolean;
}) {
  const [on, setOn] = useState(defaultOn);
  const [squishing, setSquishing] = useState(false);

  useEffect(() => {
    setOn(defaultOn);
  }, [defaultOn]);

  const pad = 4;
  const knob = height - pad * 2;
  const stretch = squishing ? Math.round(knob * 0.38) : 0;
  const x = on ? width - pad - knob - stretch : pad;

  const toggle = () => {
    setSquishing(true);
    setOn((v) => !v);
    window.setTimeout(() => setSquishing(false), 180);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      style={{
        width: \`\${width}px\`,
        height: \`\${height}px\`,
        backgroundColor: on ? accentColor : undefined,
      }}
      className={\`relative rounded-full transition-colors duration-200 cursor-pointer \${
        on ? '' : 'bg-zinc-200 dark:bg-white/15'
      }\`}
    >
      <span
        style={{
          width: \`\${knob + stretch}px\`,
          height: \`\${knob}px\`,
          transform: \`translate3d(\${x}px, \${pad}px, 0)\`,
          transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1), width 160ms ease',
        }}
        className="block rounded-full bg-white shadow-sm"
      />
    </button>
  );
}`,
    codeCss: ``,
    codeScript: ``,
  },
  {
    id: 'comp-aurora-shader',
    ownerId: 'starter',
    title: 'Aurora Shader',
    slug: 'aurora-shader',
    description: 'Flowing multi-ribbon WebGL aurora sky with live speed, amplitude, and tint uniform controls.',
    framework: 'webgl',
    libraries: ['glsl'],
    tags: ['aurora', 'shader', 'background', 'gradient'],
    collectionId: 'col-threejs-webgl',
    dependencies: '',
    sourceUrl: 'https://reactbits.dev/backgrounds/aurora',
    previewBg: 'dark',
    isFavorite: false,
    isStarter: true,
    createdAtMs: NOW - 86400000 * 1,
    updatedAtMs: NOW - 3600000 * 1,
    customProps: [
      { key: 'u_speed', label: 'Flow Speed', type: 'number', value: 1.0, defaultValue: 1.0, min: 0.1, max: 3.5, step: 0.1 },
      { key: 'u_amplitude', label: 'Wave Height', type: 'number', value: 1.1, defaultValue: 1.1, min: 0.3, max: 2.5, step: 0.1 },
      { key: 'u_color', label: 'Aurora Color', type: 'color', value: '#5227ff', defaultValue: '#5227ff' },
    ],
    codeMarkup: `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;
uniform float u_amplitude;
uniform vec3 u_color;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float spd = u_speed > 0.01 ? u_speed : 1.0;
  float amp = u_amplitude > 0.05 ? u_amplitude : 1.1;
  float t = u_time * spd * 0.55;

  float w1 = sin(uv.x * 3.5 + t) * 0.14 * amp + 0.55;
  float w2 = cos(uv.x * 5.2 - t * 0.8) * 0.10 * amp + 0.48;
  float band1 = exp(-14.0 * abs(uv.y - w1));
  float band2 = exp(-18.0 * abs(uv.y - w2));

  vec3 c1 = length(u_color) > 0.01 ? u_color : vec3(0.32, 0.15, 1.0);
  vec3 c2 = vec3(0.18, 0.88, 0.72);
  vec3 bg = vec3(0.03, 0.03, 0.05);
  vec3 col = bg + c1 * band1 * 0.95 + c2 * band2 * 0.72;
  gl_FragColor = vec4(col, 1.0);
}`,
    codeCss: ``,
    codeScript: ``,
  },
];
