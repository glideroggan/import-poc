// Keep main entry minimal to avoid extra network fetches.
// Host imports only the wrapper and (optionally) modal APIs.
export { WidgetWrapper, type Manifest } from './widget-wrapper.js';
export { SharedModal, openSharedModal } from './shared-modal.js';
