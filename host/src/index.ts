// Host application entry point
import { WidgetWrapper } from 'widget-wrapper';

console.log('Host application loaded');

// Prevent tree shaking of WidgetWrapper
console.log('WidgetWrapper loaded:', WidgetWrapper);

type MfeKey = 'all' | 'react-19' | 'react-17' | 'angular-20' | 'angular-18' | 'vanilla';
type MfeDef = { key: Exclude<MfeKey, 'all'>; label: string; manifest: string };

const menuDefs: MfeDef[] = [
    { key: 'react-19', label: 'React 19', manifest: './manifests/mfe-react-19.json' },
    { key: 'react-17', label: 'React 17', manifest: './manifests/mfe-react-17.json' },
    { key: 'angular-20', label: 'Angular 20', manifest: './manifests/mfe-angular-20.json' },
    { key: 'angular-18', label: 'Angular 18', manifest: './manifests/mfe-angular-18.json' },
    { key: 'vanilla', label: 'Vanilla', manifest: './manifests/mfe-vanilla.json' },
];

const menuOrder: MfeKey[] = ['all', ...menuDefs.map(d => d.key)];

function buildMenu(container: HTMLElement, onSelect: (key: MfeKey) => void, current: MfeKey) {
    container.innerHTML = '';
    const mkBtn = (key: MfeKey, label: string) => {
        const btn = document.createElement('button');
        btn.className = 'menu-btn';
        btn.type = 'button';
        btn.textContent = label;
        btn.setAttribute('aria-current', String(current === key));
        btn.addEventListener('click', () => onSelect(key));
        return btn;
    };
    container.appendChild(mkBtn('all', 'All'));
    menuDefs.forEach(d => container.appendChild(mkBtn(d.key, d.label)));
}

function createWrapper(manifestUrl: string): HTMLElement {
    const el = document.createElement('widget-wrapper');
    el.setAttribute('manifest-url', manifestUrl);
    return el;
}

function closeSharedModalIfOpen() {
    try {
        const anyModal = document.querySelector('shared-modal');
        if (anyModal && (anyModal as any).close) (anyModal as any).close();
        // If modal lives within wrapper shadow, rely on wrapper teardown below.
    } catch {}
}

function setSelection(content: HTMLElement, key: MfeKey) {
    closeSharedModalIfOpen();
    // Remove all wrappers first (destructive switching)
    content.querySelectorAll('widget-wrapper').forEach(w => w.remove());

    if (key === 'all') {
        // Recreate all wrappers
        menuDefs.forEach(d => content.appendChild(createWrapper(d.manifest)));
        return;
    }
    const def = menuDefs.find(d => d.key === key);
    if (def) content.appendChild(createWrapper(def.manifest));
}

function getInitialSelection(): MfeKey {
    const h = (location.hash || '').replace('#', '');
    if (menuOrder.includes(h as MfeKey)) return h as MfeKey;
    // Default to a single MFE to minimize unused JS at startup; users can switch to "All" manually.
    return 'react-19';
}

function setHash(key: MfeKey) {
    if (key === 'all') history.replaceState(null, '', location.pathname);
    else location.hash = key;
}

window.addEventListener('DOMContentLoaded', () => {
    const menuEl = document.getElementById('mfe-menu') as HTMLElement | null;
    const contentEl = document.getElementById('mfe-content') as HTMLElement | null;
    if (!menuEl || !contentEl) return;

    let current: MfeKey = getInitialSelection();
        const onSelect = (key: MfeKey) => {
            current = key;
            setHash(key);
            buildMenu(menuEl, onSelect, current); // refresh aria-current while preserving handlers
            setSelection(contentEl, key);
        };
        buildMenu(menuEl, onSelect, current);

    setSelection(contentEl, current);

    window.addEventListener('hashchange', () => {
        const next = getInitialSelection();
        if (next !== current) {
            current = next;
                buildMenu(menuEl, onSelect, current);
            setSelection(contentEl, current);
        }
    });
});
