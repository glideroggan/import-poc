## Micro Frontend Coexistence POC

This repo demonstrates four MFEs (React 19, React 17, Angular 20, Angular 18) coexisting under a native Web Components host using importmaps and Shadow DOM. A shared modal is provided via a helpers package with strict code-splitting using subpath exports.

### What’s included
- Host `<widget-wrapper>` with manifest-driven loading and destructive switching
- Shared helpers package in `shared-components/` with subpaths:
  - `mfe-helpers/react` → `hoistReactApp`
  - `mfe-helpers/angular` → `hoistAngularApp`
  - `mfe-helpers/modal` → `openSharedModal` (lazy-only)
- Four MFEs proving cross-version React and Angular coexistence
- Plus a framework-less Vanilla MFE showcasing zero-dep custom element

Ports when running Start All:
- shared-components: 8083
- React 19: 8084
- React 17: 8085
- Angular 20: 8086
- Angular 18: 8087
- Vanilla: 8088

## Run locally

Use VS Code Tasks (Terminal > Run Task):
- Build: All (workspaces)
- Dev: Start All (host + http-servers)

Tasks live in `.vscode/tasks.json`. Prefer tasks over ad-hoc commands.

## Shared helpers (publish-ready)

The helpers live in `shared-components/` and are ready to be published as an npm package with subpath exports and types. Highlights:
- ESM outputs built with esbuild to `dist/`
- TypeScript `.d.ts` emitted for each entry (index, react, angular, modal)
- Exports include per-subpath `types` for great TS DX
- Side-effect-free for optimal tree-shaking

See `shared-components/README.md` for install/usage and publish steps.

### Quick start in another app (CDN, no install)

Try the helpers directly from a CDN via importmaps:

```html
<script type="importmap">
{
  "imports": {
    "mfe-helpers": "https://esm.sh/@glideroggan/mfe-helpers@1.0.3",
    "mfe-helpers/react": "https://esm.sh/@glideroggan/mfe-helpers@1.0.3/react",
    "mfe-helpers/angular": "https://esm.sh/@glideroggan/mfe-helpers@1.0.3/angular",
    "mfe-helpers/modal": "https://esm.sh/@glideroggan/mfe-helpers@1.0.3/modal"
  }
}
</script>
<!-- Optional latency hints -->
<link rel="preconnect" href="https://esm.sh" crossorigin="anonymous" />
<link rel="modulepreload" href="https://esm.sh/@glideroggan/mfe-helpers@1.0.3" />
```

Then in your widget:

```ts
import { hoistReactApp } from 'mfe-helpers/react'
// ... mount as shown in shared-components/README.md
```

For npm install consumers:

```sh
npm i @glideroggan/mfe-helpers
```
```ts
import { hoistAngularApp } from '@glideroggan/mfe-helpers/angular'
```

## Importmap wiring

In the host, importmap entries point subpaths to the helpers’ dist files so MFEs download only what they use (React pages won’t fetch Angular helpers and vice versa).

## Notes

- Each MFE bundles its own framework runtime (React/ReactDOM or Angular) to allow multiple versions to coexist.
- The shared modal is strictly lazy and loaded via `import('mfe-helpers/modal')` only when used.
- For best Lighthouse results, default the host to a single MFE (we do `react-19`) and preload the helpers entry so preconnect isn’t flagged as unused.

---

For the original, long-form PRD and milestone notes, see the project history in commits. The repo now prioritizes concise docs for running the demo and publishing the helpers.

## Roadmap / upcoming milestones

1) Publish the helpers as an npm package
- Package: `@glideroggan/mfe-helpers`
- Status: code and types are publish-ready (`shared-components/`)
- How to publish (use VS Code Tasks):
  - Pack: “Pack: shared-components (npm pack)”
  - Publish: “Publish: shared-components (npm)” (requires `npm login`)
- After publish, switch host importmap to the CDN version to “try it with the new package”:

  Example (CDN importmap via esm.sh):

  <script type="importmap">
  {
    "imports": {
  "mfe-helpers/react": "https://esm.sh/@glideroggan/mfe-helpers@x.y.z/react",
  "mfe-helpers/angular": "https://esm.sh/@glideroggan/mfe-helpers@x.y.z/angular",
  "mfe-helpers/modal": "https://esm.sh/@glideroggan/mfe-helpers@x.y.z/modal"
    }
  }
  </script>

  Notes:
  - Keep using subpaths so React-only pages don’t fetch Angular helpers.
  - You can also use unpkg with explicit dist files if preferred.

2) Boilerplate-free MFEs via plugins (later)
- Create a tiny Vite plugin to:
  - Externalize `mfe-helpers/*`
  - Auto-inject TS types resolution (no local path shims)
  - Optional: generate the `hoistReactApp` wrapper from a small config
- Create a lightweight Angular builder option to:
  - Mark `mfe-helpers/*` as external (`externalDependencies`)
  - Ensure ESM, no hashing, Shadow DOM defaults
  - Optional: generate the `hoistAngularApp` wrapper from a small config

3) Additional polish (what more?)
- Better problem matchers in tasks for Angular/Vite to surface errors in Problems panel
- CSP/importmap notes: document headers needed if serving importmaps/CDN in production
- Sample consumer outside the monorepo to prove package onboarding (React and Angular)
- Prepublish check task: build, type-check, and npm pack dry-run

### Try the “real thing” next
- Consume `@glideroggan/mfe-helpers@1.0.3` from an existing React/Angular app.
- Keep using subpaths so only the necessary adapter is fetched.
- If you prefer unpkg/jsDelivr, map importpaths directly to `dist/entry-*.js`.


