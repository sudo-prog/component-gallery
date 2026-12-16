import * as React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
import * as LucideIcons from 'lucide-react';
import gsap from 'gsap';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type SandboxRuntimeMap = Record<string, unknown>;

declare global {
  interface Window {
    __GALLERY_RUNTIME__?: SandboxRuntimeMap;
  }
}

export function ensureSandboxRuntime(): SandboxRuntimeMap {
  if (typeof window === 'undefined') return {};
  if (window.__GALLERY_RUNTIME__) return window.__GALLERY_RUNTIME__;

  const reactMod = { __esModule: true, default: React, ...React };
  const reactDomMod = { __esModule: true, default: ReactDOM, ...ReactDOM };
  const reactDomClientMod = { __esModule: true, default: ReactDOMClient, ...ReactDOMClient };
  const lucideMod = { __esModule: true, default: LucideIcons, ...LucideIcons };
  const gsapMod = { __esModule: true, default: gsap, gsap };
  const threeMod = { __esModule: true, default: THREE, ...THREE };
  const orbitMod = { __esModule: true, OrbitControls, default: OrbitControls };

  const runtime: SandboxRuntimeMap = {
    react: reactMod,
    'react-dom': reactDomMod,
    'react-dom/client': reactDomClientMod,
    'lucide-react': lucideMod,
    gsap: gsapMod,
    three: threeMod,
    'three/addons/controls/OrbitControls.js': orbitMod,
    'three/examples/jsm/controls/OrbitControls.js': orbitMod,
  };

  window.__GALLERY_RUNTIME__ = runtime;
  return runtime;
}
