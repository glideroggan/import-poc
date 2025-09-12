# Product Requirements Document (PRD): Micro Frontend Coexistence POC

## Overview
This Proof of Concept (POC) aims to demonstrate the feasibility of running multiple versions of the same frontend framework (React and Angular) simultaneously within a single-page application (SPA). The project will create four micro frontends (MFEs) - two React-based and two Angular-based - to test coexistence and integration capabilities.

## Current status (checklist)
- [x] Native web-components host with importmaps and manifest-driven loader (`widget-wrapper`)
- [x] Shared modal exposed and used by all MFEs (`openSharedModal`)
- [x] Four MFEs implemented and coexisting (React 19, React 17, Angular 20, Angular 18)
- [x] Sidebar for destructive switching with clean teardown and re-init
- [x] React hoisting helper (`hoistReactApp`) adopted by React 19 and 17 MFEs
- [x] Angular hoisting helper (`hoistAngularApp`) adopted by Angular 20 and 18 MFEs
- [x] Neutral import alias `mfe-helpers` for shared helpers; types provided via workspace package
- [x] README docs for React and Angular hoisting and troubleshooting
- [x] Packaging plan (exports map and subpaths) documented
- [x] Subpath importmap entries (e.g., `mfe-helpers/react`, `mfe-helpers/modal`, `mfe-helpers/angular`) wired in host
- [ ] CI smoke tests and demo deployment (planned)

## Objectives
- Validate that different versions of React can coexist on the same page without conflicts.
- Validate that different versions of Angular can coexist on the same page without conflicts.
- Demonstrate seamless integration of MFEs using a native web components host.
- Establish best practices for MFE development with mixed frameworks.
- Test framework-specific features in isolated MFEs.

## Key Features
- **Host Application**: A TypeScript-based SPA using native web components and esbuild for bundling.
- **Micro Frontends**:
  - Two React MFEs with different React versions
  - Two Angular MFEs with different Angular versions
- **Shared Functionality**: All MFEs represent an account management application with:
  - Account listing
  - Transaction viewing
  - Transaction detail display
- **Configuration Management**: Host pulls MFE manifests/configs dynamically
- **Framework-Specific Implementation**: Each MFE uses its framework's best practices and features
- **API Integration**: All MFEs and the host can interact with either a mock API or a real .NET API with mocked data for data retrieval and operations.

## Architecture
- **Host**: Native Web Components (TypeScript) + esbuild (using Yarn for package management)
- **MFEs**: 
  - React: Version 19 (latest) and 17 (previous)
  - Angular: Version 20 (latest) and 18 (previous)
- **Integration**: Manifest-based loading and configuration, using import maps for shared components
- **Shared Components**: Host provides shared web components (including at least a modal) that both the host and MFEs can use, shared via importmaps with esbuild handling code splitting
- **Bundling**: Framework-appropriate bundlers (Webpack is popular and recommended by both React and Angular communities, though Vite is gaining traction for React as a faster alternative)
- **API**: Mock API or .NET backend with mocked data

## Milestones

Current milestone: Milestone 5 — Integration and Testing

### Milestone 1: Project Setup and Planning ✅ COMPLETED
- Defined versions: React 19 & 17, Angular 20 & 18
- Monorepo created with workspaces: `host/`, `shared-components/`, `mfe-react-19/`, `mfe-react-17/`, `mfe-angular-20/`, `mfe-angular-18/`
- Root scripts established for build/serve; basic API shape outlined
- Deliverable: initialized repo and README

### Milestone 2: Host Application Development ✅ COMPLETED
- Native web-components host (TypeScript) using esbuild
- Manifest-based loader via `widget-wrapper`
- Importmap exposing `widget-wrapper` and shared modal
- Deliverable: host running locally and loading MFEs via manifests

### Milestone 3: React MFE Development ✅ COMPLETED
- React 19 MFE implemented with account overview UI and shared modal integration
- React 17 MFE implemented with the same UI and behavior
- Both MFEs bundle their own React/ReactDOM and mount into open Shadow DOM
- Deliverable: two functional React MFEs running side-by-side without conflicts

### Milestone 4: Angular MFE Development ✅ COMPLETED
- Angular 20 MFE implemented as a custom element via @angular/elements (standalone, zoneless), mounted in Shadow DOM, served from `dist/mfe-angular-20/browser` (port 8086). Manifest points to `/main.js`. Clicking "View Details" opens the shared modal using `import('widget-wrapper')` and `openSharedModal`, appending to the wrapper's `shadowRoot` for reliable overlay.
- Angular 18 MFE implemented mirroring Angular 20 (bundled runtime, ESM output without hashing), zoneless change detection, Shadow DOM, dynamic import of shared-components for the modal. Served from `dist/mfe-angular-18/browser` (port 8087).
- Both Angular MFEs coexist alongside React 17 and 19 without conflicts.

