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

### Milestone 1: Project Setup and Planning
- Define specific versions for React and Angular MFEs (React 19 and 17, Angular 20 and 18)
- Set up monorepo structure:
  - Create folders: `host/`, `mfe-react-19/`, `mfe-react-17/`, `mfe-angular-20/`, `mfe-angular-18/`, `shared-components/`
  - Initialize root `package.json` with npm workspaces: `npm init -y`
  - Add workspaces in package.json: `"workspaces": ["host", "mfe-react-*", "mfe-angular-*", "shared-components"]`
- Configure development environment:
  - Install global tools if needed: `npm install -g @angular/cli` for Angular
  - Set up basic scripts in root package.json for building/serving
- Outline API structure (mock or .NET endpoints for accounts, transactions)
- No formal coding standards needed for this POC; focus on confirming findings
- **Deliverables**: Project skeleton with initialized packages, updated README with setup instructions
- **Commands to run**:
  - `mkdir host mfe-react-19 mfe-react-17 mfe-angular-20 mfe-angular-18 shared-components`
  - `npm init -y` (in root)
  - Edit package.json to add workspaces
  - For host: `cd host && yarn init -y`
  - For each MFE: `cd mfe-react-19 && npm init -y`, etc.

### Milestone 2: Host Application Development ✅ **COMPLETED**
- Implement native web components host in TypeScript
- Set up esbuild configuration (using the provided code as a starting point)
- Create manifest loading mechanism
- Develop a simple document that loads the 4 MFEs without SPA routing initially
- Create a widget wrapper component in shared-components for wrapping each MFE
- Set up DOM structures for each widget
- **Deliverables**: Functional host application capable of loading MFEs with basic DOM setup
- **Status**: Completed - Host serves on port 8001, shared components on 8081 via import maps, manifest system working

### Milestone 3: React MFE Development
- Develop first React MFE with latest version
- Implement account management features
- Develop second React MFE with older version
- Ensure compatibility and isolation
- **Deliverables**: Two functional React MFEs

### Milestone 4: Angular MFE Development
- Develop first Angular MFE with latest version
- Implement account management features
- Develop second Angular MFE with previous version
- Ensure compatibility and isolation
- **Deliverables**: Two functional Angular MFEs

### Milestone 5: Integration and Testing
- Integrate all MFEs with the host application
- Test coexistence of different framework versions
- Perform cross-browser compatibility testing
- Validate manifest loading and configuration
- **Deliverables**: Fully integrated POC, test reports

### Milestone 6: Documentation and Deployment
- Create comprehensive documentation
- Set up deployment pipeline
- Document lessons learned and best practices
- Prepare demo environment
- **Deliverables**: Deployed POC, documentation package

## Assumptions
- Development team has basic knowledge of TypeScript and web components
- Access to necessary development tools and environments
- Frameworks chosen will have stable versions available

## Risks
- Potential conflicts between different framework versions
- Complexity in bundling and loading multiple frameworks
- Browser compatibility issues with native web components

## Success Criteria
- All four MFEs load and function correctly in the host
- No runtime conflicts between different framework versions
- Seamless user experience across MFEs
- Demonstrable framework-specific features working in isolation

## Timeline
- Total estimated duration: 8-12 weeks
- Each milestone: 1-2 weeks depending on complexity

---

*Note: This PRD is a living document and may be updated as the project progresses. Additional details for each milestone can be provided upon request.*

## Future exploration: per-MFE importmaps

Browsers currently apply importmaps at the document level. If we want per-MFE scoping of imports later, possible approaches include:

- Using iframes to host each MFE (each iframe can have its own importmap and fully isolated runtime).
- Generating blob/iframe bootstraps per MFE that include an importmap (advanced, brittle, and requires careful CORS and CSP handling).
- Hybrid approach: bundle frameworks per-MFE and only use importmaps for truly shared host components.

This will be investigated in a later milestone.

