'use strict';
(() => {
        const cards = [...document.querySelectorAll('.frame-select')], catalog = cards.map((b, i) => ({ shape: b.dataset.frame, color: b.dataset.finish, material: b.dataset.material, lens: b.dataset.lens || 'Clear', width: 138, src: b.closest('article').querySelector('img').getAttribute('src'), group: frameGroups[i] }));
        const base = s => catalog.find(c => c.shape === s) || catalog[9];
        const palette = [['Olive', '#747b50'], ['Champagne', '#dfccb3'], ['Espresso', '#49332b'], ['Golden Honey', '#b7854d'], ['Noir', '#242424'], ['Tortoiseshell', '#80502e'], ['Soft Bronze', '#b9a48c'], ['Brushed Gold', '#bca27a'], ['Rose Gold', '#c98f7e'], ['Titanium Silver', '#a8bac9'], ['Smoked Taupe', '#77716c'], ['Forest', '#304b36'], ['Cobalt', '#24558a'], ['Rose', '#b87976']];
        // Keep the current frame color visible even when the swatches are collapsed.
        const frameColorName = (color, b) => {
                const hex = String(color).toLowerCase();
                if (b?.shape === 'Terrain' && hex === String(b.color).toLowerCase()) return 'Golden Honey';
                return palette.find(([, value]) => value.toLowerCase() === hex)?.[0] || 'Custom color';
        };
        function updateSelectedColor(c, b) {
                const summary = $('atelierColors')?.closest('details')?.querySelector('summary');
                if (!summary) return;
                let label = summary.querySelector('#atelierSelectedColor');
                if (!label) {
                        label = document.createElement('span');
                        label.id = 'atelierSelectedColor';
                        label.setAttribute('aria-live', 'polite');
                        label.setAttribute('aria-atomic', 'true');
                        label.style.fontWeight = '400';
                        label.style.marginInlineStart = '.5em';
                        label.style.fontSize = '.9em';
                        summary.append(label);
                }
                const value = '· ' + frameColorName(c.color, b);
                if (label.textContent !== value) label.textContent = value;
        }
        const colorsFor = b => { const allowed = b.group === 'Performance' ? ['Noir', 'Forest', 'Cobalt', 'Golden Honey', 'Smoked Taupe', 'Espresso'] : b.material === 'Titanium' ? ['Soft Bronze', 'Brushed Gold', 'Titanium Silver', 'Champagne', 'Noir', 'Rose Gold'] : palette.map(p => p[0]); return [['Original', b.color], ...palette.filter(([n, h]) => allowed.includes(n) && h !== b.color)] };
        // Curated finishes only. Keep the existing input as an internal state bridge.
        const colorState = $('color');
        const colorLabel = colorState.closest('label');
        if (colorLabel) { colorLabel.hidden = true; colorLabel.style.display = 'none'; }
        colorState.type = 'hidden';
        const extras = ['lensMaterial', 'lensLook', 'tint', 'lensWidth', 'bridgeWidth', 'templeLength', 'inscriptionLeft', 'inscriptionRight', 'inscriptionFont', 'inscriptionInk', 'includeInscription'];
        const materialControl = $('material'); const materialLabel = materialControl.closest('label'); if (materialLabel) $('frameMaterialSlot').append(materialLabel); const legacyLens = $('lens'); if (legacyLens.closest('label')) legacyLens.closest('label').hidden = true;
        // Curated photographic edition: no unphotographed appearance controls.
        // Keep their underlying input IDs intact for legacy initialization and saves.
        function hideAppearancePanel(el) {
                if (!el) return;
                el.hidden = true;
                el.style.setProperty('display', 'none', 'important');
        }
        hideAppearancePanel($('frameMaterialPanel'));
        for (const id of ['atelierFinish', 'atelierHardware', 'lensMaterial'])
                hideAppearancePanel($(id)?.closest('details'));
        for (const tab of document.querySelectorAll('[data-library]'))
                if (!['personal', 'all'].includes(tab.dataset.library)) hideAppearancePanel(tab);
        const oldConfig = config;
        config = () => {
                const c = oldConfig(), b = base(c.shape);
                if (!colorsFor(b).some(([, h]) => h.toLowerCase() === String(c.color).toLowerCase())) {
                        c.color = b.color; colorState.value = b.color;
                }
                const fixed = {
                        material: b.material, lens: b.lens || 'Clear', finish: 'Original finish', hardware: 'Original hardware',
                        lensLook: 'Original', lensMaterial: 'Standard optical resin', tint: 40
                };
                for (const [k, id] of Object.entries({ material: 'material', lens: 'lens', finish: 'atelierFinish', hardware: 'atelierHardware', lensLook: 'lensLook', lensMaterial: 'lensMaterial', tint: 'tint' })) {
                        if ($(id)) $(id).value = fixed[k];
                }
                return { ...c, ...Object.fromEntries(extras.map(k => [k, $(k).type === 'checkbox' ? $(k).checked : $(k).value])), ...fixed };
        };
        // Bound the decoded-image cache: full-size concept photographs and masks are larger than the older crops.
        const cache = new Map(), MAX_IMAGE_CACHE = 40;
        const loadImage = url => {
                if (cache.has(url)) { const hit = cache.get(url); cache.delete(url); cache.set(url, hit); return hit }
                const promise = new Promise((ok, fail) => { const im = new Image(); im.onload = () => ok(im); im.onerror = fail; im.src = url }).catch(error => { if (cache.get(url) === promise) cache.delete(url); throw error });
                cache.set(url, promise);
                while (cache.size > MAX_IMAGE_CACHE) cache.delete(cache.keys().next().value);
                return promise;
        };
        const clamp = v => Math.max(0, Math.min(255, v));
        const ink = { 'Soft Bronze': '#e2c59c', Gold: '#f0cf80', Silver: '#e0e5e8', 'Tone-on-tone': '#b2a58d' };
        const metal = { 'Soft Bronze': '#b9a48c', Silver: '#d1d7dc', 'Champagne Gold': '#d5b579', 'Rose Gold': '#c98f7e', Midnight: '#132431' };
        const normalizeLensLook = name => name === 'Warm Amber' ? 'Warm Honey' : name;
        const tints = { Smoke: '#444650', 'Warm Honey': '#b47b35', Forest: '#536447', Gradient: '#514033', Mirrored: '#d8bd88', 'Photochromic (outdoor)': '#54515a' };
        function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
        const luma = (r, g, b) => .299 * r + .587 * g + .114 * b;
        // Full-resolution reference-led finish photos. All additional angle assets
        // use the same finish slug as their approved product image.
        const aiColorPhotos = Object.freeze({ "Soft Square": { "#747b50": "alcor-ai-finishes/frame-2/olive.webp", "#49332b": "alcor-ai-finishes/frame-2/espresso.webp", "#b7854d": "alcor-ai-finishes/frame-2/honey-amber.webp", "#242424": "alcor-ai-finishes/frame-2/onyx.webp", "#80502e": "alcor-ai-finishes/frame-2/tortoiseshell.webp", "#b9a48c": "alcor-ai-finishes/frame-2/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-2/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-2/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-2/titanium-silver.webp", "#77716c": "alcor-ai-finishes/frame-2/smoky-quartz.webp", "#304b36": "alcor-ai-finishes/frame-2/forest.webp", "#24558a": "alcor-ai-finishes/frame-2/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-2/rose.webp" }, "Oversized Soft Square": { "#747b50": "alcor-ai-finishes/frame-6/olive.webp", "#dfccb3": "alcor-ai-finishes/frame-6/champagne.webp", "#49332b": "alcor-ai-finishes/frame-6/espresso.webp", "#b7854d": "alcor-ai-finishes/frame-6/honey-amber.webp", "#242424": "alcor-ai-finishes/frame-6/onyx.webp", "#80502e": "alcor-ai-finishes/frame-6/tortoiseshell.webp", "#b9a48c": "alcor-ai-finishes/frame-6/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-6/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-6/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-6/titanium-silver.webp", "#304b36": "alcor-ai-finishes/frame-6/forest.webp", "#24558a": "alcor-ai-finishes/frame-6/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-6/rose.webp", "#77716c": "alcor-ai-finishes/frame-6/original.webp" }, "Terrain": { "#242424": "alcor-ai-finishes/performance-terrain/onyx.webp", "#304b36": "alcor-ai-finishes/performance-terrain/forest.webp", "#24558a": "alcor-ai-finishes/performance-terrain/cobalt.webp", "#b7854d": "alcor-ai-finishes/performance-terrain/honey-amber.webp", "#77716c": "alcor-ai-finishes/performance-terrain/smoky-quartz.webp", "#49332b": "alcor-ai-finishes/performance-terrain/espresso.webp" }, "Aero": { "#242424": "alcor-ai-finishes/performance-aero/onyx.webp", "#304b36": "alcor-ai-finishes/performance-aero/forest.webp", "#b7854d": "alcor-ai-finishes/performance-aero/honey-amber.webp", "#77716c": "alcor-ai-finishes/performance-aero/smoky-quartz.webp", "#49332b": "alcor-ai-finishes/performance-aero/espresso.webp" }, "Velocity": { "#304b36": "alcor-ai-finishes/performance-velocity/forest.webp", "#24558a": "alcor-ai-finishes/performance-velocity/cobalt.webp", "#b7854d": "alcor-ai-finishes/performance-velocity/honey-amber.webp", "#77716c": "alcor-ai-finishes/performance-velocity/smoky-quartz.webp", "#49332b": "alcor-ai-finishes/performance-velocity/espresso.webp" }, "Alpine": { "#304b36": "alcor-ai-finishes/performance-alpine/forest.webp", "#24558a": "alcor-ai-finishes/performance-alpine/cobalt.webp", "#b7854d": "alcor-ai-finishes/performance-alpine/honey-amber.webp", "#77716c": "alcor-ai-finishes/performance-alpine/smoky-quartz.webp", "#49332b": "alcor-ai-finishes/performance-alpine/espresso.webp" }, "Aqua": { "#304b36": "alcor-ai-finishes/performance-aqua/forest.webp", "#24558a": "alcor-ai-finishes/performance-aqua/cobalt.webp", "#b7854d": "alcor-ai-finishes/performance-aqua/honey-amber.webp", "#77716c": "alcor-ai-finishes/performance-aqua/smoky-quartz.webp", "#49332b": "alcor-ai-finishes/performance-aqua/espresso.webp" }, "Slim Oval": { "#dfccb3": "alcor-ai-finishes/frame-1/champagne.webp", "#747b50": "alcor-ai-finishes/frame-1/olive.webp", "#b7854d": "alcor-ai-finishes/frame-1/honey-amber.webp", "#242424": "alcor-ai-finishes/frame-1/onyx.webp", "#80502e": "alcor-ai-finishes/frame-1/tortoiseshell.webp", "#b9a48c": "alcor-ai-finishes/frame-1/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-1/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-1/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-1/titanium-silver.webp", "#77716c": "alcor-ai-finishes/frame-1/smoky-quartz.webp", "#304b36": "alcor-ai-finishes/frame-1/forest.webp", "#24558a": "alcor-ai-finishes/frame-1/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-1/rose.webp" }, "Slim Rectangle": { "#dfccb3": "alcor-ai-finishes/frame-3/champagne.webp", "#747b50": "alcor-ai-finishes/frame-3/olive.webp", "#49332b": "alcor-ai-finishes/frame-3/espresso.webp", "#b7854d": "alcor-ai-finishes/frame-3/honey-amber.webp", "#80502e": "alcor-ai-finishes/frame-3/tortoiseshell.webp", "#b9a48c": "alcor-ai-finishes/frame-3/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-3/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-3/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-3/titanium-silver.webp", "#77716c": "alcor-ai-finishes/frame-3/smoky-quartz.webp", "#304b36": "alcor-ai-finishes/frame-3/forest.webp", "#24558a": "alcor-ai-finishes/frame-3/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-3/rose.webp" }, "Geometric Titanium": { "#dfccb3": "alcor-ai-finishes/frame-5/champagne.webp", "#242424": "alcor-ai-finishes/frame-5/onyx.webp", "#b9a48c": "alcor-ai-finishes/frame-5/soft-bronze.webp", "#c98f7e": "alcor-ai-finishes/frame-5/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-5/titanium-silver.webp" }, "Architectural Rimless": { "#dfccb3": "alcor-ai-finishes/frame-7/champagne.webp", "#242424": "alcor-ai-finishes/frame-7/onyx.webp", "#b9a48c": "alcor-ai-finishes/frame-7/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-7/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-7/rose-gold.webp" }, "Modern Aviator": { "#dfccb3": "alcor-ai-finishes/frame-8/champagne.webp", "#242424": "alcor-ai-finishes/frame-8/onyx.webp", "#b9a48c": "alcor-ai-finishes/frame-8/soft-bronze.webp", "#c98f7e": "alcor-ai-finishes/frame-8/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-8/titanium-silver.webp" }, "Sculpted Cat Eye": { "#dfccb3": "alcor-ai-finishes/frame-4/champagne.webp", "#747b50": "alcor-ai-finishes/frame-4/olive.webp", "#49332b": "alcor-ai-finishes/frame-4/espresso.webp", "#b7854d": "alcor-ai-finishes/frame-4/honey-amber.webp", "#242424": "alcor-ai-finishes/frame-4/onyx.webp", "#b9a48c": "alcor-ai-finishes/frame-4/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-4/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-4/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-4/titanium-silver.webp", "#77716c": "alcor-ai-finishes/frame-4/smoky-quartz.webp", "#304b36": "alcor-ai-finishes/frame-4/forest.webp", "#24558a": "alcor-ai-finishes/frame-4/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-4/rose.webp" }, "Contemporary Panto": { "#dfccb3": "alcor-ai-finishes/frame-9/champagne.webp", "#747b50": "alcor-ai-finishes/frame-9/olive.webp", "#49332b": "alcor-ai-finishes/frame-9/espresso.webp", "#242424": "alcor-ai-finishes/frame-9/onyx.webp", "#80502e": "alcor-ai-finishes/frame-9/tortoiseshell.webp", "#b9a48c": "alcor-ai-finishes/frame-9/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-9/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-9/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-9/titanium-silver.webp", "#77716c": "alcor-ai-finishes/frame-9/smoky-quartz.webp", "#304b36": "alcor-ai-finishes/frame-9/forest.webp", "#24558a": "alcor-ai-finishes/frame-9/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-9/rose.webp" }, "Crown Panto": { "#dfccb3": "alcor-ai-finishes/frame-10/champagne.webp", "#49332b": "alcor-ai-finishes/frame-10/espresso.webp", "#b7854d": "alcor-ai-finishes/frame-10/honey-amber.webp", "#242424": "alcor-ai-finishes/frame-10/onyx.webp", "#80502e": "alcor-ai-finishes/frame-10/tortoiseshell.webp", "#b9a48c": "alcor-ai-finishes/frame-10/soft-bronze.webp", "#bca27a": "alcor-ai-finishes/frame-10/brushed-gold.webp", "#c98f7e": "alcor-ai-finishes/frame-10/rose-gold.webp", "#a8bac9": "alcor-ai-finishes/frame-10/titanium-silver.webp", "#77716c": "alcor-ai-finishes/frame-10/smoky-quartz.webp", "#304b36": "alcor-ai-finishes/frame-10/forest.webp", "#24558a": "alcor-ai-finishes/frame-10/cobalt.webp", "#b87976": "alcor-ai-finishes/frame-10/rose.webp" } });
        const photographicAngles = new Set(['front', 'side', 'detail', 'macro']);
        function namedFinish(c, b) {
                return aiColorPhotos[b.shape]?.[String(c.color || '').toLowerCase()] || null;
        }
        function originalFinish(c, b) {
                return String(c.color || '').toLowerCase() === String(b.color || '').toLowerCase();
        }
        function aiFinishPath(c, b, perspective = 'product') {
                if (!b) return null;
                const product = namedFinish(c, b);
                if (!product || originalFinish(c, b)) return null;
                if (perspective === 'product') return product;
                const angle = perspective === 'alternate' ? 'alternate-three-quarter' : perspective === 'macro' ? 'detail' : perspective;
                if (!photographicAngles.has(perspective) && !(b.shape === 'Sculpted Cat Eye' && angle === 'alternate-three-quarter')) return null;
                const key = b.src.split('/').pop().replace('.webp', '');
                const slug = product.split('/').pop().replace('.webp', '');
                return 'alcor-ai-angles/' + key + '/' + slug + '--' + angle + '.webp';
        }
        // Never flash a differently colored image while a dedicated photo loads.
        function previewSource(c, b, perspective) {
                if (originalFinish(c, b)) return generatedView(b, perspective) || b.src;
                return namedFinish(c, b) || b.src;
        }
        function extraAppearance(c, b) {
                return (c.material != null && c.material !== b.material) ||
                        (c.finish != null && c.finish !== 'Original finish') ||
                        !!metal[c.hardware] || !!tints[normalizeLensLook(c.lensLook)];
        }
        async function photographicCanvas(src, size, named = false) {
                const im = await loadImage(src);
                const w = Math.min(size, im.naturalWidth);
                const h = Math.round(w * im.naturalHeight / im.naturalWidth);
                const cv = canvas(w, h), ctx = cv.getContext('2d');
                ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, 0, 0, w, h);
                cv.alcorPhotograph = src;
                if (named) cv.alcorFinishPhoto = src;
                return cv;
        }
        const unavailableAnglePaths = new Set();
        async function tryAnglePhoto(src, size, named) {
                if (!src || unavailableAnglePaths.has(src)) return null;
                try { return await photographicCanvas(src, size, named); }
                catch { unavailableAnglePaths.add(src); return null; }
        }
        // Opposite-side concepts reuse the exact chosen finish photo. A dedicated
        // alternate photograph takes priority; otherwise a horizontal reflection
        // of the full-resolution AI product photo is shown. Never run the older
        // pigment/mask renderer for this view, even for optional customizations.
        function alternatePhotoSources(c, b) {
                const color = String(c.color || '').toLowerCase();
                const original = color === String(b.color || '').toLowerCase();
                const product = aiColorPhotos[b.shape]?.[color];
                const alternate = generatedView(b, 'alternate');
                const list = [];
                if (original && alternate) list.push({ src: alternate, mirrored: false, fallback: false });
                if (!original && b.shape === 'Sculpted Cat Eye' && product) {
                        const dedicated = aiFinishPath(c, b, 'alternate');
                        if (dedicated) list.push({ src: dedicated, mirrored: false, fallback: false });
                }
                if (product) list.push({ src: product, mirrored: true, fallback: false });
                if (alternate && !original) list.push({ src: alternate, mirrored: false, fallback: true });
                if (b.src) list.push({ src: b.src, mirrored: true, fallback: !original });
                return list.filter((item, index) => list.findIndex(x => x.src === item.src && x.mirrored === item.mirrored) === index);
        }
        async function alternatePhoto(c, b, size) {
                for (const candidate of alternatePhotoSources(c, b)) {
                        try {
                                const im = await loadImage(candidate.src);
                                const w = Math.min(size, im.naturalWidth);
                                const h = Math.round(w * im.naturalHeight / im.naturalWidth);
                                const cv = canvas(w, h), ctx = cv.getContext('2d');
                                ctx.imageSmoothingQuality = 'high';
                                if (candidate.mirrored) { ctx.translate(w, 0); ctx.scale(-1, 1); }
                                ctx.drawImage(im, 0, 0, w, h);
                                cv.alcorFinishPhoto = candidate.src;
                                cv.alcorAlternate = candidate;
                                return cv;
                        } catch { /* Use the next photographic source, never a color mask. */ }
                }
                throw Error('Alternate photograph unavailable');
        }
        function alternatePhotoNotice(cv, c, b) {
                const meta = cv.alcorAlternate;
                if (!meta) return '';
                const parts = [];
                if (meta.fallback) parts.push('Selected finish photograph unavailable; original concept shown.');
                if (meta.mirrored) parts.push('Mirrored opposite-side concept.');
                if (extraAppearance(c, b)) parts.push('Additional material, finish, hardware and lens changes are not represented in this view.');
                return parts.join(' ');
        }
        // Photo-only gallery. No frame color, lens tint, material or hardware mask
        // is applied to any product, front, side, detail or alternate photograph.
        async function photo(c, size = 900, perspective = 'product', useAlignedSource = false) {
                const b = base(c.shape), original = originalFinish(c, b), product = namedFinish(c, b);
                const angle = perspective === 'macro' ? 'detail' : perspective;
                // The fitting mirror requires the original *aligned* source for its
                // transparent cutout, not pigment recoloring. It is a separate feature.
                if (useAlignedSource) return photographicCanvas(generatedView(b, angle) || b.src, size);
                if (angle === 'alternate' || angle === 'alternate-three-quarter') return alternatePhoto(c, b, size);
                if (photographicAngles.has(angle)) {
                        const exact = original ? generatedView(b, angle) : aiFinishPath(c, b, angle);
                        // Preserve the approved Crown Panto original close-up. New named
                        // detail photos take precedence over all old crops.
                        if (!(original && b.shape === 'Crown Panto' && angle === 'detail')) {
                                const dedicated = await tryAnglePhoto(exact, size, !original);
                                if (dedicated) return dedicated;
                        }
                        if (angle === 'detail' && b.shape === 'Oversized Soft Square' && product && !original) {
                                const crop = await tryAnglePhoto('alcor-ai-finishes/frame-6/detail/' + product.split('/').pop(), size, true);
                                if (crop) { crop.alcorAngleCrop = true; return crop; }
                        }
                        if (angle === 'detail' && b.shape === 'Crown Panto') {
                                const source = original ? b.src : product;
                                if (source) {
                                        const full = await tryAnglePhoto(source, Math.max(1800, size), !original);
                                        if (full) {
                                                const sx = Math.round(full.width * 530 / 1591), sy = Math.round(full.height * 248 / 989);
                                                const sw = Math.round(full.width * 900 / 1591), sh = Math.round(full.height * 559 / 989);
                                                const w = Math.min(size, sw), h = Math.round(w * sh / sw), crop = canvas(w, h);
                                                const ctx = crop.getContext('2d'); ctx.imageSmoothingQuality = 'high';
                                                ctx.drawImage(full, sx, sy, sw, sh, 0, 0, w, h);
                                                crop.alcorPhotograph = source;
                                                if (!original) crop.alcorFinishPhoto = source;
                                                crop.alcorAngleCrop = true; return crop;
                                        }
                                }
                        }
                        // No made-up angle or outdated original-colored preview. Until the
                        // matching angle photograph is installed, show the chosen product
                        // finish and label the temporary fallback explicitly.
                        const fallback = await photo(c, size, 'product');
                        fallback.alcorAngleFallback = angle;
                        return fallback;
                }
                if (!original && product) {
                        const named = await tryAnglePhoto(product, size, true);
                        if (named) return named;
                }
                const cv = await photographicCanvas(b.src, size);
                if (!original) cv.alcorColorFallback = true;
                return cv;
        }
        function photoNotice(cv, c, b) {
                const parts = [];
                if (cv.alcorColorFallback) parts.push('Selected finish photograph unavailable; original frame shown.');
                if (cv.alcorAngleFallback) parts.push('The selected finish’s ' + cv.alcorAngleFallback + ' photograph is not installed yet. Product photograph shown instead.');
                if (cv.alcorAngleCrop) parts.push('Detail close-up from the approved product photograph.');
                if (extraAppearance(c, b)) parts.push('Previously saved material, finish, hardware or lens appearance changes are not represented.');
                return parts.join(' ');
        }
        // Reference-led standalone HD photographic concept views for all 15 products.
        const viewManifest = { "frame-1": ["front", "side", "alternate-three-quarter", "detail"], "frame-2": ["front", "side", "alternate-three-quarter", "detail"], "frame-3": ["front", "side", "alternate-three-quarter", "detail"], "frame-4": ["front", "side", "alternate-three-quarter", "detail"], "frame-5": ["front", "side", "alternate-three-quarter", "detail"], "frame-6": ["front", "side", "alternate-three-quarter", "detail"], "frame-7": ["front", "side", "alternate-three-quarter", "detail"], "frame-8": ["front", "side", "alternate-three-quarter", "detail"], "frame-9": ["front", "side", "alternate-three-quarter", "detail"], "frame-10": ["front", "side", "alternate-three-quarter", "detail"], "performance-aero": ["front", "side", "alternate-three-quarter", "detail"], "performance-alpine": ["front", "side", "alternate-three-quarter", "detail"], "performance-aqua": ["front", "side", "alternate-three-quarter", "detail"], "performance-terrain": ["front", "side", "alternate-three-quarter", "detail"], "performance-velocity": ["front", "side", "alternate-three-quarter", "detail"] };
        const generatedView = (b, v) => { const key = b.src.split('/').pop().replace('.webp', ''), file = v === 'alternate' ? 'alternate-three-quarter' : v === 'macro' ? 'detail' : v; return viewManifest[key]?.includes(file) ? 'alcor-views-hd/' + key + '/' + file + '.webp' : null };
        // Bespoke-only Alpine presentation. Keep the original photograph and its
        // exact aligned masks; reuse the previously approved extended photograph
        // only in the small additional background area. Do not alter Collections,
        // Compare, fitting-mirror assets, stored creations, or any other shape.
        async function studioPhoto(c, size = 900, perspective = 'product') {
                const original = await photo(c, size, perspective);
                if (perspective !== 'product' || c.shape !== 'Alpine' || original.alcorFinishPhoto) return original;
                try {
                        const surround = await loadImage('alcor-views-hd/performance-alpine/product-background.webp')
                                .catch(() => loadImage('alcor-products/performance-alpine-background.webp'))
                                .catch(() => loadImage('data:image/webp;base64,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'));

                        const width = Math.min(size, 1470), height = Math.round(width / 1.6);
                        const cv = canvas(width, height), ctx = cv.getContext('2d');
                        const x = 49.5, y = -20, cropWidth = 692, cropHeight = cropWidth / 1.6;
                        const sx = surround.naturalWidth / 744;
                        const sy = sx, topOffset = 64 * surround.naturalHeight / 992;
                        ctx.imageSmoothingQuality = 'high';
                        ctx.drawImage(surround, x * sx, topOffset + y * sy,
                                cropWidth * sx, cropHeight * sy, 0, 0, width, height);
                        const layer = canvas(width, height), layerCtx = layer.getContext('2d');
                        const scale = width / cropWidth, top = -y * scale, bottom = top + 383 * scale;
                        layerCtx.imageSmoothingQuality = 'high';
                        layerCtx.drawImage(original, -x * scale, top, 744 * scale, 383 * scale);
                        // Blend only the empty top and bottom margins of the original.
                        // The goggles occupy rows 21–338, outside these feathered edges.
                        layerCtx.globalCompositeOperation = 'destination-in';
                        const blend = layerCtx.createLinearGradient(0, 0, 0, height);
                        const stop = (v, a) => blend.addColorStop(Math.max(0, Math.min(1, v / height)), 'rgba(0,0,0,' + a + ')');
                        stop(0, 0); stop(top, 0); stop(top + 14 * scale, 1);
                        stop(bottom - 22 * scale, 1); stop(bottom, 0); stop(height, 0);
                        layerCtx.fillStyle = blend; layerCtx.fillRect(0, 0, width, height);
                        ctx.drawImage(layer, 0, 0);
                        return cv;
                } catch { return original; }
        }
        function nativePhotoView(im, scale = 1) {
                const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
                const cv = canvas(iw, ih);
                const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, iw, ih);
                return { cv, aspect: iw * scale / ih, y: 0, height: ih };
        }
        function showFullAngle(p, el, scale = 1, key = '', type = 'detail', label) {
                const result = nativePhotoView(el, scale), cv = result.cv;
                cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label || el.getAttribute?.('aria-label') || el.alt || 'Eyewear photograph');
                p.classList.remove('detail', 'clarity-limited'); p.classList.add('native-photo'); p.style.setProperty('--native-aspect', String(result.aspect)); p.style.setProperty('aspect-ratio', String(result.aspect)); p.replaceChildren(cv); p.removeAttribute('aria-busy');
        }
        let view = 'product', tab = 'personal', serial = 0, last = '', libraryKey = '', activeSide = 'Left';
        function svgEl(markup) { const t = document.createElement('template'); t.innerHTML = markup; return t.content.firstElementChild }
        const esc = s => String(s ?? '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
        function geometry(c, side = false) { const svg = svgEl(art(c.shape, c.color, c.material, c.lensLook === 'Original' ? c.lens : c.lensLook === 'Clear' ? 'Clear' : 'Tinted', c.width, false, side)); svg.setAttribute('aria-label', c.shape + ' conceptual ' + (side ? 'side' : 'front') + ' drawing'); const g = svg.querySelector('g'); if (g) { if (side) g.setAttribute('transform', `translate(220 125) scale(${Number(c.templeLength) / 145} 1) translate(-220 -125)`); else g.setAttribute('transform', `translate(220 125) scale(${c.width / 138 * Number(c.lensWidth) / 50} 1) translate(-220 -125)`) } if (!side && g) { const inner = g.querySelector('g'); if (inner) { const paths = inner.querySelectorAll('path'); const delta = (Number(c.bridgeWidth) - 20) * 1.6; paths[0].setAttribute('transform', `translate(${-delta} 0)`); paths[1].setAttribute('transform', `translate(${330 + delta} 0) scale(-1 1)`); paths[2].setAttribute('d', `M${125 - delta} 45Q165 17 ${205 + delta} 45M${10 - delta} 35L${-25 - delta} 15M${320 + delta} 35L${355 + delta} 15`) } } return svg }
        const inscriptionPhotos = { "frame-1": { "left": { "src": "alcor-inscriptions/frame-1/left.webp", "mask": "alcor-inscriptions/frame-1/left-material.png", "x": 0.468, "y": 0.41868, "maxWidth": 0.47, "fontSize": 0.0234, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-1/right.webp", "mask": "alcor-inscriptions/frame-1/right-material.png", "x": 0.552, "y": 0.37927, "maxWidth": 0.38, "fontSize": 0.0234, "angle": 0 } }, "frame-10": { "left": { "src": "alcor-inscriptions/frame-10/left.webp", "mask": "alcor-inscriptions/frame-10/left-material.png", "x": 0.46, "y": 0.38004, "maxWidth": 0.43, "fontSize": 0.02964, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-10/right.webp", "mask": "alcor-inscriptions/frame-10/right-material.png", "x": 0.536, "y": 0.3857, "maxWidth": 0.436, "fontSize": 0.02808, "angle": 0 } }, "frame-2": { "left": { "src": "alcor-inscriptions/frame-2/left.webp", "mask": "alcor-inscriptions/frame-2/left-material.png", "x": 0.448, "y": 0.42373, "maxWidth": 0.42, "fontSize": 0.02496, "angle": -1 }, "right": { "src": "alcor-inscriptions/frame-2/right.webp", "mask": "alcor-inscriptions/frame-2/right-material.png", "x": 0.552, "y": 0.41731, "maxWidth": 0.42, "fontSize": 0.02496, "angle": 1 } }, "frame-3": { "left": { "src": "alcor-inscriptions/frame-3/left.webp", "mask": "alcor-inscriptions/frame-3/left-material.png", "x": 0.47, "y": 0.48763, "maxWidth": 0.42, "fontSize": 0.01872, "angle": -1 }, "right": { "src": "alcor-inscriptions/frame-3/right.webp", "mask": "alcor-inscriptions/frame-3/right-material.png", "x": 0.536, "y": 0.40422, "maxWidth": 0.4, "fontSize": 0.01872, "angle": 0 } }, "frame-4-solid": { "left": { "src": "alcor-inscriptions/frame-4-solid/left.webp", "mask": "alcor-inscriptions/frame-4-solid/left-material.png", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.03744, "angle": -1 }, "right": { "src": "alcor-inscriptions/frame-4-solid/right.webp", "mask": "alcor-inscriptions/frame-4-solid/right-material.png", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.03588, "angle": 1 } }, "frame-4": { "left": { "src": "alcor-inscriptions/frame-4/left.webp", "mask": "alcor-inscriptions/frame-4/left-material.png", "x": 0.442, "y": 0.41842, "maxWidth": 0.48, "fontSize": 0.02496, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-4/right.webp", "mask": "alcor-inscriptions/frame-4/right-material.png", "x": 0.562, "y": 0.35976, "maxWidth": 0.44, "fontSize": 0.0234, "angle": 0 } }, "frame-5": { "left": { "src": "alcor-inscriptions/frame-5/left.webp", "mask": "alcor-inscriptions/frame-5/left-material.png", "x": 0.348, "y": 0.4058, "maxWidth": 0.326, "fontSize": 0.0156, "angle": -1 }, "right": { "src": "alcor-inscriptions/frame-5/right.webp", "mask": "alcor-inscriptions/frame-5/right-material.png", "x": 0.624, "y": 0.39213, "maxWidth": 0.34, "fontSize": 0.0156, "angle": 0 } }, "frame-6": { "left": { "src": "alcor-inscriptions/frame-6/left.webp", "mask": "alcor-inscriptions/frame-6/left-material.png", "x": 0.46, "y": 0.40529, "maxWidth": 0.42, "fontSize": 0.02496, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-6/right.webp", "mask": "alcor-inscriptions/frame-6/right-material.png", "x": 0.522, "y": 0.39805, "maxWidth": 0.414, "fontSize": 0.02496, "angle": 0 } }, "frame-7": { "left": { "src": "alcor-inscriptions/frame-7/left.webp", "mask": "alcor-inscriptions/frame-7/left-material.png", "x": 0.44, "y": 0.4313, "maxWidth": 0.416, "fontSize": 0.0156, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-7/right.webp", "mask": "alcor-inscriptions/frame-7/right-material.png", "x": 0.556, "y": 0.41115, "maxWidth": 0.42, "fontSize": 0.0156, "angle": 0 } }, "frame-8": { "left": { "src": "alcor-inscriptions/frame-8/left.webp", "mask": "alcor-inscriptions/frame-8/left-material.png", "x": 0.47, "y": 0.47021, "maxWidth": 0.48, "fontSize": 0.0156, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-8/right.webp", "mask": "alcor-inscriptions/frame-8/right-material.png", "x": 0.526, "y": 0.44998, "maxWidth": 0.486, "fontSize": 0.0156, "angle": 0 } }, "frame-9": { "left": { "src": "alcor-inscriptions/frame-9/left.webp", "mask": "alcor-inscriptions/frame-9/left-material.png", "x": 0.442, "y": 0.43801, "maxWidth": 0.48, "fontSize": 0.0234, "angle": 0 }, "right": { "src": "alcor-inscriptions/frame-9/right.webp", "mask": "alcor-inscriptions/frame-9/right-material.png", "x": 0.58, "y": 0.37284, "maxWidth": 0.46, "fontSize": 0.02184, "angle": 0 } }, "performance-aero": { "left": { "src": "alcor-inscriptions/performance-aero/left.webp", "mask": "alcor-inscriptions/performance-aero/left-material.png", "x": 0.456, "y": 0.44597, "maxWidth": 0.534, "fontSize": 0.04212, "angle": -2 }, "right": { "src": "alcor-inscriptions/performance-aero/right.webp", "mask": "alcor-inscriptions/performance-aero/right-material.png", "x": 0.558, "y": 0.43866, "maxWidth": 0.504, "fontSize": 0.04212, "angle": 1 } }, "performance-alpine": { "left": { "src": "alcor-inscriptions/performance-alpine/left.webp", "mask": "alcor-inscriptions/performance-alpine/left-material.png", "x": 0.538, "y": 0.57757, "maxWidth": 0.376, "fontSize": 0.04836, "angle": 0 }, "right": { "src": "alcor-inscriptions/performance-alpine/right.webp", "mask": "alcor-inscriptions/performance-alpine/right-material.png", "x": 0.428, "y": 0.55198, "maxWidth": 0.384, "fontSize": 0.0468, "angle": -1 } }, "performance-aqua": { "left": { "src": "alcor-inscriptions/performance-aqua/left.webp", "mask": "alcor-inscriptions/performance-aqua/left-material.png", "x": 0.73185, "y": 0.58678, "maxWidth": 0.32056, "fontSize": 0.02516, "angle": -18 }, "right": { "src": "alcor-inscriptions/performance-aqua/right.webp", "mask": "alcor-inscriptions/performance-aqua/right-material.png", "x": 0.25455, "y": 0.5839, "maxWidth": 0.31717, "fontSize": 0.02521, "angle": 15 } }, "performance-terrain": { "left": { "src": "alcor-inscriptions/performance-terrain/left.webp", "mask": "alcor-inscriptions/performance-terrain/left-material.png", "x": 0.454, "y": 0.40941, "maxWidth": 0.51, "fontSize": 0.04836, "angle": 0 }, "right": { "src": "alcor-inscriptions/performance-terrain/right.webp", "mask": "alcor-inscriptions/performance-terrain/right-material.png", "x": 0.56, "y": 0.4021, "maxWidth": 0.522, "fontSize": 0.04368, "angle": 0 } }, "performance-velocity": { "left": { "src": "alcor-inscriptions/performance-velocity/left.webp", "mask": "alcor-inscriptions/performance-velocity/left-material.png", "x": 0.47, "y": 0.44231, "maxWidth": 0.556, "fontSize": 0.04056, "angle": 0 }, "right": { "src": "alcor-inscriptions/performance-velocity/right.webp", "mask": "alcor-inscriptions/performance-velocity/right-material.png", "x": 0.518, "y": 0.42769, "maxWidth": 0.52, "fontSize": 0.04212, "angle": 0 } }, "frame-4-brushed-gold": { "left": { "src": "alcor-inscriptions/frame-4-brushed-gold/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-brushed-gold/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-champagne": { "left": { "src": "alcor-inscriptions/frame-4-champagne/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-champagne/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-cobalt": { "left": { "src": "alcor-inscriptions/frame-4-cobalt/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-cobalt/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-forest": { "left": { "src": "alcor-inscriptions/frame-4-forest/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-forest/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-honey-amber": { "left": { "src": "alcor-inscriptions/frame-4-honey-amber/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-honey-amber/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-olive": { "left": { "src": "alcor-inscriptions/frame-4-olive/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-olive/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-onyx": { "left": { "src": "alcor-inscriptions/frame-4-onyx/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-onyx/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-rose-gold": { "left": { "src": "alcor-inscriptions/frame-4-rose-gold/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-rose-gold/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-rose": { "left": { "src": "alcor-inscriptions/frame-4-rose/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-rose/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-smoky-quartz": { "left": { "src": "alcor-inscriptions/frame-4-smoky-quartz/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-smoky-quartz/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-soft-bronze": { "left": { "src": "alcor-inscriptions/frame-4-soft-bronze/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-soft-bronze/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-titanium-silver": { "left": { "src": "alcor-inscriptions/frame-4-titanium-silver/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-titanium-silver/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } }, "frame-4-espresso": { "left": { "src": "alcor-inscriptions/frame-4-solid/left.webp", "x": 0.436, "y": 0.43473, "maxWidth": 0.5, "fontSize": 0.032, "angle": -1, "directColor": true }, "right": { "src": "alcor-inscriptions/frame-4-solid/right.webp", "x": 0.576, "y": 0.43411, "maxWidth": 0.49, "fontSize": 0.032, "angle": 1, "directColor": true } } };
        // Dedicated, wearer-facing photographs. Physical side names are literal.
        const curatedInscriptionPhotos = {
                "performance-alpine": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-alpine/original/left.webp",
                                        "x": 0.32,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-alpine/original/right.webp",
                                        "x": 0.68,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-alpine/cobalt/left.webp",
                                        "x": 0.32,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-alpine/cobalt/right.webp",
                                        "x": 0.68,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-alpine/espresso/left.webp",
                                        "x": 0.32,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-alpine/espresso/right.webp",
                                        "x": 0.68,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-alpine/forest/left.webp",
                                        "x": 0.32,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-alpine/forest/right.webp",
                                        "x": 0.68,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-alpine/honey-amber/left.webp",
                                        "x": 0.32,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-alpine/honey-amber/right.webp",
                                        "x": 0.68,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-alpine/smoky-quartz/left.webp",
                                        "x": 0.32,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-alpine/smoky-quartz/right.webp",
                                        "x": 0.68,
                                        "y": 0.51,
                                        "maxWidth": 0.49,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "performance-aqua": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aqua/original/left.webp",
                                        "x": 0.3,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aqua/original/right.webp",
                                        "x": 0.7,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aqua/cobalt/left.webp",
                                        "x": 0.3,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aqua/cobalt/right.webp",
                                        "x": 0.7,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aqua/espresso/left.webp",
                                        "x": 0.3,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aqua/espresso/right.webp",
                                        "x": 0.7,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aqua/forest/left.webp",
                                        "x": 0.3,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aqua/forest/right.webp",
                                        "x": 0.7,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aqua/honey-amber/left.webp",
                                        "x": 0.3,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aqua/honey-amber/right.webp",
                                        "x": 0.7,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aqua/smoky-quartz/left.webp",
                                        "x": 0.3,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aqua/smoky-quartz/right.webp",
                                        "x": 0.7,
                                        "y": 0.51,
                                        "maxWidth": 0.32,
                                        "fontSize": 0.025,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "performance-terrain": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/original/left.webp",
                                        "x": 0.56,
                                        "y": 0.4021,
                                        "maxWidth": 0.522,
                                        "fontSize": 0.037,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/original/right.webp",
                                        "x": 0.454,
                                        "y": 0.40941,
                                        "maxWidth": 0.51,
                                        "fontSize": 0.037,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/cobalt/left.webp",
                                        "x": 0.56,
                                        "y": 0.369,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/cobalt/right.webp",
                                        "x": 0.44,
                                        "y": 0.38,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/espresso/left.webp",
                                        "x": 0.56,
                                        "y": 0.369,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/espresso/right.webp",
                                        "x": 0.44,
                                        "y": 0.38,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/forest/left.webp",
                                        "x": 0.56,
                                        "y": 0.369,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/forest/right.webp",
                                        "x": 0.44,
                                        "y": 0.38,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/honey-amber/left.webp",
                                        "x": 0.56,
                                        "y": 0.369,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/honey-amber/right.webp",
                                        "x": 0.44,
                                        "y": 0.38,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/onyx/left.webp",
                                        "x": 0.56,
                                        "y": 0.369,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/onyx/right.webp",
                                        "x": 0.44,
                                        "y": 0.38,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-terrain/smoky-quartz/left.webp",
                                        "x": 0.56,
                                        "y": 0.369,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-terrain/smoky-quartz/right.webp",
                                        "x": 0.44,
                                        "y": 0.38,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.03,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "performance-aero": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aero/original/left.webp",
                                        "x": 0.558,
                                        "y": 0.43866,
                                        "maxWidth": 0.504,
                                        "fontSize": 0.033,
                                        "angle": 1,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aero/original/right.webp",
                                        "x": 0.456,
                                        "y": 0.44597,
                                        "maxWidth": 0.534,
                                        "fontSize": 0.033,
                                        "angle": -2,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aero/espresso/left.webp",
                                        "x": 0.55,
                                        "y": 0.43,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aero/espresso/right.webp",
                                        "x": 0.44,
                                        "y": 0.445,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aero/forest/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aero/forest/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aero/honey-amber/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aero/honey-amber/right.webp",
                                        "x": 0.44,
                                        "y": 0.445,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aero/onyx/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aero/onyx/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-aero/smoky-quartz/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-aero/smoky-quartz/right.webp",
                                        "x": 0.44,
                                        "y": 0.445,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "performance-velocity": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-velocity/original/left.webp",
                                        "x": 0.518,
                                        "y": 0.42769,
                                        "maxWidth": 0.52,
                                        "fontSize": 0.035,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-velocity/original/right.webp",
                                        "x": 0.47,
                                        "y": 0.44231,
                                        "maxWidth": 0.556,
                                        "fontSize": 0.035,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-velocity/cobalt/left.webp",
                                        "x": 0.55,
                                        "y": 0.435,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-velocity/cobalt/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-velocity/espresso/left.webp",
                                        "x": 0.55,
                                        "y": 0.435,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-velocity/espresso/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-velocity/forest/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-velocity/forest/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.034,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-velocity/honey-amber/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-velocity/honey-amber/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/performance-velocity/smoky-quartz/left.webp",
                                        "x": 0.55,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/performance-velocity/smoky-quartz/right.webp",
                                        "x": 0.44,
                                        "y": 0.44,
                                        "maxWidth": 0.5,
                                        "fontSize": 0.033,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-1": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/original/left.webp",
                                        "x": 0.54,
                                        "y": 0.3891638795986623,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/original/right.webp",
                                        "x": 0.46,
                                        "y": 0.3773411371237458,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/champagne/left.webp",
                                        "x": 0.54,
                                        "y": 0.318227424749164,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/champagne/right.webp",
                                        "x": 0.46,
                                        "y": 0.33005016722408026,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "olive": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/olive/left.webp",
                                        "x": 0.54,
                                        "y": 0.2827591973244148,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/olive/right.webp",
                                        "x": 0.46,
                                        "y": 0.2709364548494983,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/honey-amber/left.webp",
                                        "x": 0.54,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/honey-amber/right.webp",
                                        "x": 0.46,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/onyx/left.webp",
                                        "x": 0.54,
                                        "y": 0.34187290969899675,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/onyx/right.webp",
                                        "x": 0.46,
                                        "y": 0.34187290969899675,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "tortoiseshell": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/tortoiseshell/left.webp",
                                        "x": 0.54,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/tortoiseshell/right.webp",
                                        "x": 0.46,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/soft-bronze/left.webp",
                                        "x": 0.54,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/soft-bronze/right.webp",
                                        "x": 0.46,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/brushed-gold/left.webp",
                                        "x": 0.54,
                                        "y": 0.412809364548495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/brushed-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.40098662207357855,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/rose-gold/left.webp",
                                        "x": 0.54,
                                        "y": 0.2591137123745818,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/rose-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.2827591973244148,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/titanium-silver/left.webp",
                                        "x": 0.54,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/titanium-silver/right.webp",
                                        "x": 0.46,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/smoky-quartz/left.webp",
                                        "x": 0.54,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/smoky-quartz/right.webp",
                                        "x": 0.46,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/forest/left.webp",
                                        "x": 0.54,
                                        "y": 0.3560602006688965,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/forest/right.webp",
                                        "x": 0.46,
                                        "y": 0.353695652173913,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/cobalt/left.webp",
                                        "x": 0.54,
                                        "y": 0.2591137123745818,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/cobalt/right.webp",
                                        "x": 0.46,
                                        "y": 0.24729096989966554,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-1/rose/left.webp",
                                        "x": 0.54,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-1/rose/right.webp",
                                        "x": 0.46,
                                        "y": 0.37024017467248904,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-2": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/original/left.webp",
                                        "x": 0.54,
                                        "y": 0.4114764826175869,
                                        "maxWidth": 0.45,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/original/right.webp",
                                        "x": 0.46,
                                        "y": 0.41550102249488746,
                                        "maxWidth": 0.45,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/espresso/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/espresso/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "olive": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/olive/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.45,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/olive/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.45,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/honey-amber/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/honey-amber/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/onyx/left.webp",
                                        "x": 0.54,
                                        "y": 0.4092622950819672,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/onyx/right.webp",
                                        "x": 0.46,
                                        "y": 0.4092622950819672,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "tortoiseshell": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/tortoiseshell/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/tortoiseshell/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/soft-bronze/left.webp",
                                        "x": 0.54,
                                        "y": 0.4092622950819672,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/soft-bronze/right.webp",
                                        "x": 0.46,
                                        "y": 0.4092622950819672,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/brushed-gold/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/brushed-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/rose-gold/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/rose-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/titanium-silver/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/titanium-silver/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/smoky-quartz/left.webp",
                                        "x": 0.54,
                                        "y": 0.4092622950819672,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/smoky-quartz/right.webp",
                                        "x": 0.46,
                                        "y": 0.4092622950819672,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/forest/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/forest/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/cobalt/left.webp",
                                        "x": 0.54,
                                        "y": 0.41449488752556235,
                                        "maxWidth": 0.45,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/cobalt/right.webp",
                                        "x": 0.46,
                                        "y": 0.41449488752556235,
                                        "maxWidth": 0.45,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-2/rose/left.webp",
                                        "x": 0.54,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-2/rose/right.webp",
                                        "x": 0.46,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.022,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-3": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/original/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/original/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/champagne/left.webp",
                                        "x": 0.54,
                                        "y": 0.4708384458077709,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/champagne/right.webp",
                                        "x": 0.46,
                                        "y": 0.5141022494887526,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/espresso/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/espresso/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "olive": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/olive/left.webp",
                                        "x": 0.54,
                                        "y": 0.4708384458077709,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/olive/right.webp",
                                        "x": 0.46,
                                        "y": 0.5211451942740286,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/honey-amber/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/honey-amber/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "tortoiseshell": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/tortoiseshell/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/tortoiseshell/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/soft-bronze/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/soft-bronze/right.webp",
                                        "x": 0.46,
                                        "y": 0.47285071574642124,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/brushed-gold/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/brushed-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/rose-gold/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/rose-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/titanium-silver/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/titanium-silver/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/smoky-quartz/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/smoky-quartz/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/forest/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/forest/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/cobalt/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/cobalt/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-3/rose/left.webp",
                                        "x": 0.54,
                                        "y": 0.46379550102249495,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-3/rose/right.webp",
                                        "x": 0.46,
                                        "y": 0.5080654396728017,
                                        "maxWidth": 0.44,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-5": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-5/original/left.webp",
                                        "x": 0.635,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-5/original/right.webp",
                                        "x": 0.365,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-5/champagne/left.webp",
                                        "x": 0.635,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-5/champagne/right.webp",
                                        "x": 0.365,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-5/onyx/left.webp",
                                        "x": 0.635,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-5/onyx/right.webp",
                                        "x": 0.365,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-5/soft-bronze/left.webp",
                                        "x": 0.635,
                                        "y": 0.4,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-5/soft-bronze/right.webp",
                                        "x": 0.365,
                                        "y": 0.4,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-5/rose-gold/left.webp",
                                        "x": 0.635,
                                        "y": 0.39959100204498976,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-5/rose-gold/right.webp",
                                        "x": 0.365,
                                        "y": 0.39959100204498976,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-5/titanium-silver/left.webp",
                                        "x": 0.635,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-5/titanium-silver/right.webp",
                                        "x": 0.365,
                                        "y": 0.4008163265306123,
                                        "maxWidth": 0.3,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-7": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-7/original/left.webp",
                                        "x": 0.557,
                                        "y": 0.40963190184049075,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-7/original/right.webp",
                                        "x": 0.438,
                                        "y": 0.42971370143149284,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-7/champagne/left.webp",
                                        "x": 0.557,
                                        "y": 0.4101024590163934,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-7/champagne/right.webp",
                                        "x": 0.438,
                                        "y": 0.4303073770491804,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-7/onyx/left.webp",
                                        "x": 0.557,
                                        "y": 0.4101024590163934,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-7/onyx/right.webp",
                                        "x": 0.438,
                                        "y": 0.4303073770491804,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-7/soft-bronze/left.webp",
                                        "x": 0.557,
                                        "y": 0.41047034764826174,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-7/soft-bronze/right.webp",
                                        "x": 0.438,
                                        "y": 0.4305930470347648,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-7/rose-gold/left.webp",
                                        "x": 0.557,
                                        "y": 0.40963190184049075,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-7/rose-gold/right.webp",
                                        "x": 0.438,
                                        "y": 0.42971370143149284,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-7/brushed-gold/left.webp",
                                        "x": 0.557,
                                        "y": 0.4101024590163934,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-7/brushed-gold/right.webp",
                                        "x": 0.438,
                                        "y": 0.4303073770491804,
                                        "maxWidth": 0.4,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-8": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-8/original/left.webp",
                                        "x": 0.53,
                                        "y": 0.44891428571428577,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-8/original/right.webp",
                                        "x": 0.47,
                                        "y": 0.48298367346938775,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-8/champagne/left.webp",
                                        "x": 0.53,
                                        "y": 0.44849180327868854,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-8/champagne/right.webp",
                                        "x": 0.47,
                                        "y": 0.48284016393442625,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-8/onyx/left.webp",
                                        "x": 0.53,
                                        "y": 0.44891428571428577,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-8/onyx/right.webp",
                                        "x": 0.47,
                                        "y": 0.48298367346938775,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-8/soft-bronze/left.webp",
                                        "x": 0.53,
                                        "y": 0.44891428571428577,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-8/soft-bronze/right.webp",
                                        "x": 0.47,
                                        "y": 0.48298367346938775,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-8/rose-gold/left.webp",
                                        "x": 0.53,
                                        "y": 0.44849180327868854,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-8/rose-gold/right.webp",
                                        "x": 0.47,
                                        "y": 0.48284016393442625,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-8/titanium-silver/left.webp",
                                        "x": 0.53,
                                        "y": 0.44891428571428577,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-8/titanium-silver/right.webp",
                                        "x": 0.47,
                                        "y": 0.48298367346938775,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.015,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-4": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/original/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/original/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/champagne/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/champagne/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/espresso/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/espresso/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "olive": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/olive/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/olive/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/honey-amber/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/honey-amber/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/onyx/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/onyx/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/soft-bronze/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/soft-bronze/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/brushed-gold/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/brushed-gold/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/rose-gold/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/rose-gold/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/titanium-silver/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/titanium-silver/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/smoky-quartz/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/smoky-quartz/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/forest/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/forest/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/cobalt/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/cobalt/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-4/rose/left.webp",
                                        "x": 0.56,
                                        "y": 0.3644478527607362,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-4/rose/right.webp",
                                        "x": 0.44,
                                        "y": 0.43071779141104294,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.023,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-6": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/original/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/original/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/champagne/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/champagne/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/espresso/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/espresso/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "olive": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/olive/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/olive/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/honey-amber/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/honey-amber/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/onyx/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/onyx/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/soft-bronze/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/soft-bronze/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/brushed-gold/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/brushed-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/rose-gold/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/rose-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/titanium-silver/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/titanium-silver/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "tortoiseshell": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/tortoiseshell/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/tortoiseshell/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/forest/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/forest/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/cobalt/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/cobalt/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-6/rose/left.webp",
                                        "x": 0.522,
                                        "y": 0.3975828220858896,
                                        "maxWidth": 0.414,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-6/rose/right.webp",
                                        "x": 0.46,
                                        "y": 0.40461145194274034,
                                        "maxWidth": 0.42,
                                        "fontSize": 0.024,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-9": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/original/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/original/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/champagne/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/champagne/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/espresso/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/espresso/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "olive": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/olive/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/olive/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/smoky-quartz/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/smoky-quartz/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/onyx/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/onyx/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/soft-bronze/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/soft-bronze/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/brushed-gold/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/brushed-gold/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/rose-gold/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/rose-gold/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/titanium-silver/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/titanium-silver/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "tortoiseshell": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/tortoiseshell/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/tortoiseshell/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/forest/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/forest/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/cobalt/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/cobalt/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-9/rose/left.webp",
                                        "x": 0.58,
                                        "y": 0.37376122448979593,
                                        "maxWidth": 0.46,
                                        "fontSize": 0.02184,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-9/rose/right.webp",
                                        "x": 0.442,
                                        "y": 0.4388938775510204,
                                        "maxWidth": 0.48,
                                        "fontSize": 0.0234,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                },
                "frame-10": {
                        "original": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/original/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/original/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "champagne": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/champagne/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/champagne/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "espresso": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/espresso/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/espresso/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "honey-amber": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/honey-amber/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/honey-amber/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "smoky-quartz": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/smoky-quartz/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/smoky-quartz/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "onyx": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/onyx/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/onyx/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "soft-bronze": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/soft-bronze/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/soft-bronze/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "brushed-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/brushed-gold/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/brushed-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose-gold": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/rose-gold/left.webp",
                                        "x": 0.536,
                                        "y": 0.38553374233128834,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/rose-gold/right.webp",
                                        "x": 0.46,
                                        "y": 0.3795092024539878,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "titanium-silver": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/titanium-silver/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/titanium-silver/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "tortoiseshell": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/tortoiseshell/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/tortoiseshell/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "forest": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/forest/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/forest/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "cobalt": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/cobalt/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/cobalt/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        },
                        "rose": {
                                "left": {
                                        "src": "alcor-inscriptions/frame-10/rose/left.webp",
                                        "x": 0.536,
                                        "y": 0.38678775510204083,
                                        "maxWidth": 0.436,
                                        "fontSize": 0.02808,
                                        "angle": 0,
                                        "directColor": true
                                },
                                "right": {
                                        "src": "alcor-inscriptions/frame-10/rose/right.webp",
                                        "x": 0.46,
                                        "y": 0.3807755102040817,
                                        "maxWidth": 0.43,
                                        "fontSize": 0.02964,
                                        "angle": 0,
                                        "directColor": true
                                }
                        }
                }
        };
        function inscriptionAsset(c, side) {
                const b = base(c.shape);
                let key = b.src.split('/').pop().replace('.webp', '');
                const finishPhoto = namedFinish(c, b);
                const finishSlug = originalFinish(c, b) ? 'original' : finishPhoto?.split('/').pop().replace('.webp', '');
                // These photos are named by the wearer's physical side, not by the camera-facing side.
                const dedicated = curatedInscriptionPhotos[key]?.[finishSlug]?.[side.toLowerCase()];
                if (dedicated) return dedicated;
                if (key === 'frame-4' && String(c.color).toLowerCase() !== String(b.color).toLowerCase()) {
                        const product = aiColorPhotos[b.shape]?.[String(c.color).toLowerCase()];
                        const named = product ? 'frame-4-' + product.split('/').pop().replace('.webp', '') : '';
                        key = inscriptionPhotos[named] ? named : 'frame-4-solid';
                }
                // The physical left/right sides use the opposite camera-facing photographs.
                return inscriptionPhotos[key]?.[side.toLowerCase() === "left" ? "right" : "left"];
        }
        async function inscriptionPhoto(c, side, size = 1600) {
                const b = base(c.shape), asset = inscriptionAsset(c, side);
                if (!asset) throw Error('No temple photograph.');
                const image = await loadImage(asset.src);
                const w = Math.min(size, image.naturalWidth), h = Math.round(w * image.naturalHeight / image.naturalWidth);
                const cv = canvas(w, h), ctx = cv.getContext('2d');
                ctx.imageSmoothingQuality = 'high'; ctx.drawImage(image, 0, 0, w, h);
                cv.alcorInscriptionOriginal = !asset.directColor && !originalFinish(c, b);
                // Place live inscription text in the measured flat region of the actual temple.
                const value = Array.from(String(c['inscription' + side] || '')).slice(0, 40).join('');
                if (value) {
                        const x = asset.x * w, y = asset.y * h, maxWidth = asset.maxWidth * w;
                        const family = c.inscriptionFont === 'Contemporary' ? 'Arial, sans-serif' : c.inscriptionFont === 'Handwritten' ? 'italic Georgia, serif' : 'Georgia, serif';
                        const font = sz => family.startsWith('italic') ? 'italic ' + sz + 'px Georgia, serif' : sz + 'px ' + family;
                        let fs = Math.max(4, asset.fontSize * w); ctx.font = font(fs);
                        if (ctx.measureText(value).width > maxWidth) fs *= maxWidth / ctx.measureText(value).width;
                        ctx.save(); ctx.translate(x, y); ctx.rotate(asset.angle * Math.PI / 180); ctx.font = font(fs);
                        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                        if (c.inscriptionInk === 'Tone-on-tone') {
                                // Pick a gentle tonal contrast from the underlying photograph, not an unrelated ink.
                                const sample = ctx.getImageData(Math.max(0, Math.min(w - 1, Math.round(x))), Math.max(0, Math.min(h - 1, Math.round(y))), 1, 1).data;
                                const lighter = luma(sample[0], sample[1], sample[2]) < 130;
                                ctx.fillStyle = 'rgb(' + [0, 1, 2].map(i => Math.round(clamp(sample[i] + (lighter ? 45 : -43)))).join(',') + ')';
                        } else {
                                ctx.fillStyle = ink[c.inscriptionInk] || ink['Soft Bronze'];
                        }
                        ctx.shadowColor = 'rgba(30,20,12,0.42)'; ctx.shadowBlur = Math.max(.4, fs * .045); ctx.shadowOffsetY = Math.max(.3, fs * .035);
                        ctx.fillText(value, 0, 0, maxWidth); ctx.restore();
                }
                return cv;
        }
        function inscription(c, side, size = 640) {
                const b = base(c.shape), im = new Image();
                im.alt = b.shape + ' ' + (!originalFinish(c, b) && !inscriptionAsset(c, side)?.directColor ? 'original finish ' : '') + side.toLowerCase() + ' ' + (['Alpine', 'Aqua'].includes(b.shape) ? 'inner strap' : 'inner temple') + ' inscription preview';
                im.decoding = 'async'; im.style.width = '100%'; im.style.height = 'auto'; im.style.display = 'block';
                const asset = inscriptionAsset(c, side);
                // Use a selected-color photo immediately while personalized text renders.
                if (asset) im.src = asset.src;
                if (asset && !c['inscription' + side]) return im;
                inscriptionPhoto(c, side, size).then(cv => { im.src = cv.toDataURL('image/webp', .94); }).catch(() => { if (asset) im.src = asset.src; im.alt += ' (personalization unavailable)'; });
                return im;
        }
        function button(label, action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = action; return b }
        function setView(v) { view = v; $('atelierExtra').hidden = true; render() }
        function library(c) {
                const colorTab = tab === 'personal' || tab === 'all';
                const key = [c.shape, tab, colorTab ? '' : c.color, c.material, c.finish, c.hardware, c.lensLook, c.tint, c.lensMaterial, $('season').value].join('|');
                const el = $('atelierLibrary'), b = base(c.shape), currentTab = tab;
                if (key === libraryKey) {
                        // Selecting a new color highlights its tile without repainting the entire palette.
                        el.querySelectorAll('[data-preview-key]').forEach(tile => {
                                const patch = JSON.parse(tile.dataset.previewKey.slice(tile.dataset.previewKey.indexOf('|') + 1));
                                tile.setAttribute('aria-pressed', String(Object.entries(patch).every(([k, v]) => c[k] === v)));
                        });
                        return;
                }
                libraryKey = key;
                const focusKey = document.activeElement?.closest('#atelierLibrary button')?.dataset.previewKey;
                el.replaceChildren();
                const paletteNote = $('paletteNote');
                if (paletteNote) {
                        paletteNote.textContent = 'Explore signature colors or discover your seasonal palette.';
                }
                document.querySelectorAll('[data-library]').forEach(control => control.setAttribute('aria-pressed', String(control.dataset.library === currentTab)));
                let items = currentTab === 'finishes' ? ['Polished', 'Matte', 'Satin', 'Brushed'].map(n => [n, { finish: n }]) :
                        currentTab === 'materials' ? materials.map(n => [n, { material: n }]) :
                                currentTab === 'hardware' ? [...$('atelierHardware').options].map(o => [o.value, { hardware: o.value }]) :
                                        currentTab === 'lensmaterials' ? [...$('lensMaterial').options].map(o => [o.value, { lensMaterial: o.value }]) :
                                                currentTab === 'lenses' ? [...$('lensLook').options].map(o => [o.value, { lensLook: o.value }]) :
                                                        colorsFor(b).map(([n, h]) => [n, { color: h }]);
                if (currentTab === 'personal') {
                        const recommended = palettes[$('season').value] || [];
                        items = [...recommended.filter(h => colorsFor(b).some(p => p[1] === h)).map((h, i) => ['Personal tone ' + (i + 1), { color: h }]), ...items];
                }
                const detailTabs = ['finishes', 'materials', 'hardware'];
                // Every option uses the same high-resolution photographic color renderer.
                for (const [n, patch] of items) {
                        const tile = button('', () => {
                                for (const [k, v] of Object.entries(patch)) $(k === 'finish' ? 'atelierFinish' : k === 'hardware' ? 'atelierHardware' : k).value = v;
                                if (patch.lensMaterial) $('lensMaterial').dispatchEvent(new Event('change'));
                                render();
                        });
                        tile.classList.add('atelier-preview-tile');
                        tile.dataset.previewKey = n + '|' + JSON.stringify(patch);
                        tile.setAttribute('aria-pressed', String(Object.entries(patch).every(([k, v]) => c[k] === v)));
                        const label = document.createElement('span'); label.className = 'atelier-preview-label'; label.textContent = n;
                        tile.append(label);
                        if (currentTab === 'lensmaterials') {
                                tile.classList.add('atelier-preview-text-only');
                                const note = document.createElement('small'); note.className = 'atelier-preview-note';
                                note.textContent = ({ 'Standard optical resin': 'General-purpose optical material', Polycarbonate: 'Impact-resistant material option', Trivex: 'Lightweight impact-resistant material option', 'High-index': 'Potentially thinner lenses depending on prescription' })[n] + ' — appearance depends on prescription and design.';
                                tile.append(note); el.append(tile); continue;
                        }
                        if ([...detailTabs, 'lenses'].includes(currentTab)) {
                                const note = document.createElement('small'); note.className = 'atelier-preview-note'; note.textContent = 'Simulated appearance'; tile.append(note);
                        }
                        const perspective = detailTabs.includes(currentTab) && generatedView(b, 'detail') ? 'detail' : 'product';
                        const source = previewSource({ ...c, ...patch }, b, perspective);
                        const media = document.createElement('span'); media.className = 'atelier-preview-media';
                        const im = new Image(); im.alt = ''; im.decoding = 'async';
                        const stillCurrent = () => tile.isConnected && libraryKey === key;
                        const nativeRatio = () => { if (stillCurrent() && im.naturalWidth && im.naturalHeight) media.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight; };
                        media.append(im); tile.prepend(media); tile.setAttribute('aria-busy', 'true'); el.append(tile);
                        const renderSimulation = () => {
                                if (!stillCurrent()) return;
                                im.onload = nativeRatio;
                                im.onerror = () => { if (stillCurrent() && im.getAttribute('src') !== b.src) im.src = b.src; };
                                im.src = source;
                                studioPhoto({ ...c, ...patch }, 640, perspective).then(cv => {
                                        if (!stillCurrent()) return;
                                        media.style.aspectRatio = cv.width + ' / ' + cv.height;
                                        cv.setAttribute('aria-hidden', 'true');
                                        media.replaceChildren(cv); tile.removeAttribute('aria-busy');
                                        tile.title = photoNotice(cv, { ...c, ...patch }, b) || 'Alcor product photograph';
                                }).catch(() => {
                                        if (!stillCurrent()) return;
                                        tile.removeAttribute('aria-busy'); tile.title = 'Customized preview unavailable; original photograph shown';
                                        const note = document.createElement('small'); note.className = 'atelier-preview-note'; note.textContent = 'Original image — preview unavailable'; tile.append(note);
                                });
                        };
                        renderSimulation();
                }
                if (focusKey) {
                        const replacement = [...el.querySelectorAll('button')].find(x => x.dataset.previewKey === focusKey);
                        replacement?.focus({ preventScroll: true });
                }
        }
        render = function () {
                const c = config(), b = base(c.shape), token = ++serial; updateSelectedColor(c, b); if (last !== c.shape) { last = c.shape; view = 'product'; libraryKey = ''; $('atelierExtra').hidden = true } const p = $('framePreview'); const focused = document.activeElement; const focusLabel = focused?.closest('#atelierThumbs,#atelierColors') ? focused.getAttribute('aria-label') || focused.textContent : null;
                const isInscription = view === 'left' || view === 'right';
                const photoView = view === 'product' || !!generatedView(b, view) || isInscription;
                if (photoView) {
                        p.setAttribute('aria-busy', 'true');
                        // If coming from a drawing/inscription, immediately show a photograph
                        // rather than retaining a drawing until the customized canvas arrives.
                        if (!p.querySelector('canvas, img')) {
                                // Do not insert an undecoded image or a labeled drawing. The
                                // completed photo renderer below performs the atomic replacement.
                                if (p.querySelector('svg')) p.replaceChildren();
                        }
                } else {
                        p.classList.remove('native-photo');
                        p.style.removeProperty('--native-aspect'); p.style.removeProperty('aspect-ratio');
                        p.removeAttribute('aria-busy');
                } $('atelierName').textContent = b.shape; $('atelierCollection').textContent = b.group + ' COLLECTION'; $('specs').textContent = c.material + ' · ' + frameColorName(c.color, b) + ' · ' + c.width + ' mm'; for (const k of ['width', 'lensWidth', 'bridgeWidth', 'templeLength']) $(k + 'Out').textContent = c[k] + ' mm'; const notice = $('atelierNotice'); for (const [id, v] of [['productView', 'product'], ['frontView', 'front'], ['sideView', 'side'], ['rotate', 'detail']]) $(id).setAttribute('aria-pressed', String(view === v)); notice.textContent = ''; if (generatedView(b, view)) {
                        const selected = view, key = b.src.split('/').pop().replace('.webp', '');
                        const scale = selected === 'side' ? Number(c.templeLength) / 145 : selected === 'front' ? Number(c.width) / 138 : 1;
                        notice.textContent = '';

                        photo(c, 1800, selected).then(cv => {
                                if (token !== serial) return;
                                cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', b.shape + (cv.alcorAngleFallback ? ' product photograph, requested angle not yet available' : cv.alcorAlternate?.mirrored ? ' mirrored opposite-side concept' : ' ' + selected + ' view'));
                                showFullAngle(p, cv, cv.alcorAngleFallback ? 1 : scale, key, cv.alcorAngleFallback ? 'product' : selected);
                                if (cv.alcorAlternate) { notice.textContent = alternatePhotoNotice(cv, c, b); notice.hidden = !notice.textContent.trim(); }
                                else { notice.textContent = photoNotice(cv, c, b); notice.hidden = !notice.textContent.trim(); }
                        }).catch(async () => {
                                if (token !== serial) return;
                                try {
                                        const source = await loadImage(generatedView(b, selected));
                                        if (token !== serial) return;
                                        const im = new Image(); im.src = source.src; im.alt = b.shape + ' original ' + selected + ' concept';
                                        im.width = source.naturalWidth; im.height = source.naturalHeight;
                                        showFullAngle(p, source, scale, key, selected, im.alt);
                                        notice.textContent = 'Customization unavailable for this view; original concept shown.'; notice.hidden = false;
                                } catch { if (token === serial) { p.removeAttribute('aria-busy'); notice.textContent = 'View unavailable.'; notice.hidden = false; } }
                        });
                } else if (view === 'front' || view === 'side') { p.replaceChildren(geometry(c, view === 'side')) } else if (view === 'left' || view === 'right') {
                        const selected = view, side = view === 'left' ? 'Left' : 'Right';
                        notice.textContent = ''; notice.hidden = true;
                        inscriptionPhoto(c, side, 1800).then(cv => {
                                if (token !== serial) return;
                                showFullAngle(p, cv, 1, '', selected, b.shape + ' ' + side.toLowerCase() + ' ' + (['Alpine', 'Aqua'].includes(b.shape) ? 'inner strap' : 'inner temple') + ' inscription preview');
                                if (cv.alcorInscriptionOriginal) { notice.textContent = 'Inscription placement on original hardware; a matching finish photograph is not yet available for this view.'; notice.hidden = false; }
                        }).catch(() => {
                                if (token !== serial) return;
                                p.removeAttribute('aria-busy'); notice.textContent = 'Inscription preview unavailable. Check that alcor-inscriptions is installed.'; notice.hidden = false;
                        });
                } else {
                        studioPhoto(c, 1800).then(cv => {
                                if (token !== serial) return;
                                cv.setAttribute('role', 'img');
                                cv.setAttribute('aria-label', c.shape + (cv.alcorFinishPhoto ? ' AI-rendered finish photograph' : ' original product photograph'));
                                notice.textContent = photoNotice(cv, c, b);
                                notice.hidden = !notice.textContent.trim();
                                const ratio = b.shape === 'Alpine' ? 1.6 : cv.width / cv.height;
                                p.classList.remove('detail', 'clarity-limited'); p.classList.add('native-photo'); p.style.setProperty('--native-aspect', String(ratio));
                                p.style.setProperty('aspect-ratio', String(ratio)); p.replaceChildren(cv); p.removeAttribute('aria-busy');
                        }).catch(async () => {
                                if (token !== serial) return;
                                try { const original = await loadImage(b.src); if (token !== serial) return; showFullAngle(p, original, 1, '', 'product', b.shape + ' original product photograph'); notice.textContent = 'Selected finish unavailable; original photograph shown.'; notice.hidden = false; }
                                catch { if (token === serial) { p.removeAttribute('aria-busy'); notice.textContent = 'Original photograph unavailable.'; notice.hidden = false; } }
                        })
                }

                notice.hidden = !notice.textContent.trim();
                const thumbs = $('atelierThumbs'); thumbs.replaceChildren(); for (const [v, n] of [['product', 'Product'], ['front', 'Front view'], ['side', 'Side view'], ['detail', 'Detail view'], ['left', 'Left inscription'], ['right', 'Right inscription'], ...(generatedView(b, 'alternate') ? [['alternate', 'Alternate angle']] : [])]) { const bt = button(n, () => setView(v)); bt.setAttribute('aria-pressed', String(v === view)); if (v === 'alternate' && generatedView(b, v)) { const first = alternatePhotoSources(c, b)[0]; const im = new Image(); im.alt = ''; im.decoding = 'async'; if (first) { if (first.mirrored) im.style.transform = 'scaleX(-1)'; im.src = first.src; } bt.prepend(im); photo(c, 220, v).then(cv => { if (token !== serial) return; const next = new Image(); next.alt = ''; next.decoding = 'async'; next.src = cv.toDataURL('image/webp', .92); const swap = () => { if (token === serial && im.isConnected) im.replaceWith(next); }; if (next.decode) next.decode().then(swap).catch(() => { }); else next.onload = swap; }).catch(() => { }); } else if (generatedView(b, v)) { const im = new Image(); im.src = previewSource(c, b, v); im.alt = ''; bt.prepend(im); photo(c, 220, v).then(cv => { if (token === serial) { im.src = cv.toDataURL('image/webp', .92); if (cv.alcorAngleFallback) { bt.title = n + ' photograph not installed; product shown'; bt.setAttribute('aria-label', bt.title); } } }).catch(() => { }); bt.lastChild.textContent = n; } else if (v === 'product') { const im = new Image(); im.src = previewSource(c, b, 'product'); im.alt = ''; bt.prepend(im); studioPhoto(c, 220).then(cv => { if (token === serial) im.src = cv.toDataURL('image/webp', .85) }).catch(() => { }); } else bt.prepend(v === 'front' || v === 'side' ? geometry(c, v === 'side') : inscription(c, v === 'left' ? 'Left' : 'Right', 260)); thumbs.append(bt) } const sw = $('atelierColors'); sw.replaceChildren(); for (const [n, h] of colorsFor(b)) { const bt = button('', () => { $('color').value = h; render() }); bt.style.background = h; bt.title = n; bt.setAttribute('aria-label', n); bt.setAttribute('aria-pressed', String(c.color === h)); sw.append(bt) } for (const s of ['Left', 'Right']) { const e = $('engrave' + s); e.replaceChildren(inscription(c, s)); if (e.previousElementSibling?.tagName === 'SMALL') e.previousElementSibling.textContent = s + (['Alpine', 'Aqua'].includes(b.shape) ? ' inner strap' : ' inner temple') + ' · lettering preview'; } const engravingNote = document.querySelector('.engrave-demo')?.nextElementSibling; if (engravingNote?.tagName === 'SMALL') engravingNote.textContent = 'Inscription placement is a photographic concept preview.' + (['Left', 'Right'].some(side => !originalFinish(c, b) && !inscriptionAsset(c, side)?.directColor) ? ' Some finishes use original hardware.' : ''); library(c); if (focusLabel) { const replacement = [...$('atelierThumbs').querySelectorAll('button'), ...$('atelierColors').querySelectorAll('button')].find(x => (x.getAttribute('aria-label') || x.textContent) === focusLabel); replacement?.focus({ preventScroll: true }) }
        };
        for (const id of ['productView', 'frontView', 'sideView', 'rotate']) $(id).onclick = () => setView(({ productView: 'product', frontView: 'front', sideView: 'side', rotate: 'detail' })[id]); document.querySelectorAll('[data-library]').forEach(b => b.onclick = () => { if (!['personal', 'all'].includes(b.dataset.library)) return; tab = b.dataset.library; libraryKey = ''; library(config()) });
        colorState.addEventListener('input', event => { event.stopImmediatePropagation(); render(); }, true);
        for (const id of [...extras, 'material', 'atelierFinish', 'atelierHardware']) $(id).addEventListener('input', () => { if (id.startsWith('inscription')) view = id === 'inscriptionRight' ? 'right' : id === 'inscriptionLeft' ? 'left' : activeSide.toLowerCase(); else if (['lensWidth', 'bridgeWidth', 'templeLength'].includes(id)) view = id === 'templeLength' ? 'side' : 'front'; else if (!['detail', 'left', 'right'].includes(view) && !generatedView(base(config().shape), view)) view = 'product'; render() }); $('width').addEventListener('input', () => setView('front')); /* Additional Scripture inspiration presets. Preserve the existing choices and side mapping. */
        const signaturePresetSelect = $('inscriptionPreset');
        const datePreset = Array.from(signaturePresetSelect.options).find(option => option.value === 'J ♡ M|06.14.2024') || null;
        for (const [label, value] of [
                ['Love · 1 Corinthians 16:14', 'Let all that you do be done in love|1 Corinthians 16:14'],
                ['Gratitude · 1 Thessalonians 5:18', 'Give thanks in all circumstances|1 Thessalonians 5:18']
        ]) {
                if (!Array.from(signaturePresetSelect.options).some(option => option.value === value)) {
                        signaturePresetSelect.add(new Option(label, value), datePreset);
                }
        }
        $('inscriptionPreset').onchange = () => { if (!$('inscriptionPreset').value) return; const [a = '', b = ''] = $('inscriptionPreset').value.split('|'); $('inscriptionLeft').value = a; $('inscriptionRight').value = b; setView('left') }; for (const s of ['Left', 'Right']) $('inscription' + s).onfocus = () => { activeSide = s }; for (const s of ['♡', '∞', '✧', '✝', '+', '&', '·']) $('signatureSymbols').append(button(s, () => { const e = $('inscription' + activeSide); const start = e.selectionStart ?? e.value.length, end = e.selectionEnd ?? start; const next = e.value.slice(0, start) + s + e.value.slice(end); if (next.length > 40) return; e.value = next; $('inscriptionPreset').value = ''; setView(activeSide.toLowerCase()); e.focus(); e.setSelectionRange(start + s.length, start + s.length) }));
        function validCreation(c) { return !!(c && typeof c === 'object' && catalog.some(b => b.shape === c.shape) && typeof c.color === 'string' && /^#[0-9a-f]{6}$/i.test(c.color) && Number.isFinite(Number(c.width)) && Number(c.width) >= 120 && Number(c.width) <= 155) }
        function restore(c) { if (!validCreation(c)) return false; c = { ...c, lensLook: normalizeLensLook(c.lensLook) }; $('inscriptionPreset').value = ''; $('includeInscription').checked = false; for (const side of ['Left', 'Right']) $('inscription' + side).value = ''; for (const k of extras) { if (c[k] != null) { if ($(k).type === 'checkbox') $(k).checked = c[k] === true; else if (k === 'inscriptionLeft' || k === 'inscriptionRight') $(k).value = String(c[k]).slice(0, 40); else $(k).value = c[k] } } for (const [k, id] of [['finish', 'atelierFinish'], ['hardware', 'atelierHardware'], ['title', 'atelierTitle']]) if (c[k] != null) $(id).value = c[k]; apply(c); $('lensMaterial').dispatchEvent(new Event('change')); setView('product'); return true }
        $('save').onclick = () => saveStudioCreation(); $('restoreSaved').onclick = () => { const c = load('alcor-bespoke-v2'); if (restore(c)) { $('studioStatus').textContent = 'Saved creation restored.' } else $('studioStatus').textContent = c ? 'Saved creation is invalid or incompatible.' : 'No saved creation yet.' }; $('reset').onclick = () => { restore({ ...base($('shape').value), finish: 'Original finish', hardware: 'Original hardware', title: '', lensLook: 'Original', lensMaterial: 'Standard optical resin', tint: 40, lensWidth: 50, bridgeWidth: 20, templeLength: 145, inscriptionLeft: '', inscriptionRight: '', inscriptionFont: 'Classic serif', inscriptionInk: 'Soft Bronze', includeInscription: false }); $('studioStatus').textContent = 'Original design restored.' };
        $('atelierCompare').onclick = async () => { mirrorCleanup(); const e = $('atelierExtra'), saved = load('alcor-bespoke-v2'); e.hidden = false; e.replaceChildren(); if (!validCreation(saved)) { e.textContent = 'Save a valid creation first.'; return } const grid = document.createElement('div'); grid.className = 'atelier-compare-grid'; e.append(grid); for (const [n, c] of [['Saved', saved], ['Current', config()]]) { const d = document.createElement('div'), h = document.createElement('h3'); h.textContent = n; d.append(h); grid.append(d); try { const cv = await photo(c, 450); d.append(cv) } catch { const fallback = new Image(); fallback.src = base(c.shape).src; fallback.alt = 'Original frame; customized preview unavailable'; d.append(fallback) } const p = document.createElement('p'); p.textContent = [c.shape, c.color, c.finish, normalizeLensLook(c.lensLook), c.width + ' mm'].join(' · '); d.append(p) } };
        $('export').onclick = async () => { try { const c = config(), cv = await photo(c), data = cv.toDataURL('image/jpeg', .9), rows = Object.entries(c).filter(([k]) => k !== 'includeInscription' && (c.includeInscription || !k.startsWith('inscription'))).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join(''); const html = `<!doctype html><meta charset="utf-8"><title>Alcor Design Certificate</title><style>body{background:#f4f1ea;color:#44301f;font:18px Georgia;max-width:750px;margin:40px auto;padding:25px}img{width:100%}dt{font-weight:bold}dd{margin:0 0 12px}</style><h1>✧ ALCOR</h1><h2>${esc(c.title || c.shape)}</h2><img src="${data}" alt="Product photograph"><dl>${rows}</dl>${c.includeInscription ? '<h2>Personal Signature</h2>' + ['Left', 'Right'].map(side => '<h3>' + side + ' temple</h3>' + inscription(c, side).outerHTML).join('') : ''}<p>Concept design, not a manufacturing specification.</p>`; const url = URL.createObjectURL(new Blob([html], { type: 'text/html' })), a = document.createElement('a'); a.href = url; a.download = 'alcor-design-certificate.html'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000); $('studioStatus').textContent = 'Certificate download requested.' } catch { $('studioStatus').textContent = 'Certificate unavailable.' } };
        // Private portrait fitting: masked front-view photograph, no upload or persistence.
        let mirrorCleanup = () => { };
        $('tryon').onclick = () => {
                mirrorCleanup(); const el = $('atelierExtra'); el.hidden = false; el.replaceChildren(); $('tryon').setAttribute('aria-pressed', 'true');
                const title = document.createElement('h3'); title.textContent = 'Your private fitting mirror'; const note = document.createElement('p'); note.textContent = 'Choose a straight-on portrait. Adjust the original-finish photographic overlay manually. This is a styling simulation, not a measured fit. Your photo stays in this browser.';
                const input = document.createElement('input'); input.type = 'file'; input.accept = 'image/*'; input.setAttribute('aria-label', 'Choose private portrait');
                const stage = document.createElement('div'); stage.className = 'mirror-stage'; const portrait = new Image(); portrait.alt = 'Your private portrait'; portrait.hidden = true; const overlay = canvas(1, 1); overlay.className = 'mirror-overlay'; overlay.hidden = true; overlay.setAttribute('role', 'img'); overlay.setAttribute('aria-label', 'Simulated eyewear overlay'); overlay.setAttribute('role', 'img'); stage.append(portrait, overlay);
                const status = document.createElement('p'); status.setAttribute('role', 'status'); const controls = document.createElement('div'); controls.className = 'mirror-controls'; let url = '', version = 0, disposed = false;
                const sliders = {}; for (const [key, label, min, max, value] of [['x', 'Horizontal position', 0, 100, 50], ['y', 'Vertical position', 0, 100, 43], ['scale', 'Eyewear size', 15, 100, 52], ['angle', 'Tilt', -30, 30, 0]]) { const l = document.createElement('label'); l.textContent = label; const r = document.createElement('input'); r.type = 'range'; r.min = min; r.max = max; r.value = value; const out = document.createElement('output'); out.textContent = value; r.oninput = () => { out.textContent = r.value; position() }; l.append(r, out); controls.append(l); sliders[key] = r; }
                function position() { overlay.style.left = sliders.x.value + '%'; overlay.style.top = sliders.y.value + '%'; overlay.style.width = sliders.scale.value + '%'; overlay.style.transform = `translate(-50%,-50%) rotate(${sliders.angle.value}deg)`; }
                async function refresh() { const token = ++version; const c = config(), b = base(c.shape), name = b.src.split('/').pop().replace('.webp', '') + '-front'; try { const [cv, f, l, h] = await Promise.all([photo(c, 900, 'front', true), ...['frame', 'lens', 'hardware'].map(k => loadImage('alcor-masks-hd/' + name + '-' + k + '.png'))]); if (disposed || token !== version) return; const w = cv.width, ht = cv.height, m = canvas(w, ht), ctx = m.getContext('2d'); const masks = [f, l, h].map(im => { ctx.clearRect(0, 0, w, ht); ctx.drawImage(im, 0, 0, w, ht); return ctx.getImageData(0, 0, w, ht).data }); const x = cv.getContext('2d'), d = x.getImageData(0, 0, w, ht); let left = w, right = -1, top = ht, bottom = -1; for (let i = 0; i < d.data.length; i += 4) { const a = Math.max(masks[0][i], masks[2][i], masks[1][i] * (b.lens === 'Clear' && !tints[normalizeLensLook(c.lensLook)] ? 0.06 : Math.max(.15, Number(c.tint) / 100))); d.data[i + 3] = a; if (a > 40) { const px = i / 4 % w, py = Math.floor(i / 4 / w); left = Math.min(left, px); right = Math.max(right, px); top = Math.min(top, py); bottom = Math.max(bottom, py) } } if (right < left) throw Error('Empty mask'); x.putImageData(d, 0, 0); overlay.width = right - left + 1; overlay.height = bottom - top + 1; overlay.getContext('2d').drawImage(cv, left, top, overlay.width, overlay.height, 0, 0, overlay.width, overlay.height); overlay.hidden = portrait.hidden; position(); status.textContent = 'Adjust the overlay to align with your eyes. Original frame finish is shown for fitting; cutout edges are approximate.'; } catch { if (!disposed && token === version) { overlay.hidden = true; status.textContent = 'Photographic overlay unavailable for this selection.' } } }
                function clear() { version++; if (url) URL.revokeObjectURL(url); url = ''; portrait.removeAttribute('src'); portrait.hidden = true; overlay.hidden = true; input.value = ''; status.textContent = 'Portrait removed.'; }
                input.onchange = () => { version++; if (url) URL.revokeObjectURL(url); url = ''; portrait.hidden = true; overlay.hidden = true; const file = input.files[0]; if (!file) return; if (!file.type.startsWith('image/') || file.size > 20 * 1024 * 1024) { status.textContent = 'Choose an image smaller than 20 MB.'; return } url = URL.createObjectURL(file); portrait.onload = () => { if (disposed) return; portrait.hidden = false; refresh() }; portrait.onerror = () => { status.textContent = 'Unable to open this image.' }; portrait.src = url; };
                const close = () => { clear(); disposed = true; el.hidden = true; el.replaceChildren(); $('tryon').setAttribute('aria-pressed', 'false'); observer.disconnect(); }; const observer = new MutationObserver(() => { if (el.hidden || !el.contains(stage)) closeIfDetached() }); function closeIfDetached() { clear(); disposed = true; observer.disconnect(); $('tryon').setAttribute('aria-pressed', 'false'); } observer.observe(el, { attributes: true, attributeFilter: ['hidden'], childList: true }); mirrorCleanup = () => { if (!disposed) close() };
                el.append(title, note, input, stage, controls, button('Refresh eyewear', refresh), button('Reset positioning', () => { for (const [k, v] of Object.entries({ x: 50, y: 43, scale: 52, angle: 0 })) { sliders[k].value = v; sliders[k].oninput() } }), button('Remove portrait', clear), button('Close fitting mirror', close), status); position();
        };
        function signatureCounts() { for (const side of ['Left', 'Right']) { $('count' + side).textContent = $('inscription' + side).value.length + ' / 40'; } };
        for (const side of ['Left', 'Right']) $('inscription' + side).addEventListener('input', () => { $('inscriptionPreset').value = ''; signatureCounts() });
        $('clearSignature').onclick = () => { for (const side of ['Left', 'Right']) $('inscription' + side).value = ''; $('inscriptionPreset').value = ''; setView('left'); signatureCounts() };
        const signatureRender = render; render = function () { signatureRender(); signatureCounts() };
        // Read-only comparison integration. Private temple inscriptions are deliberately excluded.
        function compareSnapshot(c) {
                if (!validCreation(c)) return null;
                const keys = ['shape', 'color', 'material', 'lens', 'width', 'finish', 'hardware', 'title', 'lensMaterial', 'lensLook', 'tint', 'lensWidth', 'bridgeWidth', 'templeLength'];
                return Object.fromEntries(keys.filter(k => c[k] != null).map(k => [k, k === 'lensLook' ? normalizeLensLook(c[k]) : c[k]]));
        }
        // Keep the current saved creation (including its existing private signature) under
        // the previous key. Store only comparison-safe snapshots in the new library.
        const compareLibraryKey = 'alcor-bespoke-compare-library-v1';
        const snapshotKey = c => JSON.stringify(compareSnapshot(c));
        function distinctSnapshots(items) {
                const seen = new Set(), out = [];
                for (const item of items) { const safe = compareSnapshot(item); if (!safe) continue; const k = snapshotKey(safe); if (!seen.has(k)) { seen.add(k); out.push(safe); } }
                return out;
        }
        function savedCompareLibrary() {
                const previous = load(compareLibraryKey), latest = load('alcor-bespoke-v2');
                return distinctSnapshots([latest, ...(Array.isArray(previous) ? previous : [])]);
        }
        function saveStudioCreation() {
                const current = config(), snapshot = compareSnapshot(current), status = $('studioStatus');
                if (!snapshot) { status.textContent = 'This creation could not be saved. Check your Studio selections.'; return; }
                // Save the collection before replacing the old latest creation, so the prior saved
                // design is not lost if browser storage cannot accept the new archive.
                const next = distinctSnapshots([snapshot, ...savedCompareLibrary()]);
                if (!store(compareLibraryKey, next)) { status.textContent = 'Browser storage is unavailable or full. Your earlier saved creation has not been overwritten.'; return; }
                const latestSaved = store('alcor-bespoke-v2', current);
                status.textContent = latestSaved ? 'Creation saved on this device. Find it in Compare → Your saved selections.' : 'Comparison snapshot saved, but the full Studio creation could not be updated.';
                window.dispatchEvent(new Event('alcor:studio-saved'));
        }
        window.alcorCompareStudio = Object.freeze({
                current: () => compareSnapshot(config()),
                saved: () => compareSnapshot(load('alcor-bespoke-v2')) || savedCompareLibrary()[0] || null,
                savedAll: () => savedCompareLibrary(),
                preview: (c, v, size = 1000) => { const snapshot = compareSnapshot(c); if (!snapshot || !['product', 'front', 'side', 'alternate', 'detail'].includes(v)) return Promise.reject(Error('Invalid comparison preview')); return studioPhoto(snapshot, Math.min(1600, Math.max(200, Math.round(Number(size) || 1000))), v); }
        });
        render();
})();

// Educational profile, independent of photographic appearance and saved prescription.
(() => {
        const material = document.getElementById('lensMaterial'), type = document.getElementById('lensProfileType'), shape = document.getElementById('lensProfileShape'), description = document.getElementById('lensProfileDescription');
        const info = { 'Standard optical resin': 'Everyday optical clarity; thickness varies with prescription.', 'Polycarbonate': 'Lightweight and impact-resistant; may allow a thinner profile than standard resin.', 'Trivex': 'Lightweight and impact-resistant with good optical clarity.', 'High-index': 'Higher refractive index can reduce thickness for some prescriptions.' };
        function update() { const edge = material.value === 'High-index' ? 17 : material.value === 'Polycarbonate' ? 21 : 26; const plus = type.value === 'plus'; const outer = plus ? 8 : edge, center = plus ? edge : 8; shape.setAttribute('d', `M${130 - outer} 15 Q${130 + outer - 2 * center} 60 ${130 - outer} 105 L${130 + outer} 105 Q${130 - outer + 2 * center} 60 ${130 + outer} 15 Z`); description.textContent = material.value + ' — ' + info[material.value] + ' ' + (plus ? 'Typically thicker at the center.' : 'Typically thicker at the edge.'); }
        material.addEventListener('change', update); type.addEventListener('change', update); document.addEventListener('click', () => queueMicrotask(update)); update();
})();
