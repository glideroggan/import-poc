# AI Agent Rules for Import POC Project

## General Guidelines
- Always ask for clarification on any requirements that are unclear or ambiguous before proceeding with implementation.
- Do not implement new features or move to the next milestone until the current milestone has been reviewed and approved by the user.
- Focus on the POC nature: prioritize quick validation over perfection.
- Confirm findings and outcomes at the end of each milestone.

## Communication
- If something is not specified, ask questions to gather more details.
- Provide updates on progress and any blockers.
- Suggest improvements or alternatives when appropriate, but wait for approval.

## Implementation
- Use best practices for the frameworks involved, but keep it simple for POC.
- Ensure all components can interact with the API as specified.
- Test coexistence thoroughly in each milestone.

- When adding new MFEs, update the root `package.json` `start-all` script to start their http-server entries so the importmap manifests can be resolved during development.