### Milestone 5: Integration and Testing ✅ COMPLETED
- Coexistence validated for React 17 + 19 + Angular 20 + Angular 18 on the same page.
- Shared modal usage and Shadow DOM scoping verified across all MFEs; importmap consumption stable.
- Host-side MFE switcher (left sidebar) — destructive switching:
  - Goal: Push coexistence limits by fully cleaning up MFE DOM on switch and re-initializing when selected again. Still SPA—no page reloads.
  - Approach: On selection, remove non-selected `widget-wrapper` elements from the DOM (and close any open shared modal). When an MFE is selected again, recreate a fresh `widget-wrapper` with the same `manifest-url`, letting it re-fetch the manifest and instantiate a new component.
  - Notes:
    - ESM modules remain cached by the browser; this is acceptable—component instances are fresh even if module code is cached.
    - Custom elements are defined once; re-creation uses the existing definition to create new instances.
    - Ensure proper teardown: React MFEs should unmount in `disconnectedCallback`; Angular Elements tear down when removed.
        - We want minimal changes to the MFEs themselves; the host should handle create/destroy cleanly. If needed, we can add plugins during buildtime to help MFEs implement proper cleanup hooks and bootstrap logic.
  - Tasks:
    - Add a sidebar with entries: All, React 19, React 17, Angular 20, Angular 18 (ARIA role="navigation", keyboard friendly).
    - Maintain a host registry mapping menu keys to manifest URLs and element names.
    - Implement switching logic:
      - "All": ensure all four wrappers exist (create if missing).
      - Specific MFE: remove all other wrappers; ensure selected wrapper exists (create if missing).
      - Always close the shared modal on switch.
    - React-specific: verify `disconnectedCallback` unmounts the React root to avoid leaks.
    - Optional: sync selected key in URL hash (e.g., `#angular-20`) and initialize from it on load.
  - Acceptance criteria:
    - Default view shows all four MFEs.
    - Selecting a specific MFE removes others from the DOM; selecting "All" recreates them.
    - No full page reload; each switch yields a fresh instance of the selected MFE; shared modal still works.
    - No console errors or memory leaks after 10 repeated switches among MFEs.

- React hoisting helper introduced:
  - Added a host-owned generic `hoistReactApp` helper in shared-components.
  - MFEs stay plain and call the helper with their own React/ReactDOM; no exports or host-specific code.
  - New neutral import alias `mfe-helpers` added (kept `widget-wrapper` for BC).
  - React 17 and 19 MFEs updated to use the helper; React 17 pins `react-dom@17` explicitly.

### Milestone 6: Angular Hoisting Helper ✅ COMPLETED
- Goal: Provide an Angular equivalent to React hoisting while avoiding bare `@angular/*` imports in non-Angular pages.
- Deliverables:
  - [x] A generic `hoistAngularApp` helper that consumes Angular APIs from the MFE (no bare imports in core).
  - [x] The helper defines an Angular custom element (via `@angular/elements`) within the MFE’s bundle/runtime, mounting to Shadow DOM.
  - [x] Angular 20 and 18 MFEs updated to use the helper; zoneless configs and Shadow DOM preserved.
  - [x] Separate subpath export (e.g., `mfe-helpers/angular`) to isolate Angular helpers at import level.
- Tasks:
  - [x] Create `hoistAngularApp` without importing Angular in shared code.
  - [x] Migrate both Angular MFEs to the helper and validate destructive switching + shared modal.
  - [x] Update host importmap to add the angular subpath.
- Acceptance criteria:
  - [x] Both Angular MFEs load via manifest + element with no bare module errors.
  - [x] Modal works and teardown is clean under repeated switches.

### Milestone 7: Packaging and Documentation ⏭️ PLANNED
- Publish shared-components as an npm package for MFE teams:
  - Package name TBD (e.g., `@your-org/mfe-helpers`).
  - Exports map: core under `.` or `/react`, Angular helper under `/angular`.
  - README snippets for React 17/18/19 and Angular 18/20 usage, plus troubleshooting.
- CI smoke tests and demo deployment.
- Expand documentation, add CI smoke-tests, and prep demo deployment
- Deliverable (target): documented, demoable POC

