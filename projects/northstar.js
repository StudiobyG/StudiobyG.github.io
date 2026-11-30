/* NORTHSTAR — Advanced design system */
document.addEventListener("DOMContentLoaded", () => {
    const themes = {
        editorial: {
            background: "#F9F7F3",
            text: "#252525",
            button: "#252525",
            buttonText: "#FFFFFF",
            font: '"Playfair Display", serif',
            radius: "3px"
        },

        modern: {
            background: "#F0F5FA",
            text: "#20324D",
            button: "#2257A3",
            buttonText: "#FFFFFF",
            font: '"DM Sans", sans-serif',
            radius: "12px"
        },

        organic: {
            background: "#EEF2E8",
            text: "#26392C",
            button: "#416B4D",
            buttonText: "#FFFFFF",
            font: '"Playfair Display", serif',
            radius: "24px"
        },

        chic: {
            background: "#F5F0EB",
            text: "#342B2B",
            button: "#765C57",
            buttonText: "#FFFFFF",
            font: '"Playfair Display", serif',
            radius: "6px"
        },

        minimalist: {
            background: "#FAFAF8",
            text: "#202020",
            button: "#202020",
            buttonText: "#FFFFFF",
            font: '"DM Sans", sans-serif',
            radius: "0px"
        }

    };


    /* NORTHSTAR — PALETTE LIBRARY */

    const paletteLibrary = {
        editorial: [
            {
                name: "Timeless Editorial",
                description: "Sophisticated, neutral and refined.",
                colors: {
                    primary: "#252525",
                    secondary: "#74665A",
                    accent: "#B89B65",
                    background: "#F9F7F3",
                    text: "#252525"
                }
            },
            {
                name: "Soft Editorial",
                description: "Warm, inviting and understated.",
                colors: {
                    primary: "#79645D",
                    secondary: "#B8A99A",
                    accent: "#D4B69B",
                    background: "#FAF5EF",
                    text: "#382F2B"
                }
            },
            {
                name: "Bold Editorial",
                description: "Expressive, dramatic and confident.",
                colors: {
                    primary: "#243348",
                    secondary: "#8D4545",
                    accent: "#C5A46D",
                    background: "#F5F2ED",
                    text: "#20242B"
                }
            },
            {
                name: "Cool Editorial",
                description: "Sophisticated, understated, and contemporary.",
                colors: {
                    primary: "#35465B",
                    secondary: "#64748B",
                    accent: "#B9C9D8",
                    background: "#F3F6F9",
                    text: "#253244"
                }
            },
            {
                name: "Pastel Editorial",
                description: "Delicate, romantic, and refined.",
                colors: {
                    primary: "#805D70",
                    secondary: "#77658C",
                    accent: "#E8CBD9",
                    background: "#FCF6F8",
                    text: "#45333F"
                }
            },
            {
                name: "Vibrant Editorial",
                description: "Expressive, artistic, and confident.",
                colors: {
                    primary: "#A12D45",
                    secondary: "#285A75",
                    accent: "#E9B949",
                    background: "#FFF8EE",
                    text: "#30252B"
                }
            }
        ],
        modern: [

            {
                name: "Clean Modern",
                description: "Professional, structured and contemporary.",
                colors: {
                    primary: "#2257A3",
                    secondary: "#64748B",
                    accent: "#38A3A5",
                    background: "#F0F5FA",
                    text: "#20324D"
                }
            },
            {
                name: "Soft Modern",
                description: "Approachable, calm and refined.",
                colors: {
                    primary: "#526D82",
                    secondary: "#9BAEBF",
                    accent: "#C8A9A0",
                    background: "#F5F7FA",
                    text: "#293847"
                }
            },
            {
                name: "Bold Modern",
                description: "Dynamic, innovative and confident.",
                colors: {
                    primary: "#4338CA",
                    secondary: "#172554",
                    accent: "#F59E0B",
                    background: "#F8FAFC",
                    text: "#172033"
                }
            },
            {
                name: "Warm Modern",
                description: "Contemporary, inviting, and sophisticated.",
                colors: {
                    primary: "#80513B",
                    secondary: "#6B6257",
                    accent: "#D9AD78",
                    background: "#FAF5EF",
                    text: "#332B26"
                }
            },
            {
                name: "Neutral Modern",
                description: "Balanced, architectural, and understated.",
                colors: {
                    primary: "#414141",
                    secondary: "#666666",
                    accent: "#C4C0B8",
                    background: "#F5F5F3",
                    text: "#262626"
                }
            },
            {
                name: "Pastel Modern",
                description: "Fresh, approachable, and playful.",
                colors: {
                    primary: "#62558C",
                    secondary: "#426C75",
                    accent: "#D9C9EF",
                    background: "#F5F7FC",
                    text: "#30364A"
                }
            }
        ],
        organic: [

            {
                name: "Earthy Organic",
                description: "Natural, grounded and balanced.",
                colors: {
                    primary: "#416B4D",
                    secondary: "#839478",
                    accent: "#C49A6C",
                    background: "#EEF2E8",
                    text: "#26392C"
                }
            },
            {
                name: "Soft Organic",
                description: "Gentle, airy and restful.",
                colors: {
                    primary: "#74836B",
                    secondary: "#C4CDB8",
                    accent: "#D8BBA5",
                    background: "#F7F5EF",
                    text: "#354035"
                }
            },
            {
                name: "Rich Organic",
                description: "Botanical, warm and expressive.",
                colors: {
                    primary: "#294D3B",
                    secondary: "#98634D",
                    accent: "#C9A45C",
                    background: "#F3EFE5",
                    text: "#28352D"
                }
            },
            {
                name: "Coastal Organic",
                description: "Calming, fluid, and inspired by the ocean.",
                colors: {
                    primary: "#365F68",
                    secondary: "#526B76",
                    accent: "#A8C9CC",
                    background: "#F0F6F5",
                    text: "#263E43"
                }
            },
            {
                name: "Botanical Pastel",
                description: "Delicate, fresh, and inspired by spring gardens.",
                colors: {
                    primary: "#526B4C",
                    secondary: "#806478",
                    accent: "#E5C9D7",
                    background: "#F7F8F0",
                    text: "#303D2F"
                }
            },
            {
                name: "Vibrant Organic",
                description: "Expressive, energetic, and inspired by tropical landscapes.",
                colors: {
                    primary: "#286347",
                    secondary: "#A14B30",
                    accent: "#E6BD56",
                    background: "#FFF8E9",
                    text: "#293B2D"
                }
            }
        ],
        chic: [

            {
                name: "Classic Chic",
                description: "Elegant, polished and timeless.",
                colors: {
                    primary: "#765C57",
                    secondary: "#A58D82",
                    accent: "#C4A77D",
                    background: "#F5F0EB",
                    text: "#342B2B"
                }
            },
            {
                name: "Soft Chic",
                description: "Delicate, romantic and refined.",
                colors: {
                    primary: "#916B78",
                    secondary: "#C9A8B2",
                    accent: "#D8C3A5",
                    background: "#FCF6F5",
                    text: "#49343D"
                }
            },
            {
                name: "Luxe Chic",
                description: "Luxurious, dramatic and sophisticated.",
                colors: {
                    primary: "#3C2938",
                    secondary: "#75606B",
                    accent: "#C5A46D",
                    background: "#F5F0EC",
                    text: "#30262D"
                }
            },
            {
                name: "Cool Chic",
                description: "Polished, graceful, and quietly luxurious.",
                colors: {
                    primary: "#55536F",
                    secondary: "#596B7C",
                    accent: "#C9C6DF",
                    background: "#F5F4F9",
                    text: "#343344"
                }
            },
            {
                name: "Neutral Chic",
                description: "Timeless, refined, and effortlessly elegant.",
                colors: {
                    primary: "#49443F",
                    secondary: "#6D665F",
                    accent: "#D2C9BD",
                    background: "#F8F6F2",
                    text: "#302D2A"
                }
            },
            {
                name: "Vibrant Chic",
                description: "Fashion-forward, expressive, and luxurious.",
                colors: {
                    primary: "#942D60",
                    secondary: "#594478",
                    accent: "#E6B85C",
                    background: "#FFF5F8",
                    text: "#392536"
                }
            }
        ],
        minimalist: [

            {
                name: "Pure Minimalist",
                description: "Clean, timeless and monochromatic.",
                colors: {
                    primary: "#202020",
                    secondary: "#737373",
                    accent: "#BDBDBD",
                    background: "#FAFAF8",
                    text: "#202020"
                }
            },
            {
                name: "Warm Minimalist",
                description: "Natural, quiet and understated.",
                colors: {
                    primary: "#62594F",
                    secondary: "#A69D90",
                    accent: "#D4C8B8",
                    background: "#F7F5F0",
                    text: "#332F2B"
                }
            },
            {
                name: "Cool Minimalist",
                description: "Crisp, calm and contemporary.",
                colors: {
                    primary: "#344454",
                    secondary: "#8796A5",
                    accent: "#B9C9D4",
                    background: "#F5F8FA",
                    text: "#25313C"
                }

            },
            {
                name: "Pastel Minimalist",
                description: "Airy, gentle, and quietly expressive.",
                colors: {
                    primary: "#62617D",
                    secondary: "#536D75",
                    accent: "#DED6ED",
                    background: "#FAF9FC",
                    text: "#33333F"
                }
            },
            {
                name: "Vibrant Minimalist",
                description: "Clean, confident, with purposeful pops of color.",
                colors: {
                    primary: "#294BC4",
                    secondary: "#404040",
                    accent: "#F4C84B",
                    background: "#FAFAFA",
                    text: "#202020"
                }
            },
            {
                name: "Earthy Minimalist",
                description: "Natural, grounded, and intentionally simple.",
                colors: {
                    primary: "#5D6249",
                    secondary: "#78614E",
                    accent: "#D6C5A7",
                    background: "#F7F5EE",
                    text: "#35382D"
                }
            }
        ]
    };


    /* NORTHSTAR — WCAG CONTRAST CALCULATOR */

    function getRelativeLuminance(hex) {

        const rgb = hex.replace("#", "")
            .match(/.{2}/g)
            .map(value => parseInt(value, 16) / 255);

        const linearRGB = rgb.map(value => {
            return value <= 0.04045
                ? value / 12.92
                : Math.pow((value + 0.055) / 1.055, 2.4);
        });

        return (
            linearRGB[0] * 0.2126 +
            linearRGB[1] * 0.7152 +
            linearRGB[2] * 0.0722
        );
    }

    function getContrastRatio(color1, color2) {

        const luminance1 = getRelativeLuminance(color1);
        const luminance2 = getRelativeLuminance(color2);

        const lighter = Math.max(luminance1, luminance2);
        const darker = Math.min(luminance1, luminance2);

        return (lighter + 0.05) / (darker + 0.05);
    }

    /* NORTHSTAR — PALETTE TEMPERATURE CLASSIFICATION */

    const paletteTemperatures = {

        // Editorial
        "Timeless Editorial": "neutral",
        "Soft Editorial": "warm",
        "Bold Editorial": "warm",

        "Cool Editorial": "cool",
        "Pastel Editorial": "warm",
        "Vibrant Editorial": "warm",

        // Modern
        "Clean Modern": "cool",
        "Soft Modern": "cool",
        "Bold Modern": "cool",

        "Warm Modern": "warm",
        "Neutral Modern": "neutral",
        "Pastel Modern": "cool",

        // Organic
        "Earthy Organic": "warm",
        "Soft Organic": "neutral",
        "Rich Organic": "warm",

        "Coastal Organic": "cool",
        "Botanical Pastel": "neutral",
        "Vibrant Organic": "warm",

        // Chic
        "Classic Chic": "warm",
        "Soft Chic": "warm",
        "Luxe Chic": "warm",

        "Cool Chic": "cool",
        "Neutral Chic": "neutral",
        "Vibrant Chic": "warm",

        // Minimalist
        "Pure Minimalist": "neutral",
        "Warm Minimalist": "warm",
        "Cool Minimalist": "cool",

        "Pastel Minimalist": "cool",
        "Vibrant Minimalist": "cool",
        "Earthy Minimalist": "warm"


    };

    let selectedTemperature = "any";

    /* NORTHSTAR — PALETTE MOOD CLASSIFICATION */

    const paletteMoods = {

        // Editorial
        "Timeless Editorial": ["muted", "bold"],
        "Soft Editorial": ["soft", "muted", "earthy"],
        "Bold Editorial": ["bold", "muted"],

        "Cool Editorial": ["muted", "soft"],
        "Pastel Editorial": ["pastel", "soft"],
        "Vibrant Editorial": ["vibrant", "bold"],

        // Modern
        "Clean Modern": ["vibrant", "bold"],
        "Soft Modern": ["soft", "muted"],
        "Bold Modern": ["vibrant", "bold"],

        "Warm Modern": ["earthy", "muted"],
        "Neutral Modern": ["muted", "bold"],
        "Pastel Modern": ["pastel", "soft"],

        // Organic
        "Earthy Organic": ["earthy", "muted"],
        "Soft Organic": ["soft", "muted", "earthy"],
        "Rich Organic": ["earthy", "bold"],

        "Coastal Organic": ["soft", "muted"],
        "Botanical Pastel": ["pastel", "soft", "earthy"],
        "Vibrant Organic": ["vibrant", "bold", "earthy"],

        // Chic
        "Classic Chic": ["soft", "muted"],
        "Soft Chic": ["soft", "muted", "pastel"],
        "Luxe Chic": ["bold", "muted"],

        "Cool Chic": ["soft", "muted"],
        "Neutral Chic": ["muted", "earthy"],
        "Vibrant Chic": ["vibrant", "bold"],

        // Minimalist
        "Pure Minimalist": ["muted"],
        "Warm Minimalist": ["soft", "muted", "earthy"],
        "Cool Minimalist": ["soft", "muted"],

        "Pastel Minimalist": ["pastel", "soft"],
        "Vibrant Minimalist": ["vibrant", "bold"],
        "Earthy Minimalist": ["earthy", "muted"]
    };

    let selectedMood = "any";

    /* NORTHSTAR — COLOR BLENDING ENGINE */

    function blendColors(primaryColor, secondaryColor, weight = 0.75) {

        const channels = [1, 3, 5].map(index => {

            const primary = parseInt(
                primaryColor.slice(index, index + 2),
                16
            );

            const secondary = parseInt(
                secondaryColor.slice(index, index + 2),
                16
            );

            const blended = Math.round(
                primary * weight +
                secondary * (1 - weight)
            );

            return blended.toString(16).padStart(2, "0");

        });

        return "#" + channels.join("").toUpperCase();

    }

    /* NORTHSTAR — HYBRID PALETTE GENERATOR */

    function generateHybridPalette(
        primaryPalette,
        secondaryPalette,
        weight = 0.75
    ) {

        const colors = {};

        const colorRoles = [
            "primary",
            "secondary",
            "accent",
            "background",
            "text"
        ];

        colorRoles.forEach(role => {

            colors[role] = blendColors(
                primaryPalette.colors[role],
                secondaryPalette.colors[role],
                weight
            );

        });

        return {

            name: `${primaryPalette.name} + ${secondaryPalette.name}`,

            description: `A custom blend of ${primaryPalette.name} and ${secondaryPalette.name}.`,

            colors: colors,

            isHybrid: true,

            primarySource: primaryPalette.name,

            secondarySource: secondaryPalette.name,

            blendWeight: weight

        };

    }

    /* NORTHSTAR — HYBRID PALETTE RECOMMENDATIONS */

    function generateHybridRecommendations(
        primaryAesthetic,
        secondaryAesthetic,
        weight = 0.75
    ) {

        if (
            !secondaryAesthetic ||
            secondaryAesthetic === "none" ||
            primaryAesthetic === secondaryAesthetic
        ) {
            return [];
        }

        const primaryPalettes =
            paletteLibrary[primaryAesthetic] || [];

        const secondaryPalettes =
            paletteLibrary[secondaryAesthetic] || [];

        const hybridPalettes = [];

        const totalPairs = Math.min(
            primaryPalettes.length,
            secondaryPalettes.length
        );

        for (let i = 0; i < totalPairs; i++) {

            const hybrid = generateHybridPalette(
                primaryPalettes[i],
                secondaryPalettes[i],
                weight
            );

            hybridPalettes.push(hybrid);

        }

        return hybridPalettes;

    }

    // Shared state: the original light palette stays intact when switching modes.
    const $ = id => document.getElementById(id);
    const preview = $('brand-preview');
    const demo = $('component-preview');
    const secondarySelect = $('secondary-aesthetic');
    const roles = ['primary', 'secondary', 'accent', 'background', 'text'];
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    let aesthetic = 'editorial', active = null, harmony = null, custom = null;
    let corrections = { light: {}, dark: {} };
    let recent = [];
    try { const stored = JSON.parse(localStorage.getItem('northstarRecentColors') || '[]'); if (Array.isArray(stored)) recent = stored.filter(c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c)).slice(0, 8); } catch (e) { /* Storage is optional. */ }
    const weight = () => Number($('blend-weight').value) / 100;
    const secondary = () => secondarySelect.value !== aesthetic && secondarySelect.value !== 'none' ? secondarySelect.value : null;
    const mode = () => $('theme-mode').value;
    const ratio = getContrastRatio;
    const bestText = bg => ratio('#000000', bg) >= ratio('#FFFFFF', bg) ? '#000000' : '#FFFFFF';
    const displayRatio = r => (Math.floor(r * 100) / 100).toFixed(2);
    const defaults = () => secondary() ? generateHybridPalette(paletteLibrary[aesthetic][0], paletteLibrary[secondary()][0], weight()) : paletteLibrary[aesthetic][0];
    function darkColors(c) {
        const bg = blendColors('#141820', c.background, .94);
        return { ...c, background: bg, text: blendColors('#FFFFFF', c.text, .92), primary: blendColors(c.primary, '#FFFFFF', .65), secondary: blendColors(c.secondary, '#FFFFFF', .65), accent: blendColors(c.accent, '#FFFFFF', .8) };
    }
    function tokensFor(palette, override = null, fixes = {}) {
        let c = { ...palette.colors };
        if (mode() === 'dark') { c = darkColors(c); if (palette.kind === 'harmony') c.primary = palette.colors.primary; }
        if (override) c.primary = override;
        return { ...c, onPrimary: mode() === 'dark' ? bestText(c.primary) : '#FFFFFF', onSecondary: mode() === 'dark' ? bestText(c.secondary) : '#FFFFFF', onAccent: mode() === 'dark' ? bestText(c.accent) : '#252525', ...fixes };
    }
    const current = () => tokensFor(active || defaults(), custom, corrections[mode()]);
    function hsl(hex) {
        const [r, g, b] = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255);
        const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
        let h = 0; if (d) h = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
        return { h, s: d ? d / (1 - Math.abs(2 * l - 1)) : 0, l };
    }
    function hexFromHsl(h, s, l) {
        h = (h % 360 + 360) % 360;
        const a = s * Math.min(l, 1 - l);
        const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
        return ('#' + f(0) + f(8) + f(4)).toUpperCase();
    }
    // Generated labels are descriptive heuristics, not WCAG requirements.
    function classify(p) {
        if (paletteTemperatures[p.name]) return { temperature: paletteTemperatures[p.name], moods: paletteMoods[p.name] };
        const colors = ['primary', 'secondary', 'accent'].map(k => hsl(p.colors[k]));
        const avg = k => colors.reduce((a, c) => a + c[k], 0) / colors.length;
        const warm = colors.reduce((a, c) => a + c.s * Math.cos((c.h - 45) * Math.PI / 180), 0);
        const temperature = avg('s') < .12 || Math.abs(warm) < .18 ? 'neutral' : warm > 0 ? 'warm' : 'cool';
        const moods = [];
        if (avg('s') < .42) moods.push('muted');
        if (avg('l') > .52 && avg('s') < .65) moods.push('soft');
        if (colors.some(c => c.l > .72 && c.s > .18) && avg('s') < .65) moods.push('pastel');
        if (avg('s') >= .5) moods.push('vibrant');
        if (colors.some(c => c.l < .38) || avg('s') >= .55) moods.push('bold');
        if (colors.some(c => c.h >= 15 && c.h <= 155 && c.s > .12 && c.s < .65)) moods.push('earthy');
        return { temperature, moods: moods.length ? moods : ['soft'] };
    }
    function makeHarmony(color, type) {
        const { h, s } = hsl(color), sat = Math.max(.18, s);
        const offsets = { analogous: [30, -30], complementary: [180, 0], triadic: [120, 240], monochromatic: [0, 0] }[type];
        return { name: cap(type) + ' brand harmony', description: 'Generated from ' + color + ' using HSL hue relationships.', kind: 'harmony', colors: { primary: color, secondary: hexFromHsl(h + offsets[0], sat, type === 'monochromatic' ? .30 : .35), accent: hexFromHsl(h + offsets[1], sat * .65, .76), background: hexFromHsl(h, sat * .15, .97), text: hexFromHsl(h, sat * .25, .15) } };
    }
    function checks(c, headingSize = Number($('heading-size').value)) {
        return [
            { name: 'Body text', key: 'text', fg: c.text, bg: c.background, aa: 4.5, aaa: 7 },
            { name: 'Playground heading', key: 'text', fg: c.text, bg: c.background, aa: headingSize >= 24 ? 3 : 4.5, aaa: headingSize >= 24 ? 4.5 : 7 },
            { name: 'Primary button', key: 'onPrimary', fg: c.onPrimary, bg: c.primary, aa: 4.5, aaa: 7 },
            { name: 'Secondary button', key: 'onSecondary', fg: c.onSecondary, bg: c.secondary, aa: 4.5, aaa: 7 },
            { name: 'Accent label', key: 'onAccent', fg: c.onAccent, bg: c.accent, aa: 4.5, aaa: 7 }
        ].map(x => ({ ...x, r: ratio(x.fg, x.bg) }));
    }
    function remember(color) {
        color = color.toUpperCase(); recent = [color, ...recent.filter(c => c !== color)].slice(0, 8);
        try { localStorage.setItem('northstarRecentColors', JSON.stringify(recent)); } catch (e) { }
        renderHistory();
    }
    function renderHistory() {
        $('color-history-swatches').replaceChildren(...recent.map(color => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'color-history-swatch'; b.style.backgroundColor = color; b.title = color; b.setAttribute('aria-label', 'Reuse ' + color); b.onclick = () => { setBrand(color); remember(color); }; return b;
        }));
    }
    function setBrand(color) { custom = color.toUpperCase(); delete corrections.light.onPrimary; delete corrections.dark.onPrimary; renderPreview(); updateSelection(); }
    function resetFilters() { selectedTemperature = 'any'; selectedMood = 'any'; $('palette-filter').value = 'all'; $('palette-kind').value = 'all'; syncFilters(); }
    function syncFilters() { for (const [selector, key, value] of [['.temperature-button', 'temperature', selectedTemperature], ['.mood-button', 'mood', selectedMood]]) document.querySelectorAll(selector).forEach(b => { const yes = b.dataset[key] === value; b.classList.toggle('active', yes); b.setAttribute('aria-pressed', String(yes)); }); }
    function updateSelection() { document.querySelectorAll('.palette-card').forEach(card => { const yes = !!active && !custom && !Object.keys(corrections[mode()]).length && card.dataset.name === active.name; card.classList.toggle('active', yes); const b = card.querySelector('button'); b.textContent = yes ? 'Applied' : 'Apply palette'; b.setAttribute('aria-pressed', String(yes)); }); }
    function renderPalettes() {
        const all = [...paletteLibrary[aesthetic], ...(secondary() ? paletteLibrary[secondary()] : []), ...generateHybridRecommendations(aesthetic, secondary(), weight()), ...(harmony ? [harmony] : [])];
        const container = $('palette-suggestions'); container.replaceChildren();
        const kind = $('palette-kind').value, filter = $('palette-filter').value;
        const list = all.filter(p => { const c = classify(p), source = p.kind || (p.isHybrid ? 'hybrid' : 'curated'); const pass = checks(tokensFor(p)).every(x => x.r >= x.aa); return (kind === 'all' || kind === source) && (selectedTemperature === 'any' || c.temperature === selectedTemperature) && (selectedMood === 'any' || c.moods.includes(selectedMood)) && (filter === 'all' || (filter === 'passing' ? pass : !pass)); });
        $('palette-count').textContent = `${list.length} of ${all.length} palettes · ${cap(mode())} preview`;
        if (!list.length) { const e = document.createElement('div'); e.className = 'palette-empty-state'; e.innerHTML = '<h5>No matching palettes</h5><p>Try different filters.</p><button type="button" class="show-all-palettes-button">Show all palettes</button>'; e.querySelector('button').onclick = () => { resetFilters(); renderPalettes(); $('palette-filter').focus(); }; container.append(e); return; }
        list.forEach(p => {
            const c = tokensFor(p), tags = classify(p), source = p.kind || (p.isHybrid ? 'hybrid' : 'curated'), results = checks(c), pass = results.filter(x => x.r >= x.aa).length;
            const card = document.createElement('div'); card.className = 'palette-card'; card.dataset.name = p.name;
            card.innerHTML = `<p class="palette-kind-label">${cap(source)}${p.isHybrid ? ' · ' + Math.round(p.blendWeight * 100) + '/' + Math.round((1 - p.blendWeight) * 100) : ''}</p><h5 class="palette-name">${p.name}</h5><p>${p.description}</p><div class="palette-swatches">${roles.map(k => `<div class="palette-color"><div class="palette-swatch" style="background-color:${c[k]}"></div><span class="palette-role">${cap(k)}</span><span class="palette-hex">${c[k]}</span></div>`).join('')}</div><div class="palette-classification"><div class="palette-classification-group"><h6>Temperature</h6><div class="palette-tags"><span class="palette-tag temperature-tag" data-temperature="${tags.temperature}">${cap(tags.temperature)}</span></div></div><div class="palette-classification-group"><h6>Color moods</h6><div class="palette-tags">${tags.moods.map(m => `<span class="palette-tag mood-tag">${cap(m)}</span>`).join('')}</div></div></div><div class="palette-accessibility"><div class="palette-accessibility-header"><h6>Original palette · AA contrast</h6><span class="palette-accessibility-score">${pass} of ${results.length} pass</span></div><div class="palette-accessibility-results">${results.map(x => `<div class="palette-accessibility-row"><span>${x.name}</span><span>${displayRatio(x.r)}:1</span><span class="${x.r >= x.aa ? 'palette-pass' : 'palette-fail'}">${x.r >= x.aa ? '✓ Pass' : '✕ Fail'}</span></div>`).join('')}</div></div><button type="button" class="apply-palette-button" aria-pressed="false">Apply palette</button>`;
            card.querySelector('button').onclick = () => { active = p; custom = null; corrections = { light: {}, dark: {} }; renderPreview(); remember(current().primary); updateSelection(); }; container.append(card);
        }); updateSelection();
    }
    function font() { return { sans: '"DM Sans", sans-serif', serif: '"Playfair Display", serif', system: 'system-ui, sans-serif' }[$('font-choice').value] || themes[secondary() || aesthetic].font; }
    function settings() { return { fontFamily: font(), fontSize: Number($('font-size').value), headingSize: Number($('heading-size').value), lineHeight: Number($('line-height').value), spacing: Number($('spacing').value), radius: Number($('radius').value), targetSize: Number($('target-size').value), reducedMotion: $('reduce-motion').checked }; }
    // Workspace controls are presentation-only; exported tokens remain unscaled.
    const viewport = document.querySelector('.ns-viewport-scroll');
    function fitCanvas() {
        const available = Math.max(1, viewport.clientWidth - 24);
        const scale = $('fit-preview').checked ? Math.min(1, available / demo.offsetWidth) : 1;
        demo.style.zoom = String(scale);
        $('preview-scale').textContent = `${Math.round(scale * 100)}% display scale · ${scale < 1 ? 'Turn off Fit to screen to inspect actual size.' : 'Actual CSS size.'}`;
    }
    function syncWorkspace() {
        document.querySelectorAll('[data-device]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.device === $('device').value)));
        $('preview-meta').textContent = `${demo.style.width} · ${cap(mode())} · ${cap($('component-state').value)}`;
        fitCanvas();
    }
    document.querySelectorAll('[data-device]').forEach(b => b.onclick = () => { $('device').value = b.dataset.device; renderPreview(); });
    function setView(view) {
        demo.dataset.view = view;
        document.querySelectorAll('[data-view]').forEach(b => { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.dataset.view === view)); });
        fitCanvas();
    }
    document.querySelectorAll('button[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));
    $('fit-preview').onchange = fitCanvas;
    new ResizeObserver(fitCanvas).observe(viewport);
    function renderPreview(focusKey) {
        const c = current(), s = settings();
        preview.style.setProperty('--ns-preview-focus', c.text); preview.style.backgroundColor = c.background; preview.style.color = c.text; preview.style.borderRadius = s.radius + 'px'; preview.style.fontFamily = s.fontFamily;
        preview.querySelector('h3').style.fontFamily = s.fontFamily;
        for (const [sel, bg, fg] of [['.preview-button', 'primary', 'onPrimary'], ['.preview-secondary-button', 'secondary', 'onSecondary'], ['.preview-accent-label', 'accent', 'onAccent']]) { const el = preview.querySelector(sel); el.style.backgroundColor = c[bg]; el.style.color = c[fg]; el.style.borderRadius = s.radius + 'px'; }
        preview.querySelector('.preview-feature-card').style.borderColor = c.text;
        $('brand-color').value = c.primary; $('brand-color-hex').textContent = c.primary.toUpperCase();
        $('active-palette').textContent = (active || defaults()).name + (custom ? ' · Custom primary' : '') + (Object.keys(corrections[mode()]).length ? ' · Contrast adjusted' : '') + ' · ' + cap(mode());
        const vars = { bg: c.background, text: c.text, primary: c.primary, secondary: c.secondary, accent: c.accent, 'on-primary': c.onPrimary, 'on-secondary': c.onSecondary, 'on-accent': c.onAccent, font: s.fontFamily, size: s.fontSize + 'px', heading: s.headingSize + 'px', line: s.lineHeight, space: s.spacing + 'px', radius: s.radius + 'px', target: s.targetSize + 'px' };
        Object.entries(vars).forEach(([k, v]) => demo.style.setProperty('--demo-' + k, v));
        demo.style.width = { desktop: '1200px', tablet: '768px', mobile: '375px' }[$('device').value]; demo.dataset.reduced = String(s.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches);
        $('demo-primary').dataset.state = $('component-state').value; $('demo-primary').disabled = $('component-state').value === 'disabled';
        for (const [id, val] of Object.entries({ 'font-size': s.fontSize + 'px', 'heading-size': s.headingSize + 'px', 'line-height': s.lineHeight.toFixed(1), 'spacing': s.spacing + 'px', 'radius': s.radius + 'px', 'target-size': s.targetSize + 'px' })) $(id + '-value').textContent = val;
        $('blend-value').textContent = Math.round(weight() * 100) + '%'; $('blend-weight').disabled = !secondary();
        syncWorkspace();
        renderContrast(c, focusKey);
        renderAudit(c, s);

        /* LIVE TYPOGRAPHY CONTRAST */

        const isLargeText = s.headingSize >= 24;
        const aaRequired = isLargeText ? 3 : 4.5;
        const aaaRequired = isLargeText ? 4.5 : 7;
        const actualRatio = ratio(c.text, c.background);

        $('access-results').insertAdjacentHTML(
            'afterbegin',
            `
    <div class="live-contrast-check">

        <h4>Heading contrast</h4>

        <p>
            <strong>Heading:</strong>
            ${s.headingSize}px · Weight 600
        </p>

        <p>
            ${isLargeText
                ? 'Large text threshold met.'
                : 'Normal text threshold used for this weight.'}
        </p>

        <div class="live-contrast-grid">

            <div>
                <span>WCAG AA requirement</span>
                <strong>${aaRequired}:1</strong>
                <small class="${actualRatio >= aaRequired
                ? 'wcag-pass' : 'wcag-fail'}">
                    ${actualRatio >= aaRequired
                ? 'Pass' : 'Fail'}
                </small>
            </div>

            <div>
                <span>WCAG AAA requirement</span>
                <strong>${aaaRequired}:1</strong>
                <small class="${actualRatio >= aaaRequired
                ? 'wcag-pass' : 'wcag-fail'}">
                    ${actualRatio >= aaaRequired
                ? 'Pass' : 'Fail'}
                </small>
            </div>

        </div>

        <div class="live-contrast-actual">
            <span>Actual contrast ratio</span>
            <strong>${displayRatio(actualRatio)}:1</strong>
            <small>${c.text} on ${c.background}</small>
        </div>

    </div>
    `
        );

        renderExport();
    }
    function renderContrast(c, focusKey) {
        const box = $('wcag-results'); box.replaceChildren();
        const results = checks(c);
        const pass = results.filter(x => x.r >= x.aa).length;
        const summary = document.createElement('div');
        summary.className = 'wcag-result';
        const adjusted = !!custom || Object.keys(corrections[mode()]).length > 0;
        summary.innerHTML = `<h4>Current design · AA contrast</h4><p>${(active || defaults()).name}${adjusted ? ' · Customized' : ''} · ${cap(mode())}</p><strong>${pass} of ${results.length} pass</strong><p class="${pass === results.length ? 'wcag-pass' : 'wcag-fail'}">${pass === results.length ? 'All evaluated checks pass' : `${results.length - pass} checks need improvement`}</p><p>Live results include your adjustments. Palette cards show the original preset for this mode.</p>`;
        box.append(summary);
        results.forEach(x => {
            const el = document.createElement('div'); el.className = 'wcag-result'; const aa = x.r >= x.aa, aaa = x.r >= x.aaa;
            el.innerHTML = `<h4 tabindex="-1">${x.name}</h4><p>${x.fg} on ${x.bg} · AA requires ${x.aa}:1</p><strong>${displayRatio(x.r)}:1</strong><p class="${aa ? 'wcag-pass' : 'wcag-fail'}">AA: ${aa ? 'Pass' : 'Fail'}</p><p class="${aaa ? 'wcag-pass' : 'wcag-fail'}">AAA: ${aaa ? 'Pass' : 'Fail'}</p>`;
            if (!aa) { const candidates = [themes[aesthetic].text, secondary() ? themes[secondary()].text : null, '#FFFFFF', '#000000'].filter(Boolean); const recommended = candidates.find(color => ratio(color, x.bg) >= Math.max(x.aa, x.key === 'text' ? 4.5 : 0)) || bestText(x.bg); const rec = document.createElement('div'); rec.className = 'wcag-recommendation'; rec.innerHTML = `<h5>Recommended improvement</h5><p>Try ${recommended} as your text color.</p><div class="wcag-comparison">${[[x.fg, 'Before'], [recommended, 'After']].map(([fg, label]) => `<div class="wcag-comparison-item"><span>${label}</span><div class="wcag-comparison-sample" style="background:${x.bg};color:${fg}">Sample text</div><p>${displayRatio(ratio(fg, x.bg))}:1</p></div>`).join('')}</div><button type="button" class="wcag-fix-button">Apply recommended color</button>`; rec.querySelector('button').onclick = () => { corrections[mode()][x.key] = recommended; renderPreview(x.name); updateSelection(); }; el.append(rec); }
            box.append(el); if (focusKey === x.name) el.querySelector('h4').focus({ preventScroll: true });
        });
    }
    function renderAudit(c, s) {

        const button = $('demo-primary');
        const target = { width: button.offsetWidth, height: button.offsetHeight };
        const min = Math.min(target.width, target.height);

        const focus = ratio(c.text, c.background);

        const reducedMotion =
            s.reducedMotion ||
            matchMedia('(prefers-reduced-motion: reduce)').matches;

        $('access-results').innerHTML = `

        <div class="accessibility-result-grid">

            <!-- BUTTON TARGET SIZE -->

            <div class="accessibility-result-card">

                <h4>Button target size</h4>

                <div class="accessibility-measurement">
                    ${Math.round(target.width)} ×
                    ${Math.round(target.height)}px
                </div>

                <p class="${min >= 24
                ? 'audit-pass' : 'audit-review'}">
                    ${min >= 44
                ? '✓ Meets enhanced size requirement'
                : min >= 24
                    ? '✓ Meets minimum size requirement'
                    : 'Needs size or spacing review'}
                </p>

                <div class="accessibility-metrics">
                    <div>
                        <span>WCAG AA minimum</span>
                        <strong>24 × 24px</strong>
                    </div>
                    <div>
                        <span>WCAG AAA enhanced</span>
                        <strong>44 × 44px</strong>
                    </div>
                </div>

                <p class="accessibility-description">
                    Larger buttons are easier to interact with,
                    especially for people with limited motor control.
                    WCAG size exceptions may apply.
                </p>

            </div>

            <!-- FOCUS VISIBILITY -->

            <div class="accessibility-result-card">

                <h4>Focus visibility</h4>

                <div class="accessibility-measurement">
                    ${displayRatio(focus)}:1
                </div>

                <p class="${focus >= 3
                ? 'audit-pass' : 'audit-review'}">
                    ${focus >= 3
                ? '✓ Meets 3:1 contrast target'
                : 'Needs contrast improvement'}
                </p>

                <div class="accessibility-metrics">
                    <div>
                        <span>Contrast target</span>
                        <strong>3:1</strong>
                    </div>
                    <div>
                        <span>Outline width</span>
                        <strong>3px</strong>
                    </div>
                </div>

                <p class="accessibility-description">
                    Visible focus indicators help people navigate
                    without a mouse. Check all adjacent colors
                    and focus visibility manually.
                </p>

            </div>

            <!-- BODY TEXT -->

            <div class="accessibility-result-card">

                <h4>Body text & readability</h4>

                <div class="accessibility-metrics">
                    <div>
                        <span>Font size</span>
                        <strong>${s.fontSize}px</strong>
                    </div>
                    <div>
                        <span>Line height</span>
                        <strong>${s.lineHeight.toFixed(1)}</strong>
                    </div>
                </div>

                <p class="accessibility-description">
                    Comfortable text sizing and spacing support
                    readability. WCAG does not require a universal
                    minimum font size.
                </p>

            </div>

            <!-- MOTION ACCESSIBILITY -->

            <div class="accessibility-result-card">

                <h4>Motion accessibility</h4>

                <div class="accessibility-measurement">
                    ${reducedMotion
                ? 'Reduced motion'
                : 'Standard motion'}
                </div>

                <p class="accessibility-description">
                    Reduced motion supports people who are
                    sensitive to animations and movement.
                    System motion preferences are respected.
                </p>

            </div>

        </div>

    `;
    }
    function renderExport() {
        const c = current(), s = settings(); const values = { ...c, fontFamily: s.fontFamily, fontSize: s.fontSize + 'px', headingSize: s.headingSize + 'px', lineHeight: s.lineHeight, spacing: s.spacing + 'px', radius: s.radius + 'px', targetSize: s.targetSize + 'px', motionDuration: s.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches ? '0ms' : '200ms' };
        const kebab = k => k.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
        $('export-code').value = $('export-format').value === 'json' ? JSON.stringify({ name: 'Northstar', mode: mode(), tokens: values }, null, 2) : ':root {\n' + Object.entries(values).map(([k, v]) => '  --ns-' + kebab(k) + ': ' + v + ';').join('\n') + '\n}';
    }
    function chooseAesthetic(name) { aesthetic = name; active = null; custom = null; corrections = { light: {}, dark: {} }; $('radius').value = parseInt(themes[name].radius); document.querySelectorAll('.aesthetic-button').forEach(b => { const yes = b.dataset.style === name; b.classList.toggle('active', yes); b.setAttribute('aria-pressed', String(yes)); }); renderPreview(); renderPalettes(); }
    document.querySelectorAll('.aesthetic-button').forEach(b => b.onclick = () => chooseAesthetic(b.dataset.style));
    secondarySelect.onchange = () => chooseAesthetic(aesthetic);
    $('blend-weight').oninput = () => { if (active?.isHybrid) { const p = paletteLibrary[aesthetic].find(x => x.name === active.primarySource), q = paletteLibrary[secondary()]?.find(x => x.name === active.secondarySource); active = p && q ? generateHybridPalette(p, q, weight()) : null; } custom = null; corrections = { light: {}, dark: {} }; renderPreview(); renderPalettes(); };
    $('theme-mode').onchange = () => { renderPreview(); renderPalettes(); };
    $('brand-color').oninput = e => setBrand(e.target.value); $('brand-color').onchange = e => remember(e.target.value);
    $('reset-brand-color').onclick = () => chooseAesthetic(aesthetic);
    $('generate-harmony').onclick = () => { harmony = makeHarmony(current().primary, $('harmony-type').value); resetFilters(); $('palette-kind').value = 'harmony'; renderPalettes(); };
    for (const [selector, key] of [['.temperature-button', 'temperature'], ['.mood-button', 'mood']]) document.querySelectorAll(selector).forEach(b => b.onclick = () => { if (key === 'temperature') selectedTemperature = b.dataset[key]; else selectedMood = b.dataset[key]; syncFilters(); renderPalettes(); });
    for (const id of ['palette-filter', 'palette-kind']) $(id).onchange = renderPalettes;
    for (const id of ['device', 'font-choice', 'font-size', 'heading-size', 'line-height', 'spacing', 'radius', 'target-size', 'component-state', 'reduce-motion']) $(id).addEventListener('input', () => { renderPreview(); if (id === 'heading-size') renderPalettes(); });
    function errorState(show) { $('demo-error').hidden = !show; $('demo-email').setAttribute('aria-invalid', String(show)); }
    $('show-error').onchange = e => errorState(e.target.checked);
    $('demo-form').onsubmit = e => { e.preventDefault(); const valid = $('demo-email').validity.valid; errorState(!valid); $('show-error').checked = !valid; $('demo-message').textContent = valid ? '✓ Success! Demo only; no information was sent.' : ''; if (!valid) $('demo-email').focus(); };
    $('demo-email').oninput = () => {
        $('demo-message').textContent = '';
        if ($('demo-email').validity.valid) {
            errorState(false);
            $('show-error').checked = false;
        }
    };
    for (const id of ['demo-primary', 'demo-secondary']) $(id).onclick = () => { $('demo-message').textContent = 'Demo action activated. No external action was taken.'; };
    preview.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => { $('active-palette').textContent = 'Preview button activated · ' + (active || defaults()).name; });
    function progress() { const all = [...document.querySelectorAll('#manual-checks input')]; $('check-progress').textContent = `${all.filter(x => x.checked).length} of ${all.length} manually reviewed`; }
    $('manual-checks').onchange = progress;
    $('export-format').onchange = renderExport;
    $('copy-tokens').onclick = async () => { try { await navigator.clipboard.writeText($('export-code').value); $('export-status').textContent = 'Copied to clipboard.'; } catch (e) { $('export-code').focus(); $('export-code').select(); $('export-status').textContent = 'Clipboard unavailable. Press Cmd+C or Ctrl+C to copy.'; } };
    $('download-tokens').onclick = () => { const json = $('export-format').value === 'json'; const url = URL.createObjectURL(new Blob([$('export-code').value], { type: json ? 'application/json' : 'text/css' })); const a = document.createElement('a'); a.href = url; a.download = 'northstar-tokens.' + (json ? 'json' : 'css'); a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); $('export-status').textContent = 'Token download requested.'; };
    $('reset-all').onclick = () => { $('fit-preview').checked = true; setView('experience'); for (const [id, v] of Object.entries({ 'secondary-aesthetic': 'none', 'blend-weight': '75', 'theme-mode': 'light', 'device': 'desktop', 'font-choice': 'aesthetic', 'font-size': '16', 'heading-size': '32', 'line-height': '1.6', 'spacing': '16', 'target-size': '44', 'component-state': 'default', 'harmony-type': 'analogous', 'export-format': 'css' })) $(id).value = v; for (const id of ['reduce-motion', 'show-error']) $(id).checked = false; document.querySelectorAll('#manual-checks input').forEach(x => x.checked = false); $('demo-email').value = ''; $('demo-message').textContent = ''; $('export-status').textContent = ''; errorState(false); harmony = null; resetFilters(); progress(); chooseAesthetic('editorial'); };
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => renderPreview());
    renderHistory(); progress(); chooseAesthetic('editorial');
});

/* ========================================
   CASE STUDY — EXPANDABLE SCREENSHOTS
======================================== */

document.querySelectorAll(".nsc-screenshot img").forEach((img) => {
    if (img.closest("a")) return;

    const link = document.createElement("a");

    link.href = img.src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "nsc-image-link";

    link.setAttribute(
        "aria-label",
        `View full-size image: ${img.alt} (opens in a new tab)`
    );

    img.parentNode.insertBefore(link, img);
    link.appendChild(img);


    const hint = document.createElement("span");
    hint.className = "nsc-image-hint";
    hint.setAttribute("aria-hidden", "true");

    hint.innerHTML = `
    <svg width="18" height="18"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round">
        <path d="M8 3H5a2 2 0 0 0-2 2v3
                 M16 3h3a2 2 0 0 1 2 2v3
                 M21 16v3a2 2 0 0 1-2 2h-3
                 M8 21H5a2 2 0 0 1-2-2v-3"/>
    </svg>
`;

    link.appendChild(hint);

});
