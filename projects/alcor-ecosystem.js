/* Alcor section 06: editorial cards and guided, simulated lens-care process. */
(() => {
    'use strict';
    const byId = id => document.getElementById(id);
    const gateway = byId('ecosystemProducts');
    if (!gateway || !byId('eco-care') || !byId('eco-connect')) return;

    gateway.innerHTML = [
        ['Care', 'Storage and charging, in one considered place.', 'Explore Care', '#eco-care'],
        ['Connect', 'Proximity awareness for the belongings you carry.', 'Explore Connect', '#eco-connect'],
        ['Console', 'Your eyewear and preferences, together in one interface.', 'Explore Console', '#companion']
    ].map(([title, description, action, href]) =>
        '<article class="eco-gateway-card"><h3>' + title + '</h3><p>' + description +
        '</p><a href="' + href + '">' + action + ' <span aria-hidden="true">↗</span></a></article>'
    ).join('');

    const dockPhoto = byId('ecoDockImage');
    const dockViews = byId('ecoDockViews');
    if (dockPhoto && dockViews) {
        const viewButtons = [...dockViews.querySelectorAll('[data-dock-view]')];
        const photos = {
            open: {
                src: 'alcor-ecosystem-assets/care-dock.webp',
                alt: 'Slim midnight-blue Alcor Care Dock with fine bronze trim, open to reveal eyewear resting inside'
            },
            closed: {
                src: 'alcor-ecosystem-assets/care-dock-closed.webp',
                alt: 'Closed slim midnight-blue Alcor Care Dock with a fine bronze seam and discreet status light'
            }
        };
        viewButtons.forEach(button => button.addEventListener('click', () => {
            const view = button.dataset.dockView;
            if (!photos[view]) return;
            dockPhoto.setAttribute('src', photos[view].src);
            dockPhoto.setAttribute('alt', photos[view].alt);
            viewButtons.forEach(other => other.setAttribute('aria-pressed', String(other.dataset.dockView === view)));
        }));
    }

    const trackerRows = Array.from(byId('trackers').querySelectorAll('label')).map(label => {
        const name = label.childNodes[0].textContent.trim();
        const input = label.querySelector('input');
        const output = label.querySelector('output');
        if (!input || !output) return null;
        const title = document.createElement('span');
        title.className = 'eco-tracker-name';
        title.textContent = name;
        const state = document.createElement('span');
        state.className = 'eco-tracker-state';
        input.setAttribute('aria-label', name + ' simulated distance');
        output.setAttribute('for', input.id);
        label.replaceChildren(title, output, input, state);
        return { label, input, state };
    }).filter(Boolean);

    function paintTracking() {
        const threshold = Number(byId('threshold').value);
        let hasAlert = false;
        trackerRows.forEach(({ label, input, state }) => {
            const outside = Number(input.value) > threshold;
            label.dataset.outside = String(outside);
            state.textContent = outside ? 'Outside alert distance' : 'Within alert distance';
            hasAlert ||= outside;
        });
        byId('alerts').dataset.outside = String(hasAlert);
    }
    [byId('threshold'), ...trackerRows.map(row => row.input)].forEach(input =>
        input.addEventListener('input', paintTracking));
    paintTracking();

    const dock = byId('dock');
    function paintDock() {
        dock.dataset.busy = String(dock.lastElementChild.textContent.trim() === 'Charging…');
    }
    new MutationObserver(paintDock).observe(dock, { childList: true, subtree: true, characterData: true });
    paintDock();

    const appContent = byId('appContent');
    function refineAppRows() {
        appContent.querySelectorAll('.appcard:not([data-refined])').forEach(row => {
            const text = row.textContent;
            const divider = text.indexOf(' · ');
            if (divider < 0) return;
            row.dataset.refined = 'true';
            const label = document.createElement('span');
            label.className = 'eco-app-label';
            label.textContent = text.slice(0, divider);
            const value = document.createElement('span');
            value.className = 'eco-app-value';
            value.textContent = text.slice(divider + 3);
            row.replaceChildren(label, value);
        });
    }
    new MutationObserver(refineAppRows).observe(appContent, { childList: true });
    refineAppRows();

    byId('clear').addEventListener('click', () => {
        const status = byId('ecoClearStatus');
        try {
            status.textContent = localStorage.getItem('alcor-config') === null &&
                localStorage.getItem('alcor-theme') === null
                ? 'Saved frame and theme preferences cleared.'
                : 'Saved preferences could not be cleared.';
        } catch {
            status.textContent = 'Local storage is unavailable in this browser.';
        }
    });
})();