### Milestone 8: Hardening and DX polish ⏭️ PLANNED
- Reduce boilerplate required in MFEs:
  - Eliminate the need for per-MFE `declare module` shims by publishing a single helpers package with proper types and subpath exports (`@your-org/mfe-helpers`, e.g., `@your-org/mfe-helpers/react`, `@your-org/mfe-helpers/angular`, `@your-org/mfe-helpers/modal`).
  - Provide an optional tiny build plugin (Vite/Angular builder) that auto-adds externals and type resolution so MFE authors don’t manage it.
- Package consolidation and code-splitting:
  - Collapse `shared-components` and `mfe-helpers` into one package with subpath exports and clearly split entry points so Angular MFEs don’t download React helper code and vice versa.
  - Ensure host importmap points subpaths to minimal entry files (`entry-react.js`, `entry-angular.js`, `entry-modal.js`) so only what’s used is fetched.
- Host/runtime hygiene:
  - Keep `widget-wrapper` stable and light; move optional adapters behind subpaths.
  - Add a tiny feature flag to disable host-driven bootstrap paths to reduce accidental extra network fetches.
- Documentation updates:
  - “No-boilerplate MFE” guide showing a new project with zero custom declarations—imports resolve directly via package types and importmap.
  - Troubleshooting note on Angular externals: use `externalDependencies` in `angular.json` so `mfe-helpers/*` stays external and resolved by the host importmap at runtime.

## Assumptions
- Frameworks chosen will have stable versions available

## Risks
## Success Criteria
- All four MFEs load and function correctly in the host
- No runtime conflicts between different framework versions
## Timeline
- Total estimated duration: 8-12 weeks
- Each milestone: 1-2 weeks depending on complexity

---

*Note: This PRD is a living document and may be updated as the project progresses. Additional details for each milestone can be provided upon request.*

## Future exploration: per-MFE importmaps

Browsers currently apply importmaps at the document level. If we want per-MFE scoping of imports later, possible approaches include:

- Generating blob/iframe bootstraps per MFE that include an importmap (advanced and requires careful CORS/CSP handling).
- Hybrid approach: keep frameworks bundled per MFE and only use importmaps for host-shared components.

This will be investigated in a later milestone.

## What's next

- Feature: host MFE switcher (left menu, destructive switching)
  - Implement the sidebar and a small registry of MFEs (key → manifest, element).
  - Implement create/destroy logic for `widget-wrapper`s per selection and close modal on switch.
  - Add basic hash sync (optional) and minimal a11y.
- Cleanups:
  - Remove dev placeholders no longer needed (Angular 18 stub in `host/src/mfes`).
- Testing and reliability:
  - Add a minimal CI smoke script to fetch host and verify all manifest entries resolve (200) and main modules load.
  - Cross-browser manual checks (Chrome, Edge, Firefox) focusing on Shadow DOM styling and modal overlay.
  - Optional: add a simple E2E click test to open the shared modal from each MFE.
- Docs:
  - Document troubleshooting for zoneless Angular and importmaps.
  - Summarize ports and manifests for quick reference.

## Developer guide: Hoisting MFEs via shared-components

This POC provides a host-owned, generic way for MFEs to self-wrap into a Custom Element without exporting any functions or importing host-specific code. MFEs stay “plain” and use a small helper exposed via the importmap.

### Importmap dependency

The host exposes shared-components as `widget-wrapper` in its importmap. MFEs can import helpers from it at build/runtime:

import { hoistReactApp, openSharedModal } from 'widget-wrapper'

Notes:
- Keep `widget-wrapper` external in your bundler (Vite) so the browser importmap resolves it at runtime.
- Each MFE bundles its own framework runtime (React/ReactDOM or Angular). That’s how multiple versions coexist safely.

### React MFEs: one-liner hoist

React 18/19 (using react-dom/client):

// src/main.tsx
import React from 'react'
import App from './App'
import * as ReactDOMClient from 'react-dom/client'
import { hoistReactApp } from 'widget-wrapper'

const cssUrl = new URL('mfe-react-XX.css', import.meta.url).href
hoistReactApp('mfe-react-XX', { React, App, ReactDOMClient }, { cssUrls: cssUrl })

React 17 (using react-dom):

// src/main.tsx
import React from 'react'
import App from './App'
import { render, unmountComponentAtNode } from 'react-dom'
import { hoistReactApp } from 'widget-wrapper'

const cssUrl = new URL('mfe-react-17.css', import.meta.url).href
hoistReactApp('mfe-react-17', { React, App, ReactDOM: { render, unmountComponentAtNode } as any }, { cssUrls: cssUrl })

