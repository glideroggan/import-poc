# Product Requirements Document (PRD): Micro Frontend Coexistence POC

## Overview
This Proof of Concept (POC) aims to demonstrate the feasibility of running multiple versions of the same frontend framework (React and Angular) simultaneously within a single-page application (SPA). The project will create four micro frontends (MFEs) - two React-based and two Angular-based - to test coexistence and integration capabilities.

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

### Milestone 5: Integration and Testing 🔄 IN PROGRESS
- Coexistence validated for React 17 + 19 + Angular 20 + Angular 18 on the same page.
- Shared modal usage and Shadow DOM scoping verified across all MFEs; importmap consumption stable.
- Next: expand test surface (cross-browser, basic CI smoke checks) and document operational guidance.
- Deliverable (target): integrated, tested POC with lightweight CI and documentation.

### Milestone 6: Documentation and Deployment ⏭️ PLANNED
- Expand documentation, add CI smoke-tests, and prep demo deployment
- Deliverable (target): documented, demoable POC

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

- Using iframes to host each MFE (each iframe can have its own importmap and fully isolated runtime).
- Generating blob/iframe bootstraps per MFE that include an importmap (advanced and requires careful CORS/CSP handling).
- Hybrid approach: keep frameworks bundled per MFE and only use importmaps for host-shared components.

This will be investigated in a later milestone.

## What's next

- Cleanups:
  - Remove dev placeholders no longer needed (Angular 18 stub in `host/src/mfes`).
- Testing and reliability:
  - Add a minimal CI smoke script to fetch host and verify all manifest entries resolve (200) and main modules load.
  - Cross-browser manual checks (Chrome, Edge, Firefox) focusing on Shadow DOM styling and modal overlay.
  - Optional: add a simple E2E click test to open the shared modal from each MFE.
- Docs:
  - Document troubleshooting for zoneless Angular and importmaps.
  - Summarize ports and manifests for quick reference.


