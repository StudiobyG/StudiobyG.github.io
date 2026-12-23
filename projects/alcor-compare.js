'use strict';
/* Alcor's Compare workspace. All illustrations are original concept photography or Studio simulations. */
(() => {
    function initializeCompare() {
        const root = document.getElementById('compare'); if (!root) return;
        const byId = id => root.querySelector('#' + id);
        const initStatus = byId('ac-init-status');
        try {
            if (!initStatus || !byId('ac-gallery') || !byId('ac-compare-saved')) throw Error('Compare files are out of sync. Install the matching alcor.html and alcor-compare.js.');

            const specs = {
                'Slim Oval': ['Soft minimalism.', 'Slim, gently curved rims frame the eyes without adding much height.', 'slim oval', 'Espresso', 'Deep earthy brown', 'Understated everyday or work styling', 'oval'],
                'Soft Square': ['Effortless refinement.', 'Rounded square corners combine a structured outline with a softened silhouette.', 'soft square', 'Champagne', 'Light warm neutral', 'Everyday and polished professional styling', 'soft'],
                'Slim Rectangle': ['Quiet structure.', 'A narrow, horizontal silhouette introduces crisp definition around the eye line.', 'slim rectangle', 'Noir', 'Deep near-black contrast', 'Minimal, structured everyday and work styling', 'angular'],
                'Sculpted Cat Eye': ['Graceful expression.', 'The upswept outer corners introduce a visually lifted line and distinctive character.', 'upswept cat-eye', 'Tortoiseshell', 'Warm patterned brown', 'Expressive everyday and occasion styling', 'cat'],
                'Geometric Titanium': ['Refined definition.', 'Fine metallic lines and an angular silhouette create a more understated expression that keeps natural features visible.', 'delicate geometric', 'Brushed Gold', 'Muted warm metallic', 'Minimal, contemporary and professional styling', 'geo'],
                'Oversized Soft Square': ['Expressive presence.', 'A generous lens area and softened corners make the frame a visible part of the overall look.', 'oversized soft square', 'Smoked Taupe', 'Muted smoky neutral', 'Statement and expressive everyday styling', 'oversized'],
                'Architectural Rimless': ['Almost weightless expression.', 'An unobtrusive rimless design lets the eyes and contours remain the focus.', 'rimless', 'Titanium', 'Cool understated metallic', 'Minimal, subtle and professional styling', 'rimless'],
                'Modern Aviator': ['Contemporary classic.', 'A fine metallic silhouette with a defined bridge adds structure without dense rims.', 'modern aviator', 'Brushed Gold', 'Muted warm metallic', 'Classic and contemporary everyday styling', 'aviator'],
                'Contemporary Panto': ['Artful warmth.', 'Curved rims and a sculpted outline introduce expressive softness and visible color.', 'rounded panto', 'Golden Honey', 'Warm honey-brown', 'Creative and everyday styling', 'panto'],
                'Crown Panto': ['Quiet elegance.', 'A softly rounded silhouette with a distinctive sculpted brow. A more expressive way to bring warmth and attention to the eyes.', 'rounded panto with sculpted brow', 'Olive', 'Earthy olive', 'Artistic, approachable and timeless everyday styling', 'panto'],
                'Terrain': ['Considered exploration.', 'A defined sunglass silhouette and tinted lens concept create an outdoor-oriented visual character.', 'soft square sunglass', 'Golden Honey / Forest Green', 'Earthy honey-brown and forest green', 'Everyday outdoor concept', 'terrain'],
                'Aero': ['Streamlined motion.', 'A low-profile sports silhouette draws attention to its sculpted lines and lens reflections.', 'streamlined sport', 'Cobalt / Electric Blue', 'Cool vivid blue', 'Running and cycling concept', 'aero'],
                'Velocity': ['Dynamic expression.', 'A broad, sculpted shield creates a bold continuous visual line across the upper face.', 'wraparound shield', 'Noir / Sunset Gold', 'Deep base with warm mirrored accents', 'High-intensity sports concept', 'shield'],
                'Alpine': ['Purposeful coverage.', 'The generous goggle silhouette and prominent mirrored lens create a bold upper-face visual focus.', 'wide snow goggle', 'Noir / Alpine Mirror', 'Dark base and reflective lens', 'Snowboarding and skiing concept', 'goggle'],
                'Aqua': ['Focused movement.', 'Compact paired goggle lenses define the eye area with an athletic, low-profile appearance.', 'compact swim goggle', 'Noir / Ocean Teal', 'Deep base with cool reflective accents', 'Swimming concept', 'swim']
            };
            // Known approved catalog paths, independent of the initialization of Discover or Studio.
            const frameMetadata = [{ "name": "Slim Oval", "src": "alcor-products/frame-1.webp", "finish": "#49332b", "material": "Acetate", "lens": null }, { "name": "Soft Square", "src": "alcor-products/frame-2.webp", "finish": "#dfccb3", "material": "Acetate", "lens": null }, { "name": "Slim Rectangle", "src": "alcor-products/frame-3.webp", "finish": "#242424", "material": "Acetate", "lens": null }, { "name": "Sculpted Cat Eye", "src": "alcor-products/frame-4.webp", "finish": "#80502e", "material": "Acetate", "lens": null }, { "name": "Geometric Titanium", "src": "alcor-products/frame-5.webp", "finish": "#bca27a", "material": "Titanium", "lens": null }, { "name": "Oversized Soft Square", "src": "alcor-products/frame-6.webp", "finish": "#77716c", "material": "Acetate", "lens": null }, { "name": "Architectural Rimless", "src": "alcor-products/frame-7.webp", "finish": "#a8bac9", "material": "Titanium", "lens": null }, { "name": "Modern Aviator", "src": "alcor-products/frame-8.webp", "finish": "#bca27a", "material": "Titanium", "lens": null }, { "name": "Contemporary Panto", "src": "alcor-products/frame-9.webp", "finish": "#b7854d", "material": "Acetate", "lens": null }, { "name": "Crown Panto", "src": "alcor-products/frame-10.webp", "finish": "#747b50", "material": "Acetate", "lens": null }, { "name": "Terrain", "src": "alcor-products/performance-terrain.webp", "finish": "#80502e", "material": "Acetate", "lens": "Tinted" }, { "name": "Aero", "src": "alcor-products/performance-aero.webp", "finish": "#24558a", "material": "Mixed material", "lens": "Tinted" }, { "name": "Velocity", "src": "alcor-products/performance-velocity.webp", "finish": "#242424", "material": "Mixed material", "lens": "Tinted" }, { "name": "Alpine", "src": "alcor-products/performance-alpine.webp", "finish": "#242424", "material": "Mixed material", "lens": "Tinted" }, { "name": "Aqua", "src": "alcor-products/performance-aqua.webp", "finish": "#242424", "material": "Mixed material", "lens": "Tinted" }];
            const collectionsButtons = [...document.querySelectorAll('.frame-select')].filter(b => b.closest('.frame-card'));
            const catalog = frameMetadata.map(c => {
                const name = c.name, s = specs[name], src = c.src, button = collectionsButtons.find(b => b.dataset.frame === name) || null;
                return Object.freeze({ name, src, fileKey: src.split('/').pop().replace(/\.webp$/, ''), color: c.finish, material: c.material, lens: c.lens || 'Clear', character: s[0], desc: s[1], silhouette: s[2], colorName: s[3], colorMeaning: s[4], lifestyle: s[5], kind: s[6], button });
            });
            const map = new Map(catalog.map(c => [c.name, c]));
            const features = ['Eyes', 'Cheekbones', 'Jawline', 'Facial contours', 'Natural coloring', 'Eyebrows', 'Smile'];
            const featureCopy = {
                oval: ['Soft curves outline the eye area without adding much vertical emphasis.', 'The slim lower rim can keep attention above the cheeks.', 'Rounded lines may contrast gently with a distinct jawline.', 'A low, rounded silhouette offers a restrained outline.', 'The narrow rims offer a subtle point of color rather than a large block.', 'The low frame profile may leave more of the brow visible, depending on placement.', 'A slim upper-face frame allows the lower face to remain relatively unobstructed.'],
                soft: ['The squared outline defines the eyes, while rounded corners soften the effect.', 'Soft lower corners can create a gentle visual transition toward the cheek contours.', 'A softly structured outline can echo or contrast the jaw depending on its shape.', 'The combination of curves and straight sides introduces balanced structure.', 'Color adds definition along the rims; a lighter shade tends to feel softer.', 'The defined upper rim can introduce a little more emphasis near the brows.', 'Soft corners can complement a relaxed expression without directing all attention toward the frames.'],
                angular: ['The horizontal, rectilinear rim creates a defined eye line.', 'The straight lower edge can introduce a contrast with curved cheek contours.', 'Angular lines can echo a defined jaw or contrast with softer features.', 'A narrow rectangular outline reinforces linear structure.', 'A strong color contrast can give the eyes a more prominent visual border.', 'The straight upper rim may draw attention to the browline.', 'A slim silhouette leaves the lower face visually open.'],
                cat: ['Upswept outer corners guide the eye toward the outer eye area.', 'The upward line can draw attention toward the upper cheekbones and temples.', 'The upward line emphasizes the upper face rather than the jaw.', 'Lifted corners create a directional, expressive silhouette.', 'A visible acetate rim makes chosen color part of the overall expression.', 'Upswept edges may echo the direction of the brows.', 'The lifted silhouette may complement an expressive look without physically altering the smile.'],
                geo: ['Thin titanium rims keep the eyes visible, with angular edges offering a precise outline.', 'Delicate geometric lines introduce definition without covering much of the surrounding facial area.', 'Angular lines may echo a defined jaw or contrast with curved contours.', 'Geometric edges add subtle structure while keeping natural contours visible.', 'A fine metallic rim introduces a small, restrained area of color.', 'The upper angular line can emphasize the brow shape while leaving it relatively visible.', 'Fine rims keep the lower face visually unobstructed.'],
                oversized: ['Larger lenses create a conspicuous frame around the eyes.', 'The larger lower edge may sit near the cheekbones and draw attention there; placement varies.', 'The generous upper-face frame can create a stronger contrast with the lower face.', 'A broad, softly squared silhouette adds visual presence.', 'The larger rim area makes color and translucency more prominent.', 'A tall frame may emphasize or partially cover the brow, depending on placement.', 'A prominent upper-face silhouette can create contrast with the open lower face.'],
                rimless: ['Minimal rims leave the eye area and expressions relatively unobstructed.', 'A restrained lens outline leaves surrounding cheek contours visible.', 'Minimal visible structure lets natural jaw contours remain the focus.', 'Without substantial rims, the natural facial outline remains more prominent.', 'Small metal accents allow natural coloring to remain prominent.', 'A minimal top edge keeps much of the browline visible, depending on fit.', 'An unobtrusive silhouette lets the smile and other expressions remain the focus.'],
                aviator: ['Fine metal and a defined bridge add a recognizable outline without heavy rims.', 'The lens shape can draw attention toward the outer cheek contours.', 'A classic structured outline can provide contrast with a soft jawline.', 'A defined bridge and tapered silhouette create subtle visual structure.', 'The metallic frame introduces warmth or coolness without a substantial rim.', 'The bridge and upper rim can draw attention toward the browline.', 'A delicate outline allows the lower face to remain visible.'],
                panto: ['The rounded rims create a distinctive outline around the eyes; the brow introduces subtle definition.', 'Rounded lower rims can create a gentler transition toward the cheek contours.', 'Curved proportions may offer a gentle contrast with an angular jawline.', 'The round silhouette and visible rims create a soft, expressive outline.', 'Color depth and translucency make this acetate concept a noticeable element of your look.', 'A sculpted brow can echo or gently contrast the wearer’s own browline.', 'The rounded silhouette can complement a gentle expression while leaving the smile visible.'],
                terrain: ['Tinted lenses may obscure some eye detail; the structured rims emphasize the eye area.', 'The soft-squared lower rims offer structure near the cheek contours.', 'Defined lines can echo or contrast lower-face contours.', 'The sunglass silhouette introduces visible outdoor-oriented structure.', 'Lens tint and rim color create contrast with surrounding skin and hair.', 'The upper rim defines the brow area; lenses may obscure eye detail.', 'The lower face remains visible beneath the sunglass silhouette.'],
                aero: ['The sculpted sport lenses frame the eye area, though tinted lenses may obscure the eyes.', 'Sculpted outer edges draw attention toward the temples and upper cheeks.', 'The narrow sport silhouette directs attention toward the upper face.', 'Wrap-like lines create a streamlined, athletic visual expression.', 'Reflective lens color can become the main visual accent.', 'The upper lens line introduces a defined brow-area emphasis.', 'The streamlined upper-face design leaves the mouth visible.'],
                shield: ['A continuous shield emphasizes the upper face rather than exposing the eye detail.', 'The broad lens can overlap the upper cheek area; exact coverage depends on fit.', 'A substantial upper-face silhouette contrasts with the visible lower face.', 'The wraparound lens creates a strong, continuous outline.', 'Mirrored tint is the dominant color accent and can look different with lighting.', 'The continuous shield may obscure brow and eye detail depending on placement.', 'The bold upper-face silhouette contrasts with the visible mouth and chin.'],
                goggle: ['A wide mirrored lens emphasizes the eye region but may obscure the eyes themselves.', 'The goggle shape can cover part of the upper cheeks; visual effect depends on fit.', 'The large upper-face silhouette contrasts with the exposed jaw area.', 'Large goggle coverage creates a pronounced visual outline.', 'Mirrored lens color and strap become prominent styling accents.', 'Brow detail may be obscured by the goggle silhouette.', 'The lower face remains visible below the goggle; helmet and clothing can affect appearance.'],
                swim: ['Small paired goggle lenses frame the eye region, while mirrors may obscure eye detail.', 'The compact lens profile tends to concentrate attention near the eyes rather than across the cheeks.', 'The lower-profile eye-area silhouette leaves much of the jaw visible.', 'A compact goggle outline produces a focused athletic expression.', 'The reflective lens and strap colors create small, concentrated accents.', 'The compact lens profile may leave the browline visible, depending on fit.', 'The compact design leaves the lower face and expression unobstructed.']
            };
            const faceContext = { Oval: 'A range of outlines can be explored with balanced, gently rounded proportions.', Round: 'Compare linear definition with gentle curves; each creates a different expression.', Square: 'Compare curves that contrast with angular contours and lines that echo them.', Heart: 'Compare how visual weight is distributed near the brow, cheeks and narrower chin.', Diamond: 'Compare how the lower rims transition around the cheekbones.', Oblong: 'Compare lens height and width as different expressions of proportion.' };
            const seasonContext = { Spring: 'Explore clear, warm or light tones and intentionally compare stronger contrasts.', Summer: 'Explore soft, cool or muted tones alongside warmer accents if you enjoy them.', Autumn: 'Explore warm, earthy or muted tones and compare deliberately contrasting accents.', Winter: 'Explore cool, deep or clear tones as well as softer contrast if preferred.' };
            const views = [['product', 'Product'], ['front', 'Front'], ['side', 'Side'], ['alternate', 'Alternate'], ['detail', 'Detail']];
            const original = name => ({ type: 'original', name });
            const defaultEntries = () => [original(map.has('Crown Panto') ? 'Crown Panto' : catalog[0].name), original(map.has('Geometric Titanium') ? 'Geometric Titanium' : catalog[1]?.name || catalog[0].name)];
            let selected = defaultEntries(), chosen = new Set(['Eyes', 'Cheekbones']), view = 'product', serial = 0;
            const make = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
            const btn = (label, fn, cls = '') => { const b = make('button', cls, label); b.type = 'button'; b.addEventListener('click', fn); return b; };
            const status = msg => { byId('ac-status').textContent = msg; };
            const cleanHex = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s) ? s.toLowerCase() : null;
            const allowedKeys = ['shape', 'color', 'material', 'lens', 'width', 'finish', 'hardware', 'title', 'lensMaterial', 'lensLook', 'tint', 'lensWidth', 'bridgeWidth', 'templeLength'];
            function cleanCreation(c) { if (!c || typeof c !== 'object' || !map.has(c.shape) || !cleanHex(c.color) || !Number.isFinite(Number(c.width)) || Number(c.width) < 120 || Number(c.width) > 155) return null; return Object.fromEntries(allowedKeys.filter(k => c[k] != null && (typeof c[k] === 'string' || typeof c[k] === 'number')).map(k => [k, k === 'lensLook' && c[k] === 'Warm Amber' ? 'Warm Honey' : typeof c[k] === 'string' ? c[k].slice(0, 80) : c[k]])); }
            function custom(source, c) { const config = cleanCreation(c); return config ? { type: 'creation', name: config.shape, source, config } : null; }
            function cleanEntry(x) { if (!x || !map.has(x.name)) return null; if (x.type === 'original') return original(x.name); if (x.type === 'creation') return custom(x.source === 'saved' ? 'saved' : 'current', x.config); return null; }
            const key = e => e.type === 'original' ? 'original:' + e.name : 'creation:' + JSON.stringify(e.config);
            const title = e => e.type === 'creation' ? (e.config.title || e.name) + (e.config.title && e.config.title !== e.name ? ' · ' + e.name : '') + (e.source === 'saved' ? ' (saved)' : ' (current)') : e.name;
            const color = e => e.config ? cleanHex(e.config.color) : map.get(e.name).color;
            const material = e => e.config?.material || map.get(e.name).material;
            function colorName(e) { const b = map.get(e.name); return e.config && color(e) !== b.color.toLowerCase() ? 'Custom color ' + color(e).toUpperCase() : b.colorName; }
            function colorMeaning(e) { const b = map.get(e.name); return e.config && color(e) !== b.color.toLowerCase() ? colorName(e) + ' · compare its contrast in the photographs' : b.colorMeaning; }
            const favoritesKey = 'alcor-compare-favorites-v1', workspaceKey = 'alcor-compare-workspace-v1';
            function restoreWorkspace() { try { const saved = JSON.parse(localStorage.getItem(workspaceKey) || 'null'); if (!Array.isArray(saved)) return; const valid = saved.map(cleanEntry).filter(Boolean).slice(0, 3); if (valid.length >= 2) selected = valid; } catch { } }
            function saveWorkspace() { try { localStorage.setItem(workspaceKey, JSON.stringify(selected)); } catch { } }
            restoreWorkspace();
            let savedSelection = new Set(), savedLimit = 6, savedRenderVersion = 0;
            function loadFavorites() { try { const stored = JSON.parse(localStorage.getItem(favoritesKey) || '[]'); return Array.isArray(stored) ? stored.map(cleanEntry).filter(Boolean).slice(0, 50) : [] } catch { return [] } }
            let favorites = loadFavorites();
            function saveFavorites() { try { localStorage.setItem(favoritesKey, JSON.stringify(favorites)); return true } catch { return false } }
            function toggleFavorite(entry, button) {
                const id = key(entry), idx = favorites.findIndex(e => key(e) === id); if (idx >= 0) favorites.splice(idx, 1); else { if (favorites.length >= 50) { status('Your favorites are full. Remove an option before adding another.'); return; } favorites.push(entry); }
                const saved = saveFavorites(); renderFavorites(); updateHearts(); status((idx >= 0 ? 'Removed from' : 'Added to') + ' favorites.' + (saved ? ' Saved on this device.' : ' Storage unavailable; retained for this session only.'));
            }
            function updateHearts() { root.querySelectorAll('.ac-fav').forEach((b, i) => { const fav = favorites.some(e => key(e) === key(selected[i])); b.textContent = fav ? '♥' : '♡'; b.setAttribute('aria-pressed', String(fav)); b.setAttribute('aria-label', (fav ? 'Remove ' : 'Favorite ') + title(selected[i]) + (fav ? ' from favorites' : '')); }); }
            function studioSnapshot(source) { try { return custom(source, window.alcorCompareStudio?.[source]?.()); } catch { return null; } }
            function studioLibrary() {
                try {
                    const list = window.alcorCompareStudio?.savedAll?.();
                    if (Array.isArray(list)) return list.map(c => custom('saved', c)).filter(Boolean);
                    const e = studioSnapshot('saved'); return e ? [e] : [];
                } catch { return []; }
            }
            function showCreationPair() {
                const saved = studioSnapshot('saved'), current = studioSnapshot('current'); if (!saved || !current) { status('Save a creation in Studio, then return here to compare it with your current design.'); return; }
                selected = [saved, current]; view = 'product'; renderAll(); status('Saved and current Studio snapshots loaded. Refine your Studio design and select Compare Studio creations again to refresh.');
            }
            function selectFrame(index, value, savedList = []) {
                const entry = value.startsWith('@saved:') ? savedList[Number(value.split(':')[1])] : value === '@saved' ? studioSnapshot('saved') : value === '@current' ? studioSnapshot('current') : map.has(value) ? original(value) : null; if (!entry) { status('That Studio creation is unavailable. Save one in Studio first.'); return false; }
                if (entry.type === 'original' && selected.some((e, i) => i !== index && e.type === 'original' && e.name === entry.name)) { status('This original frame is already in the comparison. Choose another frame or a Studio creation.'); return false }
                selected[index] = entry; renderAll(); byId('ac-frame-select-' + index)?.focus({ preventScroll: true }); status(title(entry) + ' selected.'); return true;
            }
            function renderViews() { root.querySelectorAll('.ac-view').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view))); }
            function photoSource(b) { if (view === 'product') return b.src; return 'alcor-views-hd/' + b.fileKey + '/' + (view === 'alternate' ? 'alternate-three-quarter' : view) + '.webp'; }
            function renderPhoto(entry, stage, token) {
                const b = map.get(entry.name), src = photoSource(b), img = make('img', ''); img.alt = b.name + ' ' + (views.find(v => v[0] === view)?.[1] || view) + ' concept photograph'; img.decoding = 'async';
                const note = make('p', 'ac-image-state'); note.hidden = true; stage.replaceChildren(img, note);
                const active = () => token === serial && stage.isConnected;
                function showNote(text) { if (active()) { note.textContent = text; note.hidden = false; } }
                img.onerror = () => { if (!active()) return; if (img.getAttribute('src') !== b.src) { img.src = b.src; img.alt = b.name + ' original product photograph (fallback)'; showNote('This angle is unavailable. Showing the original product photograph.'); } else { img.removeAttribute('src'); showNote('Photograph unavailable. Check your installed Alcor image files.'); } };
                img.src = src;
                if (entry.type === 'creation') {
                    showNote('Loading selected photograph…');
                    const engine = window.alcorCompareStudio;
                    if (!engine) { showNote('Original frame image; customized rendering unavailable.'); return }
                    Promise.resolve().then(() => engine.preview(entry.config, view)).then(cv => {
                        if (!active()) return; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', b.name + ' ' + (cv.alcorAngleFallback ? 'product photograph' : view + ' photograph')); stage.replaceChildren(cv, note); showNote(cv.alcorAngleFallback ? 'Selected finish’s ' + cv.alcorAngleFallback + ' photo is not installed yet; product photo shown.' : cv.alcorColorFallback ? 'Selected color unavailable; original photograph shown.' : cv.alcorAngleCrop ? 'Close-up from the selected product photograph.' : cv.alcorAlternate?.fallback ? 'Selected alternate unavailable; original concept shown.' : cv.alcorAlternate?.mirrored ? 'Mirrored opposite-side concept.' : 'Alcor photograph.');
                    }).catch(() => showNote('Original photograph shown; customized rendering unavailable.'));
                }
            }
            function makeSelector(entry, index) {
                const sel = make('select'); sel.id = 'ac-frame-select-' + index; sel.setAttribute('aria-label', 'Select frame ' + (index + 1));
                for (const c of catalog) { const opt = new Option(c.name, c.name); opt.disabled = selected.some((e, i) => i !== index && e.type === 'original' && e.name === c.name); sel.add(opt); }
                const savedList = studioLibrary();
                for (let i = 0; i < savedList.length; i++) { const opt = new Option(title(savedList[i]) + ' — ' + colorName(savedList[i]), '@saved:' + i); sel.add(opt); }
                if (!savedList.length) { const empty = new Option('No saved Studio creations yet', '@saved'); empty.disabled = true; sel.add(empty); }
                const current = new Option('Current Studio creation', '@current'); current.disabled = !studioSnapshot('current'); sel.add(current);
                if (entry.type === 'original') sel.value = entry.name; else { const snap = new Option(title(entry), '@snapshot'); sel.add(snap); sel.value = '@snapshot'; }
                sel.addEventListener('change', () => { if (sel.value === '@snapshot') return; if (!selectFrame(index, sel.value, savedList)) sel.value = entry.type === 'original' ? entry.name : '@snapshot'; });
                return sel;
            }
            function renderGallery() {
                const token = ++serial, grid = byId('ac-gallery'); grid.style.setProperty('--ac-count', String(selected.length)); grid.replaceChildren();
                selected.forEach((entry, index) => {
                    const b = map.get(entry.name), card = make('article', 'ac-card'), stage = make('div', 'ac-image'), body = make('div', 'ac-card-body'), top = make('div', 'ac-frame-top'), heading = make('div'), h = make('h4', '', title(entry)), sub = make('div', 'ac-frame-sub'), sw = make('span', 'ac-swatch'); sw.style.backgroundColor = color(entry) || b.color; sw.setAttribute('aria-hidden', 'true'); sub.append(sw, document.createTextNode(colorName(entry) + ' · ' + material(entry))); heading.append(h, sub);
                    const heart = btn('♡', () => toggleFavorite(entry, heart), 'ac-fav'); top.append(heading, heart); body.append(top, make('p', 'ac-character', b.character), make('p', 'ac-description', b.desc));
                    const controls = make('div', 'ac-card-controls'), label = make('label', '', 'Change frame'), sel = makeSelector(entry, index); label.htmlFor = sel.id; label.append(sel); controls.append(label); const actions = make('div', 'ac-actions');
                    if (entry.type === 'original') actions.append(btn('Personalize in Studio ↗', () => { if (b.button) b.button.click(); else { location.hash = 'studio'; status('Open Studio and choose ' + b.name + '.'); } }));
                    if (selected.length > 2) actions.append(btn('Remove from comparison', () => { selected.splice(index, 1); renderAll(); byId('ac-add').focus({ preventScroll: true }); status(title(entry) + ' removed from comparison.'); }));
                    controls.append(actions); body.append(controls); card.append(stage, body); grid.append(card); renderPhoto(entry, stage, token);
                });
                byId('ac-add').disabled = selected.length >= 3; renderViews(); updateHearts();
                byId('ac-view-note').textContent = (view === 'product' ? 'Original approved Alcor product photographs.' : 'Reference-led AI-generated ' + (views.find(v => v[0] === view)?.[1] || view).toLowerCase() + ' photographs; unseen geometry may vary.') + (selected.some(e => e.type === 'creation') ? ' Saved creations use available selected-color photographs. Earlier material, finish, hardware and lens changes are not represented. Dimensions and engravings are not simulated in Compare.' : '');
            }
            function profileValues() { const vals = {}; for (const [id, label] of [['face', 'Proportions'], ['season', 'Palette'], ['style', 'Expression'], ['purpose', 'Lifestyle']]) { const v = document.getElementById(id)?.value; if (v && v !== 'Not sure') vals[id] = { label, value: v }; } return vals; }
            function renderProfile() { const el = byId('ac-profile'), profile = profileValues(); el.replaceChildren(); const values = Object.values(profile); el.hidden = !values.length; if (!values.length) return; el.append(make('strong', '', 'Your Discover preferences')); for (const { label, value } of values) el.append(make('span', '', label + ': ' + value)); const a = make('a', '', 'Edit in Discover'); a.href = '#discover'; el.append(a); }
            function renderHarmony() {
                const grid = byId('ac-harmony'); grid.style.setProperty('--ac-count', String(selected.length)); grid.replaceChildren();
                selected.forEach(entry => {
                    const b = map.get(entry.name), card = make('article', 'ac-harmony-card'); card.append(make('h4', '', title(entry)));
                    const active = features.filter(f => chosen.has(f)); if (!active.length) card.append(make('p', 'ac-muted', 'Select any feature above to explore its relationship to this frame.'));
                    for (const f of active) { const row = make('div', 'ac-feature-row'), copy = featureCopy[b.kind][features.indexOf(f)]; row.append(make('strong', '', f), make('p', '', copy + (f === 'Natural coloring' ? ' ' + colorMeaning(entry) + '.' : ''))); card.append(row) }
                    grid.append(card);
                });
            }
            function rows() {
                const snapshotVal = (e, k, fallback) => e.config?.[k] != null && e.config[k] !== '' ? String(e.config[k]) : fallback;
                const rows = [['Silhouette', e => map.get(e.name).silhouette], ['Color expression', e => colorName(e) + ' · ' + (e.config && color(e) !== map.get(e.name).color.toLowerCase() ? 'custom color' : map.get(e.name).colorMeaning)], ['Material', e => material(e) + ' · ' + (material(e) === 'Acetate' ? 'visible color and depth' : material(e) === 'Titanium' ? 'fine metallic profile' : 'combined material concept')], ['Lens appearance', e => snapshotVal(e, 'lensLook', map.get(e.name).lens + ' lens concept')], ['Finish', e => snapshotVal(e, 'finish', 'Original finish')], ['Hardware', e => snapshotVal(e, 'hardware', 'Original hardware')], ['Intended lifestyle', e => map.get(e.name).lifestyle]];
                if (selected.some(e => e.type === 'creation')) rows.push(['Concept frame width', e => e.config ? e.config.width + ' mm (concept)' : 'Original photo; not measured'], ['Lens material', e => snapshotVal(e, 'lensMaterial', 'Not specified in original concept')]);
                return rows.map(([label, fn]) => ({ label, values: selected.map(fn) }));
            }
            function renderDetails() {
                const el = byId('ac-details'), table = make('table'), head = make('thead'), tr = make('tr'); const th = make('th', '', 'Design element'); th.scope = 'col'; tr.append(th); for (const e of selected) { const h = make('th', '', title(e)); h.scope = 'col'; tr.append(h) } head.append(tr); table.append(head); const body = make('tbody');
                let r = rows(); if (byId('ac-differences').checked) r = r.filter(x => new Set(x.values).size > 1); if (!r.length) { const row = make('tr'), td = make('td', '', 'The listed attributes are the same. Switch frames or compare a different Studio design.'); td.colSpan = selected.length + 1; row.append(td); body.append(row) }
                for (const { label, values } of r) { const row = make('tr'), h = make('th', '', label); h.scope = 'row'; row.append(h); for (const value of values) row.append(make('td', '', value)); body.append(row) } table.append(body); el.replaceChildren(table);
            }
            function renderInsight() {
                const el = byId('ac-personal-insight'), p = profileValues(); el.replaceChildren(); byId('ac-insight-title').textContent = (selected.length === 3 ? 'Three' : 'Two') + ' expressions of you.';
                if (chosen.size) el.append(make('p', '', 'Explore the selected features — ' + features.filter(x => chosen.has(x)).map(x => x.toLowerCase()).join(', ') + ' — in each frame. Notice the outline, visual contrast, and areas that stay visible.'));
                if (p.face && faceContext[p.face.value]) el.append(make('p', '', p.face.value + ' proportions: ' + faceContext[p.face.value]));
                if (p.season && seasonContext[p.season.value]) el.append(make('p', '', p.season.value + ' palette: ' + seasonContext[p.season.value]));
                if (p.style) el.append(make('p', '', 'For your ' + p.style.value.toLowerCase() + ' preference, consider which design character feels closer to the expression you want. No frame is automatically the right choice.'));
                if (p.purpose) el.append(make('p', '', 'For ' + p.purpose.value.toLowerCase() + ', review the intended lifestyle and compare practical design details. Verify fit, lens specifications and protection before real-world use.'));
                if (!Object.keys(p).length) el.append(make('p', '', 'Compare warmth, visual structure and how much of your natural features remains visible. Your choice reflects your expression, not a ranking of your appearance.'));
                if (selected.some(e => map.get(e.name).kind === 'goggle' || map.get(e.name).kind === 'swim' || map.get(e.name).kind === 'shield' || map.get(e.name).kind === 'aero' || map.get(e.name).kind === 'terrain')) el.append(make('p', '', 'Performance models are design concepts, not certified sports or protective equipment. Fit and activity suitability require validation.'));
            }
            function savedItems() {
                const items = new Map();
                for (const e of studioLibrary()) { const k = key(e); if (!items.has(k)) items.set(k, { entry: e, studio: true, favorite: false }); }
                for (const e of favorites) { const k = key(e), item = items.get(k); if (item) item.favorite = true; else items.set(k, { entry: e, studio: false, favorite: true }); }
                return [...items.values()];
            }
            function updateSavedAction() {
                const button = byId('ac-compare-saved'), n = savedSelection.size;
                button.disabled = n === 0;
                button.textContent = n === 1 ? 'Add selected to comparison' : n >= 2 ? 'Compare selected (' + n + ')' : 'Compare selected';
            }
            function useSavedSelections() {
                const chosenItems = savedItems().map(x => x.entry).filter(e => savedSelection.has(key(e)));
                if (!chosenItems.length) { status('Choose one to three saved selections first.'); return; }
                if (chosenItems.length === 1) {
                    const item = chosenItems[0]; if (selected.some(e => key(e) === key(item))) { status('This option is already in your comparison.'); return; }
                    if (selected.length >= 3) { status('Remove a frame first, or choose two or three saved options to replace the current comparison.'); return; }
                    selected.push(item);
                } else selected = chosenItems.slice(0, 3);
                view = 'product'; savedSelection.clear(); renderAll();
                status('Your saved selection' + (chosenItems.length > 1 ? 's are' : ' is') + ' now in the comparison.');
            }
            function renderSavedMedia(entry, stage, version) {
                const b = map.get(entry.name), img = make('img'); img.src = b.src; img.alt = b.name + ' original product photograph'; img.loading = 'lazy'; img.decoding = 'async';
                const note = make('p', 'ac-image-state'); note.hidden = true; stage.append(img, note);
                if (entry.type !== 'creation') return;
                note.hidden = false; note.textContent = 'Rendering saved design…';
                const engine = window.alcorCompareStudio;
                if (!engine?.preview) { note.textContent = 'Original photograph; customized preview unavailable.'; return; }
                Promise.resolve().then(() => engine.preview(entry.config, 'product', Math.min(1600, Math.max(1100, Math.ceil(stage.getBoundingClientRect().width * Math.max(2, window.devicePixelRatio || 1)))))).then(cv => {
                    if (version !== savedRenderVersion || !stage.isConnected) return;
                    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', title(entry) + (cv.alcorFinishPhoto ? ' AI-rendered finish photograph' : ' customized concept preview')); stage.replaceChildren(cv);
                }).catch(() => { if (version === savedRenderVersion && stage.isConnected) note.textContent = 'Original photograph; customized preview unavailable.'; });
            }
            function renderFavorites() {
                const box = byId('ac-favorites'), items = savedItems(), version = ++savedRenderVersion; box.replaceChildren();
                const valid = new Set(items.map(x => key(x.entry))); savedSelection = new Set([...savedSelection].filter(k => valid.has(k)));
                byId('ac-favorite-summary').textContent = 'Your saved selections (' + items.length + ')';
                const more = byId('ac-more-saved'); more.hidden = items.length <= savedLimit;
                if (!items.length) { box.append(make('p', 'ac-muted', 'Save a creation in Bespoke Studio or select a heart beside a frame. Your saved designs will appear here.')); updateSavedAction(); return; }
                for (const item of items.slice(0, savedLimit)) {
                    const entry = item.entry, k = key(entry), card = make('article', 'ac-saved-card'), stage = make('div', 'ac-saved-media'), body = make('div', 'ac-saved-body');
                    body.append(make('p', 'ac-saved-kind', item.studio ? (item.favorite ? 'Bespoke creation · Favorite' : 'Bespoke creation') : 'Compare favorite'), make('h4', '', title(entry)), make('p', 'ac-muted', colorName(entry) + ' · ' + material(entry)));
                    const label = make('label', 'ac-saved-select'), check = make('input'); check.type = 'checkbox'; check.checked = savedSelection.has(k); check.setAttribute('aria-label', 'Select ' + title(entry) + ' ' + colorName(entry)); label.append(check, document.createTextNode(' Select to compare'));
                    check.addEventListener('change', () => {
                        if (check.checked && savedSelection.size >= 3) { check.checked = false; status('Select up to three saved options.'); return; }
                        if (check.checked) savedSelection.add(k); else savedSelection.delete(k); updateSavedAction();
                    });
                    body.append(label);
                    if (item.favorite) body.append(btn('Remove favorite', () => {
                        favorites = favorites.filter(e => key(e) !== k); const ok = saveFavorites(); renderFavorites(); updateHearts(); status('Favorite removed.' + (ok ? '' : ' Storage unavailable; changed only for this session.')); byId('ac-favorite-summary').focus({ preventScroll: true });
                    }));
                    card.append(stage, body); box.append(card); renderSavedMedia(entry, stage, version);
                }
                updateSavedAction();
            }
            function renderAll() { renderGallery(); renderHarmony(); renderDetails(); renderProfile(); renderInsight(); renderFavorites(); saveWorkspace(); }
            function renderChips() { const el = byId('ac-features'); el.replaceChildren(); for (const f of features) { const b = btn(f, () => { if (chosen.has(f)) chosen.delete(f); else chosen.add(f); b.setAttribute('aria-pressed', String(chosen.has(f))); renderHarmony(); renderInsight(); status('Feature guidance updated.'); }, 'ac-chip'); b.setAttribute('aria-pressed', String(chosen.has(f))); el.append(b) } }
            for (const [id, label] of views) { const b = btn(label, () => { view = id; renderGallery(); status(label + ' view shown for all selected frames.'); }, 'ac-view'); b.dataset.view = id; byId('ac-views').append(b) }
            byId('ac-add').addEventListener('click', () => { if (selected.length >= 3) return; const item = catalog.find(c => !selected.some(e => e.name === c.name)); if (item) { selected.push(original(item.name)); renderAll(); byId('ac-frame-select-' + (selected.length - 1))?.focus({ preventScroll: true }); status(item.name + ' added.') } }); byId('ac-creations').addEventListener('click', showCreationPair);
            byId('ac-reset').addEventListener('click', () => { selected = defaultEntries(); chosen = new Set(['Eyes', 'Cheekbones']); view = 'product'; byId('ac-differences').checked = false; renderChips(); renderAll(); status('Comparison reset. Your favorites are preserved.'); });
            byId('ac-differences').addEventListener('change', renderDetails);
            byId('ac-compare-saved').addEventListener('click', useSavedSelections);
            byId('ac-more-saved').addEventListener('click', () => { savedLimit += 6; renderFavorites(); });
            for (const id of ['face', 'season', 'style', 'purpose']) document.getElementById(id)?.addEventListener('change', () => { renderProfile(); renderInsight(); });
            window.addEventListener('alcor:studio-saved', () => { renderAll(); status('Your saved creation is ready in Your saved selections.'); });
            window.addEventListener('storage', event => { if ([favoritesKey, 'alcor-bespoke-v2', 'alcor-bespoke-compare-library-v1'].includes(event.key)) { favorites = loadFavorites(); renderAll(); } });
            renderChips(); renderAll();
            byId('ac-creations').disabled = false; byId('ac-reset').disabled = false; byId('ac-differences').disabled = false;
            initStatus.hidden = true;
        } catch (err) {
            console.error('Alcor Compare failed to initialize:', err);
            if (initStatus) { initStatus.hidden = false; initStatus.textContent = 'Compare could not initialize. Make sure the matching update files are in the projects folder, refresh, and check the browser Console if this continues.'; }
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeCompare, { once: true }); else initializeCompare();
})();