Guidelines:
- Ensure your MFE `package.json` depends on the exact React/ReactDOM versions you need (e.g., react-dom@17 for React 17 MFEs). Don’t rely on workspace root versions.
- In `vite.config.ts`, mark `external: ['widget-wrapper']` so the helper is loaded from the host importmap at runtime.
- The `cssUrls` option injects link tags into the element’s shadowRoot to scope styles.

### Opening the shared modal from MFEs

MFEs can dynamically import and use the shared modal exposed by shared-components:

const { openSharedModal } = await import('widget-wrapper')
openSharedModal(widgetWrapperElement, { title: 'Details', amount: '$100', description: '...' })

To anchor correctly from inside shadow DOM, traverse up to the nearest `<widget-wrapper>` host before calling `openSharedModal`.

### Manifest contract (unchanged)

Each MFE provides a manifest consumed by the host’s `<widget-wrapper>`:

{
  "entry": "http://localhost:8084/mfe-react-XX.js",
  "element": "mfe-react-XX",
  "version": "XX"
}

The host will append `<mfe-react-XX>` inside the wrapper’s shadow DOM. Your MFE defines that element at module evaluation time via `hoistReactApp`.

### Angular MFEs (plan)

Today: Angular MFEs use `@angular/elements` in their own bundle to define a custom element (keeps versions isolated). We now provide a generic helper similar to React: `hoistAngularApp`.

Angular hoist usage (Angular 18/20):

// src/main.ts
import { createApplication } from '@angular/platform-browser'
import { EnvironmentInjector } from '@angular/core'
import { appConfig } from './app/app.config'
import { defineMfeAngularXX } from './mfe-element'

createApplication(appConfig)
  .then((appRef) => defineMfeAngularXX(appRef.injector as EnvironmentInjector))
  .catch(console.error)

// src/mfe-element.ts
import { createCustomElement } from '@angular/elements'
import { EnvironmentInjector, Component, ViewEncapsulation } from '@angular/core'
import { CommonModule } from '@angular/common'
import { hoistAngularApp } from 'mfe-helpers'

@Component({
  selector: 'mfe-angular-xx',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.ShadowDom,
  template: `...`
})
export class MfeAngularXXComponent {}

export function defineMfeAngularXX(injector: EnvironmentInjector) {
  hoistAngularApp('mfe-angular-xx', { createCustomElement, injector, component: MfeAngularXXComponent })
}

Guidelines:
- Keep Angular runtime fully within each MFE (isolation across versions).
- Use Shadow DOM (ViewEncapsulation.ShadowDom) for styling isolation.
- For Angular 18 zoneless builds, keep polyfills/zone config aligned to avoid NG0908 conflicts.
- Build ESM without output hashing for predictable manifest URLs; serve the browser dist folder.
- Host importmap should not import `@angular/*` in its main shared bundle. We avoid this by having the MFE pass `createCustomElement` and `injector` into `hoistAngularApp`.

Troubleshooting:
- Bare import errors (`@angular/elements`): ensure you import Angular packages only inside the MFE bundle, not in the shared helper module consumed by non-Angular pages.
- Zone conflicts (NG0908): avoid loading multiple zone polyfills; prefer zoneless configs and keep Angular versions’ expectations isolated per MFE.

Why not auto-setup entirely in the adapter?
- The shared bundle can’t import `@angular/elements` (bare specifier) in the main export or it will load in all pages, including non-Angular MFEs.
- Passing Angular APIs (createCustomElement, injector, component) from the MFE keeps versioning and DI strictly in the MFE runtime.
- A future improvement is a build-time plugin to auto-generate this wrapper per MFE (similar to React), requiring no boilerplate in source.

### Packaging plan (npm)

We’ll publish shared-components as an npm package to simplify adoption by MFE teams:
- Package name: `@your-org/mfe-shared` (TBD)
- ESM exports map:
  - `.` → core (`WidgetWrapper`, `openSharedModal`, React helpers)
  - `./react` → React-specific helpers (e.g., `hoistReactApp`) as a dedicated subpath
  - `./angular` → Angular-specific helpers (future: `hoistAngularApp`) as a dedicated subpath
- Guidance: MFEs import from subpaths (e.g., `@your-org/mfe-shared/react`) to keep bundle boundaries clean and avoid accidental framework pulls.

### Troubleshooting

- “No compatible ReactDOM found” in console: Ensure you pass either `ReactDOMClient` (v18+) or `ReactDOM` with `{ render, unmountComponentAtNode }` (v17), and that the correct react-dom version is listed in your MFE’s `dependencies`.
- Bare module resolution errors (`@angular/elements`): Keep Angular helpers out of the main export. Use a separate subpath or keep Angular element creation in the Angular MFE bundle until the `angular` subpath is available.


