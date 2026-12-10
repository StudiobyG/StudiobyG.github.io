/* Optional geographic map enhancement. Original Polaris rendering is untouched. */
(() => {
    'use strict';
    const $ = id => document.getElementById(id);
    const fallback = $('map'); if (!fallback) return;
    const wrap = document.createElement('div'); wrap.className = 'regional-map-stack'; fallback.before(wrap); wrap.append(fallback);
    const geoBox = document.createElement('div'); geoBox.id = 'regionalGeographicMap'; geoBox.setAttribute('aria-label', 'Interactive geographic map of matching destinations'); geoBox.inert = true; wrap.append(geoBox);
    const style = document.createElement('style'); style.textContent = `.regional-map-stack{display:grid;grid-template-columns:minmax(0,1fr);position:relative}.regional-map-stack>#map,.regional-map-stack>#regionalGeographicMap{grid-area:1/1;min-width:0}.regional-map-stack>#regionalGeographicMap{visibility:hidden;margin:14px 0 8px;border-radius:12px;overflow:hidden;min-height:0}.regional-map-stack.live>#map{visibility:hidden}.regional-map-stack.live>#regionalGeographicMap{visibility:visible}.regional-map-stack .maplibregl-ctrl button{min-height:0;padding:0}.regional-map-stack .maplibregl-popup-content{color:#142d3d}.regional-map-stack .maplibregl-popup-close-button{min-height:0;padding:0 6px}.regional-map-stack .maplibregl-ctrl-attrib{color:#142d3d}.regional-map-stack .maplibregl-ctrl-attrib a{color:#142d3d}.regional-origin{background:#142d3d;color:#dcc99d;border:2px solid #fffdf7;border-radius:50%;width:38px;height:38px;min-height:38px;padding:0;font-size:23px;line-height:1}.regional-map-stack #regionalGeographicMap:fullscreen{margin:0;border-radius:0}.regional-destination-pin{border:2px solid #fffdf7;border-radius:50%;width:32px;height:32px;min-height:32px;padding:0;line-height:1;font-size:13px;font-weight:700;box-shadow:0 2px 5px #142d3d55;cursor:pointer}.regional-origin{z-index:2}.regional-map-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}.regional-map-tools label{flex:1;min-width:180px}.regional-map-tools select{display:block}.regional-map-tools [hidden]{display:none!important}`; document.head.append(style);
    const tools = document.createElement('div'); tools.className = 'regional-map-tools'; tools.innerHTML = '<button type="button" id="regionalFit" hidden>View all destinations</button><button type="button" id="regionalRetry" hidden>Retry geographic map</button><label>Explore a map destination<select id="regionalDestination"><option value="">Choose a matching destination</option></select></label>'; wrap.after(tools);
    const message = document.createElement('p'); message.className = 'muted'; message.setAttribute('role', 'status'); tools.before(message); const status = m => message.textContent = m;
    const select = $('regionalDestination'); let map, ready = false, originMarker, popup, timeout, previousKey = '', lastNight, scheduled = false, library, css, attempt = 0, generation = 0, retryTimer, loading = false;
    const controls = ['zoomIn', 'zoomOut', 'mapReset'].map(id => $(id)); const original = controls.map(b => b.onclick);
    const getList = () => discoverySearched ? visible(state()) : [];
    const fc = features => ({ type: 'FeatureCollection', features });
    const point = (coordinates, properties) => ({ type: 'Feature', geometry: { type: 'Point', coordinates }, properties });
    const geo = (list, s) => fc(list.map(p => point([p.lon, p.lat], { id: p.id, closed: !!closure(p, s), selected: selected === p.id })));
    const originCoords = s => [s.origin[1], s.origin[0]];
    function routeData(s) { const coords = [originCoords(s), ...plan.map(byId).filter(Boolean).map(p => [p.lon, p.lat]), originCoords(s)]; return fc(plan.length && $('layerRoute').checked ? [{ type: 'Feature', geometry: { type: 'LineString', coordinates: coords }, properties: {} }] : []); }
    function rangeData(s) { if (!$('layerRange').checked) return fc([]); const [lon, lat] = originCoords(s), [speed, overhead] = { drive: [40, 8], walk: [4, 0], cycle: [15, 3], transit: [25, 15], ferry: [22, 30] }[s.transport]; const km = Math.max(0, Math.min(120, (Math.min(reach, s.limit / 2) - overhead) * speed / 60)); if (!km) return fc([]); const ring = Array.from({ length: 65 }, (_, i) => { const a = i * Math.PI / 32; return [lon + km * Math.cos(a) / (111 * Math.cos(lat * Math.PI / 180)), lat + km * Math.sin(a) / 111] }); return fc([{ type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] }, properties: {} }]); }
    const palette = { day: { land: '#f5f2e9', water: '#a4b9c5', park: '#d9e4d5', building: '#e4dfd4', road: '#d3c4aa', minor: '#fffdf7', border: '#a3aaa2', text: '#243d49', halo: '#fffdf7', pin: '#3f6557', cluster: '#3f6557', number: '#ffffff' }, night: { land: '#192e3b', water: '#101f29', park: '#29483f', building: '#263f48', road: '#617680', minor: '#344d5a', border: '#60727a', text: '#e5e9e5', halo: '#192e3b', pin: '#a4c7b5', cluster: '#a4c7b5', number: '#142d3d' } };
    function theme() {
        const night = document.body.classList.contains('dark'), c = palette[night ? 'night' : 'day']; if (!ready) return;
        for (const l of map.getStyle().layers) {
            const id = l.id.toLowerCase(), sl = l['source-layer'] || ''; if (id.startsWith('polaris-')) continue;
            try {
                if (l.type === 'background') map.setPaintProperty(l.id, 'background-color', c.land);
                if (l.type === 'fill') { let color = sl === 'water' || /water|ocean/.test(id) ? c.water : /park|wood|forest|grass|landcover|landuse|nature/.test(id + ' ' + sl) ? c.park : /building/.test(id + ' ' + sl) ? c.building : c.land; map.setPaintProperty(l.id, 'fill-color', color); }
                if (l.type === 'line') { let color = /water/.test(id + ' ' + sl) ? c.water : /boundary|border/.test(id + ' ' + sl) ? c.border : /motorway|trunk|primary|major/.test(id) ? c.road : c.minor; map.setPaintProperty(l.id, 'line-color', color); }
                if (l.type === 'symbol' && l.layout?.['text-field']) { map.setPaintProperty(l.id, 'text-color', c.text); map.setPaintProperty(l.id, 'text-halo-color', c.halo); }
            } catch (e) { console.warn('Style layer skipped', l.id, e.message); }
        }

    }


    // DOM markers avoid dependence on the vector style's custom point layers.
    let destinationMarkers = [];
    function clearMarkers() { destinationMarkers.forEach(m => m.remove()); destinationMarkers = []; }
    function drawMarkers() {
        if (!ready || !map) return;
        clearMarkers();
        const s = state(), list = getList(), groups = [], night = document.body.classList.contains('dark');
        const c = palette[night ? 'night' : 'day'];
        for (const p of list) {
            const xy = map.project([p.lon, p.lat]);
            const g = map.getZoom() < 15 ? groups.find(g => Math.hypot(g.x - xy.x, g.y - xy.y) < 44) : null;
            if (g) g.items.push(p); else groups.push({ x: xy.x, y: xy.y, items: [p] });
        }
        for (const g of groups) {
            const items = g.items, p = items[0], cluster = items.length > 1;
            const el = document.createElement('button'); el.type = 'button'; el.className = 'regional-destination-pin';
            el.style.background = cluster ? c.cluster : closure(p, s) ? '#a45b4e' : selected === p.id ? '#b58a49' : c.pin;
            el.style.color = cluster ? c.number : night ? '#142d3d' : '#fff';
            el.textContent = cluster ? String(items.length) : closure(p, s) ? '×' : selected === p.id ? '◇' : '●';
            el.setAttribute('aria-label', cluster ? items.length + ' destinations; zoom in' : p.name + (closure(p, s) ? '; simulated closure' : ''));
            el.title = cluster ? items.map(p => p.name).join(', ') : p.name;
            const coords = cluster ? [items.reduce((a, p) => a + p.lon, 0) / items.length, items.reduce((a, p) => a + p.lat, 0) / items.length] : [p.lon, p.lat];
            el.addEventListener('click', e => { e.stopPropagation(); if (cluster) { map.easeTo({ center: coords, zoom: Math.min(15, map.getZoom() + 2) }); } else show(p, false); });
            destinationMarkers.push(new maplibregl.Marker({ element: el }).setLngLat(coords).addTo(map));
        }
    }

    function fit(list = getList(), s = state()) { if (!ready) return; const o = originCoords(s), b = new maplibregl.LngLatBounds(o, o); list.forEach(p => b.extend([p.lon, p.lat])); map.fitBounds(b, { padding: 55, maxZoom: 12, duration: 0 }); }
    function updateOrigin(s) { const [lat, lon, name] = s.origin; if (originMarker) { originMarker.setLngLat([lon, lat]); originMarker.getElement().setAttribute('aria-label', name + ' starting point'); originMarker.setPopup(new maplibregl.Popup({ offset: 20 }).setText(name + ' starting point')); return; } const el = document.createElement('button'); el.className = 'regional-origin'; el.type = 'button'; el.textContent = '★'; el.setAttribute('aria-label', name + ' starting point'); originMarker = new maplibregl.Marker({ element: el }).setLngLat([lon, lat]).setPopup(new maplibregl.Popup({ offset: 20 }).setText(name + ' starting point')).addTo(map); }
    function show(p, move) { if (!p) return; if (!ready) { detail(p.id); return; } popup?.remove(); const content = document.createElement('div'); const title = document.createElement('strong'); title.textContent = p.name; const desc = document.createElement('p'); desc.textContent = p.desc; const b = document.createElement('button'); b.type = 'button'; b.textContent = 'View destination details'; b.onclick = () => { popup?.remove(); detail(p.id) }; content.append(title, desc, b); if (move) map.jumpTo({ center: [p.lon, p.lat], zoom: Math.max(map.getZoom(), 15) }); popup = new maplibregl.Popup({ offset: 12 }).setLngLat([p.lon, p.lat]).setDOMContent(content).addTo(map); select.value = p.id; }
    function sync() { const s = state(), list = getList(), key = JSON.stringify([s.origin, list.map(p => p.id).sort()]); const old = select.value; select.replaceChildren(new Option('Choose a matching destination', '')); list.forEach(p => select.add(new Option(p.name, p.id))); if (list.some(p => p.id === old)) select.value = old; if (!ready || !discoverySearched) return; map.resize(); map.getSource('polaris-route').setData(routeData(s)); map.getSource('polaris-range').setData(rangeData(s)); updateOrigin(s); const night = document.body.classList.contains('dark'); if (lastNight !== night) { theme(); lastNight = night; } for (const l of map.getStyle().layers) { if (l.type === 'symbol' && !l.id.startsWith('polaris-') && l.layout?.['text-field']) map.setLayoutProperty(l.id, 'visibility', $('layerLabels').checked ? 'visible' : 'none'); } if (previousKey !== key) { popup?.remove(); fit(list, s); previousKey = key; } drawMarkers(); status('Geographic map · ' + list.length + ' matching sample destinations · Range is an approximate straight-line illustration; itinerary lines are not routes.'); }
    function fail(e) { ++generation; loading = false; clearTimeout(timeout); clearTimeout(retryTimer); ready = false; clearMarkers(); wrap.classList.remove('live'); fallback.inert = false; geoBox.inert = true; controls.forEach((b, i) => b.onclick = original[i]); $('regionalFit').hidden = true; $('regionalRetry').hidden = false; try { map?.remove() } catch { } map = null; originMarker = null; popup = null; previousKey = ''; lastNight = undefined; status('Geographic map unavailable. Showing the original schematic map. ' + (e?.message || '')); console.warn('Polaris geographic map:', e); if (attempt < 3) { status('Geographic map is taking longer than expected. Retrying automatically…'); retryTimer = setTimeout(load, 1500 * attempt); } }
    function schedule() { if (scheduled) return; scheduled = true; queueMicrotask(() => { scheduled = false; try { sync() } catch (e) { fail(e) } }); }
    new MutationObserver(schedule).observe(fallback, { childList: true }); new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ['class'] }); select.onchange = () => show(byId(select.value), true); $('regionalFit').onclick = () => fit(); $('regionalRetry').onclick = () => { clearTimeout(retryTimer); attempt = 0; load(); };
    function start(token) {
        try {
            status('Loading geographic map… Original schematic remains available.'); map = new maplibregl.Map({ container: geoBox, style: 'https://tiles.openfreemap.org/styles/liberty', center: [-122.33, 47.72], zoom: 8.5 }); map.addControl(new maplibregl.FullscreenControl(), 'top-right'); map.on('error', e => { if (!ready) console.warn(e.error) }); map.once('load', () => {
                if (token !== generation) return;
                try {
                    map.addSource('polaris-range', { type: 'geojson', data: rangeData(state()) }); map.addLayer({ id: 'polaris-range-fill', type: 'fill', source: 'polaris-range', paint: { 'fill-color': '#3f6557', 'fill-opacity': 0.09 } }); map.addLayer({ id: 'polaris-range-line', type: 'line', source: 'polaris-range', paint: { 'line-color': '#658e7b', 'line-width': 1.5, 'line-dasharray': [3, 3] } }); map.addSource('polaris-route', { type: 'geojson', data: routeData(state()) }); map.addLayer({ id: 'polaris-route-line', type: 'line', source: 'polaris-route', paint: { 'line-color': '#b58a49', 'line-width': 3, 'line-dasharray': [3, 2] } });
                    map.on('moveend', () => { if (ready) drawMarkers() }); map.on('resize', () => { if (ready) drawMarkers() }); ready = true; sync(); clearTimeout(timeout); loading = false; attempt = 0; wrap.classList.add('live'); fallback.inert = true; geoBox.inert = false; map.resize(); controls[0].onclick = () => map.zoomIn(); controls[1].onclick = () => map.zoomOut(); controls[2].onclick = () => fit(); $('regionalFit').hidden = false;
                } catch (e) { fail(e) }
            });
        } catch (e) { fail(e) }
    }
    function load() {
        if (loading || ready) return;
        loading = true; attempt++; const token = ++generation;
        $('regionalRetry').hidden = true;
        status('Loading geographic map… Original schematic remains available.');
        const valid = () => token === generation;
        const reject = e => { if (valid()) fail(e); };
        const resource = (kind, url) => new Promise((resolve, rejectResource) => {
            if (kind === 'script' && window.maplibregl) return resolve();
            if (kind === 'link' && css?.dataset.loaded === 'true') return resolve();
            const el = document.createElement(kind);
            if (kind === 'link') { css?.remove(); css = el; el.rel = 'stylesheet'; el.href = url; }
            else { library?.remove(); library = el; el.src = url; }
            el.onload = () => { el.dataset.loaded = 'true'; resolve(); };
            el.onerror = () => { el.remove(); rejectResource(new Error('Map ' + kind + ' failed to load.')); };
            document.head.append(el);
        });
        timeout = setTimeout(() => reject(new Error('Map resources loading timed out.')), 30000);
        Promise.all([
            resource('link', 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'),
            resource('script', 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js')
        ]).then(() => {
            if (!valid()) return;
            clearTimeout(timeout);
            timeout = setTimeout(() => reject(new Error('Geographic map loading timed out.')), 45000);
            start(token);
        }).catch(reject);
    }
    // Initialize only when the map workspace has a measurable layout.
    function maybeStart() {
        if (!ready && !loading && attempt === 0 && geoBox.getBoundingClientRect().width > 0 && geoBox.getBoundingClientRect().height > 0) load();
        else if (ready && geoBox.getBoundingClientRect().width > 0) schedule();
    }
    new ResizeObserver(maybeStart).observe(geoBox);
    try { sync(); status('Geographic map will load when Explore is visible.'); maybeStart(); } catch (e) { fail(e); }
})();
