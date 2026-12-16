# Security Specification — Component Gallery

## Data invariants (GitHub-backed store)

1. **Single-writer serialisation.** All writes to the GitHub-backed store are serialised
   through an in-process promise chain (`writeChain` in `src/server/githubStore.ts`) so
   concurrent PUTs cannot clobber each other.
2. **SHA-guarded updates.** Every write first GETs the current blob to obtain its `sha`,
   then PUTs with that `sha`. GitHub rejects stale-sha writes, preventing lost updates.
3. **Branch pinning.** Reads and writes are pinned to `GALLERY_REPO_BRANCH` (default `main`)
   and the configured `GALLERY_DATA_PATH` (default `data/gallery.json`), never user-supplied.
4. **Token confinement.** `GITHUB_TOKEN` is read only server-side (`src/server/githubStore.ts`).
   It is never sent to the browser, never logged, and never echoed in error messages.
   Error messages include only the GitHub `message` field, not request headers.
5. **Local fallback.** When `GITHUB_TOKEN` is unset the store falls back to the local file
   `.gallery-data/components.json`, preserving the same JSON shape.

## MCP tool surface as the write surface

The MCP server (`POST /api/mcp`, plus legacy SSE `GET /api/mcp/sse` in local Express dev)
is the write surface. Tools:

- `list_components`, `get_component` — read-only gallery queries.
- `analyze_component`, `query_reactbits_rag` — read-only analysis / RAG.
- `upsert_component`, `customize_component` — gallery writes (persisted via the GitHub store).
- `read_project_file`, `write_project_file` — local checkout file access (see below).

## Path traversal and sensitive-file guards

`read_project_file` / `write_project_file` (`src/server/mcpTools.ts`):

- Resolve the requested path against the project root and normalise it.
- `write_project_file`: writes are restricted to files inside `src/`; anything outside is rejected.
- `read_project_file`: reads are restricted to `src/`, `server.ts`, and `package.json`.
- Basenames starting with `.env` or matching `secret|key` are denied.
- Null bytes in the path are rejected.

On Vercel the filesystem is ephemeral, so those two tools operate on the running instance's
checkout and are therefore **dev-only** in practice. The gallery store itself does not depend
on the local FS when `GITHUB_TOKEN` is set.

## Component size limits

`BLUEPRINT_LIMITS` (`src/lib/limits.ts`) bounds every persisted field:

- `TITLE_MAX` 120, `SLUG_MAX` 120, `COLLECTION_NAME_MAX` 80, `COLLECTION_SLUG_MAX` 80,
  `COLLECTION_DESC_MAX` 240, `DESC_MAX` 500.
- `MARKUP_MAX` 50000, `CSS_MAX` 30000, `SCRIPT_MAX` 50000, `DEPS_MAX` 1000,
  `SOURCE_URL_MAX` 500.
- `CUSTOM_PROPS_MAX` 20, `ARRAY_MAX` 10, `TAG_MAX_LEN` 48.
- ID/slug regexes: `ID_REGEX` `^[a-zA-Z0-9_-]+$`, `SLUG_REGEX` `^[a-z0-9-]+$`.

String lists are sanitised via `sanitizeStringList` (trim, slice to `TAG_MAX_LEN`, cap at `ARRAY_MAX`).

## Ownership

New client-created components use `ownerId: 'gallery'` (no auth user). The `ownerId` field
is retained for shape compatibility with seed data and the server store.
