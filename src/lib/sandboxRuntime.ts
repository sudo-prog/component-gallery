import * as React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
import * as LucideIcons from 'lucide-react';
import * as MotionReact from 'motion/react';
import * as OglMod from 'ogl';
import * as MatterMod from 'matter-js';
import * as UseGestureReact from '@use-gesture/react';
import * as HugeiconsReact from '@hugeicons/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import * as GsapReact from '@gsap/react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { HUGEICONS_PROXY } from './hugeiconsBundle';

export type SandboxRuntimeMap = Record<string, unknown>;

declare global {
  interface Window {
    __GALLERY_RUNTIME__?: SandboxRuntimeMap;
  }
}

function createVgpuShim() {
  const noop = () => ({});
  const createShaderObj = () => ({
    destroy: () => {},
    dispose: () => {},
    resize: () => {},
    set: () => {},
    render: () => {},
    write: () => {},
    draw: () => {},
    pass: () => {},
  });

  const surface = (_gpu: unknown, canvas: HTMLCanvasElement | null) => {
    let rafId = 0;
    let stopped = false;
    let px = 0.5;
    let py = 0.5;
    const onMove = (ev: PointerEvent) => {
      if (!canvas) return;
      const r = canvas.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        px = (ev.clientX - r.left) / r.width;
        py = (ev.clientY - r.top) / r.height;
      }
    };

    if (canvas && typeof canvas.getContext === 'function') {
      const ctx = canvas.getContext('2d');
      canvas.addEventListener('pointermove', onMove, { passive: true });
      const start = performance.now();
      const renderLoop = (now: number) => {
        if (stopped || !ctx || !canvas) return;
        const w = canvas.clientWidth || 320;
        const h = canvas.clientHeight || 200;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const tw = Math.max(1, Math.round(w * dpr));
        const th = Math.max(1, Math.round(h * dpr));
        if (canvas.width !== tw || canvas.height !== th) {
          canvas.width = tw;
          canvas.height = th;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const t = (now - start) * 0.001;

        // Subtle interactive crystalline waves + floating geometric shards
        const cols = 14;
        const rows = 9;
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const nx = (col + 0.5) / cols;
            const ny = (row + 0.5) / rows;
            const dx = nx - px;
            const dy = ny - py;
            const dist = Math.hypot(dx, dy);
            const ripple = Math.sin(dist * 14 - t * 2.6) * Math.exp(-dist * 2.4);
            const wave = Math.sin(nx * 5 + t * 1.4) * Math.cos(ny * 4 - t * 1.1);
            const r = Math.max(1.2, 2.4 + (ripple + wave * 0.5) * 2.2);
            const alpha = Math.min(0.85, Math.max(0.16, 0.36 + ripple * 0.45));
            ctx.fillStyle = `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(nx * w + dx * ripple * 8, ny * h + dy * ripple * 8, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        rafId = window.requestAnimationFrame(renderLoop);
      };
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return {
      ...createShaderObj(),
      context: null,
      texture: createShaderObj(),
      destroy: () => {
        stopped = true;
        if (rafId) window.cancelAnimationFrame(rafId);
        if (canvas) canvas.removeEventListener('pointermove', onMove);
      },
      dispose: () => {
        stopped = true;
        if (rafId) window.cancelAnimationFrame(rafId);
        if (canvas) canvas.removeEventListener('pointermove', onMove);
      },
    };
  };

  return {
    __esModule: true,
    init: async () => ({
      device: {},
      context: {},
      onError: () => () => {},
      dispose: () => {},
      destroy: () => {},
    }),
    draw: createShaderObj,
    effect: createShaderObj,
    frame: noop,
    sampler: noop,
    storage: () => ({ destroy: () => {}, dispose: () => {}, write: () => {} }),
    surface,
    target: createShaderObj,
    uniforms: noop,
  };
}

function createR3fFallback() {
  const Canvas: React.FC<{
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
  }> = ({ className, style }) => {
    const mountRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      const host = mountRef.current;
      if (!host) return;
      const win = host.ownerDocument?.defaultView || window;
      let stopped = false;
      let rafId = 0;

      let renderer: THREE.WebGLRenderer | null = null;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const width = Math.max(1, host.clientWidth || 320);
      const height = Math.max(1, host.clientHeight || 220);
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.25, 3.6);

      renderer.setPixelRatio(Math.min(win.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      const meshGroup = new THREE.Group();
      const geo = new THREE.IcosahedronGeometry(1.05, 1);
      const solidMat = new THREE.MeshStandardMaterial({
        color: 0x6d5dfc,
        metalness: 0.45,
        roughness: 0.25,
      });
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xc4b5fd,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      meshGroup.add(new THREE.Mesh(geo, solidMat));
      meshGroup.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.06, 1), wireMat));
      scene.add(meshGroup);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(3, 4, 5);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
      rimLight.position.set(-4, -2, -3);
      scene.add(keyLight, rimLight, new THREE.AmbientLight(0xffffff, 0.6));

      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        meshGroup.rotation.y += (e.clientX - lastX) * 0.012;
        meshGroup.rotation.x += (e.clientY - lastY) * 0.012;
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onUp = () => {
        dragging = false;
      };
      renderer.domElement.addEventListener('pointerdown', onDown);
      win.addEventListener('pointermove', onMove);
      win.addEventListener('pointerup', onUp);

      const ro = new ResizeObserver(() => {
        if (!renderer || !host) return;
        const w = Math.max(1, host.clientWidth);
        const h = Math.max(1, host.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(host);

      const tick = () => {
        if (stopped || !renderer) return;
        if (!dragging) {
          meshGroup.rotation.y += 0.008;
          meshGroup.rotation.x = Math.sin(performance.now() * 0.0008) * 0.2;
        }
        renderer.render(scene, camera);
        rafId = win.requestAnimationFrame(tick);
      };
      rafId = win.requestAnimationFrame(tick);

      return () => {
        stopped = true;
        if (rafId) win.cancelAnimationFrame(rafId);
        ro.disconnect();
        win.removeEventListener('pointermove', onMove);
        win.removeEventListener('pointerup', onUp);
        geo.dispose();
        solidMat.dispose();
        wireMat.dispose();
        renderer?.dispose();
      };
    }, []);

    return React.createElement('div', {
      ref: mountRef,
      className: className || 'w-full h-full cursor-grab active:cursor-grabbing',
      style: {
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: 180,
        ...style,
      },
    });
  };
  return {
    __esModule: true,
    Canvas,
    useFrame: () => {},
    useThree: () => ({
      gl: {},
      scene: new THREE.Scene(),
      camera: new THREE.PerspectiveCamera(),
      size: { width: 400, height: 300 },
    }),
    useLoader: () => new THREE.Group(),
    extend: () => {},
  };
}

function createDreiFallback() {
  const Empty: React.FC<{ children?: React.ReactNode }> = ({ children }) =>
    React.createElement(React.Fragment, null, children);
  return new Proxy(
    {
      __esModule: true,
      OrbitControls: Empty,
      Environment: Empty,
      ContactShadows: Empty,
      Center: Empty,
      Stage: Empty,
      Html: Empty,
      useGLTF: () => ({ scene: new THREE.Group(), nodes: {}, materials: {} }),
      useFBX: () => new THREE.Group(),
      useProgress: () => ({ progress: 100 }),
    },
    {
      get(target, prop) {
        if (typeof prop === 'string' && prop in target) {
          return (target as Record<string, unknown>)[prop];
        }
        return Empty;
      },
    },
  );
}

const TYPED_ARRAY_CTORS: Record<
  string,
  new (buffer: ArrayBufferLike, byteOffset?: number, length?: number) => unknown
> = {
  '[object Float32Array]': Float32Array,
  '[object Float64Array]': Float64Array,
  '[object Int8Array]': Int8Array,
  '[object Uint8Array]': Uint8Array,
  '[object Uint8ClampedArray]': Uint8ClampedArray,
  '[object Int16Array]': Int16Array,
  '[object Uint16Array]': Uint16Array,
  '[object Int32Array]': Int32Array,
  '[object Uint32Array]': Uint32Array,
};

function normalizeTypedArray(arr: unknown): unknown {
  if (!arr || typeof arr !== 'object' || !ArrayBuffer.isView(arr)) return arr;
  const tag = Object.prototype.toString.call(arr);
  const Ctor = TYPED_ARRAY_CTORS[tag];
  if (!Ctor || arr instanceof Ctor) return arr;
  const bytes = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength).slice();
  return new Ctor(bytes.buffer);
}

function wrapThreeBufferCtor<T extends new (...args: never[]) => object>(Ctor: T): T {
  return new Proxy(Ctor, {
    construct(target, args, newTarget) {
      if (args.length > 0 && args[0] != null) {
        args = [normalizeTypedArray(args[0]), ...args.slice(1)];
      }
      return Reflect.construct(target, args, newTarget);
    },
  });
}

let crossRealmBridgeInstalled = false;

function getCrossRealmWindow(instance: unknown): Window | null {
  if (!instance || typeof instance !== 'object') return null;
  const obj = instance as {
    ownerDocument?: { defaultView?: Window | null; nodeType?: number } | null;
    defaultView?: Window | null;
    document?: { defaultView?: Window | null } | null;
    window?: unknown;
  };
  if (obj.ownerDocument?.defaultView) return obj.ownerDocument.defaultView;
  if (obj.defaultView) return obj.defaultView;
  if (obj.window === instance && obj.document?.defaultView) return obj.document.defaultView;
  return null;
}

function matchesDetachedCrossRealmDom(ctor: unknown, instance: unknown): boolean {
  if (!instance || typeof instance !== 'object') return false;
  const el = instance as {
    nodeType?: number;
    tagName?: string;
    namespaceURI?: string | null;
    ownerDocument?: { nodeType?: number } | null;
    getBBox?: unknown;
    addEventListener?: unknown;
  };
  if (el.ownerDocument?.nodeType !== 9 && el.nodeType !== 9) return false;
  if (ctor === window.Element) return el.nodeType === 1 && typeof el.tagName === 'string';
  if (ctor === window.HTMLElement) {
    return el.nodeType === 1 && el.namespaceURI === 'http://www.w3.org/1999/xhtml';
  }
  if (ctor === window.SVGElement) {
    return el.nodeType === 1 && el.namespaceURI === 'http://www.w3.org/2000/svg';
  }
  if (ctor === window.SVGGraphicsElement) {
    return (
      el.nodeType === 1 &&
      el.namespaceURI === 'http://www.w3.org/2000/svg' &&
      typeof el.getBBox === 'function'
    );
  }
  if (ctor === window.HTMLButtonElement) {
    return (
      el.nodeType === 1 &&
      el.namespaceURI === 'http://www.w3.org/1999/xhtml' &&
      el.tagName === 'BUTTON'
    );
  }
  if (ctor === window.Node) return typeof el.nodeType === 'number';
  if (ctor === window.Document) return el.nodeType === 9;
  if (ctor === window.EventTarget) return typeof el.addEventListener === 'function';
  return false;
}

function installCrossRealmDomBridge(): void {
  if (typeof window === 'undefined' || crossRealmBridgeInstalled) return;
  crossRealmBridgeInstalled = true;

  const nativeHasInstance = Function.prototype[Symbol.hasInstance];

  const domCtors: Array<unknown> = [
    typeof EventTarget !== 'undefined' ? EventTarget : null,
    typeof Node !== 'undefined' ? Node : null,
    typeof Document !== 'undefined' ? Document : null,
    typeof Element !== 'undefined' ? Element : null,
    typeof HTMLElement !== 'undefined' ? HTMLElement : null,
    typeof SVGElement !== 'undefined' ? SVGElement : null,
    typeof SVGGraphicsElement !== 'undefined' ? SVGGraphicsElement : null,
    typeof HTMLButtonElement !== 'undefined' ? HTMLButtonElement : null,
  ];

  for (const Ctor of domCtors) {
    if (typeof Ctor !== 'function') continue;
    try {
      Object.defineProperty(Ctor, Symbol.hasInstance, {
        configurable: true,
        writable: true,
        value(this: unknown, instance: unknown): boolean {
          if (nativeHasInstance.call(this, instance)) return true;
          if (!instance || typeof instance !== 'object') return false;
          try {
            const ownerWin = getCrossRealmWindow(instance);
            if (ownerWin && ownerWin !== window) {
              const ctorName = typeof this === 'function' ? this.name : '';
              const peerCtor = ctorName
                ? (ownerWin as unknown as Record<string, unknown>)[ctorName]
                : undefined;
              if (typeof peerCtor === 'function') {
                return nativeHasInstance.call(peerCtor, instance);
              }
            }
            return matchesDetachedCrossRealmDom(this, instance);
          } catch {
            return false;
          }
        },
      });
    } catch {
      // Ignore non-configurable constructors
    }
  }

  const tagChecks: Array<[unknown, string]> = [
    [typeof NodeList !== 'undefined' ? NodeList : null, '[object NodeList]'],
    [typeof KeyframeEffect !== 'undefined' ? KeyframeEffect : null, '[object KeyframeEffect]'],
  ];

  for (const [Ctor, tag] of tagChecks) {
    if (typeof Ctor !== 'function') continue;
    try {
      Object.defineProperty(Ctor, Symbol.hasInstance, {
        configurable: true,
        writable: true,
        value(this: unknown, instance: unknown): boolean {
          if (nativeHasInstance.call(this, instance)) return true;
          return (
            this === Ctor &&
            Boolean(instance) &&
            typeof instance === 'object' &&
            Object.prototype.toString.call(instance) === tag
          );
        },
      });
    } catch {
      // Ignore non-configurable constructors
    }
  }

  if (typeof window.getComputedStyle === 'function') {
    const nativeGetComputedStyle = window.getComputedStyle.bind(window);
    window.getComputedStyle = function getComputedStyleCrossRealm(
      elt: Element,
      pseudoElt?: string | null,
    ): CSSStyleDeclaration {
      try {
        const ownerWin = elt?.ownerDocument?.defaultView;
        if (ownerWin && ownerWin !== window && typeof ownerWin.getComputedStyle === 'function') {
          return ownerWin.getComputedStyle(elt, pseudoElt);
        }
      } catch {
        // Fallback to parent getComputedStyle
      }
      return nativeGetComputedStyle(elt, pseudoElt);
    };
  }
}

export function ensureSandboxRuntime(): SandboxRuntimeMap {
  if (typeof window === 'undefined') return {};
  installCrossRealmDomBridge();
  if (window.__GALLERY_RUNTIME__) return window.__GALLERY_RUNTIME__;

  const reactMod = { __esModule: true, default: React, ...React };
  const reactDomMod = { __esModule: true, default: ReactDOM, ...ReactDOM };
  const reactDomClientMod = { __esModule: true, default: ReactDOMClient, ...ReactDOMClient };
  const lucideMod = { __esModule: true, default: LucideIcons, ...LucideIcons };
  const motionMod = { __esModule: true, default: MotionReact, ...MotionReact };
  const oglMod = { __esModule: true, default: OglMod, ...OglMod };
  const matterMod = { __esModule: true, default: MatterMod, ...MatterMod };
  const gestureMod = { __esModule: true, default: UseGestureReact, ...UseGestureReact };
  const hugeiconsReactMod = { __esModule: true, default: HugeiconsReact, ...HugeiconsReact };
  const gsapMod = { __esModule: true, default: gsap, gsap };
  const scrollTriggerMod = { __esModule: true, ScrollTrigger, default: ScrollTrigger };
  const splitTextMod = { __esModule: true, SplitText, default: SplitText };
  const scrambleMod = { __esModule: true, ScrambleTextPlugin, default: ScrambleTextPlugin };
  const gsapReactMod = { __esModule: true, ...GsapReact, default: GsapReact.useGSAP };
  const threeMod = {
    __esModule: true,
    default: THREE,
    ...THREE,
    BufferAttribute: wrapThreeBufferCtor(THREE.BufferAttribute),
    InstancedBufferAttribute: wrapThreeBufferCtor(THREE.InstancedBufferAttribute),
    InterleavedBuffer: wrapThreeBufferCtor(THREE.InterleavedBuffer),
    Float32BufferAttribute: wrapThreeBufferCtor(THREE.Float32BufferAttribute),
    Uint16BufferAttribute: wrapThreeBufferCtor(THREE.Uint16BufferAttribute),
    Uint32BufferAttribute: wrapThreeBufferCtor(THREE.Uint32BufferAttribute),
    Int16BufferAttribute: wrapThreeBufferCtor(THREE.Int16BufferAttribute),
    Int32BufferAttribute: wrapThreeBufferCtor(THREE.Int32BufferAttribute),
    Int8BufferAttribute: wrapThreeBufferCtor(THREE.Int8BufferAttribute),
    Uint8BufferAttribute: wrapThreeBufferCtor(THREE.Uint8BufferAttribute),
    Uint8ClampedBufferAttribute: wrapThreeBufferCtor(THREE.Uint8ClampedBufferAttribute),
  };
  threeMod.default = threeMod;
  const orbitMod = { __esModule: true, OrbitControls, default: OrbitControls };
  const roomEnvMod = { __esModule: true, RoomEnvironment, default: RoomEnvironment };
  const objLoaderMod = { __esModule: true, OBJLoader, default: OBJLoader };
  const vgpuMod = createVgpuShim();
  const r3fMod = createR3fFallback();
  const dreiMod = createDreiFallback();

  const runtime: SandboxRuntimeMap = {
    react: reactMod,
    'react-dom': reactDomMod,
    'react-dom/client': reactDomClientMod,
    'lucide-react': lucideMod,
    motion: motionMod,
    'motion/react': motionMod,
    'framer-motion': motionMod,
    ogl: oglMod,
    'matter-js': matterMod,
    '@use-gesture/react': gestureMod,
    '@hugeicons/react': hugeiconsReactMod,
    '@hugeicons/core-free-icons': HUGEICONS_PROXY,
    gsap: gsapMod,
    'gsap/ScrollTrigger': scrollTriggerMod,
    'gsap/ScrollTrigger.js': scrollTriggerMod,
    'gsap/SplitText': splitTextMod,
    'gsap/SplitText.js': splitTextMod,
    'gsap/ScrambleTextPlugin': scrambleMod,
    'gsap/ScrambleTextPlugin.js': scrambleMod,
    '@gsap/react': gsapReactMod,
    three: threeMod,
    'three/addons/controls/OrbitControls.js': orbitMod,
    'three/examples/jsm/controls/OrbitControls.js': orbitMod,
    'three/examples/jsm/environments/RoomEnvironment.js': roomEnvMod,
    'three/examples/jsm/loaders/OBJLoader.js': objLoaderMod,
    vgpu: vgpuMod,
    '@react-three/fiber': r3fMod,
    '@react-three/drei': dreiMod,
  };

  window.__GALLERY_RUNTIME__ = runtime;
  return runtime;
}
