// Auto-generated metadata catalog for all 239 reactbits.dev components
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

export const REACTBITS_CATALOG_META: ReactBitsCatalogEntry[] = [
  {
    "id": "rb-animatedcontent",
    "name": "AnimatedContent",
    "title": "Animated Content",
    "slug": "animatedcontent",
    "description": "Wrapper that reveals its content on scroll with slides, blur, 3D tilts, soft wipes and staggered children.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "animation",
      "wrapper",
      "reveals",
      "content",
      "scroll",
      "slides",
      "blur"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/animations/animated-content",
    "customProps": [
      {
        "key": "distance",
        "label": "Distance",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "vertical",
        "defaultValue": "vertical",
        "options": [
          "vertical",
          "horizontal"
        ]
      },
      {
        "key": "reverse",
        "label": "Reverse",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "power3.out",
        "defaultValue": "power3.out"
      },
      {
        "key": "initialOpacity",
        "label": "Initial Opacity",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "animateOpacity",
        "label": "Animate Opacity",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "rotate",
        "label": "Rotate",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-blobcursor",
    "name": "BlobCursor",
    "title": "Blob Cursor",
    "slug": "blobcursor",
    "description": "Liquid metal blob cursor that stretches, sloshes and bursts into droplets, in chrome, jelly, pearl or ink.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "three"
    ],
    "tags": [
      "animation",
      "liquid",
      "metal",
      "blob",
      "cursor",
      "stretches",
      "sloshes"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "three",
    "sourceUrl": "https://reactbits.dev/animations/blob-cursor",
    "customProps": [
      {
        "key": "material",
        "label": "Material",
        "type": "select",
        "value": "chrome",
        "defaultValue": "chrome",
        "options": [
          "chrome",
          "jelly",
          "pearl",
          "ink"
        ]
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#3B82F6",
        "defaultValue": "#3B82F6"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 350,
        "step": 1
      },
      {
        "key": "morph",
        "label": "Morph",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "morphSpeed",
        "label": "Morph Speed",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 48,
        "step": 1
      },
      {
        "key": "lag",
        "label": "Lag",
        "type": "number",
        "value": 0.55,
        "defaultValue": 0.55,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "goo",
        "label": "Goo",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "stretch",
        "label": "Stretch",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-clickspark",
    "name": "ClickSpark",
    "title": "Click Spark",
    "slug": "clickspark",
    "description": "Bursts of sparks at every click, as dashes, comets, dots or stars, that can spill around buttons.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "bursts",
      "sparks",
      "every",
      "click",
      "dashes",
      "comets"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/click-spark",
    "customProps": [
      {
        "key": "sparkSize",
        "label": "Spark Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "sparkRadius",
        "label": "Spark Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "sparkCount",
        "label": "Spark Count",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "sparkWidth",
        "label": "Spark Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "extraScale",
        "label": "Extra Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "randomness",
        "label": "Randomness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "gravity",
        "label": "Gravity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-crosshair",
    "name": "Crosshair",
    "title": "Crosshair",
    "slug": "crosshair",
    "description": "Crosshair cursor with live coordinates that locks onto links and buttons and measures them.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "crosshair",
      "cursor",
      "live",
      "coordinates",
      "locks",
      "onto"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/crosshair",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 0.85,
        "defaultValue": 0.85,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "lineStyle",
        "label": "Line Style",
        "type": "text",
        "value": "solid",
        "defaultValue": "solid"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "showCoordinates",
        "label": "Show Coordinates",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "targetEffect",
        "label": "Target Effect",
        "type": "text",
        "value": "lock",
        "defaultValue": "lock"
      },
      {
        "key": "clickPulse",
        "label": "Click Pulse",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-cubes",
    "name": "Cubes",
    "title": "Cubes",
    "slug": "cubes",
    "description": "A grid of outlined 3D cubes that turn to face the cursor, spin when swept and ripple on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "grid",
      "outlined",
      "cubes",
      "turn",
      "face",
      "cursor"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/cubes",
    "customProps": [
      {
        "key": "gridSize",
        "label": "Grid Size",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0.18,
        "defaultValue": 0.18,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "faceColor",
        "label": "Face Color",
        "type": "color",
        "value": "#120F17",
        "defaultValue": "#120F17"
      },
      {
        "key": "edgeColor",
        "label": "Edge Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "edgeWidth",
        "label": "Edge Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "edgeStyle",
        "label": "Edge Style",
        "type": "select",
        "value": "solid",
        "defaultValue": "solid",
        "options": [
          "solid",
          "dashed",
          "dotted",
          "none"
        ]
      },
      {
        "key": "faceOpacity",
        "label": "Face Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "shading",
        "label": "Shading",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "maxAngle",
        "label": "Max Angle",
        "type": "number",
        "value": 45,
        "defaultValue": 45,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-electricborder",
    "name": "ElectricBorder",
    "title": "Electric Border",
    "slug": "electricborder",
    "description": "Wraps any element in crackling strands of current that surge near the cursor and leap off in sparks.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "wraps",
      "any",
      "element",
      "crackling",
      "strands",
      "current"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/electric-border",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#7df9ff",
        "defaultValue": "#7df9ff"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "chaos",
        "label": "Chaos",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "strands",
        "label": "Strands",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "arcs",
        "label": "Arcs",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "flicker",
        "label": "Flicker",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-fadecontent",
    "name": "FadeContent",
    "title": "Fade Content",
    "slug": "fadecontent",
    "description": "Wrapper that fades content in on scroll, plain or out of focus, from washed-out gray, or through grain, mist and pixel blocks.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "animation",
      "wrapper",
      "fades",
      "content",
      "scroll",
      "plain",
      "focus"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/animations/fade-content",
    "customProps": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "select",
        "value": "fade",
        "defaultValue": "fade",
        "options": [
          "fade",
          "focus",
          "develop",
          "dissolve",
          "mist",
          "pixel"
        ]
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "power2.out",
        "defaultValue": "power2.out"
      },
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "initialOpacity",
        "label": "Initial Opacity",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "staggerFrom",
        "label": "Stagger From",
        "type": "select",
        "value": "start",
        "defaultValue": "start",
        "options": [
          "start",
          "end",
          "center",
          "edges",
          "random"
        ]
      },
      {
        "key": "once",
        "label": "Once",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "wrapperContent",
      "to"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-glarehover",
    "name": "GlareHover",
    "title": "Glare Hover",
    "slug": "glarehover",
    "description": "A glossy light streak that sweeps across any element in the direction the cursor moves.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "glossy",
      "light",
      "streak",
      "sweeps",
      "across",
      "any"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/glare-hover",
    "customProps": [
      {
        "key": "width",
        "label": "Width",
        "type": "text",
        "value": "auto",
        "defaultValue": "auto"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "text",
        "value": "auto",
        "defaultValue": "auto"
      },
      {
        "key": "background",
        "label": "Background",
        "type": "text",
        "value": "transparent",
        "defaultValue": "transparent"
      },
      {
        "key": "borderRadius",
        "label": "Border Radius",
        "type": "text",
        "value": "10px",
        "defaultValue": "10px"
      },
      {
        "key": "glareColor",
        "label": "Glare Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "glareOpacity",
        "label": "Glare Opacity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "glareAngle",
        "label": "Glare Angle",
        "type": "number",
        "value": -45,
        "defaultValue": -45,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "glareSize",
        "label": "Glare Size",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 75,
        "step": 1
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "streak",
        "defaultValue": "streak",
        "options": [
          "streak",
          "twin",
          "sheen"
        ]
      }
    ],
    "demoHints": [
      "wrapperContent",
      "to"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-gradualblur",
    "name": "GradualBlur",
    "title": "Gradual Blur",
    "slug": "gradualblur",
    "description": "Progressive edge blur for headers, footers, captions and carousels, with an optional fade to color that hides at the ends of a scroll.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "progressive",
      "edge",
      "blur",
      "headers",
      "footers",
      "captions"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/gradual-blur",
    "customProps": [
      {
        "key": "position",
        "label": "Position",
        "type": "select",
        "value": "bottom",
        "defaultValue": "bottom",
        "options": [
          "top",
          "bottom",
          "left",
          "right"
        ]
      },
      {
        "key": "target",
        "label": "Target",
        "type": "select",
        "value": "parent",
        "defaultValue": "parent",
        "options": [
          "parent",
          "page"
        ]
      },
      {
        "key": "height",
        "label": "Height",
        "type": "text",
        "value": "6rem",
        "defaultValue": "6rem"
      },
      {
        "key": "strength",
        "label": "Strength",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "layers",
        "label": "Layers",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "curve",
        "label": "Curve",
        "type": "select",
        "value": "linear",
        "defaultValue": "linear",
        "options": [
          "linear",
          "bezier",
          "ease-in",
          "ease-out",
          "ease-in-out"
        ]
      },
      {
        "key": "exponential",
        "label": "Exponential",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "text",
        "value": "transparent",
        "defaultValue": "transparent"
      }
    ],
    "demoHints": [
      "gradualBlurSample"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-neonlogo",
    "name": "NeonLogo",
    "title": "Neon Logo",
    "slug": "neonlogo",
    "description": "Turns any logo or word into a neon heat map that melts open under the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "webgl",
      "logo",
      "neon",
      "heat",
      "glow",
      "text",
      "interactive"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/neon-logo",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "NEON",
        "defaultValue": "NEON"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 500,
        "defaultValue": 500,
        "min": 0,
        "max": 1500,
        "step": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "baseColor",
        "label": "Base Color",
        "type": "color",
        "value": "#a855f7",
        "defaultValue": "#a855f7"
      },
      {
        "key": "heat",
        "label": "Heat",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "swell",
        "label": "Swell",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "idle",
        "label": "Idle",
        "type": "select",
        "value": "drift",
        "defaultValue": "drift",
        "options": [
          "drift",
          "lit",
          "none"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-crystalizedball",
    "name": "CrystalizedBall",
    "title": "Crystalized Ball",
    "slug": "crystalizedball",
    "description": "A glass ball with a crackling electric rim and glowing dust that swirls with the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "webgl",
      "ogl",
      "orb",
      "electric",
      "particles",
      "glow",
      "interactive"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/animations/crystalized-ball",
    "customProps": [
      {
        "key": "preset",
        "label": "Preset",
        "type": "select",
        "value": "plasma",
        "defaultValue": "plasma",
        "options": [
          "plasma",
          "aurora",
          "nebula",
          "ember",
          "frost",
          "solar",
          "eclipse",
          "abyss"
        ]
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "hoverStrength",
        "label": "Hover Strength",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-electriclogo",
    "name": "ElectricLogo",
    "title": "Electric Logo",
    "slug": "electriclogo",
    "description": "Turns any logo into a living lightning outline, with arcs that leap off its edges.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "animation",
      "turns",
      "any",
      "logo",
      "living",
      "lightning",
      "outline"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/animations/electric-logo",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ecc7ff",
        "defaultValue": "#ecc7ff"
      },
      {
        "key": "glowColor",
        "label": "Glow Color",
        "type": "color",
        "value": "#ad6dff",
        "defaultValue": "#ad6dff"
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "strands",
        "label": "Strands",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "bend",
        "label": "Bend",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "crackle",
        "label": "Crackle",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "arcs",
        "label": "Arcs",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-ditherveil",
    "name": "DitherVeil",
    "title": "Dither Veil",
    "slug": "ditherveil",
    "description": "A 1-bit dithered photo the cursor burns through to full colour, knitting back cell by cell.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "animation",
      "1-bit",
      "dithered",
      "photo",
      "cursor",
      "burns",
      "through"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/animations/dither-veil",
    "customProps": [
      {
        "key": "fit",
        "label": "Fit",
        "type": "select",
        "value": "contain",
        "defaultValue": "contain",
        "options": [
          "contain",
          "cover"
        ]
      },
      {
        "key": "pattern",
        "label": "Pattern",
        "type": "select",
        "value": "floyd",
        "defaultValue": "floyd",
        "options": [
          "bayer",
          "noise",
          "atkinson",
          "floyd",
          "lines"
        ]
      },
      {
        "key": "pixelSize",
        "label": "Pixel Size",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "levels",
        "label": "Levels",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "palette",
        "label": "Palette",
        "type": "select",
        "value": "duotone",
        "defaultValue": "duotone",
        "options": [
          "duotone",
          "rgb"
        ]
      },
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#120f17",
        "defaultValue": "#120f17"
      },
      {
        "key": "paperColor",
        "label": "Paper Color",
        "type": "color",
        "value": "#f4f1ea",
        "defaultValue": "#f4f1ea"
      },
      {
        "key": "contrast",
        "label": "Contrast",
        "type": "number",
        "value": 1.15,
        "defaultValue": 1.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "revealRadius",
        "label": "Reveal Radius",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 500,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-glowcursor",
    "name": "GlowCursor",
    "title": "Glow Cursor",
    "slug": "glowcursor",
    "description": "Light that pours from the cursor, drifts softly through the air and cools as it fades.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "light",
      "pours",
      "cursor",
      "drifts",
      "softly",
      "through"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/glow-cursor",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#5f8bff",
        "defaultValue": "#5f8bff"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1.3,
        "defaultValue": 1.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "trailWidth",
        "label": "Trail Width",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "linger",
        "label": "Linger",
        "type": "number",
        "value": 1.4,
        "defaultValue": 1.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1.2,
        "defaultValue": 1.2,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "hotspot",
        "label": "Hotspot",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "followSpeed",
        "label": "Follow Speed",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "grain",
        "label": "Grain",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "clickBurst",
        "label": "Click Burst",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "quality",
        "label": "Quality",
        "type": "select",
        "value": "high",
        "defaultValue": "high",
        "options": [
          "low",
          "medium",
          "high"
        ]
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-ghostcursor",
    "name": "GhostCursor",
    "title": "Ghost Cursor",
    "slug": "ghostcursor",
    "description": "A ghost of glowing smoke that floats after the cursor and curls away as it rises.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "ghost",
      "glowing",
      "smoke",
      "floats",
      "after",
      "cursor"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/ghost-cursor",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#B497CF",
        "defaultValue": "#B497CF"
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 80,
        "defaultValue": 80,
        "min": 0,
        "max": 200,
        "step": 1
      },
      {
        "key": "trailLength",
        "label": "Trail Length",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 150,
        "step": 1
      },
      {
        "key": "inertia",
        "label": "Inertia",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "turbulence",
        "label": "Turbulence",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "drift",
        "label": "Drift",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "grainIntensity",
        "label": "Grain Intensity",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "bloomStrength",
        "label": "Bloom Strength",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-imagetrail",
    "name": "ImageTrail",
    "title": "Image Trail",
    "slug": "imagetrail",
    "description": "Cursor-based image trail with several built-in variants.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "animation",
      "cursor-based",
      "image",
      "trail",
      "several",
      "built-in",
      "variants"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/animations/image-trail",
    "customProps": [
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 190,
        "defaultValue": 190,
        "min": 0,
        "max": 475,
        "step": 1
      },
      {
        "key": "aspectRatio",
        "label": "Aspect Ratio",
        "type": "number",
        "value": 1.1,
        "defaultValue": 1.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 15,
        "defaultValue": 15,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "number",
        "value": 80,
        "defaultValue": 80,
        "min": 0,
        "max": 240,
        "step": 1
      },
      {
        "key": "lifetime",
        "label": "Lifetime",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "appearScale",
        "label": "Appear Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "flash",
        "label": "Flash",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "exitScale",
        "label": "Exit Scale",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "drift",
        "label": "Drift",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "images",
      "items"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-logoloop",
    "name": "LogoLoop",
    "title": "Logo Loop",
    "slug": "logoloop",
    "description": "Continuously looping marquee of brand or tech logos with seamless repeat and hover pause.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "continuously",
      "looping",
      "marquee",
      "brand",
      "tech",
      "logos"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/logo-loop",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 120,
        "defaultValue": 120,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "left",
        "defaultValue": "left",
        "options": [
          "left",
          "right",
          "up",
          "down"
        ]
      },
      {
        "key": "width",
        "label": "Width",
        "type": "text",
        "value": "100%",
        "defaultValue": "100%"
      },
      {
        "key": "logoHeight",
        "label": "Logo Height",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 70,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 32,
        "defaultValue": 32,
        "min": 0,
        "max": 80,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fadeOut",
        "label": "Fade Out",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "fadeOutWidth",
        "label": "Fade Out Width",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "scaleOnHover",
        "label": "Scale On Hover",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "layout",
        "label": "Layout",
        "type": "select",
        "value": "line",
        "defaultValue": "line",
        "options": [
          "line",
          "wave",
          "arc",
          "orbit"
        ]
      },
      {
        "key": "bend",
        "label": "Bend",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "logos",
      "src",
      "renderItem",
      "items"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-magnet",
    "name": "Magnet",
    "title": "Magnet",
    "slug": "magnet",
    "description": "Elements magnetically ease toward the cursor then settle back with spring physics.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "elements",
      "magnetically",
      "ease",
      "toward",
      "cursor",
      "then"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/magnet",
    "customProps": [
      {
        "key": "padding",
        "label": "Padding",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "magnetStrength",
        "label": "Magnet Strength",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "exclusive",
        "label": "Exclusive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "axis",
        "label": "Axis",
        "type": "select",
        "value": "both",
        "defaultValue": "both",
        "options": [
          "both",
          "x",
          "y"
        ]
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "maxOffset",
        "label": "Max Offset",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-metaballs",
    "name": "MetaBalls",
    "title": "Meta Balls",
    "slug": "metaballs",
    "description": "Liquid metaballs that merge, stretch and pinch apart, with a cursor blob that pushes through them.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "liquid",
      "metaballs",
      "merge",
      "stretch",
      "pinch",
      "apart"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/meta-balls",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "cursorBallColor",
        "label": "Cursor Ball Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "enableMouseInteraction",
        "label": "Enable Mouse Interaction",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "hoverSmoothness",
        "label": "Hover Smoothness",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "animationSize",
        "label": "Animation Size",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 75,
        "step": 1
      },
      {
        "key": "ballCount",
        "label": "Ball Count",
        "type": "number",
        "value": 15,
        "defaultValue": 15,
        "min": 1,
        "max": 38,
        "step": 1
      },
      {
        "key": "clumpFactor",
        "label": "Clump Factor",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "cursorBallSize",
        "label": "Cursor Ball Size",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "enableTransparency",
        "label": "Enable Transparency",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-strands",
    "name": "Strands",
    "title": "Strands",
    "slug": "strands",
    "description": "Spectral strands that twist inside a frosted glass orb and swell into a smooth bulge where they come together, like the new Siri.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "spectral",
      "strands",
      "twist",
      "inside",
      "frosted",
      "glass"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/strands",
    "customProps": [
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "waviness",
        "label": "Waviness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "taper",
        "label": "Taper",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "hueShift",
        "label": "Hue Shift",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-metallicpaint",
    "name": "MetallicPaint",
    "title": "Metallic Paint",
    "slug": "metallicpaint",
    "description": "Liquid chrome that flows over your logo or text, adapted from Paper's Liquid Metal shader.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "liquid",
      "chrome",
      "flows",
      "logo",
      "text",
      "adapted"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/metallic-paint",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Metallic Paint",
        "defaultValue": "Metallic Paint"
      },
      {
        "key": "fontFamily",
        "label": "Font Family",
        "type": "text",
        "value": "system-ui, sans-serif",
        "defaultValue": "system-ui, sans-serif"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 800,
        "defaultValue": 800,
        "min": 0,
        "max": 2400,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dispersion",
        "label": "Dispersion",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "distortion",
        "label": "Distortion",
        "type": "number",
        "value": 0.07,
        "defaultValue": 0.07,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "edgeBend",
        "label": "Edge Bend",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 70,
        "defaultValue": 70,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [
      "imageSrc",
      "text"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-noise",
    "name": "Noise",
    "title": "Noise",
    "slug": "noise",
    "description": "Film grain overlay for photos and pages, from fine 35mm grain to dust, paper and TV static.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "film",
      "grain",
      "overlay",
      "photos",
      "pages",
      "fine"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/noise",
    "customProps": [
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "fps",
        "label": "Fps",
        "type": "number",
        "value": 24,
        "defaultValue": 24,
        "min": 0,
        "max": 72,
        "step": 1
      },
      {
        "key": "blendMode",
        "label": "Blend Mode",
        "type": "text",
        "value": "overlay",
        "defaultValue": "overlay"
      },
      {
        "key": "contrast",
        "label": "Contrast",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "colored",
        "label": "Colored",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "dust",
        "label": "Dust",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "scratches",
        "label": "Scratches",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "scanlines",
        "label": "Scanlines",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "flicker",
        "label": "Flicker",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-pixeltrail",
    "name": "PixelTrail",
    "title": "Pixel Trail",
    "slug": "pixeltrail",
    "description": "Glossy pixels melt into a fluid goo trail behind the cursor, with color shifts and drips.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "glossy",
      "pixels",
      "melt",
      "fluid",
      "goo",
      "trail"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/pixel-trail",
    "customProps": [
      {
        "key": "gridSize",
        "label": "Grid Size",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "trailSize",
        "label": "Trail Size",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "maxAge",
        "label": "Max Age",
        "type": "number",
        "value": 250,
        "defaultValue": 250,
        "min": 0,
        "max": 750,
        "step": 1
      },
      {
        "key": "interpolate",
        "label": "Interpolate",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "square",
        "defaultValue": "square",
        "options": [
          "square",
          "circle",
          "diamond"
        ]
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0.08,
        "defaultValue": 0.08,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "decay",
        "label": "Decay",
        "type": "select",
        "value": "fade",
        "defaultValue": "fade",
        "options": [
          "fade",
          "shrink",
          "dither"
        ]
      },
      {
        "key": "flow",
        "label": "Flow",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "gravity",
        "label": "Gravity",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "imageSrc"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-pixeltransition",
    "name": "PixelTransition",
    "title": "Pixel Transition",
    "slug": "pixeltransition",
    "description": "Retro pixel dissolve that covers a card in solid pixels, swaps the content underneath and clears again.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "retro",
      "pixel",
      "dissolve",
      "covers",
      "card",
      "solid"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/pixel-transition",
    "customProps": [
      {
        "key": "gridSize",
        "label": "Grid Size",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "pixelColor",
        "label": "Pixel Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "mosaic",
        "label": "Mosaic",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "animationStepDuration",
        "label": "Animation Step Duration",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pattern",
        "label": "Pattern",
        "type": "select",
        "value": "random",
        "defaultValue": "random",
        "options": [
          "random",
          "dither",
          "ripple",
          "wipe"
        ]
      },
      {
        "key": "randomness",
        "label": "Randomness",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "pixelAnimation",
        "label": "Pixel Animation",
        "type": "select",
        "value": "pop",
        "defaultValue": "pop",
        "options": [
          "pop",
          "grow",
          "fade"
        ]
      },
      {
        "key": "pixelShape",
        "label": "Pixel Shape",
        "type": "select",
        "value": "square",
        "defaultValue": "square",
        "options": [
          "square",
          "rounded",
          "circle"
        ]
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fps",
        "label": "Fps",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "splitContent"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-pixelswap",
    "name": "PixelSwap",
    "title": "Pixel Swap",
    "slug": "pixelswap",
    "description": "New content builds in pixel by pixel in a springy wave that starts wherever the cursor enters.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "new",
      "content",
      "builds",
      "pixel",
      "springy",
      "wave"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/pixel-swap",
    "customProps": [
      {
        "key": "pattern",
        "label": "Pattern",
        "type": "text",
        "value": "pointer",
        "defaultValue": "pointer"
      },
      {
        "key": "pixelSize",
        "label": "Pixel Size",
        "type": "number",
        "value": 48,
        "defaultValue": 48,
        "min": 0,
        "max": 120,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "pixelRadius",
        "label": "Pixel Radius",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "pixelScale",
        "label": "Pixel Scale",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "pixelSpin",
        "label": "Pixel Spin",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "pixelDuration",
        "label": "Pixel Duration",
        "type": "number",
        "value": 350,
        "defaultValue": 350,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "randomness",
        "label": "Randomness",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "splitContent"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-ribbons",
    "name": "Ribbons",
    "title": "Ribbons",
    "slug": "ribbons",
    "description": "Springy ribbons that trail the cursor, in lens, comet or even shapes with an optional wave.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "springy",
      "ribbons",
      "trail",
      "cursor",
      "lens",
      "comet"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/ribbons",
    "customProps": [
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "length",
        "label": "Length",
        "type": "number",
        "value": 1.4,
        "defaultValue": 1.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1
      },
      {
        "key": "stiffness",
        "label": "Stiffness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "lens",
        "defaultValue": "lens",
        "options": [
          "lens",
          "comet",
          "even"
        ]
      },
      {
        "key": "wave",
        "label": "Wave",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-shapeblur",
    "name": "ShapeBlur",
    "title": "Shape Blur",
    "slug": "shapeblur",
    "description": "A crisp logo or shape that drifts out of focus under the pointer like a camera lens.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "crisp",
      "logo",
      "shape",
      "drifts",
      "focus",
      "under"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/shape-blur",
    "customProps": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "rect",
        "defaultValue": "rect",
        "options": [
          "rect",
          "circle",
          "polygon",
          "star"
        ]
      },
      {
        "key": "sides",
        "label": "Sides",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 18,
        "step": 1
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "roundness",
        "label": "Roundness",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fill",
        "label": "Fill",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "echoes",
        "label": "Echoes",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 36,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 48,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-splashcursor",
    "name": "SplashCursor",
    "title": "Splash Cursor",
    "slug": "splashcursor",
    "description": "A fluid simulation that trails the cursor in swirling ink and bursts into a splash on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "fluid",
      "simulation",
      "trails",
      "cursor",
      "swirling",
      "ink"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/splash-cursor",
    "customProps": [
      {
        "key": "rainbow",
        "label": "Rainbow",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "colorSpeed",
        "label": "Color Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "force",
        "label": "Force",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "swirl",
        "label": "Swirl",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "momentum",
        "label": "Momentum",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "shading",
        "label": "Shading",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-starborder",
    "name": "StarBorder",
    "title": "Star Border",
    "slug": "starborder",
    "description": "A twinkling star that travels the exact outline of any button, pill or card, trailing light and stardust.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "twinkling",
      "star",
      "travels",
      "exact",
      "outline",
      "any"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/star-border",
    "customProps": [],
    "demoHints": [
      "wrapperContent",
      "text"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-stickerpeel",
    "name": "StickerPeel",
    "title": "Sticker Peel",
    "slug": "stickerpeel",
    "description": "A die-cut sticker you can peel at any edge, drag, throw and swing, in gloss, matte or holographic finishes.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "die-cut",
      "sticker",
      "peel",
      "any",
      "edge",
      "drag"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/sticker-peel",
    "customProps": [
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 500,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "rotate",
        "label": "Rotate",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "peelDirection",
        "label": "Peel Direction",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "peelBackHoverPct",
        "label": "Peel Back Hover Pct",
        "type": "number",
        "value": 25,
        "defaultValue": 25,
        "min": 0,
        "max": 75,
        "step": 1
      },
      {
        "key": "peelBackActivePct",
        "label": "Peel Back Active Pct",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 120,
        "step": 1
      },
      {
        "key": "curlRadius",
        "label": "Curl Radius",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "finish",
        "label": "Finish",
        "type": "select",
        "value": "gloss",
        "defaultValue": "gloss",
        "options": [
          "gloss",
          "matte",
          "holo"
        ]
      },
      {
        "key": "backColor",
        "label": "Back Color",
        "type": "color",
        "value": "#d4d4d8",
        "defaultValue": "#d4d4d8"
      },
      {
        "key": "lightingIntensity",
        "label": "Lighting Intensity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "shadowIntensity",
        "label": "Shadow Intensity",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [
      "imageSrc"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-targetcursor",
    "name": "TargetCursor",
    "title": "Target Cursor",
    "slug": "targetcursor",
    "description": "A reticle cursor whose corner brackets snap around targets, matching their shape.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "reticle",
      "cursor",
      "whose",
      "corner",
      "brackets",
      "snap"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "react-dom",
    "sourceUrl": "https://reactbits.dev/animations/target-cursor",
    "customProps": [
      {
        "key": "targetSelector",
        "label": "Target Selector",
        "type": "text",
        "value": ".cursor-target",
        "defaultValue": ".cursor-target"
      },
      {
        "key": "cursorColor",
        "label": "Cursor Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "spinDuration",
        "label": "Spin Duration",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "hoverDuration",
        "label": "Hover Duration",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "parallaxOn",
        "label": "Parallax On",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "hideDefaultCursor",
        "label": "Hide Default Cursor",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 36,
        "defaultValue": 36,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "cornerSize",
        "label": "Corner Size",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "padding",
        "label": "Padding",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 40,
        "step": 1
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-laserflow",
    "name": "LaserFlow",
    "title": "Laser Flow",
    "slug": "laserflow",
    "description": "A beam of light that splashes onto your content and pours over its corners.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "beam",
      "light",
      "splashes",
      "onto",
      "content",
      "pours"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/laser-flow",
    "customProps": [
      {
        "key": "beamPosition",
        "label": "Beam Position",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "surfaceLevel",
        "label": "Surface Level",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#3847ff",
        "defaultValue": "#3847ff"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1.8,
        "defaultValue": 1.8,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "beamWidth",
        "label": "Beam Width",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "flare",
        "label": "Flare",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "spill",
        "label": "Spill",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fog",
        "label": "Fog",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dust",
        "label": "Dust",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-antigravity",
    "name": "Antigravity",
    "title": "Antigravity",
    "slug": "antigravity",
    "description": "A field of particles that lifts into a glowing ring around the cursor and bursts outward on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "field",
      "particles",
      "lifts",
      "glowing",
      "ring",
      "around"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/antigravity",
    "customProps": [
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 1500,
        "defaultValue": 1500,
        "min": 1,
        "max": 3750,
        "step": 1
      },
      {
        "key": "magnetRadius",
        "label": "Magnet Radius",
        "type": "number",
        "value": 9,
        "defaultValue": 9,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "ringRadius",
        "label": "Ring Radius",
        "type": "number",
        "value": 7,
        "defaultValue": 7,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "waveSpeed",
        "label": "Wave Speed",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "waveAmplitude",
        "label": "Wave Amplitude",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "waveCount",
        "label": "Wave Count",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "particleSize",
        "label": "Particle Size",
        "type": "number",
        "value": 0.9,
        "defaultValue": 0.9,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "lerpSpeed",
        "label": "Lerp Speed",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "colorSpeed",
        "label": "Color Speed",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "autoAnimate",
        "label": "Auto Animate",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-orbitimages",
    "name": "OrbitImages",
    "title": "Orbit Images",
    "slug": "orbitimages",
    "description": "SVG Path customizable orbiting images effect",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "svg",
      "path",
      "customizable",
      "orbiting",
      "images",
      "effect"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/orbit-images",
    "customProps": [
      {
        "key": "altPrefix",
        "label": "Alt Prefix",
        "type": "text",
        "value": "Orbiting image",
        "defaultValue": "Orbiting image"
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "text",
        "value": "ellipse",
        "defaultValue": "ellipse"
      },
      {
        "key": "baseWidth",
        "label": "Base Width",
        "type": "number",
        "value": 1400,
        "defaultValue": 1400,
        "min": 0,
        "max": 3500,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radiusX",
        "label": "Radius X",
        "type": "number",
        "value": 700,
        "defaultValue": 700,
        "min": 0,
        "max": 1750,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radiusY",
        "label": "Radius Y",
        "type": "number",
        "value": 170,
        "defaultValue": 170,
        "min": 0,
        "max": 425,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 300,
        "defaultValue": 300,
        "min": 0,
        "max": 750,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "starPoints",
        "label": "Star Points",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "starInnerRatio",
        "label": "Star Inner Ratio",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": -8,
        "defaultValue": -8,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 120,
        "step": 0.05
      }
    ],
    "demoHints": [
      "images",
      "src",
      "items"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-asciitext",
    "name": "ASCIIText",
    "title": "ASCIIText",
    "slug": "asciitext",
    "description": "Waving ASCII text that tilts toward the pointer, scrambles on hover and ripples on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "text",
      "waving",
      "ascii",
      "tilts",
      "toward",
      "pointer",
      "scrambles"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/ascii-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Hey!",
        "defaultValue": "Hey!"
      },
      {
        "key": "asciiFontSize",
        "label": "Ascii Font Size",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 600,
        "defaultValue": 600,
        "min": 0,
        "max": 1800,
        "step": 1
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#fdf9f3",
        "defaultValue": "#fdf9f3"
      },
      {
        "key": "textScale",
        "label": "Text Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "blocks",
        "label": "Blocks",
        "type": "number",
        "value": 0.9,
        "defaultValue": 0.9,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "waves",
        "label": "Waves",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "waveSpeed",
        "label": "Wave Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "chroma",
        "label": "Chroma",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-blurtext",
    "name": "BlurText",
    "title": "Blur Text",
    "slug": "blurtext",
    "description": "Text starts blurred then crisply resolves for a soft-focus reveal effect.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "starts",
      "blurred",
      "then",
      "crisply",
      "resolves",
      "soft-focus"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/blur-text",
    "customProps": [
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "animateBy",
        "label": "Animate By",
        "type": "text",
        "value": "words",
        "defaultValue": "words"
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "text",
        "value": "top",
        "defaultValue": "top"
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rootMargin",
        "label": "Root Margin",
        "type": "text",
        "value": "0px",
        "defaultValue": "0px"
      },
      {
        "key": "stepDuration",
        "label": "Step Duration",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 30,
        "step": 1
      },
      {
        "key": "distance",
        "label": "Distance",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 125,
        "step": 1
      },
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "blur",
        "defaultValue": "blur"
      },
      {
        "key": "staggerFrom",
        "label": "Stagger From",
        "type": "text",
        "value": "start",
        "defaultValue": "start"
      }
    ],
    "demoHints": [
      "text",
      "triggerView"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-circulartext",
    "name": "CircularText",
    "title": "Circular Text",
    "slug": "circulartext",
    "description": "Layouts characters around a circle with optional rotation animation.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "layouts",
      "characters",
      "around",
      "circle",
      "optional",
      "rotation"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/circular-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Circular Text",
        "defaultValue": "Circular Text"
      },
      {
        "key": "spinDuration",
        "label": "Spin Duration",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 60,
        "step": 0.05
      },
      {
        "key": "onHover",
        "label": "On Hover",
        "type": "select",
        "value": "speedUp",
        "defaultValue": "speedUp",
        "options": [
          "slowDown",
          "speedUp",
          "pause",
          "goBonkers"
        ]
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "clockwise",
        "defaultValue": "clockwise",
        "options": [
          "clockwise",
          "counterclockwise"
        ]
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 500,
        "step": 1
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 24,
        "defaultValue": 24,
        "min": 0,
        "max": 60,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 900,
        "defaultValue": 900,
        "min": 0,
        "max": 2700,
        "step": 1
      },
      {
        "key": "letterSpacing",
        "label": "Letter Spacing",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "startAngle",
        "label": "Start Angle",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "fill",
        "label": "Fill",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-countup",
    "name": "CountUp",
    "title": "Count Up",
    "slug": "countup",
    "description": "Animated number counter supporting formatting and decimals.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "animated",
      "number",
      "counter",
      "supporting",
      "formatting",
      "decimals"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/count-up",
    "customProps": [
      {
        "key": "to",
        "label": "Target",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 500,
        "step": 1
      },
      {
        "key": "from",
        "label": "From",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "up",
        "defaultValue": "up",
        "options": [
          "up",
          "down"
        ]
      },
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "startWhen",
        "label": "Start When",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "count",
        "defaultValue": "count",
        "options": [
          "count",
          "roll"
        ]
      },
      {
        "key": "easing",
        "label": "Easing",
        "type": "select",
        "value": "easeOut",
        "defaultValue": "easeOut",
        "options": [
          "easeOut",
          "linear",
          "expo",
          "spring"
        ]
      },
      {
        "key": "format",
        "label": "Format",
        "type": "select",
        "value": "standard",
        "defaultValue": "standard",
        "options": [
          "standard",
          "compact"
        ]
      },
      {
        "key": "replayOnHover",
        "label": "Replay On Hover",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "to",
      "triggerView"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-curvedloop",
    "name": "CurvedLoop",
    "title": "Curved Loop",
    "slug": "curvedloop",
    "description": "Flowing looping text path along a customizable curve with drag interaction.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "flowing",
      "looping",
      "path",
      "along",
      "customizable",
      "curve"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/curved-loop",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "curveAmount",
        "label": "Curve Amount",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 1200,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "left",
        "defaultValue": "left",
        "options": [
          "left",
          "right"
        ]
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "pauseOnHover",
        "label": "Pause On Hover",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "edgeFade",
        "label": "Edge Fade",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "arc",
        "defaultValue": "arc",
        "options": [
          "arc",
          "wave",
          "circle",
          "line"
        ]
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 96,
        "defaultValue": 96,
        "min": 0,
        "max": 240,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 700,
        "defaultValue": 700,
        "min": 0,
        "max": 2100,
        "step": 1
      },
      {
        "key": "letterSpacing",
        "label": "Letter Spacing",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-decryptedtext",
    "name": "DecryptedText",
    "title": "Decrypted Text",
    "slug": "decryptedtext",
    "description": "Hacker-style decryption cycling random glyphs until resolving to real text.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "hacker-style",
      "decryption",
      "cycling",
      "random",
      "glyphs",
      "until"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/decrypted-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Decrypted Text",
        "defaultValue": "Decrypted Text"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "maxIterations",
        "label": "Max Iterations",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 30,
        "step": 1
      },
      {
        "key": "sequential",
        "label": "Sequential",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "revealDirection",
        "label": "Reveal Direction",
        "type": "select",
        "value": "start",
        "defaultValue": "start",
        "options": [
          "start",
          "end",
          "center",
          "random"
        ]
      },
      {
        "key": "useOriginalCharsOnly",
        "label": "Use Original Chars Only",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "animateOn",
        "label": "Animate On",
        "type": "select",
        "value": "hover",
        "defaultValue": "hover",
        "options": [
          "view",
          "hover",
          "inViewHover",
          "click"
        ]
      },
      {
        "key": "clickMode",
        "label": "Click Mode",
        "type": "select",
        "value": "once",
        "defaultValue": "once",
        "options": [
          "once",
          "toggle"
        ]
      },
      {
        "key": "effect",
        "label": "Effect",
        "type": "select",
        "value": "scramble",
        "defaultValue": "scramble",
        "options": [
          "scramble",
          "flip",
          "fade"
        ]
      },
      {
        "key": "loop",
        "label": "Loop",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-fallingtext",
    "name": "FallingText",
    "title": "Falling Text",
    "slug": "fallingtext",
    "description": "Text that breaks apart and tumbles into a pile you can drag, throw and swipe, then flies back into place.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "breaks",
      "apart",
      "tumbles",
      "pile",
      "drag",
      "throw"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "matter-js",
    "sourceUrl": "https://reactbits.dev/text-animations/falling-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Falling Text",
        "defaultValue": "Falling Text"
      },
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "text",
        "defaultValue": "text",
        "options": [
          "text",
          "tiles"
        ]
      },
      {
        "key": "split",
        "label": "Split",
        "type": "select",
        "value": "words",
        "defaultValue": "words",
        "options": [
          "words",
          "letters"
        ]
      },
      {
        "key": "gravity",
        "label": "Gravity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "bounciness",
        "label": "Bounciness",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "scatter",
        "label": "Scatter",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.03,
        "defaultValue": 0.03,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "order",
        "label": "Order",
        "type": "select",
        "value": "random",
        "defaultValue": "random",
        "options": [
          "random",
          "sequence",
          "center",
          "together"
        ]
      },
      {
        "key": "draggable",
        "label": "Draggable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "mouseConstraintStiffness",
        "label": "Mouse Constraint Stiffness",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-fuzzytext",
    "name": "FuzzyText",
    "title": "Fuzzy Text",
    "slug": "fuzzytext",
    "description": "Vibrating fuzzy text with controllable hover intensity.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "vibrating",
      "fuzzy",
      "controllable",
      "hover",
      "intensity"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/fuzzy-text",
    "customProps": [
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 900,
        "defaultValue": 900,
        "min": 0,
        "max": 2700,
        "step": 1
      },
      {
        "key": "fontFamily",
        "label": "Font Family",
        "type": "text",
        "value": "inherit",
        "defaultValue": "inherit"
      },
      {
        "key": "enableHover",
        "label": "Enable Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "baseIntensity",
        "label": "Base Intensity",
        "type": "number",
        "value": 0.18,
        "defaultValue": 0.18,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "hoverIntensity",
        "label": "Hover Intensity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "fuzzRange",
        "label": "Fuzz Range",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "fps",
        "label": "Fps",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 180,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "horizontal",
        "defaultValue": "horizontal",
        "options": [
          "horizontal",
          "vertical",
          "both"
        ]
      },
      {
        "key": "transitionDuration",
        "label": "Transition Duration",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "clickEffect",
        "label": "Click Effect",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "childrenText"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-glitchtext",
    "name": "GlitchText",
    "title": "Glitch Text",
    "slug": "glitchtext",
    "description": "RGB split and distortion glitch effect with jitter effects.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "rgb",
      "split",
      "distortion",
      "glitch",
      "effect",
      "jitter"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/glitch-text",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "enableShadows",
        "label": "Enable Shadows",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "enableOnHover",
        "label": "Enable On Hover",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "offset",
        "label": "Offset",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "slices",
        "defaultValue": "slices",
        "options": [
          "slices",
          "rgb",
          "scan",
          "noise"
        ]
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "skew",
        "label": "Skew",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "flicker",
        "label": "Flicker",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "burstDuration",
        "label": "Burst Duration",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "childrenText"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-gradienttext",
    "name": "GradientText",
    "title": "Gradient Text",
    "slug": "gradienttext",
    "description": "Living gradients inside your text: a sliding sweep, a drifting mesh or a swinging conic fan.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "living",
      "gradients",
      "inside",
      "sliding",
      "sweep",
      "drifting"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/gradient-text",
    "customProps": [
      {
        "key": "animationSpeed",
        "label": "Animation Speed",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 0.05
      },
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "linear",
        "defaultValue": "linear",
        "options": [
          "linear",
          "flow",
          "conic"
        ]
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 9,
        "step": 0.05
      },
      {
        "key": "yoyo",
        "label": "Yoyo",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "showBorder",
        "label": "Show Border",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "borderWidth",
        "label": "Border Width",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "pauseOnHover",
        "label": "Pause On Hover",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "followPointer",
        "label": "Follow Pointer",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "childrenText"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-rotatingtext",
    "name": "RotatingText",
    "title": "Rotating Text",
    "slug": "rotatingtext",
    "description": "Cycles through multiple phrases with 3D rotate / flip transitions.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "cycles",
      "through",
      "multiple",
      "phrases",
      "rotate",
      "flip"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/rotating-text",
    "customProps": [
      {
        "key": "highlight",
        "label": "Highlight",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "animatePresenceInitial",
        "label": "Animate Presence Initial",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "rotationInterval",
        "label": "Rotation Interval",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "staggerDuration",
        "label": "Stagger Duration",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "loop",
        "label": "Loop",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "auto",
        "label": "Auto",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "pauseOnHover",
        "label": "Pause On Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "texts",
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-scrambledtext",
    "name": "ScrambledText",
    "title": "Scrambled Text",
    "slug": "scrambledtext",
    "description": "Detects cursor position and applies a distortion effect to text.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "detects",
      "cursor",
      "position",
      "applies",
      "distortion",
      "effect"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/scrambled-text",
    "customProps": [
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 1.2,
        "defaultValue": 1.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scrambleChars",
        "label": "Scramble Chars",
        "type": "text",
        "value": ".:",
        "defaultValue": ".:"
      },
      {
        "key": "effect",
        "label": "Effect",
        "type": "select",
        "value": "scramble",
        "defaultValue": "scramble",
        "options": [
          "scramble",
          "lift",
          "blur",
          "magnify"
        ]
      },
      {
        "key": "strength",
        "label": "Strength",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "clickBurst",
        "label": "Click Burst",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "childrenText",
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-scrollfloat",
    "name": "ScrollFloat",
    "title": "Scroll Float",
    "slug": "scrollfloat",
    "description": "Text gently floats / parallax shifts on scroll.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "gently",
      "floats",
      "parallax",
      "shifts",
      "scroll"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/scroll-float",
    "customProps": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "select",
        "value": "float",
        "defaultValue": "float",
        "options": [
          "float",
          "flip",
          "scatter",
          "blur",
          "wave"
        ]
      },
      {
        "key": "splitBy",
        "label": "Split By",
        "type": "select",
        "value": "chars",
        "defaultValue": "chars",
        "options": [
          "chars",
          "words"
        ]
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "up",
        "defaultValue": "up",
        "options": [
          "up",
          "down"
        ]
      },
      {
        "key": "order",
        "label": "Order",
        "type": "select",
        "value": "start",
        "defaultValue": "start",
        "options": [
          "start",
          "end",
          "center",
          "edges",
          "random"
        ]
      },
      {
        "key": "animationDuration",
        "label": "Animation Duration",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "back.inOut(2)",
        "defaultValue": "back.inOut(2)"
      },
      {
        "key": "scrollStart",
        "label": "Scroll Start",
        "type": "text",
        "value": "center bottom+=50%",
        "defaultValue": "center bottom+=50%"
      },
      {
        "key": "scrollEnd",
        "label": "Scroll End",
        "type": "text",
        "value": "bottom bottom-=40%",
        "defaultValue": "bottom bottom-=40%"
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.03,
        "defaultValue": 0.03,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "distance",
        "label": "Distance",
        "type": "number",
        "value": 120,
        "defaultValue": 120,
        "min": 0,
        "max": 300,
        "step": 1
      }
    ],
    "demoHints": [
      "childrenText",
      "to"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-scrollreveal",
    "name": "ScrollReveal",
    "title": "Scroll Reveal",
    "slug": "scrollreveal",
    "description": "Text gently unblurs and reveals on scroll.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "gently",
      "unblurs",
      "reveals",
      "scroll"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/scroll-reveal",
    "customProps": [
      {
        "key": "enableBlur",
        "label": "Enable Blur",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "baseOpacity",
        "label": "Base Opacity",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "baseRotation",
        "label": "Base Rotation",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "blurStrength",
        "label": "Blur Strength",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 0.05
      },
      {
        "key": "baseOffset",
        "label": "Base Offset",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "splitBy",
        "label": "Split By",
        "type": "select",
        "value": "words",
        "defaultValue": "words",
        "options": [
          "words",
          "chars",
          "lines"
        ]
      },
      {
        "key": "effect",
        "label": "Effect",
        "type": "select",
        "value": "fade",
        "defaultValue": "fade",
        "options": [
          "fade",
          "rise",
          "flip",
          "scale"
        ]
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "scrub",
        "defaultValue": "scrub",
        "options": [
          "scrub",
          "enter"
        ]
      }
    ],
    "demoHints": [
      "childrenText",
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-scrollvelocity",
    "name": "ScrollVelocity",
    "title": "Scroll Velocity",
    "slug": "scrollvelocity",
    "description": "Text marquee animatio - speed and distortion scale with user's scroll velocity.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "marquee",
      "animatio",
      "speed",
      "distortion",
      "scale",
      "user"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/scroll-velocity",
    "customProps": [
      {
        "key": "baseVelocity",
        "label": "Base Velocity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "damping",
        "label": "Damping",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "stiffness",
        "label": "Stiffness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "numCopies",
        "label": "Num Copies",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "pauseOnHover",
        "label": "Pause On Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "skewWithVelocity",
        "label": "Skew With Velocity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "scaleWithVelocity",
        "label": "Scale With Velocity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "outline",
        "label": "Outline",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "draggable",
        "label": "Draggable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "texts"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-shinytext",
    "name": "ShinyText",
    "title": "Shiny Text",
    "slug": "shinytext",
    "description": "A sheen of light that sweeps across text, from soft bands to chrome-like reflections.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "sheen",
      "light",
      "sweeps",
      "across",
      "soft",
      "bands"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/shiny-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Shiny Text",
        "defaultValue": "Shiny Text"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#b5b5b5",
        "defaultValue": "#b5b5b5"
      },
      {
        "key": "shineColor",
        "label": "Shine Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 120,
        "defaultValue": 120,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "shineWidth",
        "label": "Shine Width",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bands",
        "label": "Bands",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [
      "childrenText",
      "to",
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-splittext",
    "name": "SplitText",
    "title": "Split Text",
    "slug": "splittext",
    "description": "Splits text into characters / words for staggered entrance animation.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "splits",
      "characters",
      "words",
      "staggered",
      "entrance",
      "animation"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap, @gsap/react",
    "sourceUrl": "https://reactbits.dev/text-animations/split-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Split Text",
        "defaultValue": "Split Text"
      },
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 1.25,
        "defaultValue": 1.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "splitType",
        "label": "Split Type",
        "type": "select",
        "value": "chars",
        "defaultValue": "chars",
        "options": [
          "chars",
          "words",
          "lines",
          "words, chars"
        ]
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rootMargin",
        "label": "Root Margin",
        "type": "text",
        "value": "-100px",
        "defaultValue": "-100px"
      },
      {
        "key": "textAlign",
        "label": "Text Align",
        "type": "text",
        "value": "center",
        "defaultValue": "center"
      },
      {
        "key": "tag",
        "label": "Tag",
        "type": "select",
        "value": "p",
        "defaultValue": "p",
        "options": [
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "p",
          "span"
        ]
      },
      {
        "key": "staggerFrom",
        "label": "Stagger From",
        "type": "select",
        "value": "start",
        "defaultValue": "start",
        "options": [
          "start",
          "center",
          "end",
          "edges",
          "random"
        ]
      },
      {
        "key": "mask",
        "label": "Mask",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "text",
      "triggerView"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-textcursor",
    "name": "TextCursor",
    "title": "Text Cursor",
    "slug": "textcursor",
    "description": "Text or emoji that trails your cursor as stamped copies, a following chain or a ribbon of letters.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "emoji",
      "trails",
      "cursor",
      "stamped",
      "copies",
      "following"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/text-cursor",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Hello",
        "defaultValue": "Hello"
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "stamp",
        "defaultValue": "stamp",
        "options": [
          "stamp",
          "chain",
          "ribbon"
        ]
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 88,
        "defaultValue": 88,
        "min": 0,
        "max": 264,
        "step": 1
      },
      {
        "key": "maxPoints",
        "label": "Max Points",
        "type": "number",
        "value": 7,
        "defaultValue": 7,
        "min": 0,
        "max": 21,
        "step": 1
      },
      {
        "key": "followMouseDirection",
        "label": "Follow Mouse Direction",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "randomFloat",
        "label": "Random Float",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "exitDuration",
        "label": "Exit Duration",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "removalInterval",
        "label": "Removal Interval",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "shrink",
        "label": "Shrink",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-textpressure",
    "name": "TextPressure",
    "title": "Text Pressure",
    "slug": "textpressure",
    "description": "Characters scale / warp interactively based on pointer pressure zone.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "characters",
      "scale",
      "warp",
      "interactively",
      "based",
      "pointer"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/text-pressure",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Compressa",
        "defaultValue": "Compressa"
      },
      {
        "key": "fontFamily",
        "label": "Font Family",
        "type": "text",
        "value": "Roboto Flex",
        "defaultValue": "Roboto Flex"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "weight",
        "label": "Weight",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "italic",
        "label": "Italic",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "alpha",
        "label": "Alpha",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "flex",
        "label": "Flex",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "stroke",
        "label": "Stroke",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-texttype",
    "name": "TextType",
    "title": "Text Type",
    "slug": "texttype",
    "description": "Typewriter effect with blinking cursor and adjustable typing cadence.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "typewriter",
      "effect",
      "blinking",
      "cursor",
      "adjustable",
      "typing"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/text-type",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Text Type",
        "defaultValue": "Text Type"
      },
      {
        "key": "typingSpeed",
        "label": "Typing Speed",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "initialDelay",
        "label": "Initial Delay",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pauseDuration",
        "label": "Pause Duration",
        "type": "number",
        "value": 2000,
        "defaultValue": 2000,
        "min": 0,
        "max": 6000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "deletingSpeed",
        "label": "Deleting Speed",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 0.05
      },
      {
        "key": "deleteMode",
        "label": "Delete Mode",
        "type": "select",
        "value": "backspace",
        "defaultValue": "backspace",
        "options": [
          "backspace",
          "select"
        ]
      },
      {
        "key": "loop",
        "label": "Loop",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showCursor",
        "label": "Show Cursor",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "hideCursorWhileTyping",
        "label": "Hide Cursor While Typing",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "cursorStyle",
        "label": "Cursor Style",
        "type": "select",
        "value": "character",
        "defaultValue": "character",
        "options": [
          "character",
          "bar",
          "block",
          "underscore"
        ]
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-truefocus",
    "name": "TrueFocus",
    "title": "True Focus",
    "slug": "truefocus",
    "description": "Applies dynamic blur / clarity based over a series of words in order.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "text",
      "applies",
      "dynamic",
      "blur",
      "clarity",
      "based",
      "series"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/text-animations/true-focus",
    "customProps": [
      {
        "key": "sentence",
        "label": "Sentence",
        "type": "text",
        "value": "True Focus",
        "defaultValue": "True Focus"
      },
      {
        "key": "separator",
        "label": "Separator",
        "type": "text",
        "value": " ",
        "defaultValue": " "
      },
      {
        "key": "manualMode",
        "label": "Manual Mode",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "focusStyle",
        "label": "Focus Style",
        "type": "select",
        "value": "brackets",
        "defaultValue": "brackets",
        "options": [
          "brackets",
          "box",
          "underline",
          "highlight"
        ]
      },
      {
        "key": "order",
        "label": "Order",
        "type": "select",
        "value": "sequential",
        "defaultValue": "sequential",
        "options": [
          "sequential",
          "random"
        ]
      },
      {
        "key": "easing",
        "label": "Easing",
        "type": "select",
        "value": "smooth",
        "defaultValue": "smooth",
        "options": [
          "smooth",
          "spring"
        ]
      },
      {
        "key": "blurAmount",
        "label": "Blur Amount",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "focusScale",
        "label": "Focus Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "animationDuration",
        "label": "Animation Duration",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pauseBetweenAnimations",
        "label": "Pause Between Animations",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-variableproximity",
    "name": "VariableProximity",
    "title": "Variable Proximity",
    "slug": "variableproximity",
    "description": "Letter styling changes continuously with pointer distance mapping.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "letter",
      "styling",
      "changes",
      "continuously",
      "pointer",
      "distance"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/variable-proximity",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Variable Proximity",
        "defaultValue": "Variable Proximity"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "lift",
        "label": "Lift",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "idleWave",
        "label": "Idle Wave",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-shuffle",
    "name": "Shuffle",
    "title": "Shuffle",
    "slug": "shuffle",
    "description": "Animated text reveal where characters shuffle before settling.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "animated",
      "reveal",
      "characters",
      "shuffle",
      "before",
      "settling"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap, @gsap/react",
    "sourceUrl": "https://reactbits.dev/text-animations/shuffle",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Shuffle",
        "defaultValue": "Shuffle"
      },
      {
        "key": "shuffleDirection",
        "label": "Shuffle Direction",
        "type": "select",
        "value": "right",
        "defaultValue": "right",
        "options": [
          "left",
          "right",
          "up",
          "down"
        ]
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "maxDelay",
        "label": "Max Delay",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "power3.out",
        "defaultValue": "power3.out"
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rootMargin",
        "label": "Root Margin",
        "type": "text",
        "value": "-100px",
        "defaultValue": "-100px"
      },
      {
        "key": "tag",
        "label": "Tag",
        "type": "select",
        "value": "p",
        "defaultValue": "p",
        "options": [
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "p",
          "span"
        ]
      },
      {
        "key": "textAlign",
        "label": "Text Align",
        "type": "text",
        "value": "center",
        "defaultValue": "center"
      },
      {
        "key": "shuffleTimes",
        "label": "Shuffle Times",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "to",
      "text",
      "triggerView"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-particletext",
    "name": "ParticleText",
    "title": "Particle Text",
    "slug": "particletext",
    "description": "Text assembles from drifting particles that scatter and reform on demand.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "assembles",
      "drifting",
      "particles",
      "scatter",
      "reform",
      "demand"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/particle-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "React Bits",
        "defaultValue": "React Bits"
      },
      {
        "key": "particleSize",
        "label": "Particle Size",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "highlightColor",
        "label": "Highlight Color",
        "type": "color",
        "value": "#ff5a36",
        "defaultValue": "#ff5a36"
      },
      {
        "key": "highlightMode",
        "label": "Highlight Mode",
        "type": "select",
        "value": "motion",
        "defaultValue": "motion",
        "options": [
          "motion",
          "gradient"
        ]
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "circle",
        "defaultValue": "circle",
        "options": [
          "circle",
          "square",
          "line"
        ]
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "select",
        "value": "gather",
        "defaultValue": "gather",
        "options": [
          "gather",
          "rain",
          "spiral",
          "scan"
        ]
      },
      {
        "key": "scatter",
        "label": "Scatter",
        "type": "number",
        "value": 180,
        "defaultValue": 180,
        "min": 0,
        "max": 540,
        "step": 1
      },
      {
        "key": "gatherDuration",
        "label": "Gather Duration",
        "type": "number",
        "value": 1600,
        "defaultValue": 1600,
        "min": 0,
        "max": 4800,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 420,
        "defaultValue": 420,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-splitflaptext",
    "name": "SplitFlapText",
    "title": "Split Flap Text",
    "slug": "splitflaptext",
    "description": "Mechanical split-flap departure board that clacks through to each new phrase.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "mechanical",
      "split-flap",
      "departure",
      "board",
      "clacks",
      "through"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/split-flap-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Split Flap Text",
        "defaultValue": "Split Flap Text"
      },
      {
        "key": "flipDuration",
        "label": "Flip Duration",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.06,
        "defaultValue": 0.06,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "cycleDelay",
        "label": "Cycle Delay",
        "type": "number",
        "value": 2400,
        "defaultValue": 2400,
        "min": 0,
        "max": 7200,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "charset",
        "label": "Charset",
        "type": "select",
        "value": "alphanumeric",
        "defaultValue": "alphanumeric",
        "options": [
          "alpha",
          "alphanumeric",
          "numeric"
        ]
      },
      {
        "key": "flipsPerChar",
        "label": "Flips Per Char",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 1
      },
      {
        "key": "tileColor",
        "label": "Tile Color",
        "type": "color",
        "value": "#111827",
        "defaultValue": "#111827"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#f8fafc",
        "defaultValue": "#f8fafc"
      },
      {
        "key": "tileRadius",
        "label": "Tile Radius",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "items",
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-warptext",
    "name": "WarpText",
    "title": "Warp Text",
    "slug": "warptext",
    "description": "WebGL warp that bends and refracts the text around the pointer.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "text",
      "webgl",
      "warp",
      "bends",
      "refracts",
      "around",
      "pointer"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/text-animations/warp-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Bend the moment",
        "defaultValue": "Bend the moment"
      },
      {
        "key": "warpStrength",
        "label": "Warp Strength",
        "type": "number",
        "value": 0.08,
        "defaultValue": 0.08,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "warpScale",
        "label": "Warp Scale",
        "type": "number",
        "value": 1.7,
        "defaultValue": 1.7,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.55,
        "defaultValue": 0.55,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pointerInfluence",
        "label": "Pointer Influence",
        "type": "number",
        "value": 0.42,
        "defaultValue": 0.42,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pointerStrength",
        "label": "Pointer Strength",
        "type": "number",
        "value": 0.38,
        "defaultValue": 0.38,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "refraction",
        "label": "Refraction",
        "type": "number",
        "value": 0.018,
        "defaultValue": 0.018,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "chromatic",
        "label": "Chromatic",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "ripple",
        "label": "Ripple",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "clickRipple",
        "label": "Click Ripple",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-techtext",
    "name": "TechText",
    "title": "Tech Text",
    "slug": "techtext",
    "description": "A wordmark whose letters turn into dashed vector paths under the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "wordmark",
      "whose",
      "letters",
      "turn",
      "dashed",
      "vector"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/tech-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "React Bits",
        "defaultValue": "React Bits"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 600,
        "defaultValue": 600,
        "min": 0,
        "max": 1800,
        "step": 1
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 150,
        "defaultValue": 150,
        "min": 0,
        "max": 375,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "letterSpacing",
        "label": "Letter Spacing",
        "type": "number",
        "value": -0.05,
        "defaultValue": -0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "align",
        "label": "Align",
        "type": "select",
        "value": "center",
        "defaultValue": "center",
        "options": [
          "left",
          "center",
          "right"
        ]
      },
      {
        "key": "reach",
        "label": "Reach",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 600,
        "step": 1
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dashLength",
        "label": "Dash Length",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "dashGap",
        "label": "Dash Gap",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "strokeWidth",
        "label": "Stroke Width",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-stroketext",
    "name": "StrokeText",
    "title": "Stroke Text",
    "slug": "stroketext",
    "description": "Outlined letterforms draw themselves on, then flood with fill.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "outlined",
      "letterforms",
      "draw",
      "themselves",
      "then",
      "flood"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/stroke-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Stroke Text",
        "defaultValue": "Stroke Text"
      },
      {
        "key": "strokeColor",
        "label": "Stroke Color",
        "type": "color",
        "value": "#A78BFA",
        "defaultValue": "#A78BFA"
      },
      {
        "key": "strokeWidth",
        "label": "Stroke Width",
        "type": "number",
        "value": 1.4,
        "defaultValue": 1.4,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "drawDuration",
        "label": "Draw Duration",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "fillDelay",
        "label": "Fill Delay",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "power2.out",
        "defaultValue": "power2.out"
      },
      {
        "key": "fillMode",
        "label": "Fill Mode",
        "type": "select",
        "value": "wipe",
        "defaultValue": "wipe",
        "options": [
          "wipe",
          "fade",
          "none"
        ]
      },
      {
        "key": "wipeFrom",
        "label": "Wipe From",
        "type": "select",
        "value": "left",
        "defaultValue": "left",
        "options": [
          "left",
          "right",
          "top",
          "bottom"
        ]
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 128,
        "defaultValue": 128,
        "min": 0,
        "max": 320,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-depthtext",
    "name": "DepthText",
    "title": "Depth Text",
    "slug": "depthtext",
    "description": "Layered extruded type with parallax that shifts against the pointer.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "layered",
      "extruded",
      "type",
      "parallax",
      "shifts",
      "against"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/depth-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Elevate",
        "defaultValue": "Elevate"
      },
      {
        "key": "layers",
        "label": "Layers",
        "type": "number",
        "value": 34,
        "defaultValue": 34,
        "min": 1,
        "max": 85,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 2.4,
        "defaultValue": 2.4,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "depthColor",
        "label": "Depth Color",
        "type": "color",
        "value": "#7c3aed",
        "defaultValue": "#7c3aed"
      },
      {
        "key": "gradientDepth",
        "label": "Gradient Depth",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 7.5,
        "defaultValue": 7.5,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "pointerTracking",
        "label": "Pointer Tracking",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "type": "number",
        "value": 0.14,
        "defaultValue": 0.14,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 900,
        "defaultValue": 900,
        "min": 0,
        "max": 2700,
        "step": 1
      },
      {
        "key": "autoOrbit",
        "label": "Auto Orbit",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-foldtext",
    "name": "FoldText",
    "title": "Fold Text",
    "slug": "foldtext",
    "description": "Lines unfold into place like creased paper opening flat.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "lines",
      "unfold",
      "place",
      "like",
      "creased",
      "paper"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/fold-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Design unfolds",
        "defaultValue": "Design unfolds"
      },
      {
        "key": "splitBy",
        "label": "Split By",
        "type": "select",
        "value": "char",
        "defaultValue": "char",
        "options": [
          "char",
          "word",
          "line"
        ]
      },
      {
        "key": "hinge",
        "label": "Hinge",
        "type": "select",
        "value": "top",
        "defaultValue": "top",
        "options": [
          "top",
          "bottom",
          "left",
          "right"
        ]
      },
      {
        "key": "foldStyle",
        "label": "Fold Style",
        "type": "select",
        "value": "paper",
        "defaultValue": "paper",
        "options": [
          "paper",
          "blinds",
          "flip"
        ]
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.65,
        "defaultValue": 0.65,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.045,
        "defaultValue": 0.045,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "staggerFrom",
        "label": "Stagger From",
        "type": "select",
        "value": "start",
        "defaultValue": "start",
        "options": [
          "start",
          "center",
          "end",
          "edges",
          "random"
        ]
      },
      {
        "key": "foldAngle",
        "label": "Fold Angle",
        "type": "number",
        "value": 92,
        "defaultValue": 92,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "power3.out",
        "defaultValue": "power3.out"
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 700,
        "defaultValue": 700,
        "min": 0,
        "max": 2100,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-echotext",
    "name": "EchoText",
    "title": "Echo Text",
    "slug": "echotext",
    "description": "Ghosted copies trail behind the text and settle into a single word.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "text",
      "ghosted",
      "copies",
      "trail",
      "behind",
      "settle",
      "single"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/text-animations/echo-text",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Motion Echo",
        "defaultValue": "Motion Echo"
      },
      {
        "key": "echoes",
        "label": "Echoes",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 36,
        "step": 1
      },
      {
        "key": "lag",
        "label": "Lag",
        "type": "number",
        "value": 0.24,
        "defaultValue": 0.24,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "offset",
        "label": "Offset",
        "type": "number",
        "value": 36,
        "defaultValue": 36,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "right",
        "defaultValue": "right",
        "options": [
          "right",
          "left",
          "up",
          "down",
          "diagonal"
        ]
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0.72,
        "defaultValue": 0.72,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "color",
        "value": "#7dd3fc",
        "defaultValue": "#7dd3fc"
      },
      {
        "key": "echoStyle",
        "label": "Echo Style",
        "type": "select",
        "value": "solid",
        "defaultValue": "solid",
        "options": [
          "solid",
          "outline"
        ]
      },
      {
        "key": "echoScale",
        "label": "Echo Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-maskedheading",
    "name": "MaskedHeading",
    "title": "Masked Heading",
    "slug": "maskedheading",
    "description": "A headline with a drifting colour mesh or image showing through, revealed word by word.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "headline",
      "drifting",
      "colour",
      "mesh",
      "image",
      "showing"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/masked-heading",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Masked Heading",
        "defaultValue": "Masked Heading"
      },
      {
        "key": "fillScale",
        "label": "Fill Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "parallax",
        "label": "Parallax",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "drift",
        "label": "Drift",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "hoverZoom",
        "label": "Hover Zoom",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "grayscale",
        "label": "Grayscale",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "spotlight",
        "label": "Spotlight",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "spotlightRadius",
        "label": "Spotlight Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "src",
      "triggerView"
    ],
    "category": "TextAnimations"
  },
  {
    "id": "rb-textloop",
    "name": "TextLoop",
    "title": "Text Loop",
    "slug": "textloop",
    "description": "A seamless text marquee that flows along curved SVG paths.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "text",
      "seamless",
      "marquee",
      "flows",
      "along",
      "curved",
      "svg"
    ],
    "collectionId": "col-text-animations",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/text-animations/text-loop",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "React ✦ Bits",
        "defaultValue": "React ✦ Bits"
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "wave",
        "defaultValue": "wave",
        "options": [
          "wave",
          "circle",
          "infinity",
          "arch",
          "line"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "forward",
        "defaultValue": "forward",
        "options": [
          "forward",
          "reverse"
        ]
      },
      {
        "key": "separator",
        "label": "Separator",
        "type": "text",
        "value": "✦",
        "defaultValue": "✦"
      },
      {
        "key": "curviness",
        "label": "Curviness",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 0,
        "max": 270,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 46,
        "defaultValue": 46,
        "min": 0,
        "max": 115,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 800,
        "defaultValue": 800,
        "min": 0,
        "max": 2400,
        "step": 1
      },
      {
        "key": "letterSpacing",
        "label": "Letter Spacing",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "TextAnimations"
  },
  {
    "id": "rb-animatedlist",
    "name": "AnimatedList",
    "title": "Animated List",
    "slug": "animatedlist",
    "description": "A scrolling list whose rows spring into view, with a gliding selection and arrow keys.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "scrolling",
      "list",
      "whose",
      "rows",
      "spring",
      "view"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/animated-list",
    "customProps": [
      {
        "key": "initialSelectedIndex",
        "label": "Initial Selected Index",
        "type": "number",
        "value": -1,
        "defaultValue": -1,
        "min": -10,
        "max": 10,
        "step": 1
      },
      {
        "key": "selectOnHover",
        "label": "Select On Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "enableArrowNavigation",
        "label": "Enable Arrow Navigation",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "loop",
        "label": "Loop",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "animation",
        "label": "Animation",
        "type": "text",
        "value": "pop",
        "defaultValue": "pop"
      },
      {
        "key": "animateOnce",
        "label": "Animate Once",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "showGradients",
        "label": "Show Gradients",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "fadeSize",
        "label": "Fade Size",
        "type": "number",
        "value": 56,
        "defaultValue": 56,
        "min": 0,
        "max": 140,
        "step": 1
      },
      {
        "key": "displayScrollbar",
        "label": "Display Scrollbar",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "renderItem"
    ],
    "category": "Components"
  },
  {
    "id": "rb-bouncecards",
    "name": "BounceCards",
    "title": "Bounce Cards",
    "slug": "bouncecards",
    "description": "A fan of photo cards that bounce in, then spread apart and straighten the one you hover.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "fan",
      "photo",
      "cards",
      "bounce",
      "then",
      "spread"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/bounce-cards",
    "customProps": [
      {
        "key": "containerWidth",
        "label": "Container Width",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 1000,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "containerHeight",
        "label": "Container Height",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 1000,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "cardSize",
        "label": "Card Size",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 500,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 85,
        "defaultValue": 85,
        "min": 0,
        "max": 213,
        "step": 1
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "arc",
        "label": "Arc",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "animationDelay",
        "label": "Animation Delay",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "animationStagger",
        "label": "Animation Stagger",
        "type": "number",
        "value": 0.06,
        "defaultValue": 0.06,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounciness",
        "label": "Bounciness",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "enableHover",
        "label": "Enable Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "images",
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-bubblemenu",
    "name": "BubbleMenu",
    "title": "Bubble Menu",
    "slug": "bubblemenu",
    "description": "Floating circular expanding menu with staggered item reveal.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "ui",
      "floating",
      "circular",
      "expanding",
      "menu",
      "staggered",
      "item"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/components/bubble-menu",
    "customProps": [
      {
        "key": "menuAriaLabel",
        "label": "Menu Aria Label",
        "type": "text",
        "value": "Toggle menu",
        "defaultValue": "Toggle menu"
      },
      {
        "key": "menuBg",
        "label": "Menu Bg",
        "type": "color",
        "value": "#fff",
        "defaultValue": "#fff"
      },
      {
        "key": "menuContentColor",
        "label": "Menu Content Color",
        "type": "color",
        "value": "#111",
        "defaultValue": "#111"
      },
      {
        "key": "useFixedPosition",
        "label": "Use Fixed Position",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "animationEase",
        "label": "Animation Ease",
        "type": "text",
        "value": "back.out(1.5)",
        "defaultValue": "back.out(1.5)"
      },
      {
        "key": "animationDuration",
        "label": "Animation Duration",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "staggerDelay",
        "label": "Stagger Delay",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-cardnav",
    "name": "CardNav",
    "title": "Card Nav",
    "slug": "cardnav",
    "description": "A navigation bar that springs open into a row of cards, each with its own links.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "navigation",
      "bar",
      "springs",
      "open",
      "row",
      "cards"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/card-nav",
    "customProps": [
      {
        "key": "logoAlt",
        "label": "Logo Alt",
        "type": "text",
        "value": "Logo",
        "defaultValue": "Logo"
      },
      {
        "key": "logoHref",
        "label": "Logo Href",
        "type": "text",
        "value": "#",
        "defaultValue": "#"
      },
      {
        "key": "surface",
        "label": "Surface",
        "type": "select",
        "value": "glass",
        "defaultValue": "glass",
        "options": [
          "glass",
          "solid"
        ]
      },
      {
        "key": "openOn",
        "label": "Open On",
        "type": "select",
        "value": "click",
        "defaultValue": "click",
        "options": [
          "click",
          "hover"
        ]
      },
      {
        "key": "cardEffect",
        "label": "Card Effect",
        "type": "select",
        "value": "rise",
        "defaultValue": "rise",
        "options": [
          "rise",
          "unfold",
          "fade"
        ]
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "cardHeight",
        "label": "Card Height",
        "type": "number",
        "value": 176,
        "defaultValue": 176,
        "min": 0,
        "max": 440,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "maxWidth",
        "label": "Max Width",
        "type": "number",
        "value": 800,
        "defaultValue": 800,
        "min": 0,
        "max": 2000,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-cardswap",
    "name": "CardSwap",
    "title": "Card Swap",
    "slug": "cardswap",
    "description": "A 3D stack of cards that sends the front card to the back on a timer, or when you fling it.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "stack",
      "cards",
      "sends",
      "front",
      "card",
      "back"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/card-swap",
    "customProps": [
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "cardDistance",
        "label": "Card Distance",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "verticalDistance",
        "label": "Vertical Distance",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "skewAmount",
        "label": "Skew Amount",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "visibleCards",
        "label": "Visible Cards",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "autoplay",
        "label": "Autoplay",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "pauseOnHover",
        "label": "Pause On Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-carousel",
    "name": "Carousel",
    "title": "Carousel",
    "slug": "carousel",
    "description": "Swipeable cards for feature tours, stories and galleries, with five transitions and an autoplay timer.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "swipeable",
      "cards",
      "feature",
      "tours",
      "stories",
      "galleries"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/carousel",
    "customProps": [
      {
        "key": "aspectRatio",
        "label": "Aspect Ratio",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "peek",
        "label": "Peek",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "frame",
        "label": "Frame",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "arrows",
        "label": "Arrows",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoplay",
        "label": "Autoplay",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoplayDelay",
        "label": "Autoplay Delay",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pauseOnHover",
        "label": "Pause On Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "loop",
        "label": "Loop",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-chromagrid",
    "name": "ChromaGrid",
    "title": "Chroma Grid",
    "slug": "chromagrid",
    "description": "A grid of grayscale photo cards where a spotlight follows the cursor and brings back color.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "grid",
      "grayscale",
      "photo",
      "cards",
      "spotlight",
      "follows"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/chroma-grid",
    "customProps": [
      {
        "key": "columns",
        "label": "Columns",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "minCardWidth",
        "label": "Min Card Width",
        "type": "number",
        "value": 180,
        "defaultValue": 180,
        "min": 0,
        "max": 450,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 260,
        "defaultValue": 260,
        "min": 0,
        "max": 650,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "damping",
        "label": "Damping",
        "type": "number",
        "value": 0.45,
        "defaultValue": 0.45,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "fadeOut",
        "label": "Fade Out",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "grayscale",
        "label": "Grayscale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "dim",
        "label": "Dim",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-holocard",
    "name": "HoloCard",
    "title": "Holo Card",
    "slug": "holocard",
    "description": "Collectible trading card with a real holographic foil and glitter that sparkles as it tilts.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "collectible",
      "trading",
      "card",
      "real",
      "holographic",
      "foil"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/holo-card",
    "customProps": [
      {
        "key": "preset",
        "label": "Preset",
        "type": "select",
        "value": "bursts",
        "defaultValue": "bursts",
        "options": [
          "bursts",
          "stars",
          "shards",
          "cosmos",
          "rainbow",
          "swirl",
          "glitter",
          "gold"
        ]
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 0.85,
        "defaultValue": 0.85,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "edgeSparkle",
        "label": "Edge Sparkle",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "frame",
        "label": "Frame",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "glare",
        "label": "Glare",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "foilColor",
        "label": "Foil Color",
        "type": "color",
        "value": "#e2e6ec",
        "defaultValue": "#e2e6ec"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "tiltMax",
        "label": "Tilt Max",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [
      "holoImages",
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-circularcarousel",
    "name": "CircularCarousel",
    "title": "Circular Carousel",
    "slug": "circularcarousel",
    "description": "A 3D ring of images with bendable cards, momentum drag, snapping and click to focus.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "ring",
      "images",
      "bendable",
      "cards",
      "momentum",
      "drag"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/circular-carousel",
    "customProps": [
      {
        "key": "cardWidth",
        "label": "Card Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "aspectRatio",
        "label": "Aspect Ratio",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "curve",
        "label": "Curve",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "interval",
        "label": "Interval",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "draggable",
        "label": "Draggable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "momentum",
        "label": "Momentum",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-flexcarousel",
    "name": "FlexCarousel",
    "title": "Flex Carousel",
    "slug": "flexcarousel",
    "description": "An infinite image row that flows through invisible liquid glass at its edges.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "ui",
      "infinite",
      "image",
      "row",
      "flows",
      "through",
      "invisible"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/components/flex-carousel",
    "customProps": [
      {
        "key": "cardHeight",
        "label": "Card Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "squeeze",
        "label": "Squeeze",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "focusOnClick",
        "label": "Focus On Click",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoplay",
        "label": "Autoplay",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "interval",
        "label": "Interval",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "captions",
        "label": "Captions",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "captureWheel",
        "label": "Capture Wheel",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-depthcarousel",
    "name": "DepthCarousel",
    "title": "Depth Carousel",
    "slug": "depthcarousel",
    "description": "Cards recede into depth on a 3D rail, with drag, keyboard and auto-advance.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "ui",
      "cards",
      "recede",
      "depth",
      "rail",
      "drag",
      "keyboard"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/components/depth-carousel",
    "customProps": [
      {
        "key": "cardWidth",
        "label": "Card Width",
        "type": "number",
        "value": 300,
        "defaultValue": 300,
        "min": 0,
        "max": 750,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "cardHeight",
        "label": "Card Height",
        "type": "number",
        "value": 380,
        "defaultValue": 380,
        "min": 0,
        "max": 950,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "color",
        "value": "#05060a",
        "defaultValue": "#05060a"
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 220,
        "defaultValue": 220,
        "min": 0,
        "max": 660,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 0,
        "max": 225,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "tiltDirection",
        "label": "Tilt Direction",
        "type": "select",
        "value": "right",
        "defaultValue": "right",
        "options": [
          "left",
          "right"
        ]
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 1400,
        "defaultValue": 1400,
        "min": 0,
        "max": 4200,
        "step": 1
      },
      {
        "key": "visibleCards",
        "label": "Visible Cards",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-accordiongallery",
    "name": "AccordionGallery",
    "title": "Accordion Gallery",
    "slug": "accordiongallery",
    "description": "Panels expand on hover or focus, revealing parallax imagery and captions.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "ui",
      "panels",
      "expand",
      "hover",
      "focus",
      "revealing",
      "parallax"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/components/accordion-gallery",
    "customProps": [
      {
        "key": "defaultIndex",
        "label": "Default Index",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "overlayColor",
        "label": "Overlay Color",
        "type": "color",
        "value": "#060010",
        "defaultValue": "#060010"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 460,
        "defaultValue": 460,
        "min": 0,
        "max": 1150,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "expandRatio",
        "label": "Expand Ratio",
        "type": "number",
        "value": 0.52,
        "defaultValue": 0.52,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "orientation",
        "label": "Orientation",
        "type": "select",
        "value": "horizontal",
        "defaultValue": "horizontal",
        "options": [
          "horizontal",
          "vertical"
        ]
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-morphslider",
    "name": "MorphSlider",
    "title": "Morph Slider",
    "slug": "morphslider",
    "description": "WebGL slider that melts between images with a displacement transition.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap",
      "ogl",
      "glsl"
    ],
    "tags": [
      "ui",
      "webgl",
      "slider",
      "melts",
      "between",
      "images",
      "displacement"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "ogl, gsap",
    "sourceUrl": "https://reactbits.dev/components/morph-slider",
    "customProps": [
      {
        "key": "startIndex",
        "label": "Start Index",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "transition",
        "label": "Transition",
        "type": "select",
        "value": "melt",
        "defaultValue": "melt",
        "options": [
          "melt",
          "ripple",
          "shear",
          "swirl"
        ]
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 1.1,
        "defaultValue": 1.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ease",
        "label": "Ease",
        "type": "text",
        "value": "power2.inOut",
        "defaultValue": "power2.inOut"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 0.55,
        "defaultValue": 0.55,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 2.4,
        "defaultValue": 2.4,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "aberration",
        "label": "Aberration",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "drift",
        "label": "Drift",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "autoplay",
        "label": "Autoplay",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "autoplayDelay",
        "label": "Autoplay Delay",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-driftwall",
    "name": "DriftWall",
    "title": "Drift Wall",
    "slug": "driftwall",
    "description": "An endless perspective wall of tiles drifting past, lifting on hover.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "endless",
      "perspective",
      "wall",
      "tiles",
      "drifting",
      "past"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/drift-wall",
    "customProps": [
      {
        "key": "columns",
        "label": "Columns",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "tileWidth",
        "label": "Tile Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "tileHeight",
        "label": "Tile Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "turn",
        "label": "Turn",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "roll",
        "label": "Roll",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-circulargallery",
    "name": "CircularGallery",
    "title": "Circular Gallery",
    "slug": "circulargallery",
    "description": "A curved image gallery you can drag, scroll or tab through, with cards that open to the full image.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "curved",
      "image",
      "gallery",
      "drag",
      "scroll",
      "tab"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/circular-gallery",
    "customProps": [
      {
        "key": "bend",
        "label": "Bend",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "borderRadius",
        "label": "Border Radius",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "scrollSpeed",
        "label": "Scroll Speed",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "scrollEase",
        "label": "Scroll Ease",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "itemSize",
        "label": "Item Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "itemAspect",
        "label": "Item Aspect",
        "type": "number",
        "value": 0.78,
        "defaultValue": 0.78,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0.26,
        "defaultValue": 0.26,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "wave",
        "label": "Wave",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fadeEdges",
        "label": "Fade Edges",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "items",
      "text"
    ],
    "category": "Components"
  },
  {
    "id": "rb-counter",
    "name": "Counter",
    "title": "Counter",
    "slug": "counter",
    "description": "An odometer-style number whose digits roll to every new value, with currency, separators and locales.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "odometer-style",
      "number",
      "whose",
      "digits",
      "roll",
      "every"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/counter",
    "customProps": [
      {
        "key": "value",
        "label": "Value",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "locale",
        "label": "Locale",
        "type": "text",
        "value": "en-US",
        "defaultValue": "en-US"
      },
      {
        "key": "minDigits",
        "label": "Min Digits",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "auto",
        "defaultValue": "auto",
        "options": [
          "auto",
          "up",
          "down",
          "shortest"
        ]
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.04,
        "defaultValue": 0.04,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "motionBlur",
        "label": "Motion Blur",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "items",
      "to",
      "text"
    ],
    "category": "Components"
  },
  {
    "id": "rb-decaycard",
    "name": "DecayCard",
    "title": "Decay Card",
    "slug": "decaycard",
    "description": "An image card that tears and melts as the pointer moves, then pulls itself back together.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "image",
      "card",
      "tears",
      "melts",
      "pointer",
      "moves"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/decay-card",
    "customProps": [
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 300,
        "defaultValue": 300,
        "min": 0,
        "max": 750,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 1000,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "sensitivity",
        "label": "Sensitivity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "hoverDecay",
        "label": "Hover Decay",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "recovery",
        "label": "Recovery",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "grain",
        "label": "Grain",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "pattern",
        "label": "Pattern",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "idle",
        "label": "Idle",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "wrapperContent",
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-dock",
    "name": "Dock",
    "title": "Dock",
    "slug": "dock",
    "description": "macOS style dock with smooth magnification, launch bounce, badges and context menus.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "macos",
      "style",
      "dock",
      "smooth",
      "magnification",
      "launch"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "react-dom",
    "sourceUrl": "https://reactbits.dev/components/dock",
    "customProps": [
      {
        "key": "nested",
        "label": "Nested",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "focusFirst",
        "label": "Focus First",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "closing",
        "label": "Closing",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-domegallery",
    "name": "DomeGallery",
    "title": "Dome Gallery",
    "slug": "domegallery",
    "description": "Immersive 3D dome gallery projecting images on a hemispheric surface.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "immersive",
      "dome",
      "gallery",
      "projecting",
      "images",
      "hemispheric"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@use-gesture/react",
    "sourceUrl": "https://reactbits.dev/components/dome-gallery",
    "customProps": [
      {
        "key": "fit",
        "label": "Fit",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "fitBasis",
        "label": "Fit Basis",
        "type": "text",
        "value": "auto",
        "defaultValue": "auto"
      },
      {
        "key": "minRadius",
        "label": "Min Radius",
        "type": "number",
        "value": 600,
        "defaultValue": 600,
        "min": 0,
        "max": 1500,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "padFactor",
        "label": "Pad Factor",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "overlayBlurColor",
        "label": "Overlay Blur Color",
        "type": "color",
        "value": "#120F17",
        "defaultValue": "#120F17"
      },
      {
        "key": "dragDampening",
        "label": "Drag Dampening",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "openedImageWidth",
        "label": "Opened Image Width",
        "type": "text",
        "value": "400px",
        "defaultValue": "400px"
      },
      {
        "key": "openedImageHeight",
        "label": "Opened Image Height",
        "type": "text",
        "value": "400px",
        "defaultValue": "400px"
      },
      {
        "key": "imageBorderRadius",
        "label": "Image Border Radius",
        "type": "text",
        "value": "30px",
        "defaultValue": "30px"
      },
      {
        "key": "openedImageBorderRadius",
        "label": "Opened Image Border Radius",
        "type": "text",
        "value": "30px",
        "defaultValue": "30px"
      }
    ],
    "demoHints": [
      "images",
      "src",
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-elasticslider",
    "name": "ElasticSlider",
    "title": "Elastic Slider",
    "slug": "elasticslider",
    "description": "A slider that grows under your cursor and stretches like rubber when pulled past either end, then springs back.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "slider",
      "grows",
      "under",
      "cursor",
      "stretches",
      "like"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/elastic-slider",
    "customProps": [
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 150,
        "step": 1
      },
      {
        "key": "startingValue",
        "label": "Starting Value",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "maxValue",
        "label": "Max Value",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 300,
        "step": 1
      },
      {
        "key": "isStepped",
        "label": "Is Stepped",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "stepSize",
        "label": "Step Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "orientation",
        "label": "Orientation",
        "type": "select",
        "value": "horizontal",
        "defaultValue": "horizontal",
        "options": [
          "horizontal",
          "vertical"
        ]
      },
      {
        "key": "iconPlacement",
        "label": "Icon Placement",
        "type": "select",
        "value": "outside",
        "defaultValue": "outside",
        "options": [
          "outside",
          "inside"
        ]
      },
      {
        "key": "valuePosition",
        "label": "Value Position",
        "type": "select",
        "value": "top",
        "defaultValue": "top",
        "options": [
          "top",
          "bubble",
          "inside",
          "none"
        ]
      },
      {
        "key": "ticks",
        "label": "Ticks",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "thumb",
        "label": "Thumb",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Components"
  },
  {
    "id": "rb-flowingmenu",
    "name": "FlowingMenu",
    "title": "Flowing Menu",
    "slug": "flowingmenu",
    "description": "A full-height menu with a liquid band that glides between rows and reveals a scrolling marquee of each item.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "full-height",
      "menu",
      "liquid",
      "band",
      "glides",
      "between"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/flowing-menu",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "left",
        "defaultValue": "left",
        "options": [
          "left",
          "right",
          "alternate"
        ]
      },
      {
        "key": "followCursor",
        "label": "Follow Cursor",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stretch",
        "label": "Stretch",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "magnet",
        "label": "Magnet",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bandInset",
        "label": "Band Inset",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "bandRadius",
        "label": "Band Radius",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "carryContent",
        "label": "Carry Content",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      }
    ],
    "demoHints": [
      "items",
      "text"
    ],
    "category": "Components"
  },
  {
    "id": "rb-fluidglass",
    "name": "FluidGlass",
    "title": "Fluid Glass",
    "slug": "fluidglass",
    "description": "A 3D glass object that refracts your headline, image or video, follows the cursor and melts between shapes.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "glass",
      "object",
      "refracts",
      "headline",
      "image",
      "video"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/fluid-glass",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Look closer.",
        "defaultValue": "Look closer."
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 600,
        "defaultValue": 600,
        "min": 0,
        "max": 1800,
        "step": 1
      },
      {
        "key": "fit",
        "label": "Fit",
        "type": "select",
        "value": "cover",
        "defaultValue": "cover",
        "options": [
          "cover",
          "contain"
        ]
      },
      {
        "key": "background",
        "label": "Background",
        "type": "text",
        "value": "transparent",
        "defaultValue": "transparent"
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "torus",
        "defaultValue": "torus",
        "options": [
          "lens",
          "blob",
          "cube",
          "pill",
          "torus",
          "prism",
          "diamond"
        ]
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 260,
        "defaultValue": 260,
        "min": 0,
        "max": 650,
        "step": 1
      },
      {
        "key": "refraction",
        "label": "Refraction",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "dispersion",
        "label": "Dispersion",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "reflection",
        "label": "Reflection",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "frost",
        "label": "Frost",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-flyingposters",
    "name": "FlyingPosters",
    "title": "Flying Posters",
    "slug": "flyingposters",
    "description": "3D posters that twist and flip as you scroll or drag through an endless column.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "posters",
      "twist",
      "flip",
      "scroll",
      "drag",
      "through"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/flying-posters",
    "customProps": [
      {
        "key": "planeWidth",
        "label": "Plane Width",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "planeHeight",
        "label": "Plane Height",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "distortion",
        "label": "Distortion",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "scrollEase",
        "label": "Scroll Ease",
        "type": "number",
        "value": 0.01,
        "defaultValue": 0.01,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "cameraFov",
        "label": "Camera Fov",
        "type": "number",
        "value": 45,
        "defaultValue": 45,
        "min": 0,
        "max": 135,
        "step": 1
      },
      {
        "key": "cameraZ",
        "label": "Camera Z",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 60,
        "step": 1
      },
      {
        "key": "columns",
        "label": "Columns",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "columnGap",
        "label": "Column Gap",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "alternate",
        "label": "Alternate",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "images",
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-folder",
    "name": "Folder",
    "title": "Folder",
    "slug": "folder",
    "description": "Folder that drops its flap open or swings open like a book, with pages you can pick.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "folder",
      "drops",
      "flap",
      "open",
      "swings",
      "like"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/folder",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Folder",
        "defaultValue": "Folder"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "open",
        "label": "Open",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "defaultOpen",
        "label": "Default Open",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "draggable",
        "label": "Draggable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "zoomOnClick",
        "label": "Zoom On Click",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "peek",
        "label": "Peek",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-glassicons",
    "name": "GlassIcons",
    "title": "Glass Icons",
    "slug": "glassicons",
    "description": "Liquid glass icons that bend the color behind them, for app grids, docks and social links.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "liquid",
      "glass",
      "icons",
      "bend",
      "color",
      "behind"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/glass-icons",
    "customProps": [
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 82,
        "defaultValue": 82,
        "min": 0,
        "max": 205,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 66,
        "defaultValue": 66,
        "min": 0,
        "max": 165,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "columns",
        "label": "Columns",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "roundness",
        "label": "Roundness",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "refraction",
        "label": "Refraction",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bevel",
        "label": "Bevel",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dispersion",
        "label": "Dispersion",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "frost",
        "label": "Frost",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shine",
        "label": "Shine",
        "type": "number",
        "value": 0.85,
        "defaultValue": 0.85,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "color",
        "value": "#dfdfdf",
        "defaultValue": "#dfdfdf"
      }
    ],
    "demoHints": [
      "items",
      "to",
      "text"
    ],
    "category": "Components"
  },
  {
    "id": "rb-glasssurface",
    "name": "GlassSurface",
    "title": "Glass Surface",
    "slug": "glasssurface",
    "description": "Apple-style liquid glass that bends what is behind it, in a rounded panel or any logo shape.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "apple-style",
      "liquid",
      "glass",
      "bends",
      "what",
      "behind"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/glass-surface",
    "customProps": [
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 500,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 80,
        "defaultValue": 80,
        "min": 0,
        "max": 200,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "borderRadius",
        "label": "Border Radius",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 50,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "borderWidth",
        "label": "Border Width",
        "type": "number",
        "value": 0.07,
        "defaultValue": 0.07,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 150,
        "step": 0.05
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 0.93,
        "defaultValue": 0.93,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 11,
        "defaultValue": 11,
        "min": 0,
        "max": 33,
        "step": 1
      },
      {
        "key": "displace",
        "label": "Displace",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "backgroundOpacity",
        "label": "Background Opacity",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent",
      "src",
      "text"
    ],
    "category": "Components"
  },
  {
    "id": "rb-gooeynav",
    "name": "GooeyNav",
    "title": "Gooey Nav",
    "slug": "gooeynav",
    "description": "A navigation bar whose active pill breaks into goo that flows over to the item you pick.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "navigation",
      "bar",
      "whose",
      "active",
      "pill",
      "breaks"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/gooey-nav",
    "customProps": [
      {
        "key": "initialActiveIndex",
        "label": "Initial Active Index",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "frame",
        "label": "Frame",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "animationTime",
        "label": "Animation Time",
        "type": "number",
        "value": 600,
        "defaultValue": 600,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "particleCount",
        "label": "Particle Count",
        "type": "number",
        "value": 15,
        "defaultValue": 15,
        "min": 1,
        "max": 38,
        "step": 1
      },
      {
        "key": "timeVariance",
        "label": "Time Variance",
        "type": "number",
        "value": 300,
        "defaultValue": 300,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 56,
        "defaultValue": 56,
        "min": 0,
        "max": 140,
        "step": 1
      },
      {
        "key": "gooeyness",
        "label": "Gooeyness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "wobble",
        "label": "Wobble",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "hoverEffect",
        "label": "Hover Effect",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Components"
  },
  {
    "id": "rb-infinitespiral",
    "name": "InfiniteSpiral",
    "title": "Infinite Spiral",
    "slug": "infinitespiral",
    "description": "An endlessly looping 3D helix of images with adjustable motion, depth and spacing.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "endlessly",
      "looping",
      "helix",
      "images",
      "adjustable",
      "motion"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/infinite-spiral",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.55,
        "defaultValue": 0.55,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "up",
        "defaultValue": "up",
        "options": [
          "up",
          "down"
        ]
      },
      {
        "key": "animationMode",
        "label": "Animation Mode",
        "type": "select",
        "value": "auto",
        "defaultValue": "auto",
        "options": [
          "auto",
          "drag",
          "scroll",
          "all"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 170,
        "defaultValue": 170,
        "min": 0,
        "max": 425,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "cardWidth",
        "label": "Card Width",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "cardHeight",
        "label": "Card Height",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "verticalSpacing",
        "label": "Vertical Spacing",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 180,
        "step": 1
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 1000,
        "defaultValue": 1000,
        "min": 0,
        "max": 3000,
        "step": 1
      },
      {
        "key": "cardsPerTurn",
        "label": "Cards Per Turn",
        "type": "number",
        "value": 7,
        "defaultValue": 7,
        "min": 0,
        "max": 21,
        "step": 1
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [
      "src",
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-infinitemenu",
    "name": "InfiniteMenu",
    "title": "Infinite Menu",
    "slug": "infinitemenu",
    "description": "A draggable sphere of image tiles that snaps the nearest one forward and shows its title.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "draggable",
      "sphere",
      "image",
      "tiles",
      "snaps",
      "nearest"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/infinite-menu",
    "customProps": [
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 160,
        "defaultValue": 160,
        "min": 1,
        "max": 400,
        "step": 1
      },
      {
        "key": "tileSize",
        "label": "Tile Size",
        "type": "number",
        "value": 0.63,
        "defaultValue": 0.63,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "roundness",
        "label": "Roundness",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "number",
        "value": 1.65,
        "defaultValue": 1.65,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pullBack",
        "label": "Pull Back",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "stretch",
        "label": "Stretch",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "inertia",
        "label": "Inertia",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "autoplay",
        "label": "Autoplay",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "grayscale",
        "label": "Grayscale",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "dim",
        "label": "Dim",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-lanyard",
    "name": "Lanyard",
    "title": "Lanyard",
    "slug": "lanyard",
    "description": "Swinging 3D badge on a stretchy woven band that you can drag, throw or click to flip.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "three"
    ],
    "tags": [
      "ui",
      "swinging",
      "badge",
      "stretchy",
      "woven",
      "band",
      "drag"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "three",
    "sourceUrl": "https://reactbits.dev/components/lanyard",
    "customProps": [
      {
        "key": "imageFit",
        "label": "Image Fit",
        "type": "select",
        "value": "cover",
        "defaultValue": "cover",
        "options": [
          "cover",
          "contain"
        ]
      },
      {
        "key": "cardColor",
        "label": "Card Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "orientation",
        "label": "Orientation",
        "type": "select",
        "value": "portrait",
        "defaultValue": "portrait",
        "options": [
          "portrait",
          "landscape"
        ]
      },
      {
        "key": "finish",
        "label": "Finish",
        "type": "select",
        "value": "glossy",
        "defaultValue": "glossy",
        "options": [
          "glossy",
          "matte",
          "holographic",
          "metallic"
        ]
      },
      {
        "key": "cornerRadius",
        "label": "Corner Radius",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "anchor",
        "label": "Anchor",
        "type": "select",
        "value": "center",
        "defaultValue": "center",
        "options": [
          "left",
          "center",
          "right"
        ]
      },
      {
        "key": "strapLength",
        "label": "Strap Length",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "strapColor",
        "label": "Strap Color",
        "type": "color",
        "value": "#111111",
        "defaultValue": "#111111"
      },
      {
        "key": "strapWidth",
        "label": "Strap Width",
        "type": "number",
        "value": 0.65,
        "defaultValue": 0.65,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "images",
      "holoImages"
    ],
    "category": "Components"
  },
  {
    "id": "rb-magicbento",
    "name": "MagicBento",
    "title": "Magic Bento",
    "slug": "magicbento",
    "description": "A bento grid of feature cards with live artwork, edge light that follows the cursor and a click wave.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "bento",
      "grid",
      "feature",
      "cards",
      "live",
      "artwork"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/magic-bento",
    "customProps": [
      {
        "key": "columns",
        "label": "Columns",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "rowHeight",
        "label": "Row Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "textAutoHide",
        "label": "Text Auto Hide",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "enableBorderGlow",
        "label": "Enable Border Glow",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "enableSpotlight",
        "label": "Enable Spotlight",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "spotlightRadius",
        "label": "Spotlight Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "enableStars",
        "label": "Enable Stars",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "particleCount",
        "label": "Particle Count",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 1,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-masonry",
    "name": "Masonry",
    "title": "Masonry",
    "slug": "masonry",
    "description": "A masonry gallery that springs into place, reflows as it resizes and opens images in a lightbox.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "masonry",
      "gallery",
      "springs",
      "place",
      "reflows",
      "resizes"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "react-dom, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/masonry",
    "customProps": [
      {
        "key": "columns",
        "label": "Columns",
        "type": "text",
        "value": "auto",
        "defaultValue": "auto"
      },
      {
        "key": "columnWidth",
        "label": "Column Width",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 600,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "animateFrom",
        "label": "Animate From",
        "type": "select",
        "value": "bottom",
        "defaultValue": "bottom",
        "options": [
          "bottom",
          "top",
          "left",
          "right",
          "center",
          "random",
          "none"
        ]
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "blurToFocus",
        "label": "Blur To Focus",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "revealOnScroll",
        "label": "Reveal On Scroll",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-modelviewer",
    "name": "ModelViewer",
    "title": "Model Viewer",
    "slug": "modelviewer",
    "description": "A product-style 3D model viewer that frames itself and floats over a soft shadow.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "three"
    ],
    "tags": [
      "ui",
      "product-style",
      "model",
      "viewer",
      "frames",
      "itself",
      "floats"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@react-three/fiber, @react-three/drei, three",
    "sourceUrl": "https://reactbits.dev/components/model-viewer",
    "customProps": [
      {
        "key": "environmentIntensity",
        "label": "Environment Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "exposure",
        "label": "Exposure",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "autoRotate",
        "label": "Auto Rotate",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoRotateSpeed",
        "label": "Auto Rotate Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "autoRotateDelay",
        "label": "Auto Rotate Delay",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dragRotate",
        "label": "Drag Rotate",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "turntable",
        "label": "Turntable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "minZoom",
        "label": "Min Zoom",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "maxZoom",
        "label": "Max Zoom",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "modelViewer"
    ],
    "category": "Components"
  },
  {
    "id": "rb-pillnav",
    "name": "PillNav",
    "title": "Pill Nav",
    "slug": "pillnav",
    "description": "A pill navigation bar where a fill rises through each link as its label rolls over, with a sliding active dot.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "pill",
      "navigation",
      "bar",
      "fill",
      "rises",
      "through"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/pill-nav",
    "customProps": [
      {
        "key": "logoAlt",
        "label": "Logo Alt",
        "type": "text",
        "value": "Logo",
        "defaultValue": "Logo"
      },
      {
        "key": "logoHref",
        "label": "Logo Href",
        "type": "text",
        "value": "#",
        "defaultValue": "#"
      },
      {
        "key": "defaultActiveIndex",
        "label": "Default Active Index",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "layout",
        "label": "Layout",
        "type": "select",
        "value": "split",
        "defaultValue": "split",
        "options": [
          "split",
          "joined"
        ]
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "surface",
        "label": "Surface",
        "type": "select",
        "value": "glass",
        "defaultValue": "glass",
        "options": [
          "glass",
          "solid",
          "none"
        ]
      },
      {
        "key": "itemStyle",
        "label": "Item Style",
        "type": "select",
        "value": "pill",
        "defaultValue": "pill",
        "options": [
          "pill",
          "plain"
        ]
      },
      {
        "key": "hoverEffect",
        "label": "Hover Effect",
        "type": "select",
        "value": "fill",
        "defaultValue": "fill",
        "options": [
          "fill",
          "glide",
          "none"
        ]
      },
      {
        "key": "indicator",
        "label": "Indicator",
        "type": "select",
        "value": "dot",
        "defaultValue": "dot",
        "options": [
          "dot",
          "pill",
          "none"
        ]
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-pixelcard",
    "name": "PixelCard",
    "title": "Pixel Card",
    "slug": "pixelcard",
    "description": "A card that fills with twinkling pixels on hover, rippling out from the center or the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "card",
      "fills",
      "twinkling",
      "pixels",
      "hover",
      "rippling"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/pixel-card",
    "customProps": [
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "default",
        "defaultValue": "default",
        "options": [
          "default",
          "blue",
          "yellow",
          "pink"
        ]
      },
      {
        "key": "pixelSize",
        "label": "Pixel Size",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "square",
        "defaultValue": "square",
        "options": [
          "square",
          "circle",
          "diamond"
        ]
      },
      {
        "key": "origin",
        "label": "Origin",
        "type": "select",
        "value": "center",
        "defaultValue": "center",
        "options": [
          "center",
          "pointer"
        ]
      },
      {
        "key": "revealDuration",
        "label": "Reveal Duration",
        "type": "number",
        "value": 600,
        "defaultValue": 600,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "spotlight",
        "label": "Spotlight",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "clickPulse",
        "label": "Click Pulse",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Components"
  },
  {
    "id": "rb-profilecard",
    "name": "ProfileCard",
    "title": "Profile Card",
    "slug": "profilecard",
    "description": "A framed profile card that tilts toward the cursor, with holographic foil shining through a tiled pattern.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "framed",
      "profile",
      "card",
      "tilts",
      "toward",
      "cursor"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/profile-card",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "Software Engineer",
        "defaultValue": "Software Engineer"
      },
      {
        "key": "name",
        "label": "Name",
        "type": "text",
        "value": "Javi A. Torres",
        "defaultValue": "Javi A. Torres"
      },
      {
        "key": "handle",
        "label": "Handle",
        "type": "text",
        "value": "javicodes",
        "defaultValue": "javicodes"
      },
      {
        "key": "status",
        "label": "Status",
        "type": "text",
        "value": "Online",
        "defaultValue": "Online"
      },
      {
        "key": "statusColor",
        "label": "Status Color",
        "type": "color",
        "value": "#22c55e",
        "defaultValue": "#22c55e"
      },
      {
        "key": "contactText",
        "label": "Contact Text",
        "type": "text",
        "value": "Contact",
        "defaultValue": "Contact"
      },
      {
        "key": "showUserInfo",
        "label": "Show User Info",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "holo",
        "label": "Holo",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glare",
        "label": "Glare",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "avatarUrl"
    ],
    "category": "Components"
  },
  {
    "id": "rb-scrollstack",
    "name": "ScrollStack",
    "title": "Scroll Stack",
    "slug": "scrollstack",
    "description": "Cards pin and stack as you scroll, settling back into a dimmed deck with smooth, jitter-free motion.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "cards",
      "pin",
      "stack",
      "scroll",
      "settling",
      "back"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/scroll-stack",
    "customProps": [],
    "demoHints": [
      "scrollStackChildren"
    ],
    "category": "Components"
  },
  {
    "id": "rb-spotlightcard",
    "name": "SpotlightCard",
    "title": "Spotlight Card",
    "slug": "spotlightcard",
    "description": "Card lit by a soft spotlight that follows the pointer, catches its edge and reaches nearby cards.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "card",
      "lit",
      "soft",
      "spotlight",
      "follows",
      "pointer"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/spotlight-card",
    "customProps": [
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "spotlightSize",
        "label": "Spotlight Size",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 600,
        "step": 1
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "text",
        "value": "circle",
        "defaultValue": "circle"
      },
      {
        "key": "borderGlow",
        "label": "Border Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "proximity",
        "label": "Proximity",
        "type": "number",
        "value": 80,
        "defaultValue": 80,
        "min": 0,
        "max": 240,
        "step": 1
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "ambient",
        "label": "Ambient",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "flare",
        "label": "Flare",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "grain",
        "label": "Grain",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Components"
  },
  {
    "id": "rb-borderglow",
    "name": "BorderGlow",
    "title": "Border Glow",
    "slug": "borderglow",
    "description": "Glowing mesh-gradient border that follows cursor direction and intensifies near edges.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "glowing",
      "mesh-gradient",
      "border",
      "follows",
      "cursor",
      "direction"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/border-glow",
    "customProps": [
      {
        "key": "edgeSensitivity",
        "label": "Edge Sensitivity",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#120F17",
        "defaultValue": "#120F17"
      },
      {
        "key": "borderRadius",
        "label": "Border Radius",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 70,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "glowRadius",
        "label": "Glow Radius",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "glowIntensity",
        "label": "Glow Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "coneSpread",
        "label": "Cone Spread",
        "type": "number",
        "value": 25,
        "defaultValue": 25,
        "min": 0,
        "max": 63,
        "step": 1
      },
      {
        "key": "animated",
        "label": "Animated",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "fillOpacity",
        "label": "Fill Opacity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": 0.05
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Components"
  },
  {
    "id": "rb-linesidebar",
    "name": "LineSidebar",
    "title": "Line Sidebar",
    "slug": "linesidebar",
    "description": "Static list navigation with a cursor-proximity effect that shifts and highlights nearby items.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "static",
      "list",
      "navigation",
      "cursor-proximity",
      "effect",
      "shifts"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/line-sidebar",
    "customProps": [
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#A855F7",
        "defaultValue": "#A855F7"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#c4c4c4",
        "defaultValue": "#c4c4c4"
      },
      {
        "key": "markerColor",
        "label": "Marker Color",
        "type": "color",
        "value": "#6c6c6c",
        "defaultValue": "#6c6c6c"
      },
      {
        "key": "showIndex",
        "label": "Show Index",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showMarker",
        "label": "Show Marker",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "proximityRadius",
        "label": "Proximity Radius",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "maxShift",
        "label": "Max Shift",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "falloff",
        "label": "Falloff",
        "type": "select",
        "value": "smooth",
        "defaultValue": "smooth",
        "options": [
          "linear",
          "smooth",
          "sharp"
        ]
      },
      {
        "key": "markerLength",
        "label": "Marker Length",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 180,
        "step": 1
      },
      {
        "key": "markerGap",
        "label": "Marker Gap",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-optionwheel",
    "name": "OptionWheel",
    "title": "Option Wheel",
    "slug": "optionwheel",
    "description": "Curved option picker that spins with scroll, drag or arrow keys, tilting items away.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "curved",
      "option",
      "picker",
      "spins",
      "scroll",
      "drag"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/option-wheel",
    "customProps": [
      {
        "key": "defaultSelected",
        "label": "Default Selected",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#a6a6a6",
        "defaultValue": "#a6a6a6"
      },
      {
        "key": "activeColor",
        "label": "Active Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "side",
        "label": "Side",
        "type": "select",
        "value": "left",
        "defaultValue": "left",
        "options": [
          "left",
          "right"
        ]
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 1.4,
        "defaultValue": 1.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "curve",
        "label": "Curve",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-specularbutton",
    "name": "SpecularButton",
    "title": "Specular Button",
    "slug": "specularbutton",
    "description": "Glass button whose edge catches the light, with a highlight that glides toward the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "glass",
      "button",
      "whose",
      "edge",
      "catches",
      "light"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/specular-button",
    "customProps": [
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "lg",
        "defaultValue": "lg",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "tintOpacity",
        "label": "Tint Opacity",
        "type": "number",
        "value": 0.04,
        "defaultValue": 0.04,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "blur",
        "label": "Blur",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "lineColor",
        "label": "Line Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "baseColor",
        "label": "Base Color",
        "type": "color",
        "value": "#525252",
        "defaultValue": "#525252"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "idleIntensity",
        "label": "Idle Intensity",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-elasticmesh",
    "name": "ElasticMesh",
    "title": "Elastic Mesh",
    "slug": "elasticmesh",
    "description": "Turns text or any logo into a puffy inflated shape you can press, poke and stretch like jelly.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "turns",
      "text",
      "any",
      "logo",
      "puffy",
      "inflated"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/elastic-mesh",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Squish",
        "defaultValue": "Squish"
      },
      {
        "key": "fontFamily",
        "label": "Font Family",
        "type": "text",
        "value": "system-ui, sans-serif",
        "defaultValue": "system-ui, sans-serif"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 900,
        "defaultValue": 900,
        "min": 0,
        "max": 2700,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#3b5bff",
        "defaultValue": "#3b5bff"
      },
      {
        "key": "imageColors",
        "label": "Image Colors",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "material",
        "label": "Material",
        "type": "select",
        "value": "balloon",
        "defaultValue": "balloon",
        "options": [
          "balloon",
          "chrome",
          "jelly",
          "clay"
        ]
      },
      {
        "key": "inflate",
        "label": "Inflate",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "stiffness",
        "label": "Stiffness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "wobble",
        "label": "Wobble",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "grabRadius",
        "label": "Grab Radius",
        "type": "number",
        "value": 70,
        "defaultValue": 70,
        "min": 0,
        "max": 175,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-rippledistortion",
    "name": "RippleDistortion",
    "title": "Ripple Distortion",
    "slug": "rippledistortion",
    "description": "Pointer-driven water displacement that warps content and leaves a decaying wake.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl",
      "glsl"
    ],
    "tags": [
      "animation",
      "pointer-driven",
      "water",
      "displacement",
      "warps",
      "content",
      "leaves"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/animations/ripple-distortion",
    "customProps": [
      {
        "key": "brushSize",
        "label": "Brush Size",
        "type": "number",
        "value": 150,
        "defaultValue": 150,
        "min": 0,
        "max": 375,
        "step": 1
      },
      {
        "key": "strength",
        "label": "Strength",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "swirl",
        "label": "Swirl",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "rings",
        "label": "Rings",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 15,
        "defaultValue": 15,
        "min": 0,
        "max": 45,
        "step": 1
      },
      {
        "key": "dispersion",
        "label": "Dispersion",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "glint",
        "label": "Glint",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "color",
        "value": "#a855f7",
        "defaultValue": "#a855f7"
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-swarmcursor",
    "name": "SwarmCursor",
    "title": "Swarm Cursor",
    "slug": "swarmcursor",
    "description": "A liquid swarm of particles that flows after the cursor, curls into eddies and pours around hovered buttons.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "liquid",
      "swarm",
      "particles",
      "flows",
      "after",
      "cursor"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/swarm-cursor",
    "customProps": [
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 800,
        "defaultValue": 800,
        "min": 1,
        "max": 2000,
        "step": 1
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 2.6,
        "defaultValue": 2.6,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "dot",
        "defaultValue": "dot",
        "options": [
          "dot",
          "streak",
          "square"
        ]
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 0,
        "max": 225,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "swirl",
        "label": "Swirl",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tail",
        "label": "Tail",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "wander",
        "label": "Wander",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-halftonereveal",
    "name": "HalftoneReveal",
    "title": "Halftone Reveal",
    "slug": "halftonereveal",
    "description": "A halftone print of an image whose dots swell into the real photo under the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "halftone",
      "print",
      "image",
      "whose",
      "dots",
      "swell"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/halftone-reveal",
    "customProps": [
      {
        "key": "fit",
        "label": "Fit",
        "type": "select",
        "value": "cover",
        "defaultValue": "cover",
        "options": [
          "contain",
          "cover"
        ]
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "mono",
        "defaultValue": "mono",
        "options": [
          "mono",
          "duotone",
          "color"
        ]
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "dot",
        "defaultValue": "dot",
        "options": [
          "dot",
          "ellipse",
          "square",
          "diamond",
          "line",
          "cross"
        ]
      },
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 45,
        "defaultValue": 45,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "dotScale",
        "label": "Dot Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#120f17",
        "defaultValue": "#120f17"
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#ff4f2a",
        "defaultValue": "#ff4f2a"
      },
      {
        "key": "paperColor",
        "label": "Paper Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "contrast",
        "label": "Contrast",
        "type": "number",
        "value": 1.1,
        "defaultValue": 1.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-scrollexpand",
    "name": "ScrollExpand",
    "title": "Scroll Expand",
    "slug": "scrollexpand",
    "description": "A rounded media frame that grows to full bleed as it scrolls through the viewport.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "animation",
      "rounded",
      "media",
      "frame",
      "grows",
      "full",
      "bleed"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/scroll-expand",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "Scroll Expand",
        "defaultValue": "Scroll Expand"
      },
      {
        "key": "mediaType",
        "label": "Media Type",
        "type": "select",
        "value": "image",
        "defaultValue": "image",
        "options": [
          "image",
          "video"
        ]
      },
      {
        "key": "startWidth",
        "label": "Start Width",
        "type": "number",
        "value": 42,
        "defaultValue": 42,
        "min": 0,
        "max": 105,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "startHeight",
        "label": "Start Height",
        "type": "number",
        "value": 58,
        "defaultValue": 58,
        "min": 0,
        "max": 145,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "startRadius",
        "label": "Start Radius",
        "type": "number",
        "value": 24,
        "defaultValue": 24,
        "min": 0,
        "max": 60,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "endRadius",
        "label": "End Radius",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "mediaZoom",
        "label": "Media Zoom",
        "type": "number",
        "value": 1.35,
        "defaultValue": 1.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scrollDistance",
        "label": "Scroll Distance",
        "type": "number",
        "value": 1.2,
        "defaultValue": 1.2,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "holdDistance",
        "label": "Hold Distance",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "src",
      "expandTitle"
    ],
    "category": "Animations"
  },
  {
    "id": "rb-cursorgrid",
    "name": "CursorGrid",
    "title": "Cursor Grid",
    "slug": "cursorgrid",
    "description": "A crisp grid whose cells light up and fade behind the cursor, with grid styles, tiles and click pulses.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "animation",
      "crisp",
      "grid",
      "whose",
      "cells",
      "light",
      "fade"
    ],
    "collectionId": "col-motion-gsap",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/animations/cursor-grid",
    "customProps": [
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 150,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 350,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "falloff",
        "label": "Falloff",
        "type": "select",
        "value": "smooth",
        "defaultValue": "smooth",
        "options": [
          "linear",
          "smooth",
          "sharp"
        ]
      },
      {
        "key": "highlight",
        "label": "Highlight",
        "type": "select",
        "value": "area",
        "defaultValue": "area",
        "options": [
          "area",
          "cell"
        ]
      },
      {
        "key": "holdTime",
        "label": "Hold Time",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "fadeDuration",
        "label": "Fade Duration",
        "type": "number",
        "value": 800,
        "defaultValue": 800,
        "min": 0,
        "max": 2400,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "maxOpacity",
        "label": "Max Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "fillOpacity",
        "label": "Fill Opacity",
        "type": "number",
        "value": 0.06,
        "defaultValue": 0.06,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "gridOpacity",
        "label": "Grid Opacity",
        "type": "number",
        "value": 0.08,
        "defaultValue": 0.08,
        "min": 0,
        "max": 1,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Animations"
  },
  {
    "id": "rb-curvedinput",
    "name": "CurvedInput",
    "title": "Curved Input",
    "slug": "curvedinput",
    "description": "Arc-bent input bar with text, caret and submit button all following the curve.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "arc-bent",
      "input",
      "bar",
      "text",
      "caret",
      "submit"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/curved-input",
    "customProps": [
      {
        "key": "placeholder",
        "label": "Placeholder",
        "type": "text",
        "value": "Enter your email",
        "defaultValue": "Enter your email"
      },
      {
        "key": "buttonText",
        "label": "Button Text",
        "type": "text",
        "value": "Get Started",
        "defaultValue": "Get Started"
      },
      {
        "key": "type",
        "label": "Type",
        "type": "text",
        "value": "email",
        "defaultValue": "email"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 450,
        "defaultValue": 450,
        "min": 0,
        "max": 1125,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "bend",
        "label": "Bend",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 84,
        "step": 1
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 64,
        "defaultValue": 64,
        "min": 0,
        "max": 160,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "cornerRadius",
        "label": "Corner Radius",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "borderWidth",
        "label": "Border Width",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "shadowSize",
        "label": "Shadow Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-stack",
    "name": "Stack",
    "title": "Stack",
    "slug": "stack",
    "description": "Pile of cards you can drag, flick or click through, with thrown cards tucking underneath.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ui",
      "pile",
      "cards",
      "drag",
      "flick",
      "click",
      "through"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/components/stack",
    "customProps": [
      {
        "key": "layout",
        "label": "Layout",
        "type": "select",
        "value": "fan",
        "defaultValue": "fan",
        "options": [
          "fan",
          "cascade",
          "deck",
          "pile"
        ]
      },
      {
        "key": "visible",
        "label": "Visible",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "frame",
        "label": "Frame",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "frameColor",
        "label": "Frame Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "shadow",
        "label": "Shadow",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 0,
        "max": 270,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Components"
  },
  {
    "id": "rb-stepper",
    "name": "Stepper",
    "title": "Stepper",
    "slug": "stepper",
    "description": "A multi-step flow with a gliding step indicator, spring transitions and horizontal or vertical layouts.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "multi-step",
      "flow",
      "gliding",
      "step",
      "indicator",
      "spring"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/stepper",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "Stepper",
        "defaultValue": "Stepper"
      }
    ],
    "demoHints": [
      "stepperChildren"
    ],
    "category": "Components"
  },
  {
    "id": "rb-tiltedcard",
    "name": "TiltedCard",
    "title": "Tilted Card",
    "slug": "tiltedcard",
    "description": "A 3D card that tilts toward the cursor, with glare, a soft shadow, floating layers and a flip side.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ui",
      "card",
      "tilts",
      "toward",
      "cursor",
      "glare",
      "soft"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/components/tilted-card",
    "customProps": [
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 60,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent",
      "imageSrc"
    ],
    "category": "Components"
  },
  {
    "id": "rb-staggeredmenu",
    "name": "StaggeredMenu",
    "title": "Staggered Menu",
    "slug": "staggeredmenu",
    "description": "Menu with staggered item animations and smooth transitions on open/close.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "gsap"
    ],
    "tags": [
      "ui",
      "menu",
      "staggered",
      "item",
      "animations",
      "smooth",
      "transitions"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "gsap",
    "sourceUrl": "https://reactbits.dev/components/staggered-menu",
    "customProps": [
      {
        "key": "position",
        "label": "Position",
        "type": "select",
        "value": "right",
        "defaultValue": "right",
        "options": [
          "left",
          "right"
        ]
      },
      {
        "key": "displaySocials",
        "label": "Display Socials",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "displayItemNumbering",
        "label": "Display Item Numbering",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "logoUrl",
        "label": "Logo Url",
        "type": "text",
        "value": "/src/assets/logos/reactbits-gh-white.svg",
        "defaultValue": "/src/assets/logos/reactbits-gh-white.svg"
      },
      {
        "key": "menuButtonColor",
        "label": "Menu Button Color",
        "type": "color",
        "value": "#fff",
        "defaultValue": "#fff"
      },
      {
        "key": "openMenuButtonColor",
        "label": "Open Menu Button Color",
        "type": "color",
        "value": "#fff",
        "defaultValue": "#fff"
      },
      {
        "key": "changeMenuColorOnOpen",
        "label": "Change Menu Color On Open",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#5227FF",
        "defaultValue": "#5227FF"
      },
      {
        "key": "isFixed",
        "label": "Is Fixed",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "closeOnClickAway",
        "label": "Close On Click Away",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "staggeredMenu",
      "items"
    ],
    "category": "Components"
  },
  {
    "id": "rb-reflectivecard",
    "name": "ReflectiveCard",
    "title": "Reflective Card",
    "slug": "reflectivecard",
    "description": "A metal ID card that reflects your camera or a looping video and catches the light as it tilts.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ui",
      "metal",
      "card",
      "reflects",
      "camera",
      "looping",
      "video"
    ],
    "collectionId": "col-vue-patterns",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/components/reflective-card",
    "customProps": [
      {
        "key": "name",
        "label": "Name",
        "type": "text",
        "value": "Alexander Doe",
        "defaultValue": "Alexander Doe"
      },
      {
        "key": "role",
        "label": "Role",
        "type": "text",
        "value": "Senior Developer",
        "defaultValue": "Senior Developer"
      },
      {
        "key": "badge",
        "label": "Badge",
        "type": "text",
        "value": "Verified",
        "defaultValue": "Verified"
      },
      {
        "key": "status",
        "label": "Status",
        "type": "text",
        "value": "Active",
        "defaultValue": "Active"
      },
      {
        "key": "statusColor",
        "label": "Status Color",
        "type": "color",
        "value": "#22c55e",
        "defaultValue": "#22c55e"
      },
      {
        "key": "idLabel",
        "label": "Id Label",
        "type": "text",
        "value": "ID number",
        "defaultValue": "ID number"
      },
      {
        "key": "idValue",
        "label": "Id Value",
        "type": "text",
        "value": "8901 2345 6789",
        "defaultValue": "8901 2345 6789"
      },
      {
        "key": "webcam",
        "label": "Webcam",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "tint",
        "label": "Tint",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "metalness",
        "label": "Metalness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Components"
  },
  {
    "id": "rb-patternwaves",
    "name": "PatternWaves",
    "title": "Pattern Waves",
    "slug": "patternwaves",
    "description": "A lit halftone surface of dots, lines or glyphs that moves like draped silk.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "webgl",
      "ogl",
      "halftone",
      "pattern",
      "waves",
      "ascii",
      "interactive",
      "procedural"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/backgrounds/pattern-waves",
    "customProps": [
      {
        "key": "preset",
        "label": "Preset",
        "type": "select",
        "value": "silk",
        "defaultValue": "silk",
        "options": [
          "silk",
          "ocean",
          "pond",
          "lines",
          "terminal",
          "mesh"
        ]
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#000000",
        "defaultValue": "#000000"
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "select",
        "value": "edges",
        "defaultValue": "edges",
        "options": [
          "edges",
          "center",
          "bottom",
          "top",
          "none"
        ]
      },
      {
        "key": "fadeSize",
        "label": "Fade Size",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "cursorSize",
        "label": "Cursor Size",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 125,
        "step": 1
      },
      {
        "key": "cursorStrength",
        "label": "Cursor Strength",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-microslats",
    "name": "MicroSlats",
    "title": "Micro Slats",
    "slug": "microslats",
    "description": "A wall of tiny slats that becomes a rolling sea in perspective, with glinting crests.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl"
    ],
    "tags": [
      "webgl",
      "ogl",
      "grid",
      "waves",
      "interactive",
      "procedural"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/backgrounds/micro-slats",
    "customProps": [
      {
        "key": "preset",
        "label": "Preset",
        "type": "select",
        "value": "swell",
        "defaultValue": "swell",
        "options": [
          "swell",
          "tide",
          "storm",
          "signal"
        ]
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#A855F7",
        "defaultValue": "#A855F7"
      },
      {
        "key": "glintColor",
        "label": "Glint Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#000000",
        "defaultValue": "#000000"
      },
      {
        "key": "slatWidth",
        "label": "Slat Width",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "slatHeight",
        "label": "Slat Height",
        "type": "number",
        "value": 25,
        "defaultValue": 25,
        "min": 0,
        "max": 63,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "roundness",
        "label": "Roundness",
        "type": "number",
        "value": 0.75,
        "defaultValue": 0.75,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "cursorStrength",
        "label": "Cursor Strength",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-shapewaves",
    "name": "ShapeWaves",
    "title": "Shape Waves",
    "slug": "shapewaves",
    "description": "A field of triangles, circles and squares that brighten and grow along rolling waves.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "webgpu",
      "vgpu",
      "grid",
      "shapes",
      "text",
      "procedural"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "vgpu",
    "sourceUrl": "https://reactbits.dev/backgrounds/shape-waves",
    "customProps": [
      {
        "key": "text",
        "label": "Text",
        "type": "text",
        "value": "Shape Waves",
        "defaultValue": "Shape Waves"
      },
      {
        "key": "fontWeight",
        "label": "Font Weight",
        "type": "number",
        "value": 500,
        "defaultValue": 500,
        "min": 0,
        "max": 1500,
        "step": 1
      },
      {
        "key": "textSize",
        "label": "Text Size",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "shapes",
        "label": "Shapes",
        "type": "text",
        "value": "mixed",
        "defaultValue": "mixed"
      },
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "dotSize",
        "label": "Dot Size",
        "type": "number",
        "value": 0.75,
        "defaultValue": 0.75,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#929292",
        "defaultValue": "#929292"
      },
      {
        "key": "hoverColor",
        "label": "Hover Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#000000",
        "defaultValue": "#000000"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Backgrounds"
  },
  {
    "id": "rb-aeroshards",
    "name": "AeroShards",
    "title": "Aero Shards",
    "slug": "aeroshards",
    "description": "Silk ribbons of thick glass shards streaming on layered depths among survey markers, catching light along their edges.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "webgpu",
      "vgpu",
      "particles",
      "procedural",
      "post-processing",
      "interactive"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "vgpu",
    "sourceUrl": "https://reactbits.dev/backgrounds/aero-shards",
    "customProps": [
      {
        "key": "shardColor",
        "label": "Shard Color",
        "type": "color",
        "value": "#896ABD",
        "defaultValue": "#896ABD"
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#A855F7",
        "defaultValue": "#A855F7"
      },
      {
        "key": "placement",
        "label": "Placement",
        "type": "select",
        "value": "full",
        "defaultValue": "full",
        "options": [
          "full",
          "left",
          "right",
          "center"
        ]
      },
      {
        "key": "material",
        "label": "Material",
        "type": "select",
        "value": "glass",
        "defaultValue": "glass",
        "options": [
          "glass",
          "chrome"
        ]
      },
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 1300,
        "defaultValue": 1300,
        "min": 1,
        "max": 3250,
        "step": 1
      },
      {
        "key": "shardSize",
        "label": "Shard Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "billow",
        "label": "Billow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-ghostfibers",
    "name": "GhostFibers",
    "title": "Ghost Fibers",
    "slug": "ghostfibers",
    "description": "Layered ribbons of fine glowing fibers that twist, fold and drift through soft depth of field.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "layered",
      "ribbons",
      "fine",
      "glowing",
      "fibers",
      "twist"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/ghost-fibers",
    "customProps": [
      {
        "key": "glowColor",
        "label": "Glow Color",
        "type": "color",
        "value": "#8b5cf6",
        "defaultValue": "#8b5cf6"
      },
      {
        "key": "gradient",
        "label": "Gradient",
        "type": "select",
        "value": "depth",
        "defaultValue": "depth",
        "options": [
          "depth",
          "along",
          "across"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "rollSpeed",
        "label": "Roll Speed",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "layers",
        "label": "Layers",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "waves",
        "label": "Waves",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 1.2,
        "defaultValue": 1.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "threads",
        "label": "Threads",
        "type": "number",
        "value": 72,
        "defaultValue": 72,
        "min": 0,
        "max": 216,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-aurora",
    "name": "Aurora",
    "title": "Aurora",
    "slug": "aurora",
    "description": "A soft, calm aurora that flows across the top of the page and drifts toward the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "soft",
      "calm",
      "aurora",
      "flows",
      "across",
      "top"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/aurora",
    "customProps": [
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "blend",
        "label": "Blend",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 0.45,
        "defaultValue": 0.45,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "layers",
        "label": "Layers",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "top",
        "defaultValue": "top",
        "options": [
          "top",
          "bottom"
        ]
      },
      {
        "key": "mouseInteraction",
        "label": "Mouse Interaction",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-balatro",
    "name": "Balatro",
    "title": "Balatro",
    "slug": "balatro",
    "description": "The swirling Balatro paint shader, with crisp pixels, a cursor that stirs the paint and click whirlpools.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "swirling",
      "balatro",
      "paint",
      "shader",
      "crisp",
      "pixels"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/balatro",
    "customProps": [
      {
        "key": "color1",
        "label": "Color1",
        "type": "color",
        "value": "#DE443B",
        "defaultValue": "#DE443B"
      },
      {
        "key": "color2",
        "label": "Color2",
        "type": "color",
        "value": "#006BB4",
        "defaultValue": "#006BB4"
      },
      {
        "key": "color3",
        "label": "Color3",
        "type": "color",
        "value": "#162325",
        "defaultValue": "#162325"
      },
      {
        "key": "contrast",
        "label": "Contrast",
        "type": "number",
        "value": 3.5,
        "defaultValue": 3.5,
        "min": 0,
        "max": 11,
        "step": 0.05
      },
      {
        "key": "lighting",
        "label": "Lighting",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "swirl",
        "label": "Swirl",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rotationSpeed",
        "label": "Rotation Speed",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-ballpit",
    "name": "Ballpit",
    "title": "Ballpit",
    "slug": "ballpit",
    "description": "A soft-lit pit of physics balls you can shove with the cursor, grab, throw and blast apart.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "soft-lit",
      "pit",
      "physics",
      "balls",
      "shove",
      "cursor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/ballpit",
    "customProps": [
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 1,
        "max": 500,
        "step": 1
      },
      {
        "key": "material",
        "label": "Material",
        "type": "select",
        "value": "satin",
        "defaultValue": "satin",
        "options": [
          "satin",
          "matte",
          "gloss",
          "frosted",
          "metal"
        ]
      },
      {
        "key": "minSize",
        "label": "Min Size",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "maxSize",
        "label": "Max Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "gravity",
        "label": "Gravity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "friction",
        "label": "Friction",
        "type": "number",
        "value": 0.9975,
        "defaultValue": 0.9975,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "wallBounce",
        "label": "Wall Bounce",
        "type": "number",
        "value": 0.95,
        "defaultValue": 0.95,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.85,
        "defaultValue": 0.85,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "drift",
        "label": "Drift",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-beams",
    "name": "Beams",
    "title": "Beams",
    "slug": "beams",
    "description": "Glossy ribbons that ripple in the dark and catch the light, which follows your cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glossy",
      "ribbons",
      "ripple",
      "dark",
      "catch",
      "light"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/beams",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "beamWidth",
        "label": "Beam Width",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 350,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "waveLength",
        "label": "Wave Length",
        "type": "number",
        "value": 233,
        "defaultValue": 233,
        "min": 0,
        "max": 699,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "sharpness",
        "label": "Sharpness",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "fillLight",
        "label": "Fill Light",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-colorbends",
    "name": "ColorBends",
    "title": "Color Bends",
    "slug": "colorbends",
    "description": "Vibrant color bends with smooth flowing animation.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "three",
      "glsl"
    ],
    "tags": [
      "background",
      "vibrant",
      "color",
      "bends",
      "smooth",
      "flowing",
      "animation"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "three",
    "sourceUrl": "https://reactbits.dev/backgrounds/color-bends",
    "customProps": [
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "transparent",
        "label": "Transparent",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoRotate",
        "label": "Auto Rotate",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "frequency",
        "label": "Frequency",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "warpStrength",
        "label": "Warp Strength",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "mouseInfluence",
        "label": "Mouse Influence",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "parallax",
        "label": "Parallax",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "noise",
        "label": "Noise",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-crtwarp",
    "name": "CRTWarp",
    "title": "CRTWarp",
    "slug": "crtwarp",
    "description": "A blocky plasma glowing on a curved CRT, with real scanlines, a phosphor mask, afterglow and a power-on intro.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "blocky",
      "plasma",
      "glowing",
      "curved",
      "crt",
      "real"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/crt-warp",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#c755f7",
        "defaultValue": "#c755f7"
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#120f17",
        "defaultValue": "#120f17"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "variation",
        "label": "Variation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "waveAmplitude",
        "label": "Wave Amplitude",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "waveFrequency",
        "label": "Wave Frequency",
        "type": "number",
        "value": 2.5,
        "defaultValue": 2.5,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "levels",
        "label": "Levels",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "columns",
        "label": "Columns",
        "type": "number",
        "value": 80,
        "defaultValue": 80,
        "min": 1,
        "max": 200,
        "step": 1
      },
      {
        "key": "persistence",
        "label": "Persistence",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "curvature",
        "label": "Curvature",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-darkveil",
    "name": "DarkVeil",
    "title": "Dark Veil",
    "slug": "darkveil",
    "description": "A silky veil of light that drifts in the dark and bends around the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "silky",
      "veil",
      "light",
      "drifts",
      "dark",
      "bends"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/dark-veil",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#6b12ff",
        "defaultValue": "#6b12ff"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "flow",
        "label": "Flow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "warp",
        "label": "Warp",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "variation",
        "label": "Variation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "sheen",
        "label": "Sheen",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-dither",
    "name": "Dither",
    "title": "Dither",
    "slug": "dither",
    "description": "Retro dithered waves with Bayer, halftone, line and noise patterns, palettes and cursor trails.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "retro",
      "dithered",
      "waves",
      "bayer",
      "halftone",
      "line"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/dither",
    "customProps": [
      {
        "key": "waveSpeed",
        "label": "Wave Speed",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "waveFrequency",
        "label": "Wave Frequency",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "waveAmplitude",
        "label": "Wave Amplitude",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "colorNum",
        "label": "Color Num",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "pixelSize",
        "label": "Pixel Size",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "disableAnimation",
        "label": "Disable Animation",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "enableMouseInteraction",
        "label": "Enable Mouse Interaction",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "mouseRadius",
        "label": "Mouse Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "ditherMode",
        "label": "Dither Mode",
        "type": "select",
        "value": "bayer",
        "defaultValue": "bayer",
        "options": [
          "bayer",
          "bayer4",
          "bayer2",
          "halftone",
          "lines",
          "crosshatch",
          "noise",
          "none"
        ]
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-dotfield",
    "name": "DotField",
    "title": "Dot Field",
    "slug": "dotfield",
    "description": "A gradient dot field seen through a lens that follows the cursor, magnifying, pinching or swirling the dots.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "gradient",
      "dot",
      "field",
      "seen",
      "through",
      "lens"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/dot-field",
    "customProps": [
      {
        "key": "dotRadius",
        "label": "Dot Radius",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "dotSpacing",
        "label": "Dot Spacing",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 42,
        "step": 1
      },
      {
        "key": "pattern",
        "label": "Pattern",
        "type": "select",
        "value": "grid",
        "defaultValue": "grid",
        "options": [
          "grid",
          "hex",
          "spiral",
          "scatter"
        ]
      },
      {
        "key": "gradientFrom",
        "label": "Gradient From",
        "type": "color",
        "value": "#5227FF",
        "defaultValue": "#5227FF"
      },
      {
        "key": "gradientTo",
        "label": "Gradient To",
        "type": "color",
        "value": "#FF9FFC",
        "defaultValue": "#FF9FFC"
      },
      {
        "key": "gradientAngle",
        "label": "Gradient Angle",
        "type": "number",
        "value": 135,
        "defaultValue": 135,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "cursorRadius",
        "label": "Cursor Radius",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 600,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "bulgeStrength",
        "label": "Bulge Strength",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "glowColor",
        "label": "Glow Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Backgrounds"
  },
  {
    "id": "rb-dotgrid",
    "name": "DotGrid",
    "title": "Dot Grid",
    "slug": "dotgrid",
    "description": "A springy dot grid that the cursor flicks and drags through like jelly, with click shockwaves.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "springy",
      "dot",
      "grid",
      "cursor",
      "flicks",
      "drags"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/dot-grid",
    "customProps": [
      {
        "key": "dotSize",
        "label": "Dot Size",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "baseColor",
        "label": "Base Color",
        "type": "color",
        "value": "#3a3446",
        "defaultValue": "#3a3446"
      },
      {
        "key": "activeColor",
        "label": "Active Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "proximity",
        "label": "Proximity",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 420,
        "step": 1
      },
      {
        "key": "strength",
        "label": "Strength",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tension",
        "label": "Tension",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "returnDuration",
        "label": "Return Duration",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shockRadius",
        "label": "Shock Radius",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-faultyterminal",
    "name": "FaultyTerminal",
    "title": "Faulty Terminal",
    "slug": "faultyterminal",
    "description": "A flickering CRT terminal of glowing glyphs, with phosphor trails under the cursor and glitches on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "flickering",
      "crt",
      "terminal",
      "glowing",
      "glyphs",
      "phosphor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/faulty-terminal",
    "customProps": [
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "digitSize",
        "label": "Digit Size",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "timeScale",
        "label": "Time Scale",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pause",
        "label": "Pause",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "scanlineIntensity",
        "label": "Scanline Intensity",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "glitchAmount",
        "label": "Glitch Amount",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "flickerAmount",
        "label": "Flicker Amount",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "noiseAmp",
        "label": "Noise Amp",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "chromaticAberration",
        "label": "Chromatic Aberration",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "dither",
        "label": "Dither",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-galaxy",
    "name": "Galaxy",
    "title": "Galaxy",
    "slug": "galaxy",
    "description": "Endless flight through a twinkling starfield with warp jumps, cursor repulsion and star palettes.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "endless",
      "flight",
      "through",
      "twinkling",
      "starfield",
      "warp"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/galaxy",
    "customProps": [
      {
        "key": "starSpeed",
        "label": "Star Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "hueShift",
        "label": "Hue Shift",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 420,
        "step": 1
      },
      {
        "key": "disableAnimation",
        "label": "Disable Animation",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "mouseInteraction",
        "label": "Mouse Interaction",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "glowIntensity",
        "label": "Glow Intensity",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "mouseRepulsion",
        "label": "Mouse Repulsion",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "repulsionStrength",
        "label": "Repulsion Strength",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-gradientblinds",
    "name": "GradientBlinds",
    "title": "Gradient Blinds",
    "slug": "gradientblinds",
    "description": "Satin gradient blinds lit by a spotlight that follows the cursor, swaying and turning toward the light.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "satin",
      "gradient",
      "blinds",
      "lit",
      "spotlight",
      "follows"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/gradient-blinds",
    "customProps": [
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "noise",
        "label": "Noise",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "blindCount",
        "label": "Blind Count",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 1,
        "max": 40,
        "step": 1
      },
      {
        "key": "blindMinWidth",
        "label": "Blind Min Width",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 150,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "mouseDampening",
        "label": "Mouse Dampening",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "mirrorGradient",
        "label": "Mirror Gradient",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "spotlightRadius",
        "label": "Spotlight Radius",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "spotlightSoftness",
        "label": "Spotlight Softness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spotlightOpacity",
        "label": "Spotlight Opacity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "distortAmount",
        "label": "Distort Amount",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-lightfall",
    "name": "Lightfall",
    "title": "Lightfall",
    "slug": "lightfall",
    "description": "Streaks of light falling down a curved tunnel, bending around the cursor and stretching into warp trails on hold.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "streaks",
      "light",
      "falling",
      "down",
      "curved",
      "tunnel"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/lightfall",
    "customProps": [
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#94a3b8",
        "defaultValue": "#94a3b8"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "streakCount",
        "label": "Streak Count",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "streakWidth",
        "label": "Streak Width",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "streakLength",
        "label": "Streak Length",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "twinkle",
        "label": "Twinkle",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "backgroundGlow",
        "label": "Background Glow",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-fluxlines",
    "name": "FluxLines",
    "title": "Flux Lines",
    "slug": "fluxlines",
    "description": "Glowing flux lines tracing a churning magnetic fluid. The cursor magnet reveals and curls them.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "webgl",
      "lines",
      "flow",
      "glow",
      "magnetic",
      "interactive"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/flux-lines",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "turbulence",
        "label": "Turbulence",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fluidity",
        "label": "Fluidity",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rimWidth",
        "label": "Rim Width",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "sharpness",
        "label": "Sharpness",
        "type": "number",
        "value": 2.5,
        "defaultValue": 2.5,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "shimmer",
        "label": "Shimmer",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "flowDirection",
        "label": "Flow Direction",
        "type": "select",
        "value": "down",
        "defaultValue": "down",
        "options": [
          "up",
          "down",
          "left",
          "right"
        ]
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-ferrofluid",
    "name": "Ferrofluid",
    "title": "Ferrofluid",
    "slug": "ferrofluid",
    "description": "A glossy sea of magnetic fluid where swells of spikes roll in and the cursor raises a crown.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glossy",
      "sea",
      "magnetic",
      "fluid",
      "swells",
      "spikes"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/ferrofluid",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "spikeHeight",
        "label": "Spike Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "sharpness",
        "label": "Sharpness",
        "type": "number",
        "value": 2.5,
        "defaultValue": 2.5,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "turbulence",
        "label": "Turbulence",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fluidity",
        "label": "Fluidity",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 48,
        "defaultValue": 48,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "magnetism",
        "label": "Magnetism",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "variation",
        "label": "Variation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "flowDirection",
        "label": "Flow Direction",
        "type": "select",
        "value": "down",
        "defaultValue": "down",
        "options": [
          "up",
          "down",
          "left",
          "right",
          "none"
        ]
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-moltenmetal",
    "name": "MoltenMetal",
    "title": "Molten Metal",
    "slug": "moltenmetal",
    "description": "Swirling caustic filaments with white-hot cores that heat up under the cursor and flare on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "swirling",
      "caustic",
      "filaments",
      "white-hot",
      "cores",
      "heat"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/molten-metal",
    "customProps": [
      {
        "key": "coreColor",
        "label": "Core Color",
        "type": "color",
        "value": "#FFFFFF",
        "defaultValue": "#FFFFFF"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 0.05
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "swirl",
        "label": "Swirl",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "turbulence",
        "label": "Turbulence",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "haze",
        "label": "Haze",
        "type": "number",
        "value": 0.75,
        "defaultValue": 0.75,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1.3,
        "defaultValue": 1.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-gradientwaves",
    "name": "GradientWaves",
    "title": "Gradient Waves",
    "slug": "gradientwaves",
    "description": "Lit satin waves rolling in from a hazy horizon, with a light that follows the cursor and swells on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "lit",
      "satin",
      "waves",
      "rolling",
      "hazy",
      "horizon"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/gradient-waves",
    "customProps": [
      {
        "key": "horizonColor",
        "label": "Horizon Color",
        "type": "color",
        "value": "#5227FF",
        "defaultValue": "#5227FF"
      },
      {
        "key": "waveColor",
        "label": "Wave Color",
        "type": "color",
        "value": "#FF9FFC",
        "defaultValue": "#FF9FFC"
      },
      {
        "key": "crestColor",
        "label": "Crest Color",
        "type": "color",
        "value": "#FFFFFF",
        "defaultValue": "#FFFFFF"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 2.5,
        "defaultValue": 2.5,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "waveScale",
        "label": "Wave Scale",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "waveRatio",
        "label": "Wave Ratio",
        "type": "number",
        "value": 0.9,
        "defaultValue": 0.9,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "swell",
        "label": "Swell",
        "type": "number",
        "value": 35,
        "defaultValue": 35,
        "min": 0,
        "max": 105,
        "step": 1
      },
      {
        "key": "turbulence",
        "label": "Turbulence",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 60,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 64,
        "defaultValue": 64,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-webthreads",
    "name": "WebThreads",
    "title": "Web Threads",
    "slug": "webthreads",
    "description": "Glowing threads woven through luminous pinch points that light up under the cursor and carry light on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glowing",
      "threads",
      "woven",
      "through",
      "luminous",
      "pinch"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/web-threads",
    "customProps": [
      {
        "key": "coreColor",
        "label": "Core Color",
        "type": "color",
        "value": "#FFFFFF",
        "defaultValue": "#FFFFFF"
      },
      {
        "key": "threadCount",
        "label": "Thread Count",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "frequency",
        "label": "Frequency",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 0.18,
        "defaultValue": 0.18,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "taper",
        "label": "Taper",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "position",
        "label": "Position",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pinch",
        "label": "Pinch",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "nodes",
        "label": "Nodes",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-topography",
    "name": "Topography",
    "title": "Topography",
    "slug": "topography",
    "description": "A 3D landscape drawn in glowing contour lines that rises under the cursor, with light pulses on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "landscape",
      "drawn",
      "glowing",
      "contour",
      "lines",
      "rises"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/topography",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#4f7cff",
        "defaultValue": "#4f7cff"
      },
      {
        "key": "lineCount",
        "label": "Line Count",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 1,
        "max": 55,
        "step": 1
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1.2,
        "defaultValue": 1.2,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "majorLines",
        "label": "Major Lines",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "elevation",
        "label": "Elevation",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "foreground",
        "label": "Foreground",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 32,
        "defaultValue": 32,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-lighttunnel",
    "name": "LightTunnel",
    "title": "Light Tunnel",
    "slug": "lighttunnel",
    "description": "A swirling fibre-optic tunnel where comets of light race into depth, steered by the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "swirling",
      "fibre-optic",
      "tunnel",
      "comets",
      "light",
      "race"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/light-tunnel",
    "customProps": [
      {
        "key": "cableColor",
        "label": "Cable Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "pulseColor",
        "label": "Pulse Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "tunnelColor",
        "label": "Tunnel Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "tunnelOpacity",
        "label": "Tunnel Opacity",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "flowDirection",
        "label": "Flow Direction",
        "type": "select",
        "value": "inward",
        "defaultValue": "inward",
        "options": [
          "inward",
          "outward"
        ]
      },
      {
        "key": "pulseSpeed",
        "label": "Pulse Speed",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "pulseLength",
        "label": "Pulse Length",
        "type": "number",
        "value": 0.28,
        "defaultValue": 0.28,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pulseBlend",
        "label": "Pulse Blend",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "pulseWidth",
        "label": "Pulse Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-slicedwaves",
    "name": "SlicedWaves",
    "title": "Sliced Waves",
    "slug": "slicedwaves",
    "description": "Waves of colored light sliced into glowing bars, seen in depth with a focus that follows the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "waves",
      "colored",
      "light",
      "sliced",
      "glowing",
      "bars"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/sliced-waves",
    "customProps": [
      {
        "key": "color1",
        "label": "Color1",
        "type": "color",
        "value": "#ffd9a8",
        "defaultValue": "#ffd9a8"
      },
      {
        "key": "color2",
        "label": "Color2",
        "type": "color",
        "value": "#ff5fa2",
        "defaultValue": "#ff5fa2"
      },
      {
        "key": "color3",
        "label": "Color3",
        "type": "color",
        "value": "#5b8cff",
        "defaultValue": "#5b8cff"
      },
      {
        "key": "ribbons",
        "label": "Ribbons",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 84,
        "step": 1
      },
      {
        "key": "barWidth",
        "label": "Bar Width",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "ribbonHeight",
        "label": "Ribbon Height",
        "type": "number",
        "value": 0.26,
        "defaultValue": 0.26,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "frequency",
        "label": "Frequency",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-acidsquares",
    "name": "AcidSquares",
    "title": "Acid Squares",
    "slug": "acidsquares",
    "description": "A rolling field of glossy squares that ripples under two drifting colored lights.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "rolling",
      "field",
      "glossy",
      "squares",
      "ripples",
      "under"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/acid-squares",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#120f17",
        "defaultValue": "#120f17"
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#ff4fb8",
        "defaultValue": "#ff4fb8"
      },
      {
        "key": "secondaryColor",
        "label": "Secondary Color",
        "type": "color",
        "value": "#3b6bff",
        "defaultValue": "#3b6bff"
      },
      {
        "key": "tileSize",
        "label": "Tile Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0.12,
        "defaultValue": 0.12,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "roundness",
        "label": "Roundness",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bulge",
        "label": "Bulge",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 35,
        "defaultValue": 35,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "gloss",
        "label": "Gloss",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-scanner",
    "name": "Scanner",
    "title": "Scanner",
    "slug": "scanner",
    "description": "Glowing interference lines swept by a scan beam, with a CRT finish, cursor lensing and click pings.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glowing",
      "interference",
      "lines",
      "swept",
      "scan",
      "beam"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/scanner",
    "customProps": [
      {
        "key": "color1",
        "label": "Color1",
        "type": "color",
        "value": "#5227FF",
        "defaultValue": "#5227FF"
      },
      {
        "key": "color2",
        "label": "Color2",
        "type": "color",
        "value": "#FF9FFC",
        "defaultValue": "#FF9FFC"
      },
      {
        "key": "color3",
        "label": "Color3",
        "type": "color",
        "value": "#FFFFFF",
        "defaultValue": "#FFFFFF"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "sweepSpeed",
        "label": "Sweep Speed",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "sweepWidth",
        "label": "Sweep Width",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "reverse",
        "label": "Reverse",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "frequency",
        "label": "Frequency",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-linespiral",
    "name": "LineSpiral",
    "title": "Line Spiral",
    "slug": "linespiral",
    "description": "Glowing lines that spiral down an endless 3D tunnel, brighten around the cursor and send a wave of light on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "webgl",
      "spiral",
      "lines",
      "tunnel",
      "glow",
      "interactive"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/line-spiral",
    "customProps": [
      {
        "key": "colorSpread",
        "label": "Color Spread",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "colorSpeed",
        "label": "Color Speed",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "lines",
        "label": "Lines",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "layers",
        "label": "Layers",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "clockwise",
        "defaultValue": "clockwise",
        "options": [
          "clockwise",
          "counterclockwise"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "spin",
        "label": "Spin",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "warp",
        "label": "Warp",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-heatwave",
    "name": "Heatwave",
    "title": "Heatwave",
    "slug": "heatwave",
    "description": "Arcs of heat that rise from a single point, warm up around the cursor and send a heat wave out on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "webgl",
      "heat",
      "waves",
      "arcs",
      "gradient",
      "interactive"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/heatwave",
    "customProps": [
      {
        "key": "source",
        "label": "Source",
        "type": "select",
        "value": "bottom",
        "defaultValue": "bottom",
        "options": [
          "bottom",
          "top",
          "left",
          "right",
          "center"
        ]
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "stretch",
        "label": "Stretch",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "sharpness",
        "label": "Sharpness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "heat",
        "label": "Heat",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fill",
        "label": "Fill",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "haze",
        "label": "Haze",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shimmer",
        "label": "Shimmer",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-neonglyphs",
    "name": "NeonGlyphs",
    "title": "Neon Glyphs",
    "slug": "neonglyphs",
    "description": "A deep field of glowing neon glyphs floating through a 3D plane, with bloom and a color-split edge fade.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "webgl",
      "glyphs",
      "neon",
      "text",
      "3d",
      "bloom",
      "interactive"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/neon-glyphs",
    "customProps": [
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 36,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 25,
        "defaultValue": 25,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "turn",
        "label": "Turn",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "perspective",
        "label": "Perspective",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 180,
        "step": 1
      },
      {
        "key": "sway",
        "label": "Sway",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "trails",
        "label": "Trails",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-holomosaic",
    "name": "HoloMosaic",
    "title": "Holo Mosaic",
    "slug": "holomosaic",
    "description": "Holographic tiles that split light into sweeping color as it moves, with glitter, a flip-in intro and click waves.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "holographic",
      "tiles",
      "split",
      "light",
      "sweeping",
      "color"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/holo-mosaic",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#120f17",
        "defaultValue": "#120f17"
      },
      {
        "key": "metalColor",
        "label": "Metal Color",
        "type": "color",
        "value": "#e8ebf1",
        "defaultValue": "#e8ebf1"
      },
      {
        "key": "spectrum",
        "label": "Spectrum",
        "type": "select",
        "value": "full",
        "defaultValue": "full",
        "options": [
          "full",
          "warm",
          "cool",
          "pearl"
        ]
      },
      {
        "key": "tileSize",
        "label": "Tile Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 0.08,
        "defaultValue": 0.08,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "roundness",
        "label": "Roundness",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bevel",
        "label": "Bevel",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "scatter",
        "label": "Scatter",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-gradientascii",
    "name": "GradientASCII",
    "title": "Gradient ASCII",
    "slug": "gradientascii",
    "description": "Soft gradient glows drawn in ASCII characters that scramble under the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "soft",
      "gradient",
      "glows",
      "drawn",
      "ascii",
      "characters"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/gradient-ascii",
    "customProps": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "horizon",
        "defaultValue": "horizon",
        "options": [
          "horizon",
          "pinch",
          "rise",
          "eclipse"
        ]
      },
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glyphOpacity",
        "label": "Glyph Opacity",
        "type": "number",
        "value": 0.85,
        "defaultValue": 0.85,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "depthOfField",
        "label": "Depth Of Field",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "flicker",
        "label": "Flicker",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "flow",
        "label": "Flow",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-grainient",
    "name": "Grainient",
    "title": "Grainient",
    "slug": "grainient",
    "description": "Flowing grainy gradients you can stir with the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "flowing",
      "grainy",
      "gradients",
      "stir",
      "cursor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/grainient",
    "customProps": [
      {
        "key": "type",
        "label": "Type",
        "type": "select",
        "value": "linear",
        "defaultValue": "linear",
        "options": [
          "linear",
          "radial"
        ]
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 55,
        "defaultValue": 55,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "bands",
        "label": "Bands",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "flow",
        "label": "Flow",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "silk",
        "label": "Silk",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "grainAmount",
        "label": "Grain Amount",
        "type": "number",
        "value": 0.08,
        "defaultValue": 0.08,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "grainSize",
        "label": "Grain Size",
        "type": "number",
        "value": 1.2,
        "defaultValue": 1.2,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-gridscan",
    "name": "GridScan",
    "title": "Grid Scan",
    "slug": "gridscan",
    "description": "A 3D grid room swept by a scanning light that follows your view.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "grid",
      "room",
      "swept",
      "scanning",
      "light",
      "follows"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/grid-scan",
    "customProps": [
      {
        "key": "cells",
        "label": "Cells",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 1
      },
      {
        "key": "lineThickness",
        "label": "Line Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "lineStyle",
        "label": "Line Style",
        "type": "select",
        "value": "solid",
        "defaultValue": "solid",
        "options": [
          "solid",
          "dashed",
          "dotted"
        ]
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "depthFade",
        "label": "Depth Fade",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "parallax",
        "label": "Parallax",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "points",
        "label": "Points",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "reflection",
        "label": "Reflection",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shading",
        "label": "Shading",
        "type": "number",
        "value": 0.7,
        "defaultValue": 0.7,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scanDirection",
        "label": "Scan Direction",
        "type": "select",
        "value": "forward",
        "defaultValue": "forward",
        "options": [
          "forward",
          "backward",
          "pingpong"
        ]
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-griddistortion",
    "name": "GridDistortion",
    "title": "Grid Distortion",
    "slug": "griddistortion",
    "description": "Image background that breaks into a grid of blocks under the cursor and settles back into place.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "image",
      "breaks",
      "grid",
      "blocks",
      "under",
      "cursor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/grid-distortion",
    "customProps": [
      {
        "key": "grid",
        "label": "Grid",
        "type": "number",
        "value": 15,
        "defaultValue": 15,
        "min": 1,
        "max": 38,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 0.18,
        "defaultValue": 0.18,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "strength",
        "label": "Strength",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "relaxation",
        "label": "Relaxation",
        "type": "number",
        "value": 0.96,
        "defaultValue": 0.96,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "drag",
        "defaultValue": "drag",
        "options": [
          "drag",
          "push",
          "swirl"
        ]
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "chroma",
        "label": "Chroma",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "idle",
        "label": "Idle",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "clickRipple",
        "label": "Click Ripple",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "intro",
        "label": "Intro",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "imageSrc"
    ],
    "category": "Backgrounds"
  },
  {
    "id": "rb-gridmotion",
    "name": "GridMotion",
    "title": "Grid Motion",
    "slug": "gridmotion",
    "description": "A tilted wall of drifting tiles that slides with the pointer and lights up where it rests.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "background",
      "tilted",
      "wall",
      "drifting",
      "tiles",
      "slides",
      "pointer"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/grid-motion",
    "customProps": [],
    "demoHints": [
      "src",
      "items",
      "text"
    ],
    "category": "Backgrounds"
  },
  {
    "id": "rb-hyperspeed",
    "name": "Hyperspeed",
    "title": "Hyperspeed",
    "slug": "hyperspeed",
    "description": "Night highway of glowing light trails on a winding road that warps into hyperspace while you hold.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "three",
      "glsl"
    ],
    "tags": [
      "background",
      "night",
      "highway",
      "glowing",
      "light",
      "trails",
      "winding"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "three",
    "sourceUrl": "https://reactbits.dev/backgrounds/hyperspeed",
    "customProps": [
      {
        "key": "curve",
        "label": "Curve",
        "type": "text",
        "value": "winding",
        "defaultValue": "winding"
      },
      {
        "key": "curvature",
        "label": "Curvature",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "boost",
        "label": "Boost",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fov",
        "label": "Fov",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 0,
        "max": 270,
        "step": 1
      },
      {
        "key": "boostFov",
        "label": "Boost Fov",
        "type": "number",
        "value": 130,
        "defaultValue": 130,
        "min": 0,
        "max": 390,
        "step": 1
      },
      {
        "key": "lanes",
        "label": "Lanes",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "roadWidth",
        "label": "Road Width",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "medianWidth",
        "label": "Median Width",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 120,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-iridescence",
    "name": "Iridescence",
    "title": "Iridescence",
    "slug": "iridescence",
    "description": "Liquid iridescent surface with shifting folds that you can stir with the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "liquid",
      "iridescent",
      "surface",
      "shifting",
      "folds",
      "stir"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/iridescence",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "mouseReact",
        "label": "Mouse React",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 1
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "warp",
        "label": "Warp",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "hueShift",
        "label": "Hue Shift",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-letterglitch",
    "name": "LetterGlitch",
    "title": "Letter Glitch",
    "slug": "letterglitch",
    "description": "A calm field of letters that flicker, scramble and glitch in color, stirred by the cursor and torn by clicks.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "calm",
      "field",
      "letters",
      "flicker",
      "scramble",
      "glitch"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/letter-glitch",
    "customProps": [
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 0.9,
        "defaultValue": 0.9,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "baseOpacity",
        "label": "Base Opacity",
        "type": "number",
        "value": 0.16,
        "defaultValue": 0.16,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "glitchAmount",
        "label": "Glitch Amount",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "smooth",
        "label": "Smooth",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "cursorRadius",
        "label": "Cursor Radius",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 350,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "clickEffect",
        "label": "Click Effect",
        "type": "select",
        "value": "tear",
        "defaultValue": "tear",
        "options": [
          "tear",
          "burst",
          "none"
        ]
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-lightrays",
    "name": "LightRays",
    "title": "Light Rays",
    "slug": "lightrays",
    "description": "Volumetric light rays from any edge, with source glow and haze. The cursor steers the beam and casts a shadow.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "volumetric",
      "light",
      "rays",
      "any",
      "edge",
      "source"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/light-rays",
    "customProps": [
      {
        "key": "raysOrigin",
        "label": "Rays Origin",
        "type": "text",
        "value": "top-center",
        "defaultValue": "top-center"
      },
      {
        "key": "raysColor",
        "label": "Rays Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "raysSpeed",
        "label": "Rays Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "lightSpread",
        "label": "Light Spread",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "rayLength",
        "label": "Ray Length",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "rayDensity",
        "label": "Ray Density",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "raySharpness",
        "label": "Ray Sharpness",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "haze",
        "label": "Haze",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-lightning",
    "name": "Lightning",
    "title": "Lightning",
    "slug": "lightning",
    "description": "Crackling, branching lightning that bends toward the cursor and strikes wherever you click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "crackling",
      "branching",
      "lightning",
      "bends",
      "toward",
      "cursor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/lightning",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#4d6bff",
        "defaultValue": "#4d6bff"
      },
      {
        "key": "bolts",
        "label": "Bolts",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "branches",
        "label": "Branches",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "xOffset",
        "label": "X Offset",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "angle",
        "label": "Angle",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-linewaves",
    "name": "LineWaves",
    "title": "Line Waves",
    "slug": "linewaves",
    "description": "Fine lines that flow in silky waves while a band of light drifts through them.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "fine",
      "lines",
      "flow",
      "silky",
      "waves",
      "band"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/line-waves",
    "customProps": [
      {
        "key": "color1",
        "label": "Color1",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "color2",
        "label": "Color2",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "color3",
        "label": "Color3",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "colorCycleSpeed",
        "label": "Color Cycle Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "lineCount",
        "label": "Line Count",
        "type": "number",
        "value": 72,
        "defaultValue": 72,
        "min": 1,
        "max": 180,
        "step": 1
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1.3,
        "defaultValue": 1.3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "highlight",
        "label": "Highlight",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-evileye",
    "name": "EvilEye",
    "title": "Evil Eye",
    "slug": "evileye",
    "description": "Procedural evil eye shader with animated iris, slit pupil, and fiery outer glow.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "ogl",
      "glsl"
    ],
    "tags": [
      "background",
      "procedural",
      "evil",
      "eye",
      "shader",
      "animated",
      "iris"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "ogl",
    "sourceUrl": "https://reactbits.dev/backgrounds/evil-eye",
    "customProps": [
      {
        "key": "eyeColor",
        "label": "Eye Color",
        "type": "color",
        "value": "#FF6F37",
        "defaultValue": "#FF6F37"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pupilSize",
        "label": "Pupil Size",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "irisWidth",
        "label": "Iris Width",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "glowIntensity",
        "label": "Glow Intensity",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "noiseScale",
        "label": "Noise Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "pupilFollow",
        "label": "Pupil Follow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "flameSpeed",
        "label": "Flame Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#000000",
        "defaultValue": "#000000"
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-radar",
    "name": "Radar",
    "title": "Radar",
    "slug": "radar",
    "description": "A radar scope whose sweep leaves a phosphor afterglow and picks up moving contacts.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "radar",
      "scope",
      "whose",
      "sweep",
      "leaves",
      "phosphor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/radar",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#3ef09a",
        "defaultValue": "#3ef09a"
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "sweep",
        "defaultValue": "sweep",
        "options": [
          "sweep",
          "pulse"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 0.9,
        "defaultValue": 0.9,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "ringCount",
        "label": "Ring Count",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "spokeCount",
        "label": "Spoke Count",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 1,
        "max": 30,
        "step": 1
      },
      {
        "key": "ticks",
        "label": "Ticks",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "targets",
        "label": "Targets",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 18,
        "step": 1
      },
      {
        "key": "clutter",
        "label": "Clutter",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-softaurora",
    "name": "SoftAurora",
    "title": "Soft Aurora",
    "slug": "softaurora",
    "description": "Soft aurora borealis shader with 3D Perlin noise and cosine gradient palettes.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "soft",
      "aurora",
      "borealis",
      "shader",
      "perlin",
      "noise"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/soft-aurora",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "color1",
        "label": "Color1",
        "type": "color",
        "value": "#f7f7f7",
        "defaultValue": "#f7f7f7"
      },
      {
        "key": "color2",
        "label": "Color2",
        "type": "color",
        "value": "#e100ff",
        "defaultValue": "#e100ff"
      },
      {
        "key": "noiseFrequency",
        "label": "Noise Frequency",
        "type": "number",
        "value": 2.5,
        "defaultValue": 2.5,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "noiseAmplitude",
        "label": "Noise Amplitude",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "bandHeight",
        "label": "Band Height",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "bandSpread",
        "label": "Band Spread",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "octaveDecay",
        "label": "Octave Decay",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-magicrings",
    "name": "MagicRings",
    "title": "Magic Rings",
    "slug": "magicrings",
    "description": "Glowing rings that pulse outward in a wave, swell toward the cursor and flare on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glowing",
      "rings",
      "pulse",
      "outward",
      "wave",
      "swell"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/magic-rings",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#A855F7",
        "defaultValue": "#A855F7"
      },
      {
        "key": "colorTwo",
        "label": "Color Two",
        "type": "color",
        "value": "#6366F1",
        "defaultValue": "#6366F1"
      },
      {
        "key": "ringCount",
        "label": "Ring Count",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "motion",
        "label": "Motion",
        "type": "select",
        "value": "pulse",
        "defaultValue": "pulse",
        "options": [
          "pulse",
          "ripple",
          "breathe"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "lineThickness",
        "label": "Line Thickness",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "baseRadius",
        "label": "Base Radius",
        "type": "number",
        "value": 0.35,
        "defaultValue": 0.35,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radiusStep",
        "label": "Radius Step",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "expansion",
        "label": "Expansion",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Backgrounds"
  },
  {
    "id": "rb-liquidchrome",
    "name": "LiquidChrome",
    "title": "Liquid Chrome",
    "slug": "liquidchrome",
    "description": "Soft ribbons of liquid chrome that swirl through a dark pool, ripple under the cursor and catch the light as it moves.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "soft",
      "ribbons",
      "liquid",
      "chrome",
      "swirl",
      "through"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/liquid-chrome",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "frequencyX",
        "label": "Frequency X",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "frequencyY",
        "label": "Frequency Y",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "detail",
        "label": "Detail",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "roughness",
        "label": "Roughness",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "exposure",
        "label": "Exposure",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-orb",
    "name": "Orb",
    "title": "Orb",
    "slug": "orb",
    "description": "A glowing ring of swirling color that breathes, trails an orbiting light and reaches toward the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glowing",
      "ring",
      "swirling",
      "color",
      "breathes",
      "trails"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/orb",
    "customProps": [
      {
        "key": "hue",
        "label": "Hue",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#000000",
        "defaultValue": "#000000"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "bleed",
        "label": "Bleed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "wobble",
        "label": "Wobble",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "highlight",
        "label": "Highlight",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "trail",
        "label": "Trail",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tiltX",
        "label": "Tilt X",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "tiltY",
        "label": "Tilt Y",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-particles",
    "name": "Particles",
    "title": "Particles",
    "slug": "particles",
    "description": "A drifting 3D field of particles with glow, twinkle, constellation lines and cursor interaction.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "drifting",
      "field",
      "particles",
      "glow",
      "twinkle",
      "constellation"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/particles",
    "customProps": [
      {
        "key": "particleCount",
        "label": "Particle Count",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 1,
        "max": 500,
        "step": 1
      },
      {
        "key": "particleSpread",
        "label": "Particle Spread",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "moveParticlesOnHover",
        "label": "Move Particles On Hover",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "particleHoverFactor",
        "label": "Particle Hover Factor",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "alphaParticles",
        "label": "Alpha Particles",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "particleBaseSize",
        "label": "Particle Base Size",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1
      },
      {
        "key": "sizeRandomness",
        "label": "Size Randomness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "cameraDistance",
        "label": "Camera Distance",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 50,
        "step": 1
      },
      {
        "key": "disableRotation",
        "label": "Disable Rotation",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-pixelblast",
    "name": "PixelBlast",
    "title": "Pixel Blast",
    "slug": "pixelblast",
    "description": "Dithered pixel clouds that drift, shimmer and light up under the cursor, with ripples, shapes and a perspective floor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "dithered",
      "pixel",
      "clouds",
      "drift",
      "shimmer",
      "light"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/pixel-blast",
    "customProps": [
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "square",
        "defaultValue": "square",
        "options": [
          "square",
          "circle",
          "triangle",
          "diamond",
          "cross",
          "ring"
        ]
      },
      {
        "key": "pixelSize",
        "label": "Pixel Size",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#B497CF",
        "defaultValue": "#B497CF"
      },
      {
        "key": "patternScale",
        "label": "Pattern Scale",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "patternDensity",
        "label": "Pattern Density",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "pixelSizeJitter",
        "label": "Pixel Size Jitter",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "enableRipples",
        "label": "Enable Ripples",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "rippleIntensityScale",
        "label": "Ripple Intensity Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "rippleThickness",
        "label": "Ripple Thickness",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rippleSpeed",
        "label": "Ripple Speed",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-plasma",
    "name": "Plasma",
    "title": "Plasma",
    "slug": "plasma",
    "description": "Folds of satin light twisting slowly through the dark, turning to follow the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "folds",
      "satin",
      "light",
      "twisting",
      "slowly",
      "through"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/plasma",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#a6a3b8",
        "defaultValue": "#a6a3b8"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "forward",
        "defaultValue": "forward",
        "options": [
          "forward",
          "reverse",
          "pingpong"
        ]
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "wave",
        "label": "Wave",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shine",
        "label": "Shine",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "grain",
        "label": "Grain",
        "type": "number",
        "value": 0.04,
        "defaultValue": 0.04,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-plasmawave",
    "name": "PlasmaWave",
    "title": "Plasma Wave",
    "slug": "plasmawave",
    "description": "Two ribbons of plasma curling through each other, with soft glow and white-hot cores.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "ribbons",
      "plasma",
      "curling",
      "through",
      "other",
      "soft"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/plasma-wave",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed1",
        "label": "Speed1",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed2",
        "label": "Speed2",
        "type": "number",
        "value": 0.05,
        "defaultValue": 0.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dir2",
        "label": "Dir2",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "bend1",
        "label": "Bend1",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "bend2",
        "label": "Bend2",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "focalLength",
        "label": "Focal Length",
        "type": "number",
        "value": 1.25,
        "defaultValue": 1.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rotationDeg",
        "label": "Rotation Deg",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "xOffset",
        "label": "X Offset",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-prism",
    "name": "Prism",
    "title": "Prism",
    "slug": "prism",
    "description": "Rotating prism of glowing spectral light with configurable shape, colors and motion.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "rotating",
      "prism",
      "glowing",
      "spectral",
      "light",
      "configurable"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/prism",
    "customProps": [
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 3.5,
        "defaultValue": 3.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "baseWidth",
        "label": "Base Width",
        "type": "number",
        "value": 5.5,
        "defaultValue": 5.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "animationType",
        "label": "Animation Type",
        "type": "select",
        "value": "rotate",
        "defaultValue": "rotate",
        "options": [
          "rotate",
          "3drotate",
          "rotate3d",
          "hover",
          "static"
        ]
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "noise",
        "label": "Noise",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 3.6,
        "defaultValue": 3.6,
        "min": 0,
        "max": 11,
        "step": 0.05
      },
      {
        "key": "hueShift",
        "label": "Hue Shift",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "colorFrequency",
        "label": "Color Frequency",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "timeScale",
        "label": "Time Scale",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-prismaticburst",
    "name": "PrismaticBurst",
    "title": "Prismatic Burst",
    "slug": "prismaticburst",
    "description": "A burst of prismatic light rays that leans toward the cursor and sends a wave of light outward on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "burst",
      "prismatic",
      "light",
      "rays",
      "leans",
      "toward"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/prismatic-burst",
    "customProps": [
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "animationType",
        "label": "Animation Type",
        "type": "select",
        "value": "rotate3d",
        "defaultValue": "rotate3d",
        "options": [
          "rotate",
          "rotate3d",
          "hover"
        ]
      },
      {
        "key": "distort",
        "label": "Distort",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "rayCount",
        "label": "Ray Count",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "rayWidth",
        "label": "Ray Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "flow",
        "label": "Flow",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "centerFade",
        "label": "Center Fade",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-ripplegrid",
    "name": "RippleGrid",
    "title": "Ripple Grid",
    "slug": "ripplegrid",
    "description": "A crisp grid that ripples like water, bending and lighting up as waves pass through it.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "crisp",
      "grid",
      "ripples",
      "like",
      "water",
      "bending"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/ripple-grid",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "lines",
        "defaultValue": "lines",
        "options": [
          "lines",
          "dots",
          "cross"
        ]
      },
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 48,
        "defaultValue": 48,
        "min": 0,
        "max": 120,
        "step": 1
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "rippleStrength",
        "label": "Ripple Strength",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "rippleSpeed",
        "label": "Ripple Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rippleSize",
        "label": "Ripple Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "autoRipple",
        "label": "Auto Ripple",
        "type": "select",
        "value": "center",
        "defaultValue": "center",
        "options": [
          "center",
          "random",
          "none"
        ]
      },
      {
        "key": "rippleInterval",
        "label": "Ripple Interval",
        "type": "number",
        "value": 2.6,
        "defaultValue": 2.6,
        "min": 0,
        "max": 8,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-silk",
    "name": "Silk",
    "title": "Silk",
    "slug": "silk",
    "description": "Flowing satin folds with glossy highlights that turn toward the cursor and ripple on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "flowing",
      "satin",
      "folds",
      "glossy",
      "highlights",
      "turn"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/silk",
    "customProps": [
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#7B7481",
        "defaultValue": "#7B7481"
      },
      {
        "key": "sheenColor",
        "label": "Sheen Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "noiseIntensity",
        "label": "Noise Intensity",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "sheen",
        "label": "Sheen",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "ripple",
        "label": "Ripple",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-siderays",
    "name": "SideRays",
    "title": "Side Rays",
    "slug": "siderays",
    "description": "Shafts of light that fan in from a corner or side, shimmer slowly and lean toward the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "shafts",
      "light",
      "fan",
      "corner",
      "side",
      "shimmer"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/side-rays",
    "customProps": [
      {
        "key": "rayColor1",
        "label": "Ray Color1",
        "type": "color",
        "value": "#FFC46B",
        "defaultValue": "#FFC46B"
      },
      {
        "key": "rayColor2",
        "label": "Ray Color2",
        "type": "color",
        "value": "#96c8ff",
        "defaultValue": "#96c8ff"
      },
      {
        "key": "blend",
        "label": "Blend",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "origin",
        "label": "Origin",
        "type": "select",
        "value": "top-right",
        "defaultValue": "top-right",
        "options": [
          "top-right",
          "top-left",
          "bottom-right",
          "bottom-left",
          "right",
          "left"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 2.5,
        "defaultValue": 2.5,
        "min": 0,
        "max": 7.5,
        "step": 0.05
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "spread",
        "label": "Spread",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "sharpness",
        "label": "Sharpness",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-shapegrid",
    "name": "ShapeGrid",
    "title": "Shape Grid",
    "slug": "shapegrid",
    "description": "A drifting grid of shapes that lights up under the cursor, with perspective tilt and rainbow trails.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "background",
      "drifting",
      "grid",
      "shapes",
      "lights",
      "under",
      "cursor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/shape-grid",
    "customProps": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "square",
        "defaultValue": "square",
        "options": [
          "square",
          "tile",
          "hexagon",
          "triangle",
          "diamond",
          "circle",
          "cross",
          "dot"
        ]
      },
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "diagonal",
        "defaultValue": "diagonal",
        "options": [
          "diagonal",
          "up",
          "down",
          "left",
          "right",
          "none"
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "lineColor",
        "label": "Line Color",
        "type": "color",
        "value": "#2a2734",
        "defaultValue": "#2a2734"
      },
      {
        "key": "hoverColor",
        "label": "Hover Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "fillOpacity",
        "label": "Fill Opacity",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "rainbow",
        "label": "Rainbow",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "tiltX",
        "label": "Tilt X",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-threads",
    "name": "Threads",
    "title": "Threads",
    "slug": "threads",
    "description": "Flowing threads that fray apart and part around the cursor, from fine silk to contour lines.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "flowing",
      "threads",
      "fray",
      "apart",
      "part",
      "around"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/threads",
    "customProps": [
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 1.7,
        "defaultValue": 1.7,
        "min": 0,
        "max": 6,
        "step": 0.05
      },
      {
        "key": "distance",
        "label": "Distance",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "enableMouseInteraction",
        "label": "Enable Mouse Interaction",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "lineCount",
        "label": "Line Count",
        "type": "number",
        "value": 90,
        "defaultValue": 90,
        "min": 1,
        "max": 225,
        "step": 1
      },
      {
        "key": "thickness",
        "label": "Thickness",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 1.3,
        "defaultValue": 1.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "waves",
        "label": "Waves",
        "type": "number",
        "value": 1.05,
        "defaultValue": 1.05,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "split",
        "label": "Split",
        "type": "number",
        "value": 0.04,
        "defaultValue": 0.04,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "fray",
        "label": "Fray",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-waves",
    "name": "Waves",
    "title": "Waves",
    "slug": "waves",
    "description": "Dense flowing lines that sway like silk, bend around the cursor and spring back into place.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "dense",
      "flowing",
      "lines",
      "sway",
      "like",
      "silk"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/waves",
    "customProps": [
      {
        "key": "lineColor",
        "label": "Line Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "lineStyle",
        "label": "Line Style",
        "type": "select",
        "value": "solid",
        "defaultValue": "solid",
        "options": [
          "solid",
          "dashed"
        ]
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 30,
        "step": 1
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 32,
        "defaultValue": 32,
        "min": 0,
        "max": 96,
        "step": 0.05
      },
      {
        "key": "scale",
        "label": "Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "twist",
        "label": "Twist",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "variation",
        "label": "Variation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-magnetlines",
    "name": "MagnetLines",
    "title": "Magnet Lines",
    "slug": "magnetlines",
    "description": "A field of magnetic lines that swing toward the cursor, ripple outward and spin with every click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "field",
      "magnetic",
      "lines",
      "swing",
      "toward",
      "cursor"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/magnet-lines",
    "customProps": [
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 1
      },
      {
        "key": "lineColor",
        "label": "Line Color",
        "type": "color",
        "value": "#efefef",
        "defaultValue": "#efefef"
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "lineHeight",
        "label": "Line Height",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "baseAngle",
        "label": "Base Angle",
        "type": "number",
        "value": -10,
        "defaultValue": -10,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "orbit",
        "defaultValue": "orbit",
        "options": [
          "orbit",
          "attract",
          "spiral",
          "dipole"
        ]
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "line",
        "defaultValue": "line",
        "options": [
          "line",
          "arrow",
          "needle"
        ]
      },
      {
        "key": "rainbow",
        "label": "Rainbow",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 500,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fade",
        "label": "Fade",
        "type": "number",
        "value": 0.65,
        "defaultValue": 0.65,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-liquidether",
    "name": "LiquidEther",
    "title": "Liquid Ether",
    "slug": "liquidether",
    "description": "A glowing liquid that swirls under the cursor, colored by how fast it flows.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "glowing",
      "liquid",
      "swirls",
      "under",
      "cursor",
      "colored"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/liquid-ether",
    "customProps": [
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "mouseForce",
        "label": "Mouse Force",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 60,
        "step": 1
      },
      {
        "key": "cursorSize",
        "label": "Cursor Size",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 250,
        "step": 1
      },
      {
        "key": "persistence",
        "label": "Persistence",
        "type": "number",
        "value": 0.75,
        "defaultValue": 0.75,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "viscosity",
        "label": "Viscosity",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "resolution",
        "label": "Resolution",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounceEdges",
        "label": "Bounce Edges",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "clickBurst",
        "label": "Click Burst",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoDemo",
        "label": "Auto Demo",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "autoSpeed",
        "label": "Auto Speed",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-floatinglines",
    "name": "FloatingLines",
    "title": "Floating Lines",
    "slug": "floatinglines",
    "description": "Ribbons of fine glowing lines that drift in waves, part around the cursor and curl when clicked.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "ribbons",
      "fine",
      "glowing",
      "lines",
      "drift",
      "waves"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/floating-lines",
    "customProps": [
      {
        "key": "lineCount",
        "label": "Line Count",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 1,
        "max": 25,
        "step": 1
      },
      {
        "key": "lineDistance",
        "label": "Line Distance",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "animationSpeed",
        "label": "Animation Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "amplitude",
        "label": "Amplitude",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "lineStyle",
        "label": "Line Style",
        "type": "select",
        "value": "solid",
        "defaultValue": "solid",
        "options": [
          "solid",
          "dotted",
          "dashed"
        ]
      },
      {
        "key": "glow",
        "label": "Glow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "depthOfField",
        "label": "Depth Of Field",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "edgeFade",
        "label": "Edge Fade",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-lightpillar",
    "name": "LightPillar",
    "title": "Light Pillar",
    "slug": "lightpillar",
    "description": "A swirling pillar of light that ignites on load, leans toward the cursor and surges on click.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "swirling",
      "pillar",
      "light",
      "ignites",
      "load",
      "leans"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/light-pillar",
    "customProps": [
      {
        "key": "topColor",
        "label": "Top Color",
        "type": "color",
        "value": "#5227FF",
        "defaultValue": "#5227FF"
      },
      {
        "key": "bottomColor",
        "label": "Bottom Color",
        "type": "color",
        "value": "#FF9FFC",
        "defaultValue": "#FF9FFC"
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "rotationSpeed",
        "label": "Rotation Speed",
        "type": "number",
        "value": 0.3,
        "defaultValue": 0.3,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "flow",
        "label": "Flow",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "clickPulse",
        "label": "Click Pulse",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "glowAmount",
        "label": "Glow Amount",
        "type": "number",
        "value": 0.002,
        "defaultValue": 0.002,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "bloom",
        "label": "Bloom",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "pillarWidth",
        "label": "Pillar Width",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-pixelsnow",
    "name": "PixelSnow",
    "title": "Pixel Snow",
    "slug": "pixelsnow",
    "description": "Pixel-art snowflakes drifting down in layers of depth, brushed aside by the cursor.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "background",
      "pixel-art",
      "snowflakes",
      "drifting",
      "down",
      "layers",
      "depth"
    ],
    "collectionId": "col-threejs-webgl",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/backgrounds/pixel-snow",
    "customProps": [
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "variant",
        "label": "Variant",
        "type": "select",
        "value": "snowflake",
        "defaultValue": "snowflake",
        "options": [
          "snowflake",
          "square",
          "round"
        ]
      },
      {
        "key": "density",
        "label": "Density",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "wind",
        "label": "Wind",
        "type": "number",
        "value": 0.25,
        "defaultValue": 0.25,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "sway",
        "label": "Sway",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "flakeSize",
        "label": "Flake Size",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "pixelSize",
        "label": "Pixel Size",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0.25,
        "max": 3,
        "step": 0.05
      },
      {
        "key": "depth",
        "label": "Depth",
        "type": "number",
        "value": 0.6,
        "defaultValue": 0.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Backgrounds"
  },
  {
    "id": "rb-signalorb",
    "name": "SignalOrb",
    "title": "Signal Orb",
    "slug": "signalorb",
    "description": "A voice indicator with drifting clouds that swirl while thinking and rise with speech. Connect an audio level or use the built-in rhythm.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ai",
      "agent",
      "assistant",
      "audio",
      "voice",
      "speaking",
      "listening",
      "loading"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/signal-orb",
    "customProps": [
      {
        "key": "state",
        "label": "State",
        "type": "select",
        "value": "thinking",
        "defaultValue": "thinking",
        "options": [
          "idle",
          "listening",
          "thinking",
          "speaking"
        ]
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 204,
        "defaultValue": 204,
        "min": 0,
        "max": 510,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#2852f5",
        "defaultValue": "#2852f5"
      },
      {
        "key": "highlight",
        "label": "Highlight",
        "type": "color",
        "value": "#7ec9ff",
        "defaultValue": "#7ec9ff"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "intensity",
        "label": "Intensity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      },
      {
        "key": "sensitivity",
        "label": "Sensitivity",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "followPointer",
        "label": "Follow Pointer",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "level",
        "label": "Level",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-agentrelay",
    "name": "AgentRelay",
    "title": "Agent Relay",
    "slug": "agentrelay",
    "description": "A routing diagram for handing work to a specialist. Select an agent to send a pulse along its path.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "ai",
      "agent",
      "routing",
      "workflow",
      "delegation",
      "handoff",
      "graph",
      "tools"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/agent-relay",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Agent Relay",
        "defaultValue": "Agent Relay"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "spacing",
        "label": "Spacing",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "showTasks",
        "label": "Show Tasks",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "colored",
        "label": "Colored",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-rewritediff",
    "name": "RewriteDiff",
    "title": "Rewrite Diff",
    "slug": "rewritediff",
    "description": "Review an AI rewrite word by word, accept or reject the changes and undo a decision.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "agent",
      "edit",
      "text",
      "diff",
      "review",
      "changes",
      "suggestion"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/rewrite-diff",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "Suggested edits",
        "defaultValue": "Suggested edits"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 408,
        "defaultValue": 408,
        "min": 0,
        "max": 1020,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 0,
        "max": 55,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 260,
        "defaultValue": 260,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "strikeThrough",
        "label": "Strike Through",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-contextmeter",
    "name": "ContextMeter",
    "title": "Context Meter",
    "slug": "contextmeter",
    "description": "Explore how a conversation uses its token budget with an interactive context breakdown.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "agent",
      "context",
      "tokens",
      "usage",
      "budget",
      "meter",
      "chart"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/context-meter",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "Context window",
        "defaultValue": "Context window"
      },
      {
        "key": "limit",
        "label": "Limit",
        "type": "number",
        "value": 128000,
        "defaultValue": 128000,
        "min": 0,
        "max": 384000,
        "step": 1
      },
      {
        "key": "defaultOpen",
        "label": "Default Open",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "segments",
        "label": "Segments",
        "type": "number",
        "value": 48,
        "defaultValue": 48,
        "min": 0,
        "max": 144,
        "step": 1
      },
      {
        "key": "showRemaining",
        "label": "Show Remaining",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 0,
        "max": 55,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 360,
        "defaultValue": 360,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-sourcestack",
    "name": "SourceStack",
    "title": "Source Stack",
    "slug": "sourcestack",
    "description": "A compact stack of citations that opens into source previews and links.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "agent",
      "sources",
      "citations",
      "preview",
      "stack",
      "links",
      "references"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/source-stack",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Sources",
        "defaultValue": "Sources"
      },
      {
        "key": "defaultOpen",
        "label": "Default Open",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "defaultIndex",
        "label": "Default Index",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "showExcerpt",
        "label": "Show Excerpt",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "newTab",
        "label": "New Tab",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "iconSize",
        "label": "Icon Size",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 75,
        "step": 1
      },
      {
        "key": "overlap",
        "label": "Overlap",
        "type": "number",
        "value": 9,
        "defaultValue": 9,
        "min": 0,
        "max": 27,
        "step": 1
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 332,
        "defaultValue": 332,
        "min": 0,
        "max": 830,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 0,
        "max": 55,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 340,
        "defaultValue": 340,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-agentgate",
    "name": "AgentGate",
    "title": "Agent Gate",
    "slug": "agentgate",
    "description": "Review an agent’s request, choose its scope and allow or deny the action.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "agent",
      "permission",
      "tools",
      "approval",
      "confirmation",
      "access"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/agent-gate",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "Read project files?",
        "defaultValue": "Read project files?"
      },
      {
        "key": "description",
        "label": "Description",
        "type": "text",
        "value": "Atlas wants to read your project notes.",
        "defaultValue": "Atlas wants to read your project notes."
      },
      {
        "key": "defaultScope",
        "label": "Default Scope",
        "type": "select",
        "value": "once",
        "defaultValue": "once",
        "options": [
          "once",
          "session"
        ]
      },
      {
        "key": "showScope",
        "label": "Show Scope",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "reversible",
        "label": "Reversible",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 348,
        "defaultValue": 348,
        "min": 0,
        "max": 870,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 0,
        "max": 55,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "folderColor",
        "label": "Folder Color",
        "type": "color",
        "value": "#ffbf4a",
        "defaultValue": "#ffbf4a"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-ghostcomplete",
    "name": "GhostComplete",
    "title": "Ghost Complete",
    "slug": "ghostcomplete",
    "description": "A reply composer with inline suggestions. Accept the next word or finish the draft with Tab.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "autocomplete",
      "text",
      "suggestion",
      "ghost",
      "input",
      "keyboard",
      "type"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/ghost-complete",
    "customProps": [
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "wordByWord",
        "label": "Word By Word",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "placeholder",
        "label": "Placeholder",
        "type": "text",
        "value": "Write a reply…",
        "defaultValue": "Write a reply…"
      },
      {
        "key": "ariaLabel",
        "label": "Aria Label",
        "type": "text",
        "value": "Reply draft",
        "defaultValue": "Reply draft"
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#19191b",
        "defaultValue": "#19191b"
      },
      {
        "key": "editorColor",
        "label": "Editor Color",
        "type": "color",
        "value": "#101012",
        "defaultValue": "#101012"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "accent",
        "label": "Accent",
        "type": "color",
        "value": "#c3aeff",
        "defaultValue": "#c3aeff"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 414,
        "defaultValue": 414,
        "min": 0,
        "max": 1035,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-mentiondeck",
    "name": "MentionDeck",
    "title": "Mention Deck",
    "slug": "mentiondeck",
    "description": "An inline mention picker for adding people, files and agents to a prompt.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "agent",
      "chat",
      "mention",
      "tag",
      "input",
      "files",
      "context"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/mention-deck",
    "customProps": [
      {
        "key": "placeholder",
        "label": "Placeholder",
        "type": "text",
        "value": "Add context",
        "defaultValue": "Add context"
      },
      {
        "key": "ariaLabel",
        "label": "Aria Label",
        "type": "text",
        "value": "Mention people, agents or documents",
        "defaultValue": "Mention people, agents or documents"
      },
      {
        "key": "maxItems",
        "label": "Max Items",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "side",
        "label": "Side",
        "type": "select",
        "value": "top",
        "defaultValue": "top",
        "options": [
          "top",
          "bottom"
        ]
      },
      {
        "key": "showType",
        "label": "Show Type",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#19191b",
        "defaultValue": "#19191b"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "accent",
        "label": "Accent",
        "type": "color",
        "value": "#bea4ff",
        "defaultValue": "#bea4ff"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 354,
        "defaultValue": 354,
        "min": 0,
        "max": 885,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-focuslens",
    "name": "FocusLens",
    "title": "Focus Lens",
    "slug": "focuslens",
    "description": "Inspect fine detail with a movable magnifier that bends the image near its rim.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "image",
      "zoom",
      "lens",
      "magnifier",
      "glass",
      "inspection",
      "hover",
      "touch"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/focus-lens",
    "customProps": [
      {
        "key": "alt",
        "label": "Alt",
        "type": "text",
        "value": "Image",
        "defaultValue": "Image"
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "number",
        "value": 2.4,
        "defaultValue": 2.4,
        "min": 0,
        "max": 8,
        "step": 0.05
      },
      {
        "key": "diameter",
        "label": "Diameter",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 420,
        "step": 1
      },
      {
        "key": "refraction",
        "label": "Refraction",
        "type": "number",
        "value": 0.8,
        "defaultValue": 0.8,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "dispersion",
        "label": "Dispersion",
        "type": "number",
        "value": 0.42,
        "defaultValue": 0.42,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "softness",
        "label": "Softness",
        "type": "number",
        "value": 0.18,
        "defaultValue": 0.18,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 384,
        "defaultValue": 384,
        "min": 0,
        "max": 960,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "aspectRatio",
        "label": "Aspect Ratio",
        "type": "text",
        "value": "4 / 3",
        "defaultValue": "4 / 3"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 19,
        "defaultValue": 19,
        "min": 0,
        "max": 48,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "showBadge",
        "label": "Show Badge",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-activityribbon",
    "name": "ActivityRibbon",
    "title": "Activity Ribbon",
    "slug": "activityribbon",
    "description": "Scrub a line chart to read the value at each timestamp and compare it with the previous sample.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "chart",
      "activity",
      "stats",
      "graph",
      "dashboard",
      "scrubber",
      "data",
      "history"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/activity-ribbon",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Activity Ribbon",
        "defaultValue": "Activity Ribbon"
      },
      {
        "key": "index",
        "label": "Index",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "defaultIndex",
        "label": "Default Index",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "strokeWidth",
        "label": "Stroke Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "showGrid",
        "label": "Show Grid",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showDelta",
        "label": "Show Delta",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "rounded",
        "label": "Rounded",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showRange",
        "label": "Show Range",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-trimrange",
    "name": "TrimRange",
    "title": "Trim Range",
    "slug": "trimrange",
    "description": "Trim a waveform, slide the selection, then cue and play the cut.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "audio",
      "trim",
      "timeline",
      "range",
      "slider",
      "drag",
      "waveform",
      "clip"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/trim-range",
    "customProps": [
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 30,
        "defaultValue": 30,
        "min": 0,
        "max": 90,
        "step": 0.05
      },
      {
        "key": "minLength",
        "label": "Min Length",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "step",
        "label": "Step",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#9acbff",
        "defaultValue": "#9acbff"
      },
      {
        "key": "mutedColor",
        "label": "Muted Color",
        "type": "color",
        "value": "#525259",
        "defaultValue": "#525259"
      },
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#f7f7f8",
        "defaultValue": "#f7f7f8"
      },
      {
        "key": "surfaceColor",
        "label": "Surface Color",
        "type": "color",
        "value": "#1b1b1e",
        "defaultValue": "#1b1b1e"
      },
      {
        "key": "trackColor",
        "label": "Track Color",
        "type": "color",
        "value": "#0e0e10",
        "defaultValue": "#0e0e10"
      },
      {
        "key": "bars",
        "label": "Bars",
        "type": "number",
        "value": 128,
        "defaultValue": 128,
        "min": 0,
        "max": 384,
        "step": 1
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 78,
        "defaultValue": 78,
        "min": 0,
        "max": 195,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-chapterrail",
    "name": "ChapterRail",
    "title": "Chapter Rail",
    "slug": "chapterrail",
    "description": "A chapter timeline with thumbnail previews that follow the playhead as you scrub.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "video",
      "media",
      "timeline",
      "chapters",
      "preview",
      "scrubber",
      "player"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/chapter-rail",
    "customProps": [
      {
        "key": "duration",
        "label": "Duration",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 53,
        "defaultValue": 53,
        "min": 0,
        "max": 159,
        "step": 1
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#91caff",
        "defaultValue": "#91caff"
      },
      {
        "key": "surfaceColor",
        "label": "Surface Color",
        "type": "color",
        "value": "#19191b",
        "defaultValue": "#19191b"
      },
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 7,
        "defaultValue": 7,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "thumbSize",
        "label": "Thumb Size",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 40,
        "step": 1
      },
      {
        "key": "previewWidth",
        "label": "Preview Width",
        "type": "number",
        "value": 148,
        "defaultValue": 148,
        "min": 0,
        "max": 370,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "showPreview",
        "label": "Show Preview",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-timewheel",
    "name": "TimeWheel",
    "title": "Time Wheel",
    "slug": "timewheel",
    "description": "An inertial time picker with independently scrolling wheels and snap-to-row selection.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "picker",
      "time",
      "snap",
      "wheel",
      "input",
      "scroll",
      "drag"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/time-wheel",
    "customProps": [
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "text",
        "value": "09:41",
        "defaultValue": "09:41"
      },
      {
        "key": "format",
        "label": "Format",
        "type": "select",
        "value": "12h",
        "defaultValue": "12h",
        "options": [
          "12h",
          "24h"
        ]
      },
      {
        "key": "minuteStep",
        "label": "Minute Step",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "rowHeight",
        "label": "Row Height",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "visibleRows",
        "label": "Visible Rows",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 0,
        "max": 55,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "inertia",
        "label": "Inertia",
        "type": "number",
        "value": 0.15,
        "defaultValue": 0.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "settle",
        "label": "Settle",
        "type": "number",
        "value": 0.32,
        "defaultValue": 0.32,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "surfaceColor",
        "label": "Surface Color",
        "type": "color",
        "value": "#171719",
        "defaultValue": "#171719"
      },
      {
        "key": "selectionColor",
        "label": "Selection Color",
        "type": "color",
        "value": "#2b2b2e",
        "defaultValue": "#2b2b2e"
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-pincluster",
    "name": "PinCluster",
    "title": "Pin Cluster",
    "slug": "pincluster",
    "description": "Explore a group of map pins and select a location to see its details.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "map",
      "pins",
      "location",
      "marker",
      "cluster",
      "coordinates",
      "places"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/pin-cluster",
    "customProps": [
      {
        "key": "defaultOpen",
        "label": "Default Open",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 74,
        "defaultValue": 74,
        "min": 0,
        "max": 185,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "pinSize",
        "label": "Pin Size",
        "type": "number",
        "value": 38,
        "defaultValue": 38,
        "min": 0,
        "max": 95,
        "step": 1
      },
      {
        "key": "rotation",
        "label": "Rotation",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 0.024,
        "defaultValue": 0.024,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "surfaceColor",
        "label": "Surface Color",
        "type": "color",
        "value": "#19191b",
        "defaultValue": "#19191b"
      },
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "showLines",
        "label": "Show Lines",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showDetails",
        "label": "Show Details",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-keyreveal",
    "name": "KeyReveal",
    "title": "Key Reveal",
    "slug": "keyreveal",
    "description": "A masked value with a character-by-character reveal and a copy action.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "reveal",
      "key",
      "copy",
      "masked",
      "privacy",
      "text",
      "field"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/key-reveal",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "API key",
        "defaultValue": "API key"
      },
      {
        "key": "value",
        "label": "Value",
        "type": "text",
        "value": "rb_demo_9Vx2Lm74",
        "defaultValue": "rb_demo_9Vx2Lm74"
      },
      {
        "key": "mode",
        "label": "Mode",
        "type": "select",
        "value": "hold",
        "defaultValue": "hold",
        "options": [
          "hold",
          "toggle"
        ]
      },
      {
        "key": "hideAfter",
        "label": "Hide After",
        "type": "number",
        "value": 5000,
        "defaultValue": 5000,
        "min": 0,
        "max": 15000,
        "step": 1
      },
      {
        "key": "prefix",
        "label": "Prefix",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "suffix",
        "label": "Suffix",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "copyable",
        "label": "Copyable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showIcon",
        "label": "Show Icon",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 352,
        "defaultValue": 352,
        "min": 0,
        "max": 880,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-foldsend",
    "name": "FoldSend",
    "title": "Fold Send",
    "slug": "foldsend",
    "description": "A send button that folds a paper plane, takes off on success and offers a retry if delivery fails.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "button",
      "submit",
      "send",
      "message",
      "mail",
      "paper",
      "plane",
      "origami"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/fold-send",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Send message",
        "defaultValue": "Send message"
      },
      {
        "key": "pendingLabel",
        "label": "Pending Label",
        "type": "text",
        "value": "Sending",
        "defaultValue": "Sending"
      },
      {
        "key": "successLabel",
        "label": "Success Label",
        "type": "text",
        "value": "Sent",
        "defaultValue": "Sent"
      },
      {
        "key": "retryLabel",
        "label": "Retry Label",
        "type": "text",
        "value": "Try again",
        "defaultValue": "Try again"
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#242426",
        "defaultValue": "#242426"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "successColor",
        "label": "Success Color",
        "type": "color",
        "value": "#8cd8b6",
        "defaultValue": "#8cd8b6"
      },
      {
        "key": "errorColor",
        "label": "Error Color",
        "type": "color",
        "value": "#f29b91",
        "defaultValue": "#f29b91"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 166,
        "defaultValue": 166,
        "min": 0,
        "max": 415,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 125,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-squishswitch",
    "name": "SquishSwitch",
    "title": "Squish Switch",
    "slug": "squishswitch",
    "description": "Switch whose thumb stretches with speed and squashes against the end when you flick it.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "switch",
      "toggle",
      "spring",
      "drag",
      "gesture",
      "form"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/squish-switch",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Squish Switch",
        "defaultValue": "Squish Switch"
      },
      {
        "key": "defaultChecked",
        "label": "Default Checked",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "trackColor",
        "label": "Track Color",
        "type": "color",
        "value": "#252528",
        "defaultValue": "#252528"
      },
      {
        "key": "trackOnColor",
        "label": "Track On Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 76,
        "defaultValue": 76,
        "min": 0,
        "max": 190,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 38,
        "defaultValue": 38,
        "min": 0,
        "max": 95,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 19,
        "defaultValue": 19,
        "min": 0,
        "max": 48,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "stretch",
        "label": "Stretch",
        "type": "number",
        "value": 36,
        "defaultValue": 36,
        "min": 0,
        "max": 108,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-holdbutton",
    "name": "HoldButton",
    "title": "Hold Button",
    "slug": "holdbutton",
    "description": "Hold-to-confirm button whose liquid fill rises while pressed and snaps back if you let go.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "button",
      "confirm",
      "hold",
      "press",
      "destructive"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/hold-button",
    "customProps": [
      {
        "key": "doneLabel",
        "label": "Done Label",
        "type": "text",
        "value": "Deleted",
        "defaultValue": "Deleted"
      },
      {
        "key": "backgroundColor",
        "label": "Background Color",
        "type": "color",
        "value": "#27272a",
        "defaultValue": "#27272a"
      },
      {
        "key": "fillColor",
        "label": "Fill Color",
        "type": "color",
        "value": "#dc3745",
        "defaultValue": "#dc3745"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "fillTextColor",
        "label": "Fill Text Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fillDirection",
        "label": "Fill Direction",
        "type": "select",
        "value": "right",
        "defaultValue": "right",
        "options": [
          "right",
          "up"
        ]
      },
      {
        "key": "holdTime",
        "label": "Hold Time",
        "type": "number",
        "value": 2000,
        "defaultValue": 2000,
        "min": 0,
        "max": 6000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "releaseTime",
        "label": "Release Time",
        "type": "number",
        "value": 200,
        "defaultValue": 200,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-peekrating",
    "name": "PeekRating",
    "title": "Peek Rating",
    "slug": "peekrating",
    "description": "Star rating that lifts a wave of stars up to the pointer, then commits with a pop on click.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "rating",
      "stars",
      "hover",
      "preview",
      "feedback",
      "form"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/peek-rating",
    "customProps": [
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "star",
        "defaultValue": "star",
        "options": [
          "star",
          "heart",
          "bolt"
        ]
      },
      {
        "key": "activeColor",
        "label": "Active Color",
        "type": "color",
        "value": "#ffb627",
        "defaultValue": "#ffb627"
      },
      {
        "key": "idleColor",
        "label": "Idle Color",
        "type": "color",
        "value": "#52525b",
        "defaultValue": "#52525b"
      },
      {
        "key": "tipColor",
        "label": "Tip Color",
        "type": "color",
        "value": "#202023",
        "defaultValue": "#202023"
      },
      {
        "key": "tipTextColor",
        "label": "Tip Text Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 70,
        "step": 1
      },
      {
        "key": "lift",
        "label": "Lift",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 18,
        "step": 1
      },
      {
        "key": "magnify",
        "label": "Magnify",
        "type": "number",
        "value": 1.15,
        "defaultValue": 1.15,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-springcheck",
    "name": "SpringCheck",
    "title": "Spring Check",
    "slug": "springcheck",
    "description": "Checkbox row where one spring fills the box, draws the tick and strikes through the label.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "checkbox",
      "toggle",
      "form",
      "spring",
      "press",
      "strikethrough"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/spring-check",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Ship the build",
        "defaultValue": "Ship the build"
      },
      {
        "key": "defaultChecked",
        "label": "Default Checked",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "fillColor",
        "label": "Fill Color",
        "type": "color",
        "value": "#ffffff",
        "defaultValue": "#ffffff"
      },
      {
        "key": "checkColor",
        "label": "Check Color",
        "type": "color",
        "value": "#101011",
        "defaultValue": "#101011"
      },
      {
        "key": "boxSize",
        "label": "Box Size",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 70,
        "step": 1
      },
      {
        "key": "boxRadius",
        "label": "Box Radius",
        "type": "number",
        "value": 9,
        "defaultValue": 9,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 45,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-pulseheart",
    "name": "PulseHeart",
    "title": "Pulse Heart",
    "slug": "pulseheart",
    "description": "Like button that contracts to a dot, flips colour and pulses back as the count ticks over.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "like",
      "heart",
      "button",
      "reaction",
      "counter",
      "press"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/pulse-heart",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Like",
        "defaultValue": "Like"
      },
      {
        "key": "defaultLiked",
        "label": "Default Liked",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "count",
        "label": "Count",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "showCount",
        "label": "Show Count",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "idleOutline",
        "label": "Idle Outline",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "corner",
        "label": "Corner",
        "type": "number",
        "value": 32,
        "defaultValue": 32,
        "min": 0,
        "max": 96,
        "step": 1
      },
      {
        "key": "likedColor",
        "label": "Liked Color",
        "type": "color",
        "value": "#ff4d6d",
        "defaultValue": "#ff4d6d"
      },
      {
        "key": "idleColor",
        "label": "Idle Color",
        "type": "color",
        "value": "#a1a1aa",
        "defaultValue": "#a1a1aa"
      },
      {
        "key": "pillColor",
        "label": "Pill Color",
        "type": "color",
        "value": "#1c1c1f",
        "defaultValue": "#1c1c1f"
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-rubbersegment",
    "name": "RubberSegment",
    "title": "Rubber Segment",
    "slug": "rubbersegment",
    "description": "Segmented control whose rubber thumb stretches across the gap and squashes into place.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "segmented",
      "tabs",
      "drag",
      "spring",
      "clip-path",
      "radio"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/rubber-segment",
    "customProps": [
      {
        "key": "trackColor",
        "label": "Track Color",
        "type": "color",
        "value": "#1c1c1e",
        "defaultValue": "#1c1c1e"
      },
      {
        "key": "thumbColor",
        "label": "Thumb Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "activeTextColor",
        "label": "Active Text Color",
        "type": "color",
        "value": "#18181b",
        "defaultValue": "#18181b"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 13,
        "defaultValue": 13,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "inset",
        "label": "Inset",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "equalSlots",
        "label": "Equal Slots",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "stretch",
        "label": "Stretch",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 300,
        "step": 1
      },
      {
        "key": "squash",
        "label": "Squash",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "items",
      "to"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-slidecommit",
    "name": "SlideCommit",
    "title": "Slide Commit",
    "slug": "slidecommit",
    "description": "Slide-to-confirm handle that spins while your action runs and unfurls into a done pill.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "slide",
      "confirm",
      "async",
      "gesture",
      "drag",
      "button"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/slide-commit",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Slide Commit",
        "defaultValue": "Slide Commit"
      },
      {
        "key": "doneLabel",
        "label": "Done Label",
        "type": "text",
        "value": "Slide Commit",
        "defaultValue": "Slide Commit"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "speed",
        "label": "Speed",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "returnBounce",
        "label": "Return Bounce",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "landingDip",
        "label": "Landing Dip",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "holdMs",
        "label": "Hold Ms",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-warmtooltip",
    "name": "WarmTooltip",
    "title": "Warm Tooltip",
    "slug": "warmtooltip",
    "description": "Tooltip group where the first label waits, then its siblings open instantly while warm.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "tooltip",
      "hover",
      "toolbar",
      "delay",
      "group",
      "label"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "react-dom, motion",
    "sourceUrl": "https://reactbits.dev/micro/warm-tooltip",
    "customProps": [
      {
        "key": "delay",
        "label": "Delay",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "warmWindow",
        "label": "Warm Window",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "travel",
        "label": "Travel",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "lean",
        "label": "Lean",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "demoHints": [
      "tooltipTrigger"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-fusebutton",
    "name": "FuseButton",
    "title": "Fuse Button",
    "slug": "fusebutton",
    "description": "Action button whose done state carries an undo on a burning fuse.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "button",
      "undo",
      "confirm",
      "timer",
      "press",
      "fuse"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/fuse-button",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Archive",
        "defaultValue": "Archive"
      },
      {
        "key": "doneLabel",
        "label": "Done Label",
        "type": "text",
        "value": "Archived",
        "defaultValue": "Archived"
      },
      {
        "key": "undoLabel",
        "label": "Undo Label",
        "type": "text",
        "value": "Undo",
        "defaultValue": "Undo"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#202022",
        "defaultValue": "#202022"
      },
      {
        "key": "fuseColor",
        "label": "Fuse Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 13,
        "defaultValue": 13,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "undoWindow",
        "label": "Undo Window",
        "type": "number",
        "value": 4000,
        "defaultValue": 4000,
        "min": 0,
        "max": 12000,
        "step": 1
      },
      {
        "key": "fuse",
        "label": "Fuse",
        "type": "select",
        "value": "timer",
        "defaultValue": "timer",
        "options": [
          "timer",
          "outline",
          "bottom",
          "top"
        ]
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-scrubfield",
    "name": "ScrubField",
    "title": "Scrub Field",
    "slug": "scrubfield",
    "description": "Number chip you drag to scrub, with rubber-band limits and click to type.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "input",
      "number",
      "drag",
      "scrub",
      "form",
      "inspector"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/scrub-field",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Radius",
        "defaultValue": "Radius"
      },
      {
        "key": "suffix",
        "label": "Suffix",
        "type": "text",
        "value": "px",
        "defaultValue": "px"
      },
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 24,
        "defaultValue": 24,
        "min": 0,
        "max": 72,
        "step": 1
      },
      {
        "key": "min",
        "label": "Min",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "max",
        "label": "Max",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 300,
        "step": 1
      },
      {
        "key": "step",
        "label": "Step",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "sensitivity",
        "label": "Sensitivity",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "rubberReach",
        "label": "Rubber Reach",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 1
      },
      {
        "key": "returnDuration",
        "label": "Return Duration",
        "type": "number",
        "value": 300,
        "defaultValue": 300,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-latticeloader",
    "name": "LatticeLoader",
    "title": "Lattice Loader",
    "slug": "latticeloader",
    "description": "Agent status row with a lattice of cells that brighten in a wave beside a live stopwatch.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "loader",
      "status",
      "ai",
      "agent",
      "timer",
      "grid"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/lattice-loader",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Thinking",
        "defaultValue": "Thinking"
      },
      {
        "key": "doneLabel",
        "label": "Done Label",
        "type": "text",
        "value": "Done in",
        "defaultValue": "Done in"
      },
      {
        "key": "errorLabel",
        "label": "Error Label",
        "type": "text",
        "value": "Failed after",
        "defaultValue": "Failed after"
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "value": "working",
        "defaultValue": "working",
        "options": [
          "working",
          "done",
          "error"
        ]
      },
      {
        "key": "pattern",
        "label": "Pattern",
        "type": "text",
        "value": "orbit",
        "defaultValue": "orbit"
      },
      {
        "key": "grid",
        "label": "Grid",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "round",
        "defaultValue": "round",
        "options": [
          "square",
          "round"
        ]
      },
      {
        "key": "doneColor",
        "label": "Done Color",
        "type": "color",
        "value": "#22c55e",
        "defaultValue": "#22c55e"
      },
      {
        "key": "errorColor",
        "label": "Error Color",
        "type": "color",
        "value": "#ef4444",
        "defaultValue": "#ef4444"
      },
      {
        "key": "cellSize",
        "label": "Cell Size",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 40,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-dodgefield",
    "name": "DodgeField",
    "title": "Dodge Field",
    "slug": "dodgefield",
    "description": "Wrapper that makes any child dodge the pointer until it relents and glides home.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "hover",
      "pointer",
      "playful",
      "wrapper",
      "button",
      "magnet"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/dodge-field",
    "customProps": [
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "contrastColor",
        "label": "Contrast Color",
        "type": "color",
        "value": "#18181b",
        "defaultValue": "#18181b"
      },
      {
        "key": "fieldHeight",
        "label": "Field Height",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 600,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "reach",
        "label": "Reach",
        "type": "number",
        "value": 72,
        "defaultValue": 72,
        "min": 0,
        "max": 216,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 120,
        "defaultValue": 120,
        "min": 0,
        "max": 300,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "falloff",
        "label": "Falloff",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "fleeDuration",
        "label": "Flee Duration",
        "type": "number",
        "value": 130,
        "defaultValue": 130,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "returnDuration",
        "label": "Return Duration",
        "type": "number",
        "value": 620,
        "defaultValue": 620,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "returnBounce",
        "label": "Return Bounce",
        "type": "number",
        "value": 0.1,
        "defaultValue": 0.1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "axis",
        "label": "Axis",
        "type": "select",
        "value": "both",
        "defaultValue": "both",
        "options": [
          "both",
          "x",
          "y"
        ]
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-codeslots",
    "name": "CodeSlots",
    "title": "Code Slots",
    "slug": "codeslots",
    "description": "One-time code input whose digits spring into their slots, with paste and SMS autofill.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "input",
      "otp",
      "form",
      "spring",
      "code"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/code-slots",
    "customProps": [
      {
        "key": "length",
        "label": "Length",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 18,
        "step": 1
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "value": "idle",
        "defaultValue": "idle",
        "options": [
          "idle",
          "error",
          "success"
        ]
      },
      {
        "key": "mask",
        "label": "Mask",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "caret",
        "label": "Caret",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "autoFocus",
        "label": "Auto Focus",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#76dcb4",
        "defaultValue": "#76dcb4"
      },
      {
        "key": "inkColor",
        "label": "Ink Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "slotColor",
        "label": "Slot Color",
        "type": "color",
        "value": "#171719",
        "defaultValue": "#171719"
      },
      {
        "key": "digitColor",
        "label": "Digit Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-wakeslider",
    "name": "WakeSlider",
    "title": "Wake Slider",
    "slug": "wakeslider",
    "description": "Thumbless range slider of thin bars where drag speed raises a wake behind the handle.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "slider",
      "range",
      "input",
      "drag",
      "bars",
      "velocity"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/wake-slider",
    "customProps": [
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 50,
        "defaultValue": 50,
        "min": 0,
        "max": 150,
        "step": 1
      },
      {
        "key": "min",
        "label": "Min",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "max",
        "label": "Max",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 300,
        "step": 1
      },
      {
        "key": "step",
        "label": "Step",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "bars",
        "label": "Bars",
        "type": "number",
        "value": 32,
        "defaultValue": 32,
        "min": 0,
        "max": 96,
        "step": 1
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 56,
        "defaultValue": 56,
        "min": 0,
        "max": 140,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "restHeight",
        "label": "Rest Height",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fillColor",
        "label": "Fill Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "trackColor",
        "label": "Track Color",
        "type": "color",
        "value": "#27272a",
        "defaultValue": "#27272a"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-cometdial",
    "name": "CometDial",
    "title": "Comet Dial",
    "slug": "cometdial",
    "description": "Tick-ring dial you flick by angle, with a comet that streaks behind the lit head.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "dial",
      "knob",
      "gauge",
      "drag",
      "spring",
      "input"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/comet-dial",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Level",
        "defaultValue": "Level"
      },
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 62,
        "defaultValue": 62,
        "min": 0,
        "max": 186,
        "step": 1
      },
      {
        "key": "min",
        "label": "Min",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "max",
        "label": "Max",
        "type": "number",
        "value": 100,
        "defaultValue": 100,
        "min": 0,
        "max": 300,
        "step": 1
      },
      {
        "key": "step",
        "label": "Step",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "unit",
        "label": "Unit",
        "type": "text",
        "value": "%",
        "defaultValue": "%"
      },
      {
        "key": "accent",
        "label": "Accent",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "ink",
        "label": "Ink",
        "type": "color",
        "value": "#fdfdfd",
        "defaultValue": "#fdfdfd"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 250,
        "defaultValue": 250,
        "min": 0,
        "max": 625,
        "step": 1
      },
      {
        "key": "sweep",
        "label": "Sweep",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 960,
        "step": 1
      }
    ],
    "demoHints": [
      "to",
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-jellyradio",
    "name": "JellyRadio",
    "title": "Jelly Radio",
    "slug": "jellyradio",
    "description": "Radio group of chips where the chosen one swells and barges its neighbours outward.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "radio",
      "select",
      "chips",
      "spring",
      "form",
      "segmented"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/jelly-radio",
    "customProps": [
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "swell",
        "label": "Swell",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "barge",
        "label": "Barge",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "shrink",
        "label": "Shrink",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "jelly",
        "label": "Jelly",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "bounce",
        "label": "Bounce",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "stiffness",
        "label": "Stiffness",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-swiperow",
    "name": "SwipeRow",
    "title": "Swipe Row",
    "slug": "swiperow",
    "description": "List row that swipes open to reveal actions and deletes on a full swipe.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "swipe",
      "list",
      "gesture",
      "delete",
      "drag"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/swipe-row",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "List item",
        "defaultValue": "List item"
      },
      {
        "key": "actionColor",
        "label": "Action Color",
        "type": "color",
        "value": "#e5484d",
        "defaultValue": "#e5484d"
      },
      {
        "key": "drawerColor",
        "label": "Drawer Color",
        "type": "color",
        "value": "#3f3f46",
        "defaultValue": "#3f3f46"
      },
      {
        "key": "rowColor",
        "label": "Row Color",
        "type": "color",
        "value": "#1c1c1e",
        "defaultValue": "#1c1c1e"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 64,
        "defaultValue": 64,
        "min": 0,
        "max": 160,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "actionWidth",
        "label": "Action Width",
        "type": "number",
        "value": 80,
        "defaultValue": 80,
        "min": 0,
        "max": 200,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "direction",
        "label": "Direction",
        "type": "select",
        "value": "left",
        "defaultValue": "left",
        "options": [
          "left",
          "right"
        ]
      },
      {
        "key": "snapBounce",
        "label": "Snap Bounce",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [
      "swipeRowContent"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-glideselect",
    "name": "GlideSelect",
    "title": "Glide Select",
    "slug": "glideselect",
    "description": "Select chip whose menu pops from its corner and whose highlight glides between rows.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "select",
      "dropdown",
      "menu",
      "popover",
      "hover",
      "form",
      "keyboard"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/glide-select",
    "customProps": [
      {
        "key": "placeholder",
        "label": "Placeholder",
        "type": "text",
        "value": "Select…",
        "defaultValue": "Select…"
      },
      {
        "key": "showTags",
        "label": "Show Tags",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "surfaceColor",
        "label": "Surface Color",
        "type": "color",
        "value": "#1c1c1f",
        "defaultValue": "#1c1c1f"
      },
      {
        "key": "highlightColor",
        "label": "Highlight Color",
        "type": "color",
        "value": "#303033",
        "defaultValue": "#303033"
      },
      {
        "key": "textColor",
        "label": "Text Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "menuWidth",
        "label": "Menu Width",
        "type": "number",
        "value": 176,
        "defaultValue": 176,
        "min": 0,
        "max": 440,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "placement",
        "label": "Placement",
        "type": "select",
        "value": "bottom",
        "defaultValue": "bottom",
        "options": [
          "top",
          "bottom"
        ]
      }
    ],
    "demoHints": [
      "items"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-statusmark",
    "name": "StatusMark",
    "title": "Status Mark",
    "slug": "statusmark",
    "description": "Agent task status glyph that morphs from an idle ring to a progress arc, then a check.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "status",
      "progress",
      "spinner",
      "check",
      "ai",
      "agent",
      "task",
      "svg"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/status-mark",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Status Mark",
        "defaultValue": "Status Mark"
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "value": "pending",
        "defaultValue": "pending",
        "options": [
          "pending",
          "running",
          "done",
          "failed",
          "cancelled"
        ]
      },
      {
        "key": "doneColor",
        "label": "Done Color",
        "type": "color",
        "value": "#22c55e",
        "defaultValue": "#22c55e"
      },
      {
        "key": "errorColor",
        "label": "Error Color",
        "type": "color",
        "value": "#ef4444",
        "defaultValue": "#ef4444"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 20,
        "defaultValue": 20,
        "min": 0,
        "max": 50,
        "step": 1
      },
      {
        "key": "strokeWidth",
        "label": "Stroke Width",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "dashes",
        "label": "Dashes",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 1
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "spinDuration",
        "label": "Spin Duration",
        "type": "number",
        "value": 1100,
        "defaultValue": 1100,
        "min": 0,
        "max": 3300,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "arcLength",
        "label": "Arc Length",
        "type": "number",
        "value": 0.68,
        "defaultValue": 0.68,
        "min": 0,
        "max": 5,
        "step": 0.05
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-callchip",
    "name": "CallChip",
    "title": "Call Chip",
    "slug": "callchip",
    "description": "Tool-call chip whose fill wipes across as a live timer ticks, ending green or shaking red.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "chip",
      "status",
      "ai",
      "agent",
      "tool-call",
      "progress",
      "timer"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/call-chip",
    "customProps": [
      {
        "key": "name",
        "label": "Name",
        "type": "text",
        "value": "bash",
        "defaultValue": "bash"
      },
      {
        "key": "argument",
        "label": "Argument",
        "type": "text",
        "value": "npm test",
        "defaultValue": "npm test"
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "value": "running",
        "defaultValue": "running",
        "options": [
          "idle",
          "running",
          "done",
          "error"
        ]
      },
      {
        "key": "expectedMs",
        "label": "Expected Ms",
        "type": "number",
        "value": 2500,
        "defaultValue": 2500,
        "min": 0,
        "max": 7500,
        "step": 1
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 34,
        "defaultValue": 34,
        "min": 0,
        "max": 85,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "surfaceColor",
        "label": "Surface Color",
        "type": "color",
        "value": "#1c1c1e",
        "defaultValue": "#1c1c1e"
      },
      {
        "key": "progressOpacity",
        "label": "Progress Opacity",
        "type": "number",
        "value": 0.08,
        "defaultValue": 0.08,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "doneColor",
        "label": "Done Color",
        "type": "color",
        "value": "#22c55e",
        "defaultValue": "#22c55e"
      },
      {
        "key": "errorColor",
        "label": "Error Color",
        "type": "color",
        "value": "#ef4444",
        "defaultValue": "#ef4444"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-belltoggle",
    "name": "BellToggle",
    "title": "Bell Toggle",
    "slug": "belltoggle",
    "description": "Pill toggle where a press rings the bell, crossfades the label and unfurls the pill.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "toggle",
      "button",
      "bell",
      "notify",
      "press",
      "spring"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/bell-toggle",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Bell Toggle",
        "defaultValue": "Bell Toggle"
      },
      {
        "key": "offLabel",
        "label": "Off Label",
        "type": "text",
        "value": "Notify me",
        "defaultValue": "Notify me"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#1c1c1f",
        "defaultValue": "#1c1c1f"
      },
      {
        "key": "onColor",
        "label": "On Color",
        "type": "color",
        "value": "#18181b",
        "defaultValue": "#18181b"
      },
      {
        "key": "onBackground",
        "label": "On Background",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "md",
        "defaultValue": "md",
        "options": [
          "sm",
          "md",
          "lg"
        ]
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 22,
        "defaultValue": 22,
        "min": 0,
        "max": 55,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "ringAmplitude",
        "label": "Ring Amplitude",
        "type": "number",
        "value": 17,
        "defaultValue": 17,
        "min": 0,
        "max": 51,
        "step": 0.05
      },
      {
        "key": "ringPasses",
        "label": "Ring Passes",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-slingbutton",
    "name": "SlingButton",
    "title": "Sling Button",
    "slug": "slingbutton",
    "description": "Send button you pull back like a slingshot and release to fire.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "button",
      "send",
      "slingshot",
      "drag",
      "gesture",
      "spring"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/sling-button",
    "customProps": [
      {
        "key": "padColor",
        "label": "Pad Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "iconColor",
        "label": "Icon Color",
        "type": "color",
        "value": "#18181b",
        "defaultValue": "#18181b"
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "wellColor",
        "label": "Well Color",
        "type": "color",
        "value": "#27272a",
        "defaultValue": "#27272a"
      },
      {
        "key": "bandColor",
        "label": "Band Color",
        "type": "color",
        "value": "#52525b",
        "defaultValue": "#52525b"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 56,
        "defaultValue": 56,
        "min": 0,
        "max": 140,
        "step": 1
      },
      {
        "key": "strokeWidth",
        "label": "Stroke Width",
        "type": "number",
        "value": 3,
        "defaultValue": 3,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "armAt",
        "label": "Arm At",
        "type": "number",
        "value": 48,
        "defaultValue": 48,
        "min": 0,
        "max": 144,
        "step": 1
      },
      {
        "key": "maxPull",
        "label": "Max Pull",
        "type": "number",
        "value": 160,
        "defaultValue": 160,
        "min": 0,
        "max": 480,
        "step": 1
      },
      {
        "key": "launchSpeed",
        "label": "Launch Speed",
        "type": "number",
        "value": 2600,
        "defaultValue": 2600,
        "min": 0,
        "max": 7800,
        "step": 10,
        "unit": "ms"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-swipetoast",
    "name": "SwipeToast",
    "title": "Swipe Toast",
    "slug": "swipetoast",
    "description": "Toast that swipes down to dismiss and burns a thin fuse for its remaining time.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "toast",
      "notification",
      "swipe",
      "drag",
      "timer",
      "undo"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/swipe-toast",
    "customProps": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "value": "File archived",
        "defaultValue": "File archived"
      },
      {
        "key": "open",
        "label": "Open",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#1c1c1e",
        "defaultValue": "#1c1c1e"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "fuseColor",
        "label": "Fuse Color",
        "type": "color",
        "value": "#f5a524",
        "defaultValue": "#f5a524"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 356,
        "defaultValue": 356,
        "min": 0,
        "max": 890,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "slideMs",
        "label": "Slide Ms",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 1200,
        "step": 1
      },
      {
        "key": "settleBounce",
        "label": "Settle Bounce",
        "type": "number",
        "value": 0.2,
        "defaultValue": 0.2,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "swipeDistance",
        "label": "Swipe Distance",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 100,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-promptbar",
    "name": "PromptBar",
    "title": "Prompt Bar",
    "slug": "promptbar",
    "description": "Chat composer with @ sources, / commands, a model picker, dictation and attachments.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion",
      "glsl"
    ],
    "tags": [
      "composer",
      "prompt",
      "chat",
      "ai",
      "input",
      "send",
      "stop",
      "menu"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/prompt-bar",
    "customProps": [
      {
        "key": "busy",
        "label": "Busy",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "sparkBoost",
        "label": "Spark Boost",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "maxRows",
        "label": "Max Rows",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "morphDuration",
        "label": "Morph Duration",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "squash",
        "label": "Squash",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "pressScale",
        "label": "Press Scale",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-sloshgauge",
    "name": "SloshGauge",
    "title": "Slosh Gauge",
    "slug": "sloshgauge",
    "description": "A vertical level meter with a calibrated scale and a liquid surface that settles as you drag.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "gauge",
      "meter",
      "progress",
      "liquid",
      "spring",
      "physics",
      "slider",
      "shader"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/slosh-gauge",
    "customProps": [
      {
        "key": "defaultValue",
        "label": "Default Value",
        "type": "number",
        "value": 60,
        "defaultValue": 60,
        "min": 0,
        "max": 180,
        "step": 1
      },
      {
        "key": "interactive",
        "label": "Interactive",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "showValue",
        "label": "Show Value",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "disabled",
        "label": "Disabled",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "liquidColor",
        "label": "Liquid Color",
        "type": "color",
        "value": "#566d89",
        "defaultValue": "#566d89"
      },
      {
        "key": "glassColor",
        "label": "Glass Color",
        "type": "color",
        "value": "#1d1d20",
        "defaultValue": "#1d1d20"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 112,
        "defaultValue": 112,
        "min": 0,
        "max": 280,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 220,
        "defaultValue": 220,
        "min": 0,
        "max": 550,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 24,
        "defaultValue": 24,
        "min": 0,
        "max": 60,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "ticks",
        "label": "Ticks",
        "type": "number",
        "value": 5,
        "defaultValue": 5,
        "min": 0,
        "max": 15,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-voicepill",
    "name": "VoicePill",
    "title": "Voice Pill",
    "slug": "voicepill",
    "description": "Mic button that swells into a capsule of live equalizer bars and a timer while recording.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "mic",
      "voice",
      "dictation",
      "equalizer",
      "press",
      "ai"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/voice-pill",
    "customProps": [
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#fafafa",
        "defaultValue": "#fafafa"
      },
      {
        "key": "iconColor",
        "label": "Icon Color",
        "type": "color",
        "value": "#d4d4d8",
        "defaultValue": "#d4d4d8"
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#1c1c1e",
        "defaultValue": "#1c1c1e"
      },
      {
        "key": "size",
        "label": "Size",
        "type": "number",
        "value": 28,
        "defaultValue": 28,
        "min": 0,
        "max": 70,
        "step": 1
      },
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "value": "pill",
        "defaultValue": "pill",
        "options": [
          "pill",
          "rounded"
        ]
      },
      {
        "key": "reach",
        "label": "Reach",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 24,
        "step": 1
      },
      {
        "key": "showTime",
        "label": "Show Time",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "waveform",
        "label": "Waveform",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "slideToCancel",
        "label": "Slide To Cancel",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "cancelDistance",
        "label": "Cancel Distance",
        "type": "number",
        "value": 64,
        "defaultValue": 64,
        "min": 0,
        "max": 160,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-thoughtline",
    "name": "ThoughtLine",
    "title": "Thought Line",
    "slug": "thoughtline",
    "description": "Reasoning trace header with a live clock that folds its steps into one line when done.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ai",
      "agent",
      "status",
      "reasoning",
      "timer",
      "text",
      "trace"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion, @hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/thought-line",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Thinking…",
        "defaultValue": "Thinking…"
      },
      {
        "key": "doneLabel",
        "label": "Done Label",
        "type": "text",
        "value": "Thought Line",
        "defaultValue": "Thought Line"
      },
      {
        "key": "glyph",
        "label": "Glyph",
        "type": "select",
        "value": "sparkle",
        "defaultValue": "sparkle",
        "options": [
          "sparkle",
          "dot",
          "none"
        ]
      },
      {
        "key": "collapsible",
        "label": "Collapsible",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "collapseOnSettle",
        "label": "Collapse On Settle",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "fontSize",
        "label": "Font Size",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "breathPeriod",
        "label": "Breath Period",
        "type": "number",
        "value": 1.6,
        "defaultValue": 1.6,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "breathDepth",
        "label": "Breath Depth",
        "type": "number",
        "value": 0.45,
        "defaultValue": 0.45,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "shimmer",
        "label": "Shimmer",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "shimmerDuration",
        "label": "Shimmer Duration",
        "type": "number",
        "value": 1.8,
        "defaultValue": 1.8,
        "min": 0,
        "max": 5.4,
        "step": 0.05
      }
    ],
    "demoHints": [
      "text"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-refineframe",
    "name": "RefineFrame",
    "title": "Refine Frame",
    "slug": "refineframe",
    "description": "Media frame that steps an image through generation stages without any layout shift.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "ai",
      "image",
      "generation",
      "loading",
      "progressive",
      "media",
      "status"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/refine-frame",
    "customProps": [
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "value": "generating",
        "defaultValue": "generating",
        "options": [
          "queued",
          "generating",
          "refining",
          "complete",
          "error"
        ]
      },
      {
        "key": "aspectRatio",
        "label": "Aspect Ratio",
        "type": "text",
        "value": "4 / 3",
        "defaultValue": "4 / 3"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "background",
        "label": "Background",
        "type": "color",
        "value": "#1c1c1e",
        "defaultValue": "#1c1c1e"
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "stageDuration",
        "label": "Stage Duration",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "sweep",
        "label": "Sweep",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "showStatus",
        "label": "Show Status",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "hideAfter",
        "label": "Hide After",
        "type": "number",
        "value": 1200,
        "defaultValue": 1200,
        "min": 0,
        "max": 3600,
        "step": 1
      }
    ],
    "demoHints": [
      "wrapperContent"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-folderfloat",
    "name": "FolderFloat",
    "title": "Folder Float",
    "slug": "folderfloat",
    "description": "Folder whose notes spring out into a floating cloud when it opens on hover or press.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "folder",
      "menu",
      "hover",
      "select",
      "float",
      "spring",
      "files"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "matter-js",
    "sourceUrl": "https://reactbits.dev/micro/folder-float",
    "customProps": [
      {
        "key": "label",
        "label": "Label",
        "type": "text",
        "value": "Design feedback",
        "defaultValue": "Design feedback"
      },
      {
        "key": "defaultOpen",
        "label": "Default Open",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "closeOnSelect",
        "label": "Close On Select",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "physics",
        "label": "Physics",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "drift",
        "label": "Drift",
        "type": "number",
        "value": 0.5,
        "defaultValue": 0.5,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "folderColor",
        "label": "Folder Color",
        "type": "color",
        "value": "#303034",
        "defaultValue": "#303034"
      },
      {
        "key": "frontColor",
        "label": "Front Color",
        "type": "color",
        "value": "#414145",
        "defaultValue": "#414145"
      },
      {
        "key": "paperColor",
        "label": "Paper Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "itemColor",
        "label": "Item Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "itemTextColor",
        "label": "Item Text Color",
        "type": "color",
        "value": "#18181b",
        "defaultValue": "#18181b"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-branchedmenu",
    "name": "BranchedMenu",
    "title": "Branched Menu",
    "slug": "branchedmenu",
    "description": "Collapsible menu that branches each section from a trunk and traces a line to your pick.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "menu",
      "navigation",
      "sidebar",
      "tree",
      "collapsible",
      "line",
      "active"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "@hugeicons/react, @hugeicons/core-free-icons",
    "sourceUrl": "https://reactbits.dev/micro/branched-menu",
    "customProps": [
      {
        "key": "defaultOpen",
        "label": "Default Open",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "color",
        "label": "Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "accentColor",
        "label": "Accent Color",
        "type": "color",
        "value": "#f5f5f5",
        "defaultValue": "#f5f5f5"
      },
      {
        "key": "lineColor",
        "label": "Line Color",
        "type": "color",
        "value": "#3f3f46",
        "defaultValue": "#3f3f46"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 240,
        "defaultValue": 240,
        "min": 0,
        "max": 600,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "rowHeight",
        "label": "Row Height",
        "type": "number",
        "value": 36,
        "defaultValue": 36,
        "min": 0,
        "max": 90,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "indent",
        "label": "Indent",
        "type": "number",
        "value": 40,
        "defaultValue": 40,
        "min": 0,
        "max": 120,
        "step": 1
      },
      {
        "key": "trunk",
        "label": "Trunk",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 42,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "lineWidth",
        "label": "Line Width",
        "type": "number",
        "value": 1.5,
        "defaultValue": 1.5,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-flipcard",
    "name": "FlipCard",
    "title": "Flip Card",
    "slug": "flipcard",
    "description": "Two-faced card that flips in 3D on a click, drag or flick and settles on a spring.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "card",
      "flip",
      "3d",
      "tilt",
      "drag",
      "spring",
      "hover",
      "two-sided"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/flip-card",
    "customProps": [
      {
        "key": "defaultFlipped",
        "label": "Default Flipped",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "axis",
        "label": "Axis",
        "type": "select",
        "value": "y",
        "defaultValue": "y",
        "options": [
          "x",
          "y"
        ]
      },
      {
        "key": "flipOnClick",
        "label": "Flip On Click",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "draggable",
        "label": "Draggable",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "dragDistance",
        "label": "Drag Distance",
        "type": "number",
        "value": 0,
        "defaultValue": 0,
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "tilt",
        "label": "Tilt",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "tiltMax",
        "label": "Tilt Max",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": -180,
        "max": 180,
        "step": 1
      },
      {
        "key": "glare",
        "label": "Glare",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "glareOpacity",
        "label": "Glare Opacity",
        "type": "number",
        "value": 0.22,
        "defaultValue": 0.22,
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "hoverScale",
        "label": "Hover Scale",
        "type": "number",
        "value": 1.03,
        "defaultValue": 1.03,
        "min": 0,
        "max": 4,
        "step": 0.05
      }
    ],
    "demoHints": [
      "to"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-tearticket",
    "name": "TearTicket",
    "title": "Tear Ticket",
    "slug": "tearticket",
    "description": "Ticket whose perforated stub tears off by hand, fibre by fibre, and drops away.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "motion"
    ],
    "tags": [
      "ticket",
      "tear",
      "perforation",
      "stub",
      "coupon",
      "pass",
      "drag",
      "parallax"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "motion",
    "sourceUrl": "https://reactbits.dev/micro/tear-ticket",
    "customProps": [
      {
        "key": "scrim",
        "label": "Scrim",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "imageRadius",
        "label": "Image Radius",
        "type": "number",
        "value": 8,
        "defaultValue": 8,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "orientation",
        "label": "Orientation",
        "type": "select",
        "value": "horizontal",
        "defaultValue": "horizontal",
        "options": [
          "horizontal",
          "vertical"
        ]
      },
      {
        "key": "defaultTorn",
        "label": "Default Torn",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 460,
        "defaultValue": 460,
        "min": 0,
        "max": 1150,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 250,
        "defaultValue": 250,
        "min": 0,
        "max": 625,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "stubSize",
        "label": "Stub Size",
        "type": "number",
        "value": 150,
        "defaultValue": 150,
        "min": 0,
        "max": 375,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Radius",
        "type": "number",
        "value": 16,
        "defaultValue": 16,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "holes",
        "label": "Holes",
        "type": "number",
        "value": 12,
        "defaultValue": 12,
        "min": 0,
        "max": 36,
        "step": 1
      },
      {
        "key": "holeSize",
        "label": "Hole Size",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 0,
        "max": 40,
        "step": 1
      }
    ],
    "demoHints": [],
    "category": "Micro"
  },
  {
    "id": "rb-papercrumple",
    "name": "PaperCrumple",
    "title": "Paper Crumple",
    "slug": "papercrumple",
    "description": "An image that crumples into a textured 3D sheet while you hold and drag it.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "three"
    ],
    "tags": [
      "paper",
      "crumple",
      "3d",
      "three",
      "image",
      "drag",
      "hold",
      "fold"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "three",
    "sourceUrl": "https://reactbits.dev/micro/paper-crumple",
    "customProps": [
      {
        "key": "alt",
        "label": "Alt",
        "type": "text",
        "value": "Crumplable image",
        "defaultValue": "Crumplable image"
      },
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 320,
        "defaultValue": 320,
        "min": 0,
        "max": 800,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 400,
        "defaultValue": 400,
        "min": 0,
        "max": 1000,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "sceneHeight",
        "label": "Scene Height",
        "type": "number",
        "value": 560,
        "defaultValue": 560,
        "min": 0,
        "max": 1400,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "imageFit",
        "label": "Image Fit",
        "type": "select",
        "value": "cover",
        "defaultValue": "cover",
        "options": [
          "cover",
          "contain"
        ]
      },
      {
        "key": "releaseBehavior",
        "label": "Release Behavior",
        "type": "select",
        "value": "restore",
        "defaultValue": "restore",
        "options": [
          "stay",
          "restore",
          "creased"
        ]
      },
      {
        "key": "crumpleAmount",
        "label": "Crumple Amount",
        "type": "number",
        "value": 0.85,
        "defaultValue": 0.85,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "crumpleDuration",
        "label": "Crumple Duration",
        "type": "number",
        "value": 0.55,
        "defaultValue": 0.55,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "releaseDuration",
        "label": "Release Duration",
        "type": "number",
        "value": 0.4,
        "defaultValue": 0.4,
        "min": 0,
        "max": 5,
        "step": 0.05
      },
      {
        "key": "foldCount",
        "label": "Fold Count",
        "type": "number",
        "value": 6,
        "defaultValue": 6,
        "min": 1,
        "max": 20,
        "step": 1
      }
    ],
    "demoHints": [
      "src"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-shredder",
    "name": "Shredder",
    "title": "Shredder",
    "slug": "shredder",
    "description": "A list with a paper shredder at the bottom that cuts dragged rows into curling strips.",
    "framework": "react",
    "libraries": [
      "tailwind"
    ],
    "tags": [
      "shredder",
      "delete",
      "drag",
      "list",
      "strips",
      "paper",
      "physics",
      "remove"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "react-dom",
    "sourceUrl": "https://reactbits.dev/micro/shredder",
    "customProps": [
      {
        "key": "width",
        "label": "Width",
        "type": "number",
        "value": 340,
        "defaultValue": 340,
        "min": 0,
        "max": 850,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "height",
        "label": "Height",
        "type": "number",
        "value": 460,
        "defaultValue": 460,
        "min": 0,
        "max": 1150,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "inset",
        "label": "Inset",
        "type": "number",
        "value": 14,
        "defaultValue": 14,
        "min": 0,
        "max": 42,
        "step": 1
      },
      {
        "key": "gap",
        "label": "Gap",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "slitHeight",
        "label": "Slit Height",
        "type": "number",
        "value": 4,
        "defaultValue": 4,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "fallHeight",
        "label": "Fall Height",
        "type": "number",
        "value": 140,
        "defaultValue": 140,
        "min": 0,
        "max": 350,
        "step": 1,
        "unit": "px"
      },
      {
        "key": "feedSpeed",
        "label": "Feed Speed",
        "type": "number",
        "value": 180,
        "defaultValue": 180,
        "min": 0,
        "max": 2000,
        "step": 10,
        "unit": "ms"
      },
      {
        "key": "bite",
        "label": "Bite",
        "type": "number",
        "value": 18,
        "defaultValue": 18,
        "min": 0,
        "max": 54,
        "step": 1
      },
      {
        "key": "autoFeed",
        "label": "Auto Feed",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "stripWidth",
        "label": "Strip Width",
        "type": "number",
        "value": 10,
        "defaultValue": 10,
        "min": 0,
        "max": 40,
        "step": 1,
        "unit": "px"
      }
    ],
    "demoHints": [
      "images",
      "src",
      "renderItem",
      "items",
      "to"
    ],
    "category": "Micro"
  },
  {
    "id": "rb-flyingbutton",
    "name": "FlyingButton",
    "title": "Flying Button",
    "slug": "flyingbutton",
    "description": "Button that fires its thrusters on hover, lifts off on a WebGL smoke plume and lands back in its own cloud.",
    "framework": "react",
    "libraries": [
      "tailwind",
      "glsl"
    ],
    "tags": [
      "button",
      "hover",
      "webgl",
      "smoke",
      "fluid",
      "physics",
      "cursor",
      "flight"
    ],
    "collectionId": "col-interactive-ui",
    "dependencies": "",
    "sourceUrl": "https://reactbits.dev/micro/flying-button",
    "customProps": [
      {
        "key": "size",
        "label": "Size",
        "type": "select",
        "value": "medium",
        "defaultValue": "medium",
        "options": [
          "small",
          "medium",
          "large",
          "extra-large"
        ]
      },
      {
        "key": "altitude",
        "label": "Altitude",
        "type": "number",
        "value": 170,
        "defaultValue": 170,
        "min": 0,
        "max": 510,
        "step": 1
      },
      {
        "key": "hoverTime",
        "label": "Hover Time",
        "type": "number",
        "value": 2.4,
        "defaultValue": 2.4,
        "min": 0,
        "max": 7.2,
        "step": 0.05
      },
      {
        "key": "jets",
        "label": "Jets",
        "type": "number",
        "value": 2,
        "defaultValue": 2,
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "thrusters",
        "label": "Thrusters",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "carryCursor",
        "label": "Carry Cursor",
        "type": "boolean",
        "value": true,
        "defaultValue": true
      },
      {
        "key": "ramp",
        "label": "Ramp",
        "type": "boolean",
        "value": false,
        "defaultValue": false
      },
      {
        "key": "smoke",
        "label": "Smoke",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "turbulence",
        "label": "Turbulence",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 10,
        "step": 1
      },
      {
        "key": "wobble",
        "label": "Wobble",
        "type": "number",
        "value": 1,
        "defaultValue": 1,
        "min": 0,
        "max": 1,
        "step": 0.05
      }
    ],
    "demoHints": [
      "src",
      "items",
      "to"
    ],
    "category": "Micro"
  }
];
