# Component Gallery — UI Component Vault

Component Gallery is a local-first vault for saving, organizing, live-previewing, searching,
and exporting reusable UI components across React, Three.js, WebGL, GSAP, Tailwind CSS, and Vue.

## Stack

React 19 + Vite 8 + Tailwind 4 + Three.js + GSAP + Express + Vercel Functions + MCP.

## Local development

Prerequisites: Node.js 20+

```bash
npm install
npm run dev
```

`npm run dev` runs `tsx server.ts`, which mounts Vite in middleware mode (unless `NODE_ENV=production`).

## Data storage

The gallery store is backed by GitHub via the Contents API when `GITHUB_TOKEN` is set.
Without a token it falls back to a local file at `.gallery-data/components.json` so local dev works offline.

### Environment variables

| Variable | Default | Description |
|---|---|---|
| `GITHUB_TOKEN` | _(unset)_ | Fine-grained PAT with Contents: Read and write for the data repo. |
| `GALLERY_REPO_OWNER` | `sudo-prog` | Owner of the data repo. |
| `GALLERY_REPO_NAME` | `component-gallery-data` | Data repo name. |
| `GALLERY_REPO_BRANCH` | `main` | Branch to read/write. |
| `GALLERY_DATA_PATH` | `data/gallery.json` | Path inside the data repo. |
| `PORT` | `3000` | Local server port (Express only). |

When `GITHUB_TOKEN` is unset the store falls back to `.gallery-data/components.json`.

## Deploy to Vercel

1. Import the `sudo-prog/component-gallery` repo into Vercel.
2. Set the env vars above (`GITHUB_TOKEN`, `GALLERY_REPO_*`, `GALLERY_DATA_PATH`).
3. Deploy. Vercel builds with `npm run build` and serves `dist/` as a static SPA,
   with `api/` functions handling `/api/gallery`, `/api/mcp`, `/api/mcp/info`, and `/api/health`.

## MCP server

Component Gallery ships an MCP server over HTTP.

- Streamable HTTP (primary): `POST /api/mcp`
- Legacy SSE: `GET /api/mcp/sse` (Express local dev; may 501 on Vercel)
- Info: `GET /api/mcp/info`

Tools:

- `list_components` — List or search saved UI components.
- `get_component` — Get full code and customProps for a component by id or slug.
- `analyze_component` — Analyze raw code via the ReactBits RAG pipeline.
- `upsert_component` — Create or update a component (auto-analyzes raw `code` if provided).
- `customize_component` — Update customProps, tags, previewBg, or code sections.
- `query_reactbits_rag` — Search the 239-component reactbits.dev reference KB.
- `read_project_file` — Read a source file inside `src/`, `server.ts`, or `package.json`.
- `write_project_file` — Write a source file inside `src/` (dev-only on Vercel).

Resources:

- `reactbits://catalog` — All 239 reactbits.dev components.
- `gallery://components` — Saved gallery library JSON.

### Hermes native-MCP config snippet

Register Component Gallery as an HTTP MCP server in Hermes:

```yaml
mcp_servers:
  component-gallery:
    type: http
    url: https://your-deployment.vercel.app/api/mcp
```

## Scripts

- `npm run dev` — `tsx server.ts` (Express + Vite middleware)
- `npm run build` — `vite build`
- `npm run start` — `tsx server.ts` (production node server)
- `npm run typecheck` — `tsc --noEmit`
