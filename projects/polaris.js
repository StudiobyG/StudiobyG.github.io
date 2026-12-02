'use strict';
// All metadata below is illustrative, not a live travel database.
const $ = id => document.getElementById(id);
const origins = { seattle: [47.606, -122.332, 'Seattle'], lynnwood: [47.82, -122.315, 'Lynnwood'], bellevue: [47.61, -122.20, 'Bellevue'], everett: [47.98, -122.20, 'Everett'] };
const cats = { all: 'All experiences', outdoor: 'Hiking & outdoors', city: 'City & culture', camp: 'Camping', coast: 'Coastal activities', wildlife: 'Wildlife', scenic: 'Scenic escapes', food: 'Dining' };
// id, name, category, latitude, longitude, visit minutes, sample cost, parking cost, step-free, indoor, description, details
const raw = [
    ['discovery', 'Discovery Park', 'outdoor', 47.657, -122.406, 90, 0, 0, false, false, 'Forest paths, bluffs and sweeping Sound views.', 'Moderate trail · restrooms near visitor area · pass estimate: none'],
    ['rattlesnake', 'Rattlesnake Ledge', 'outdoor', 47.434, -121.769, 150, 0, 0, false, false, 'A forest climb toward a dramatic lake overlook.', 'Steep trail · restroom at trailhead · check trail conditions'],
    ['snoqualmie', 'Snoqualmie Falls', 'scenic', 47.542, -121.837, 45, 0, 0, true, false, 'A dramatic waterfall and upper viewing area.', 'Upper viewpoint only for step-free scenario · restroom · lower trail separate'],
    ['pike', 'Pike Place Market', 'city', 47.609, -122.342, 75, 15, 12, true, true, 'Local makers, market stalls and historic streets.', 'Some step-free routes · elevators may be needed · parking can be difficult'],
    ['museum', 'Seattle Art Museum', 'city', 47.607, -122.338, 90, 30, 12, true, true, 'An indoor art and culture experience.', 'Elevator access · restroom · check admission and hours'],
    ['arboretum', 'Washington Park Arboretum', 'outdoor', 47.64, -122.29, 75, 0, 0, true, false, 'Garden paths and seasonal foliage.', 'Selected paths only · restroom · verify surfaces'],
    ['edmonds', 'Edmonds waterfront', 'scenic', 47.81, -122.385, 60, 0, 0, true, false, 'A waterfront stroll and mountain views.', 'Paved route · restroom · limited parking'],
    ['golden', 'Golden Gardens Park', 'coast', 47.692, -122.403, 60, 0, 0, false, false, 'Beach exploration and a sample fishing outing.', 'Fishing scenario only · check licenses, rules and tides · restroom'],
    ['shilshole', 'Shilshole Bay', 'coast', 47.68, -122.405, 90, 15, 0, false, false, 'A sample crabbing and squidding discovery stop.', 'Not a verified harvest site · check current legal areas, seasons and limits'],
    ['kayak', 'Kayak Point', 'coast', 48.134, -122.367, 90, 10, 10, false, false, 'Coastal scenery and a sample clam or oyster exploration scenario.', 'Harvesting not confirmed legal · check health closures, tides, licenses and rules'],
    ['deception', 'Deception Pass State Park', 'camp', 48.394, -122.65, 240, 35, 10, false, false, 'A sample campsite discovery and forest outing.', 'Day visit preview only · campsite availability unknown · check official reservations and pass'],
    ['saltwater', 'Saltwater State Park', 'camp', 47.372, -122.324, 180, 25, 10, false, false, 'A sample campground and shoreline retreat.', 'Day visit preview only · sample reservation planning · verify campground operations'],
    ['whale', 'Lighthouse Park, Mukilteo', 'wildlife', 47.949, -122.307, 60, 0, 5, true, false, 'A shoreline lookout for possible marine wildlife.', 'Whales and sea lions not guaranteed · keep wildlife distance · restroom'],
    ['nisqually', 'Billy Frank Jr. Nisqually refuge', 'wildlife', 47.073, -122.711, 100, 5, 0, true, false, 'Wetland birdwatching and a boardwalk experience.', 'Selected boardwalk scenario · check refuge access and hours'],
    ['aquarium', 'Seattle Aquarium', 'wildlife', 47.608, -122.343, 90, 45, 12, true, true, 'An indoor marine life experience including sea otter discovery.', 'Accessible routes · verify exhibits, tickets and hours'],
    ['alki', 'Alki Beach', 'scenic', 47.58, -122.407, 60, 0, 0, true, false, 'A waterfront walk with city and mountain views.', 'Paved route · restroom · parking may be difficult'],
    ['bellevue', 'Bellevue Downtown Park', 'city', 47.612, -122.204, 45, 0, 0, true, false, 'A landscaped urban park and a relaxed stroll.', 'Paved loop · restroom · verify parking limits'],
    ['ballard', 'Ballard dining district', 'food', 47.668, -122.384, 60, 25, 5, true, true, 'A flexible neighborhood meal stop.', 'Estimated restaurant budget · individual access and hours vary'],
    ['edmondsfood', 'Downtown Edmonds dining', 'food', 47.811, -122.377, 60, 25, 0, true, true, 'A relaxed meal after waterfront exploration.', 'Estimated budget · individual access and hours vary'],
    ['seattlefood', 'Seattle waterfront dining', 'food', 47.605, -122.339, 60, 30, 12, true, true, 'A meal near downtown attractions.', 'Estimated budget · individual access and hours vary'],
    ['mountsi', 'Mount Si', 'outdoor', 47.507, -121.737, 240, 0, 10, false, false, 'A challenging mountain hike scenario.', 'Strenuous · estimated pass cost · trailhead restroom · verify trail access'],
    ['everett', 'Everett waterfront', 'scenic', 48.005, -122.223, 60, 0, 0, true, false, 'Marina paths and a quiet scenic outing.', 'Paved route · restroom · verify parking']];
const places = raw.map(([id, name, cat, lat, lon, duration, cost, parking, access, indoor, desc, details]) => ({ id, name, cat, lat, lon, duration, cost, parking, access, indoor, desc, details }));
// Fictional dining concepts, not actual businesses or verified reviews.
const mealWindows = { breakfast: [420, 660], lunch: [660, 900], dinner: [1020, 1260] };
const mealNames = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };
const diningCatalog = [
    ['morningpine', 'Morning & Pine', 'Seattle', 47.609, -122.34, 'Cafe', 12, 4.8, 536, 'breakfast', false, true],
    ['evergreentable', 'Evergreen Table', 'Seattle', 47.612, -122.335, 'American', 19, 4.9, 862, 'lunch', false, true],
    ['harbortide', 'Harbor & Tide', 'Seattle', 47.605, -122.34, 'Seafood', 35, 4.9, 1284, 'dinner', true, false],
    ['cedarcoffee', 'Cedar Coffee', 'Ballard', 47.668, -122.383, 'Cafe', 11, 4.7, 440, 'breakfast', false, true],
    ['juniperbowl', 'Juniper Bowl', 'Ballard', 47.667, -122.382, 'Korean', 18, 4.8, 725, 'lunch', false, true],
    ['saltfern', 'Salt & Fern', 'Ballard', 47.669, -122.384, 'Italian', 24, 4.7, 920, 'dinner', false, true],
    ['soundbakery', 'Sound Bakery', 'Edmonds', 47.811, -122.377, 'Cafe', 10, 4.9, 310, 'breakfast', false, true],
    ['tidelinetacos', 'Tideline Tacos', 'Edmonds', 47.812, -122.378, 'Mexican', 14, 4.7, 650, 'lunch', true, true],
    ['moonharbor', 'Moon Harbor', 'Edmonds', 47.81, -122.383, 'Seafood', 24, 4.8, 790, 'dinner', true, false],
    ['birchbrunch', 'Birch Brunch', 'Bellevue', 47.612, -122.204, 'American', 15, 4.8, 540, 'breakfast', false, true],
    ['maplerice', 'Maple Rice', 'Bellevue', 47.611, -122.203, 'Japanese', 20, 4.9, 1100, 'lunch', false, false],
    ['orchidthai', 'Orchid Table', 'Bellevue', 47.61, -122.202, 'Thai', 23, 4.8, 680, 'dinner', false, true],
    ['northroast', 'North Roast', 'Everett', 48.005, -122.223, 'Cafe', 13, 4.7, 260, 'breakfast', true, true],
    ['marinabowl', 'Marina Bowl', 'Everett', 48.006, -122.222, 'Japanese', 17, 4.8, 410, 'lunch', true, true],
    ['driftwoodtable', 'Driftwood Table', 'Everett', 48.004, -122.223, 'American', 25, 4.9, 580, 'dinner', true, true]
];
for (const [id, name, area, lat, lon, cuisine, cost, rating, reviews, meal, scenic, local] of diningCatalog) {
    places.push({ id, name, cat: 'food', lat, lon, duration: meal === 'breakfast' ? 30 : meal === 'lunch' ? 45 : 60, cost, parking: area === 'Seattle' ? 5 : 0, access: true, indoor: true, desc: `${cuisine} · ${area} · Fictional dining concept`, details: 'Prototype restaurant; no real business or booking is represented.', dining: { cuisine, rating, reviews, meal, scenic, local } });
}
function mealClock(n) { return (Number(($('start').value || '09:00').split(':')[0]) * 60 + Number(($('start').value || '09:00').split(':')[1]) + n) % 1440; }
function mealSlot(leg) { if (!leg.p.dining) return ''; const [a, b] = mealWindows[leg.p.dining.meal], t = mealClock(leg.arrival); return t >= a && t + leg.p.duration <= b ? `${plannerDay(leg.arrival)}-${leg.p.dining.meal}` : ''; }
function diningText(p) { return p.dining ? `★ ${p.dining.rating.toFixed(1)} (${p.dining.reviews.toLocaleString()} reviews) · ${p.dining.cuisine} · $${p.cost}/person · ${mealNames[p.dining.meal]} · ${{ breakfast: '7–11 AM', lunch: '11 AM–3 PM', dinner: '5–9 PM' }[p.dining.meal]}` : ''; }
function mealCandidates(s, kind) { return places.filter(p => p.dining && (!kind || p.dining.meal === kind) && p.cost <= Number($('mealBudget').value) && ($('mealCuisine').value === 'any' || p.dining.cuisine === $('mealCuisine').value) && eligible(p, s)); }
function diningRank(p, extra) { const d = p.dining; switch ($('mealSort').value) { case 'popular': return d.reviews; case 'budget': return -p.cost; case 'near': return -extra; case 'local': return (d.local ? 100 : 0) + d.rating; case 'scenic': return (d.scenic ? 100 : 0) + d.rating; default: return d.rating * 10000 + d.reviews; } }
function insertMeals(base, s) { let next = [...base]; const days = plannerDay(Math.max(0, s.limit - 1)); for (let day = 1; day <= days; day++) { for (const kind of Object.keys(mealWindows)) { if (!$(kind).checked) continue; const key = `${day}-${kind}`; const existing = metrics(next, s); const oldSlots = existing.legs.filter(l => l.p.dining).map(mealSlot); if (oldSlots.includes(key)) continue; let best = null; for (const p of mealCandidates(s, kind)) { if (next.includes(p.id)) continue; for (let i = 0; i <= next.length; i++) { const trial = [...next.slice(0, i), p.id, ...next.slice(i)]; if (!fits(trial, s)) continue; const m = metrics(trial, s), slots = m.legs.filter(l => l.p.dining).map(mealSlot); if (!slots.includes(key) || oldSlots.some(k => !slots.includes(k)) || slots.some(k => !k) || new Set(slots).size !== slots.length) continue; const rank = diningRank(p, m.driveTotal - existing.driveTotal); if (!best || rank > best.rank || (rank === best.rank && m.minutes < best.minutes)) best = { trial, rank, minutes: m.minutes }; } } if (best) next = best.trial; } } return next; }
const byId = id => places.find(p => p.id === id);
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { } };
let saved = new Set(read('polaris-saved', [])), category = 'all', selected = null, plan = [], zoom = 1, toastTimer;
const state = () => ({ origin: origins[$('origin').value], limit: journeyLimit(), dailyHours: Number($('dailyHours').value) || 10, transport: $('transport').value, stay: $('stay').value, budget: +$('budget').value, weather: $('weather').value, query: $('query').value.trim().toLowerCase(), access: $('access').checked, parking: $('parking').checked, savedOnly: $('savedOnly').checked, closed: $('closed').checked, buffer: { relaxed: 20, balanced: 10, active: 5 }[$('pace').value] });
const fmt = n => `${Math.floor(n / 1440) ? Math.floor(n / 1440) + 'd ' : ''}${Math.floor(n % 1440 / 60) ? Math.floor(n % 1440 / 60) + 'h ' : ''}${n % 60 ? n % 60 + 'm' : n === 0 ? '0m' : ''}`.trim();
const money = n => n ? '$' + n : 'Free';
function distance(a, b) { const r = Math.PI / 180, lat = (a[0] + b[0]) / 2 * r; return 111 * Math.hypot(a[0] - b[0], (a[1] - b[1]) * Math.cos(lat)) }
const coord = p => [p.lat, p.lon];
function travel(a, b) { const d = distance(a, b), mode = $('transport').value; const [speed, overhead] = { drive: [40, 8], walk: [4, 0], cycle: [15, 3], transit: [25, 15], ferry: [22, 30] }[mode]; return d < .4 ? 0 : Math.ceil((d / speed * 60 + overhead) / 5) * 5 }
function closure(p, s) { if (s.weather === 'smoke' && !p.indoor) return 'Simulated smoke restriction'; if (s.weather === 'snow' && ['rattlesnake', 'mountsi', 'deception'].includes(p.id)) return 'Simulated snow/ice closure'; if (s.weather === 'rain' && p.id === 'mountsi') return 'Simulated trail closure'; return '' }
function totalCost(p) { return p.cost + p.parking }
function single(p, s) { return travel(s.origin, coord(p)) * 2 + p.duration + s.buffer }
function eligible(p, s) { return ($('setting').value === 'any' || ($('setting').value === 'indoor') === p.indoor) && !closure(p, s) && (!s.access || p.access) && (!s.parking || !p.parking) && travel(s.origin, coord(p)) <= reach && single(p, s) <= s.limit && metrics([p.id], s).scheduleOK && metrics([p.id], s).cost <= s.budget }
function score(p, s) { return (p.indoor && s.weather !== 'clear' ? 80 : 0) + (saved.has(p.id) ? 25 : 0) - single(p, s) / 10 - totalCost(p) / 5 }
function visible(s) { return places.filter(p => discoveryMatch(p, s) && (category === 'all' || p.cat === category) && (!s.query || `${p.name} ${p.desc} ${p.details} ${cats[p.cat]}`.toLowerCase().includes(s.query)) && (!s.savedOnly || saved.has(p.id)) && (eligible(p, s) || (s.closed && closure(p, s) && (!s.access || p.access) && (!s.parking || !p.parking) && single(p, s) <= s.limit && totalCost(p) <= s.budget))).sort((a, b) => $('sort').value === 'time' ? single(a, s) - single(b, s) : $('sort').value === 'cost' ? totalCost(a) - totalCost(b) : score(b, s) - score(a, s)) }
function journeyLimit() { const hours = Math.max(.25, Math.min(168, Number($('time').value) || .25)); let limit = Math.round(hours * 60); if (hours >= 48 && hours % 24 === 0) { const [h, m] = ($('start').value || '09:00').split(':').map(Number); limit -= h * 60 + m + 1; } const date = $('departDate').value, ret = $('returnDate').value; if (date && ret) { const delta = (new Date(ret) - new Date(date + 'T' + ($('start').value || '09:00'))) / 60000; if (Number.isFinite(delta)) limit = Math.max(0, Math.min(limit, Math.floor(delta))); } return limit }
function dailyWindow(s) {
    const [h, m] = ($('start').value || '09:00').split(':').map(Number);
    return Math.min((s.dailyHours || 10) * 60, 1439 - h * 60 - m);
}
function metrics(ids, s) { let prev = s.origin, minutes = 0, activity = 0, food = 0, parking = 0, transport = 0, rest = 0, buffer = 0, driveTotal = 0, legs = [], events = [], nights = 0, dayWork = 0, scheduleOK = true; const nightCost = { camp: 25, hotel: 120, cabin: 85 }[s.stay]; const rate = { drive: .18, walk: 0, cycle: 0, transit: .10, ferry: .30 }[s.transport]; const addTravel = (a, b) => { const t = travel(a, b); transport += Math.round(distance(a, b) * rate); driveTotal += t; return t }; function sleepIfNeeded(next) { if (s.limit < 1440) return; const window = dailyWindow(s); if (next > window) scheduleOK = false; if (dayWork > 0 && dayWork + next > window) { const sleep = 1440 - dayWork; events.push({ type: 'rest', at: minutes, duration: sleep }); minutes += sleep; rest += sleep; nights++; dayWork = 0; } } for (const id of ids) { const p = byId(id); if (!p) continue; const drive = travel(prev, coord(p)); sleepIfNeeded(drive + p.duration + s.buffer); const t = addTravel(prev, coord(p)); if (t) events.push({ type: 'travel', at: minutes, duration: t }); minutes += t; legs.push({ p, drive, arrival: minutes }); events.push({ type: 'visit', p, at: minutes, duration: p.duration }); minutes += p.duration; if (s.buffer) events.push({ type: 'buffer', at: minutes, duration: s.buffer }); minutes += s.buffer; buffer += s.buffer; dayWork += t + p.duration + s.buffer; if (p.cat === 'food') food += p.cost; else activity += p.cost; parking += p.parking; prev = coord(p) } const back = ids.length ? travel(prev, s.origin) : 0; if (back) { sleepIfNeeded(back); addTravel(prev, s.origin); events.push({ type: 'travel', at: minutes, duration: back }); minutes += back; } const lodging = nights * nightCost; return { scheduleOK, minutes, cost: activity + food + parking + transport + lodging, legs, back, events, nights, activity, food, parking, transport, lodging, rest, buffer, driveTotal } }
function fits(ids, s) { const m = metrics(ids, s); return m.scheduleOK && ids.every(id => eligible(byId(id), s)) && m.minutes <= s.limit && m.cost <= s.budget }
function notify(msg) { $('toast').textContent = msg; $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 3500) }
function categories() { $('categories').innerHTML = Object.entries(cats).map(([id, name]) => `<button data-cat="${id}" aria-pressed="${category === id}">${name}</button>`).join('') }
const art = `<svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#dce8dd" stroke-width=".8">${Array.from({ length: 9 }, (_, i) => `<path d="M${-70 + i * 22} -10 Q${180 + i * 18} 30 ${40 + i * 28} 65 T${180 + i * 22} 120"/>`).join('')}</g><path d="M245 12Q245 27 260 27Q245 27 245 42Q245 27 230 27Q245 27 245 12" fill="#dcc99d"/></svg>`;
let reach = 999;
const effort = p => ['mountsi', 'rattlesnake'].includes(p.id) ? 'Challenging' : ['discovery', 'deception', 'saltwater', 'kayak', 'golden', 'shilshole'].includes(p.id) ? 'Moderate' : 'Easy';
const seasons = p => p.indoor ? ['Spring', 'Summer', 'Autumn', 'Winter'] : p.cat === 'camp' || p.cat === 'coast' ? ['Spring', 'Summer'] : p.cat === 'outdoor' ? ['Spring', 'Summer', 'Autumn'] : ['Spring', 'Summer', 'Autumn', 'Winter'];
const miles = (a, b) => distance(a, b) * .621371;
function discoveryMatch(p, s) { return ($('difficulty').value === 'any' || effort(p) === $('difficulty').value) && ($('discoverySeason').value === 'any' || seasons(p).includes($('discoverySeason').value)) && miles(s.origin, coord(p)) <= +$('distanceLimit').value && p.parking <= +$('parkingLimit').value && travel(s.origin, coord(p)) <= reach; }
// Optional local photographs. Add only images you own or have permission to publish.
// Example: discovery: {file:'discovery.jpg', credit:'Photographer / license', alt:'Forest trail at Discovery Park'}

// Sources matched to the previously selected photographs; compare your local files before publishing.
const destinationPhotos = {
    "alki": {
        "file": "alki.jpeg",
        "credit": "Joe Mabel · CC BY-SA 4.0 · Seattle - Alki Beach from the water 01.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Seattle_-_Alki_Beach_from_the_water_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Alki Beach shoreline viewed from Elliott Bay"
    },
    "aquarium": {
        "file": "aquarium.jpeg",
        "credit": "Joe Mabel · CC BY-SA 2.0 · Seattle Aquarium 051 - sea otters (16406450832).jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Seattle_Aquarium_051_-_sea_otters_(16406450832).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "alt": "Sea otters at Seattle Aquarium"
    },
    "arboretum": {
        "file": "arboretum.jpeg",
        "credit": "Another Believer · CC BY-SA 4.0 · Washington Park Arboretum, Seattle, August 2024.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Washington_Park_Arboretum,_Seattle,_August_2024.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Washington Park Arboretum in summer"
    },
    "ballard": {
        "file": "ballard.jpeg",
        "credit": "Joe Mabel · CC BY-SA 3.0 · Ballard Ave 03.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Ballard_Ave_03.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "alt": "Historic Ballard Avenue streetscape"
    },
    "bellevue": {
        "file": "bellevue.jpg",
        "credit": "Curt Smith (.curt.) · CC BY 2.0 · Downtown Park, Bellevue, WA, USA.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Downtown_Park,_Bellevue,_WA,_USA.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
        "alt": "View of Bellevue Downtown Park toward Lake Washington"
    },
    "deception": {
        "file": "deception.jpg",
        "credit": "Tobias Haase · CC BY 2.0 · Deception Pass State Park, Washington (23212151002).jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Deception_Pass_State_Park,_Washington_(23212151002).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
        "alt": "Scenery at Deception Pass State Park"
    },
    "discovery": {
        "file": "discovery.jpeg",
        "credit": "Joe Mabel · CC BY-SA 4.0 · Panoramic view of Puget Sound from Discovery Park, Seattle.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Puget_Sound_from_Discovery_Park,_Seattle.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Trail above the bluffs overlooking Puget Sound"
    },
    "edmonds": {
        "file": "edmonds.jpeg",
        "credit": "Pfly · CC BY-SA 2.0 · EdmondsFerryDock.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:EdmondsFerryDock.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "alt": "Ferry arriving at Edmonds at sunset"
    },
    "edmondsfood": {
        "file": "edmondsfood.jpeg",
        "credit": "Sea Cow · CC BY-SA 4.0 · Edmonds, WA downtown.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Edmonds,_WA_downtown.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "View of downtown Edmonds"
    },
    "everett": {
        "file": "everett.jpeg",
        "credit": "Emersb · CC BY-SA 3.0 · Everett Marina.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Everett_Marina.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "alt": "Everett marina viewed from Grand Avenue Park"
    },
    "golden": {
        "file": "golden.jpeg",
        "credit": "Miguel Hermoso Cuesta · CC BY-SA 4.0 · Atardecer Golden Gardens Park 03.JPG · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Atardecer_Golden_Gardens_Park_03.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Sunset at Golden Gardens Park"
    },
    "kayak": {
        "file": "kayak.jpeg",
        "credit": "SounderBruce · CC BY-SA 4.0 · Kayak Point County Park beach, Nov. 2026.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Kayak_Point_County_Park_beach,_Nov._2026.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Kayak Point beach on a sunny autumn day"
    },
    "mountsi": {
        "file": "mountsi.jpg",
        "credit": "Ron Clausen · CC BY-SA 4.0 · Mount Si seen from Mill Pond Road, Washington state.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Mount_Si_seen_from_Mill_Pond_Road,_Washington_state.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Mount Si viewed from Mill Pond Road"
    },
    "museum": {
        "file": "museum.jpeg",
        "credit": "Joe Mabel · CC BY-SA 4.0 · Seattle Art Museum 04.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Seattle_Art_Museum_04.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "South facade of Seattle Art Museum"
    },
    "nisqually": {
        "file": "nisqually.jpg",
        "credit": "Joe Mabel · CC BY-SA 3.0 · Nisqually NWR - boardwalk 01.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Nisqually_NWR_-_boardwalk_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "alt": "Boardwalk and benches at Nisqually wildlife refuge"
    },
    "pike": {
        "file": "pike.jpg",
        "credit": "Kissmykumbaya · CC0 1.0 · Public Market Center sign at Pike Place.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Public_Market_Center_sign_at_Pike_Place.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "alt": "Public Market Center sign at Pike Place Market"
    },
    "rattlesnake": {
        "file": "rattlesnake.jpg",
        "credit": "Zach Taiji · CC0 1.0 · Rattlesnake Ledge, United States.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Rattlesnake_Ledge,_United_States.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "alt": "View from Rattlesnake Ledge over Rattlesnake Lake"
    },
    "saltwater": {
        "file": "saltwater.jpeg",
        "credit": "Joe Mabel · CC BY-SA 4.0 · Saltwater State Park 07.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Saltwater_State_Park_07.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Beach at Saltwater State Park"
    },
    "seattlefood": {
        "file": "seattlefood.jpeg",
        "credit": "MarmadukePercy · CC BY-SA 3.0 · View of restaurant cafe along the waterfront Seattle Washington.JPG · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:View_of_restaurant_cafe_along_the_waterfront_Seattle_Washington.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "alt": "Waterfront restaurant and adjoining marina in Seattle"
    },
    "shilshole": {
        "file": "shilshole.jpg",
        "credit": "Joe Mabel · CC BY-SA 4.0 · Seattle - Shilshole Bay Marina from Henry L. Kotkins Pier 01.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Seattle_-_Shilshole_Bay_Marina_from_Henry_L._Kotkins_Pier_01.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "alt": "Shilshole Bay Marina from Henry L. Kotkins Pier"
    },
    "snoqualmie": {
        "file": "snoqualmie.jpeg",
        "credit": "hairyegg · CC BY-SA 2.0 · Snoqualmie Falls Twin Peaks.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Snoqualmie_Falls_Twin_Peaks.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "alt": "Snoqualmie Falls waterfall"
    },
    "whale": {
        "file": "whale.jpeg",
        "credit": "Ldub0775 · CC0 1.0 · Mukilteo Lighthouse Park 2026.jpg · Wikimedia Commons · Display may be cropped or resized",
        "source": "https://commons.wikimedia.org/wiki/File:Mukilteo_Lighthouse_Park_2026.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "alt": "Aerial view of Mukilteo Lighthouse Park"
    }
};

const photoEscape = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function photoMarkup(p) { const f = destinationPhotos[p.id]; if (!f || !/^[-a-zA-Z0-9_]+\.(jpg|jpeg|png|webp)$/i.test(f.file) || !f.credit) return ''; return `<img class="destination-photo" src="../assets/images/polaris/${photoEscape(f.file)}" alt="${photoEscape(f.alt || p.name)}" loading="lazy" decoding="async">`; }
function destinationVisual(p) { return landscape(p) + photoMarkup(p); }
// The illustration remains visible if an optional image fails to load.
document.addEventListener('error', e => { if (e.target.matches?.('.destination-photo')) e.target.remove() }, true);
function landscape(p) { const palette = { outdoor: ['#b5c9b3', '#466b60', '#244d49'], scenic: ['#c6d8df', '#648b91', '#365a68'], coast: ['#c4d7d6', '#638d91', '#325c68'], wildlife: ['#c4d3b5', '#708d73', '#365b55'], camp: ['#d9c5a2', '#718675', '#344d46'], city: ['#d8c9b6', '#9b897a', '#536571'], food: ['#e0c5a6', '#a77e61', '#665344'] }[p.cat]; const [sky, mid, fg] = palette; const urban = ['city', 'food'].includes(p.cat); return `<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="140" fill="${sky}"/><circle cx="250" cy="34" r="22" fill="#f5e5bb"/>${urban ? `<g fill="${mid}">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 44}" y="${35 + (i * 17) % 50}" width="38" height="110"/>`).join('')}</g><g fill="${fg}"><path d="M0 102L38 75 72 102 105 64 143 102 190 72 230 102 280 65 320 100V140H0Z"/></g>` : `<path d="M0 96L70 24 125 78 185 12 270 88 320 52V140H0Z" fill="${mid}"/><path d="M0 114Q70 76 135 107T320 85V140H0Z" fill="${fg}"/>${['coast', 'scenic', 'wildlife'].includes(p.cat) ? '<path d="M0 118Q80 106 160 119T320 112V140H0Z" fill="#a4b9c5"/>' : Array.from({ length: 9 }, (_, i) => `<path d="M${i * 41} 122l12 -40 12 40Z" fill="#183e38"/>`).join('')}`}</svg>`; }
function reachSummary(s) { const base = places.filter(p => !closure(p, s) && single(p, s) <= s.limit && totalCost(p) <= s.budget); $('reachStats').innerHTML = [15, 30, 60, 120].map(n => `<div><strong>${base.filter(p => travel(s.origin, coord(p)) <= n).length}</strong><span>within ${n} min</span></div>`).join(''); }
function renderResults(list, s) { $('count').textContent = `${list.length} matching experience${list.length === 1 ? '' : 's'}`; $('results').innerHTML = list.length ? list.map(p => `<article class="place ${selected === p.id ? 'selected' : ''}" id="place-${p.id}"><div class="place-art" data-kind="${p.cat}">${destinationVisual(p)}<span>${cats[p.cat].toUpperCase()} <span class="art-label">· ILLUSTRATION</span></span></div><div class="place-body"><h3>${p.name}</h3><p>${p.desc}</p>${p.dining ? `<p>${photoEscape(diningText(p))} · Prototype ratings</p>` : ''}<div class="chips"><span>${fmt(travel(s.origin, coord(p)))} one way</span><span>${miles(s.origin, coord(p)).toFixed(1)} mi straight-line</span><span>${effort(p)}</span><span>${fmt(single(p, s))} round trip</span><span>${money(totalCost(p))} est.</span><span>${p.access ? 'Step-free access' : 'Access varies'}</span><span>${p.parking ? 'Parking ' + money(p.parking) : 'Free parking'}</span>${closure(p, s) ? `<span>${closure(p, s)}</span>` : ''}</div><div class="actions"><button data-action="detail" data-id="${p.id}">Details</button><button data-action="add" data-id="${p.id}" ${closure(p, s) || plan.includes(p.id) ? 'disabled' : ''}>${plan.includes(p.id) ? 'Added' : '＋ Add to plan'}</button><button class="save" data-action="save" data-id="${p.id}" aria-label="${saved.has(p.id) ? 'Unsave' : 'Save'} ${p.name}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id) ? '★' : '☆'}</button></div></div></article>`).join('') : '<div class="empty">No matching places. Try more time, a higher budget or fewer filters.</div>' }
// Simplified regional projection; schematic water and roads are decorative.
const project = (lat, lon) => [60 + (lon + 123.05) / 1.55 * 680, 45 + (48.55 - lat) / 1.55 * 410];
function renderMap(list, s) {
    const [ox, oy] = project(...s.origin); const w = 800 / zoom, h = 500 / zoom; const pts = plan.map(id => project(...coord(byId(id)))); const route = [[ox, oy], ...pts, [ox, oy]].map(p => p.join(',')).join(' '); $('map').innerHTML = `<svg viewBox="${(800 - w) / 2} ${(500 - h) / 2} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-label="Illustrative regional map"><rect width="800" height="500" fill="#dbe7e7"/><path d="M0 0H210L260 70 215 130 270 210 180 280 240 350 160 500H0Z" fill="#b5c9b3"/><path d="M380 0H800V500H250L300 420 270 360 360 300 310 250 390 180 335 100Z" fill="#c4d5bd"/><g stroke="#a4b99f" fill="none" opacity=".7">${Array.from({ length: 12 }, (_, i) => `<path d="M${480 + i * 21} -20Q${350 + i * 30} 170 ${650 + i * 15} 290T${490 + i * 24} 530"/>`).join('')}</g><g fill="#526b68" font-size="12" letter-spacing="2"><text x="80" y="240">OLYMPIC</text><text x="80" y="257">PENINSULA</text><text x="230" y="180" transform="rotate(-65 230 180)">PUGET SOUND</text><text x="610" y="210">CASCADES</text></g><path d="M430 0Q420 150 405 230T390 500" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 4"/><circle visibility="${$('layerRange').checked ? 'visible' : 'hidden'}" cx="${ox}" cy="${oy}" r="${Math.min(170, s.limit * .6)}" fill="#3f6557" fill-opacity=".08" stroke="#3f6557" stroke-dasharray="5 5"/><text x="20" y="25" font-size="12" fill="#142d3d">SCHEMATIC · NOT A TRAVEL-TIME CONTOUR</text>${plan.length && $('layerRoute').checked ? `<polyline points="${route}" fill="none" stroke="#9a6b32" stroke-width="3" stroke-dasharray="7 5"/>` : ''}<g><circle cx="${ox}" cy="${oy}" r="12" fill="#142d3d" stroke="white" stroke-width="2"/><text x="${ox}" y="${oy + 4}" fill="white" font-size="13" text-anchor="middle">★</text><text x="${ox + 15}" y="${oy - 12}" fill="#142d3d" font-size="12" font-weight="bold">${s.origin[2]}</text></g>${list.map((p, i) => {
        let [x, y] = project(p.lat, p.lon); // fan out overlapping downtown markers, purely visual
        const nearby = list.slice(0, i).filter(q => distance(coord(p), coord(q)) < 3).length; x += nearby * 13; y -= nearby * 12; const closed = closure(p, s); return `<g class="map-pin" tabindex="0" role="button" aria-label="${p.name}, ${closed || 'view details'}" data-pin="${p.id}"><title>${p.name}</title><circle cx="${x}" cy="${y}" r="${selected === p.id ? 12 : 9}" fill="${closed ? '#8b4d40' : selected === p.id ? '#9a6b32' : '#3f6557'}" stroke="white" stroke-width="2"/><text x="${x}" y="${y + 3}" font-size="10" text-anchor="middle" fill="white">${closed ? '×' : selected === p.id ? '◇' : i + 1}</text></g>`
    }).join('')}<g transform="translate(760 40)" fill="#142d3d"><path d="M0 -12L-6 8L0 4L6 8Z"/><text x="0" y="-17" text-anchor="middle" font-size="11">N</text></g></svg>`
}
function clock(min) { const [h, m] = $('start').value.split(':').map(Number); const t = (h || 0) * 60 + (m || 0) + min; return `Day ${Math.floor(t / 1440) + 1} · ${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` }
const plannerDay = min => { const [h, m] = ($('start').value || '09:00').split(':').map(Number); return Math.floor((h * 60 + m + min) / 1440) + 1; };
function plannerDayDate(day) { const date = $('departDate').value; if (!date) return ''; const d = new Date(date + 'T12:00:00'); d.setDate(d.getDate() + day - 1); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' }); }
function plannerTime(min) { const [h, m] = ($('start').value || '09:00').split(':').map(Number); const t = (h * 60 + m + min) % 1440; return `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, '0')} ${t < 720 ? 'AM' : 'PM'}`; }
function appendReasons(p, s) { const trial = [...plan, p.id], m = metrics(trial, s), reasons = []; if (!m.scheduleOK) reasons.push('Daily hours: a travel or visit block exceeds the exploration window'); if (m.minutes > s.limit) reasons.push(`Time: ${fmt(m.minutes - s.limit)} over`); if (m.cost > s.budget) reasons.push(`Budget: $${m.cost - s.budget} over`); if (!trial.every(id => eligible(byId(id), s))) reasons.push('Preferences: stop not eligible'); return reasons; }
function mealSwapMarkup(p, arrival, s) { const slot = mealSlot({ p, arrival }), i = plan.indexOf(p.id); if (!slot) return ''; const options = mealCandidates(s, p.dining.meal).filter(q => !plan.includes(q.id)).map(q => { const trial = plan.map((id, k) => k === i ? q.id : id), m = metrics(trial, s); return { q, trial, m }; }).filter(({ q, trial, m }) => fits(trial, s) && mealSlot(m.legs.find(l => l.p.id === q.id)) === slot && m.legs.filter(l => l.p.dining).every(l => mealSlot(l))).sort((a, b) => diningRank(b.q, b.m.minutes) - diningRank(a.q, a.m.minutes)).slice(0, 3); return options.length ? `<details class="meal-swap"><summary>Meal alternatives</summary>${options.map(({ q }) => `<p>${photoEscape(q.name)} · ${photoEscape(diningText(q))}<br><button data-meal-from="${p.id}" data-meal-to="${q.id}">Replace meal</button></p>`).join('')}</details>` : ''; }
function renderPlan(s) {
    const m = metrics(plan, s); $('summary').innerHTML = `<div><strong>${fmt(m.minutes)}</strong><span>Total time</span></div><div><strong>${money(m.cost)}</strong><span>Estimated cost</span></div><div><strong>${fmt(Math.max(0, s.limit - m.minutes))}</strong><span>Time remaining</span></div>`; const segments = [['Travel', m.driveTotal, '#668b9b'], ['Experiences', m.legs.reduce((a, l) => a + l.p.duration, 0), '#3f6557'], ['Buffer', m.buffer, '#c5a878'], ['Overnight rest', m.rest, '#85839e'], ['Unallocated', Math.max(0, s.limit - m.minutes), '#b7bdb7']]; $('journeyBreakdown').innerHTML = `<div class="journey-box"><p class="eyebrow">TIME ALLOCATION</p><div class="journey-bar" aria-hidden="true">${segments.filter(x => x[1]).map(([n, v, c]) => `<span style="flex:${v};background:${c}"></span>`).join('')}</div><div class="journey-legend">${segments.map(([n, v, c]) => `<span><i style="background:${c}"></i>${n} · ${fmt(v)}</span>`).join('')}</div></div><div class="journey-box"><p class="eyebrow">BUDGET BREAKDOWN · PER PERSON</p><div class="journey-costs">${[['Activities', m.activity], ['Dining', m.food], ['Parking', m.parking], ['Transport', m.transport], ['Lodging', m.lodging], ['Budget remaining', Math.max(0, s.budget - m.cost)]].map(([n, v]) => `<div><span>${n}</span><strong>${money(v)}</strong></div>`).join('')}</div></div>`; const escape = photoEscape;
    const mode = { drive: 'drive', walk: 'walk', cycle: 'cycle', transit: 'transit journey', ferry: 'ferry + ground journey' }[s.transport] || 'travel';
    const icons = { depart: '↗', travel: '→', visit: '✦', buffer: '◷', rest: '☾', return: '⚑' };
    const art = p => `<div class="planner-art">${destinationVisual(p)}<span class="planner-fallback-label">Illustration</span></div>`;
    const stop = (kind, time, content) => `<div class="stop journey-${kind}"><span class="planner-icon" aria-hidden="true">${icons[kind]}</span><small>${time}</small>${content}</div>`;
    let previous = s.origin[2];
    const timeline = m.events.map((e, i) => {
        const time = `${plannerTime(e.at)} – ${plannerDay(e.at) !== plannerDay(e.at + e.duration) ? 'Day ' + plannerDay(e.at + e.duration) + ' · ' : ''}${plannerTime(e.at + e.duration)} · ${fmt(e.duration)}`;
        if (e.type === 'travel') {
            const next = m.events.slice(i + 1).find(x => x.type === 'visit');
            const destination = next ? next.p.name : s.origin[2];
            return stop('travel', time, `<p><strong>Estimated ${mode}</strong></p><p class="muted">${escape(previous)} → ${escape(destination)}</p>`);
        }
        if (e.type === 'visit') {
            const p = e.p, index = plan.indexOf(p.id); previous = p.name;
            return stop('visit', time, `<article class="planner-visit">${art(p)}<div class="planner-visit-body"><p class="eyebrow">${escape(p.dining ? mealNames[p.dining.meal] : cats[p.cat])}</p><h3>${escape(p.name)}</h3><p>${escape(p.desc)}</p>${p.dining ? `<p>${escape(diningText(p))} · Prototype ratings</p>${mealSlot({ p, arrival: e.at }) ? '' : '<p class="notice">Outside preferred meal hours. Reorder or regenerate.</p>'}${mealSwapMarkup(p, e.at, s)}` : ''}<div class="chips"><span>${fmt(p.duration)}</span><span>${money(totalCost(p))} estimated activity & parking</span></div><div class="reorder"><button data-move="${p.id}" data-dir="-1" ${index === 0 ? 'disabled' : ''}>↑ Earlier</button><button data-move="${p.id}" data-dir="1" ${index === plan.length - 1 ? 'disabled' : ''}>↓ Later</button><button data-remove="${p.id}">Remove</button></div></div></article>`);
        }
        return stop(e.type, time, `<p><strong>${e.type === 'rest' ? 'Overnight rest · ' + escape(s.stay) : 'Flexible buffer'}</strong></p><p class="muted">${e.type === 'rest' ? 'Conceptual rest period; no accommodation booked.' : 'Time to unwind or accommodate small delays.'}</p>`);
    });
    const departure = stop('depart', `${plannerTime(0)} · ${escape($('departDate').value || 'Date not selected')}`, `<p><strong>Depart ${escape(s.origin[2])}</strong></p>`);
    const arrival = stop('return', plannerTime(m.minutes), `<p><strong>Return to ${escape(s.origin[2])}</strong></p><p class="muted">${fmt(Math.max(0, s.limit - m.minutes))} remaining</p>`);
    const priorOpen = new Map([...$('timeline').querySelectorAll('details[data-day]')].map(d => [d.dataset.day, d.open]));
    const multi = Number($('time').value) >= 24 || plannerDay(m.minutes) > 1;
    if (plan.length && multi) {
        const groups = new Map(); const push = (day, html) => { if (!groups.has(day)) groups.set(day, []); groups.get(day).push(html); };
        push(1, departure); m.events.forEach((e, i) => push(plannerDay(e.at), timeline[i])); push(plannerDay(m.minutes), arrival);
        const days = Math.max(plannerDay(m.minutes), plannerDay(Math.max(0, s.limit - 1)));
        $('timeline').innerHTML = Array.from({ length: days }, (_, i) => { const day = i + 1, entries = groups.get(day) || [], count = m.events.filter(e => e.type === 'visit' && plannerDay(e.at) === day).length; const rest = m.events.some(e => e.type === 'rest' && plannerDay(e.at) === day); return `<details class="planner-day" data-day="${day}" ${(priorOpen.get(String(day)) ?? day === 1) ? 'open' : ''}><summary><span class="eyebrow">DAY ${String(day).padStart(2, '0')} ${escape(plannerDayDate(day))}</span><strong>${entries.length ? `${count} destination${count === 1 ? '' : 's'}${rest ? ' · Overnight rest' : ''}` : 'Unplanned time'}</strong></summary><div class="planner-day-body">${entries.join('') || '<p class="muted">No new stops scheduled on this calendar day. Time may be unused or covered by an overnight rest from the preceding day.</p>'}</div></details>`; }).join('');
    } else $('timeline').innerHTML = plan.length ? departure + timeline.join('') + arrival : '<div class="empty planner-empty"><span aria-hidden="true">✧</span><h3>Your next adventure starts here.</h3><p>Generate an itinerary or add a destination from Discovery to see your personalized journey.</p></div>';
    $('mealPreferences').hidden = !$('meal').checked; $('plannerBudget').value = $('budget').value;
    $('plannerView').hidden = !plan.length;
    $('timeline').classList.toggle('planner-compact', $('plannerDensity').value === 'compact');
    const remaining = Math.max(0, s.limit - m.minutes), cash = Math.max(0, s.budget - m.cost);
    const unused = visible(s).filter(p => !plan.includes(p.id) && eligible(p, s));
    const checks = unused.map(p => ({ p, reasons: appendReasons(p, s) }));
    const possible = checks.filter(x => !x.reasons.length);
    const blocked = checks.filter(x => x.reasons.length);
    const countReason = key => blocked.filter(x => x.reasons.some(r => r.startsWith(key))).length;
    const reasons = [['Time', 'exceed the time window'], ['Budget', 'exceed the budget'], ['Preferences', 'do not meet current preferences'], ['Daily hours', 'exceed the daily exploration window']].map(([key, label]) => { const n = countReason(key); return n ? `${n} ${n === 1 ? 'option would' : 'options would'} ${label}.` : ''; }).filter(Boolean);
    const suggestions = possible.length ? ` ${possible.length} matching ${possible.length === 1 ? 'stop can' : 'stops can'} still be appended. Try Flexible Alternatives below or add a stop in Discovery.` : unused.length ? ' No remaining matching stop fits when appended to the current journey. Try replacing a stop, increasing the relevant limit, or keeping the free time.' : ' No unused eligible destinations match the current Discovery filters. Broaden your filters or keep the free time.';
    $('plannerFeedback').hidden = !plan.length;
    $('plannerFeedback').innerHTML = `<p class="eyebrow">PLANNING INSIGHT</p><strong>${fmt(remaining)} available · $${cash} budget remaining</strong><p class="muted">${escape(reasons.join(' ') + suggestions)}</p><p class="muted">${!$('meal').checked && category !== 'food' ? 'Automatic generation excludes dining unless requested. ' : ''}These checks test appending a stop, not every possible ordering. Unused time is optional.</p>${$('meal').checked ? `<p class="muted">${m.legs.filter(l => l.p.dining && mealSlot(l)).length} requested meal stops scheduled within meal hours. Other meals may not fit the route, daily hours, cuisine or budget. Generate again after changing dining preferences.</p>` : ''}`;
    $('export').disabled = !plan.length;
    $('optimize').disabled = plan.length < 2;
    $('savePlan').disabled = $('clearPlan').disabled = !plan.length;
    $('plannerOvernight').hidden = s.limit < 1440; $('dailyWindowHint').textContent = `Daily window: ${plannerTime(0)} – ${plannerTime(dailyWindow(s))}${dailyWindow(s) < s.dailyHours * 60 ? ' (limited to 11:59 PM)' : ''}. Includes travel, visits and buffers. Each new day starts at your selected start time.`;
    const alt = visible(s).filter(p => !plan.includes(p.id) && fits([p.id], s)).sort((a, b) => appendReasons(a, s).length - appendReasons(b, s).length).slice(0, 3);
    $('journeyAlternative').innerHTML = `<div class="journey-box"><p class="eyebrow">FLEXIBLE ALTERNATIVES</p><h3>A different direction?</h3><p class="muted">Standalone round-trip estimates. Adding or replacing a stop recalculates your whole journey.</p>${alt.map(p => { const reasons = appendReasons(p, s); const replacements = plan.map((id, i) => ({ id, ok: fits(plan.map((x, k) => k === i ? p.id : x), s) })); return `<div class="mini-row planner-alternative">${art(p)}<div class="planner-alt-copy"><strong>${escape(p.name)}</strong><p>${escape(cats[p.cat])}</p><p>${fmt(metrics([p.id], s).minutes)} · ${money(metrics([p.id], s).cost)} estimated</p>${reasons.length ? `<p class="planner-alt-reason">Cannot add: ${escape(reasons.join(' · '))}</p>` : ''}</div><div class="planner-alt-actions"><button data-alt-add="${p.id}" ${reasons.length ? 'disabled' : ''}>Add to journey</button><details class="planner-alt-more"><summary>More options</summary>${plan.length ? `<label for="replace-${p.id}">Replace a stop</label><select id="replace-${p.id}" data-alt-replace="${p.id}"><option value="">Choose stop</option>${replacements.map(({ id, ok }) => `<option value="${id}" ${ok ? '' : 'disabled'}>${escape(byId(id).name)}${ok ? '' : ' (does not fit)'}</option>`).join('')}</select><button data-alt-swap="${p.id}" ${replacements.some(x => x.ok) ? '' : 'disabled'}>Replace stop</button>` : ''}<button data-alt="${p.id}">Start new journey</button></details></div></div>`; }).join('') || '<p>No additional options fit.</p>'}</div>`;
}
function render() { const s = state(); $('timeValue').textContent = fmt(s.limit); const preset = [...$('durationPreset').options].find(o => o.value !== 'custom' && +o.value === +$('time').value); $('durationPreset').value = preset ? preset.value : 'custom'; const before = plan.length; while (plan.length && !fits(plan, s)) { const invalid = plan.findIndex(id => !eligible(byId(id), s)); if (invalid >= 0) plan.splice(invalid, 1); else plan.pop() } if (before !== plan.length) notify('Itinerary adjusted to fit your new preferences.'); const list = visible(s); if (!list.some(p => p.id === selected)) selected = null; renderResults(list, s); reachSummary(s); renderMap(list, s); renderPlan(s); $('alerts').textContent = s.weather === 'smoke' ? 'Smoke scenario: outdoor experiences simulated restricted.' : s.weather === 'clear' ? 'Clear-sky scenario: explore indoor and outdoor options.' : s.weather === 'rain' ? 'Rain scenario: indoor experiences prioritized. Mount Si is simulated closed.' : 'Snow/ice scenario: indoor experiences prioritized; selected mountain and trail locations simulated closed.' }
function add(id) { const s = state(); if (plan.includes(id)) return; if (!fits([...plan, id], s)) { notify('This stop would exceed your time, budget or preferences.'); return } plan.push(id); render(); notify('Added to itinerary.'); }
function detail(id) { const p = byId(id), s = state(); if (!p) return; selected = id; render(); $('detailTitle').textContent = p.name; $('detailBody').innerHTML = `<p>${p.desc}</p>${closure(p, s) ? `<p class="notice">${closure(p, s)}</p>` : ''}${p.dining ? `<p>${photoEscape(diningText(p))} · Prototype ratings</p>` : ''}<dl class="detail-list"><div><dt>Visit duration</dt><dd>${fmt(p.duration)}</dd></div><div><dt>Round trip estimate</dt><dd>${fmt(single(p, s))}</dd></div><div><dt>Activity cost</dt><dd>${money(p.cost)}</dd></div><div><dt>Parking estimate</dt><dd>${money(p.parking)} · ${p.parking ? 'paid / variable availability' : 'free / availability unknown'}</dd></div><div><dt>Access</dt><dd>${p.access ? 'Selected step-free routes' : 'Uneven terrain or access unknown'}</dd></div><div><dt>Weather</dt><dd>${p.indoor ? 'Indoor / sheltered option' : 'Outdoor exposure'}</dd></div></dl><p>${p.details}</p><button class="primary" id="detailAdd" ${plan.includes(id) || !eligible(p, s) ? 'disabled' : ''}>${plan.includes(id) ? 'Already added' : 'Add to itinerary'}</button>`; enhanceProfile(p, s); $('detailBody').insertAdjacentHTML('beforeend', '<p class="destination-disclaimer muted"><em>Destination information, costs, travel times and environmental conditions are provided for prototype exploration. Verify current information before visiting.</em></p>'); if (!$('details').open) $('details').showModal(); $('detailAdd').onclick = () => { add(id); $('details').close() } }
function generate() { const s = state(), pool = visible(s).filter(p => eligible(p, s) && p.cat !== 'food'); let next = []; const meal = $('meal').checked; for (const p of pool) { if (next.length >= Math.min(16, Math.max(4, Math.ceil(s.limit / 720) * 5))) break; const trial = [...next, p.id]; if (fits(trial, s)) next = trial; } if (meal) { let best = insertMeals(next, s); let count = best.filter(id => byId(id).dining).length; for (let n = next.length - 1; n >= Math.max(0, next.length - 4); n--) { const trial = insertMeals(next.slice(0, n), s), c = trial.filter(id => byId(id).dining).length; if (c > count) { best = trial; count = c; } } next = best; } if (category === 'food' && !next.length && !meal) { const f = visible(s).filter(p => p.cat === 'food' && !p.dining && fits([p.id], s))[0]; if (f) next = [f.id]; } plan = next; render(); notify(plan.length ? `Created ${plan.length}-stop itinerary${meal && !plan.some(id => byId(id).dining) ? ' (no requested meal fits)' : ''}.` : 'No itinerary fits. Adjust your preferences.'); }
$('categories').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; category = b.dataset.cat; categories(); render(); $('categories').querySelector(`[data-cat="${category}"]`).focus() });
$('results').addEventListener('click', e => { const b = e.target.closest('[data-action]'); if (!b) return; const { id, action } = b.dataset; if (action === 'detail') detail(id); if (action === 'add') add(id); if (action === 'save') { saved.has(id) ? saved.delete(id) : saved.add(id); write('polaris-saved', [...saved]); render(); $('results').querySelector(`[data-action="save"][data-id="${id}"]`)?.focus(); notify(saved.has(id) ? 'Place saved.' : 'Place removed from saved.') } });
$('map').addEventListener('click', e => { const pin = e.target.closest('[data-pin]'); if (pin) detail(pin.dataset.pin) }); $('map').addEventListener('keydown', e => { const pin = e.target.closest('[data-pin]'); if (pin && ['Enter', ' '].includes(e.key)) { e.preventDefault(); detail(pin.dataset.pin) } });
$('closeDetails').onclick = () => $('details').close(); $('details').addEventListener('close', () => { if (selected) $('results').querySelector(`[data-action="detail"][data-id="${selected}"]`)?.focus() });
for (const id of ['origin', 'time', 'budget', 'weather', 'query', 'access', 'parking', 'savedOnly', 'closed', 'sort', 'start', 'pace', 'setting', 'layerRange', 'layerRoute', 'layerLabels', 'compact', 'difficulty', 'discoverySeason', 'distanceLimit', 'parkingLimit', 'departDate', 'returnDate', 'transport', 'stay', 'dailyHours', 'meal', 'breakfast', 'lunch', 'dinner', 'mealSort', 'mealBudget', 'mealCuisine']) $(id).addEventListener('input', () => render());
$('reset').onclick = () => { for (const [id, v] of Object.entries({ origin: 'seattle', time: '4', budget: '60', weather: 'clear', query: '', sort: 'recommended', pace: 'balanced', start: '09:00', departDate: '', returnDate: '', transport: 'drive', stay: 'camp', dailyHours: '10', mealSort: 'rated', mealBudget: '25', mealCuisine: 'any', setting: 'any', difficulty: 'any', discoverySeason: 'any', distanceLimit: '999', parkingLimit: '999' })) $(id).value = v; for (const id of ['access', 'parking', 'savedOnly', 'closed', 'meal']) $(id).checked = false; for (const id of ['breakfast', 'lunch', 'dinner']) $(id).checked = true; category = 'all'; reach = 999; syncReach(); zoom = 1; for (const id of ['layerRange', 'layerRoute', 'layerLabels']) $(id).checked = true; $('compact').checked = false; categories(); render(); notify('Preferences reset.') };
$('zoomIn').onclick = () => { zoom = Math.min(2.5, zoom + .25); render() }; $('zoomOut').onclick = () => { zoom = Math.max(1, zoom - .25); render() }; $('mapReset').onclick = () => { zoom = 1; render() }; $('generate').onclick = generate; $('clearPlan').onclick = () => { plan = []; render() }; $('timeline').addEventListener('click', e => { const b = e.target.closest('[data-remove]'); if (b) { plan = plan.filter(id => id !== b.dataset.remove); render() } });
$('export').onclick = () => { const s = state(), m = metrics(plan, s); const lines = ['POLARIS — DEMONSTRATION ITINERARY', 'Not live or validated for travel. Verify official sources.', `Start: ${s.origin[2]} ${clock(0)}`, ...m.legs.map(({ p, arrival, drive }) => `${clock(arrival)} | ${p.name} | ${fmt(p.duration)} visit | ${fmt(drive)} travel | ${money(totalCost(p))}`), `Return: ${clock(m.minutes)}`, `Total: ${fmt(m.minutes)} / ${money(m.cost)}`]; const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'polaris-itinerary.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000) };
function theme(dark) { document.body.classList.toggle('dark', dark); $('theme').setAttribute('aria-pressed', String(dark)); $('theme').textContent = dark ? '☀ Light mode' : '◐ Dark mode'; write('polaris-dark', dark) } $('theme').onclick = () => theme(!document.body.classList.contains('dark')); theme(read('polaris-dark', false)); categories();
// Additional studios: local collections, scenario exploration and preparation.
const opts = places.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
for (const id of ['prepPlace', 'compareA', 'compareB']) $(id).innerHTML = opts; $('compareB').value = 'pike';
let prep = read('polaris-prep', {}), storedPlans = read('polaris-plans', []);
const prepItems = ['Verify current opening hours and closures', 'Check parking, passes and fees', 'Confirm access, surfaces and restrooms', 'Check weather and travel conditions', 'Pack suitable supplies and share your plan'];
const scenarioInfo = { clear: ['Clear skies', 'Outdoor and indoor options are included in this fictional scenario.'], rain: ['Rainy day', 'Sheltered experiences are prioritized; Mount Si is simulated closed.'], snow: ['Snow & ice', 'Selected mountain and trail locations are simulated closed.'], smoke: ['Smoke / wildfire', 'All outdoor locations are simulated restricted; indoor options are alternatives, not safety recommendations.'] };
const seasonal = { Spring: ['Garden walks', 'Waterfall viewpoints', 'Indoor culture'], Summer: ['Waterfront strolls', 'Camping inspiration', 'Scenic day trips'], Autumn: ['Fall foliage', 'Market visits', 'Forest walks'], Winter: ['Museum visits', 'Indoor marine exhibits', 'Neighborhood dining'] };
const guide = { camp: ['Check official reservation windows and availability.', 'Confirm site amenities, vehicle size limits, passes and fire rules.', 'Washington State Parks', 'https://parks.wa.gov/'], fish: ['Verify species, waterbody, season, license and gear rules.', 'Check current emergency regulations before fishing.', 'Washington Department of Fish & Wildlife', 'https://wdfw.wa.gov/fishing'], crab: ['Confirm marine area, open days, license and catch reporting.', 'Check gear restrictions and current closures.', 'Washington Department of Fish & Wildlife', 'https://wdfw.wa.gov/fishing/shellfishing-regulations'], squid: ['Check legal fishing locations, licensing and current regulations.', 'Verify pier access, lighting and local restrictions.', 'Washington Department of Fish & Wildlife', 'https://wdfw.wa.gov/fishing'], shell: ['Verify legal harvest area, species, limits and tides.', 'Check both health and fishery closures before harvesting.', 'Washington Department of Health', 'https://doh.wa.gov/community-and-environment/shellfish'], wildlife: ['Check official viewing guidance and site access.', 'Maintain required distances and never approach or feed wildlife.', 'Washington Department of Fish & Wildlife', 'https://wdfw.wa.gov/'] };
function renderPrep() { const p = byId($('prepPlace').value); const checked = prep[p.id] || []; $('prepDetails').innerHTML = `<div class="prep-info"><strong>${p.name}</strong><p>${p.details}</p><p>${money(p.parking)} sample parking · ${p.access ? 'Step-free access' : 'Access varies'}</p></div>`; $('prepProgress').innerHTML = `<strong>${checked.length} of ${prepItems.length} tasks marked</strong><div class="prep-meter"><span style="width:${checked.length / prepItems.length * 100}%"></span></div>`; $('prepChecks').innerHTML = prepItems.map((t, i) => `<label class="check"><input type="checkbox" data-prep="${i}" ${checked.includes(i) ? 'checked' : ''}>${t}</label>`).join(''); }
function renderGuide() { const [a, b, n, url] = guide[$('prepType').value]; $('prepGuide').innerHTML = `<div class="prep-info"><p>${a}</p><p>${b}</p><a href="${url}" target="_blank" rel="noopener">${n} ↗</a></div>`; }
function renderSeason() { $('seasonCards').innerHTML = seasonal[$('season').value].map((x, i) => `<article><p class="eyebrow">0${i + 1} / INSPIRATION</p><h3>${x}</h3><p>Consider this activity when planning your seasonal outing.</p></article>`).join(''); }
function renderExtras() {
    const s = state(), [title, desc] = scenarioInfo[s.weather]; $('conditionTitle').textContent = title; $('conditionText').textContent = desc; $('scenarios').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.weather === s.weather))); $('conditionStats').innerHTML = `<div><strong>${places.filter(p => eligible(p, s)).length}</strong><span>Eligible samples</span></div><div><strong>${places.filter(p => closure(p, s)).length}</strong><span>Demo restrictions</span></div><div><strong>${places.filter(p => p.indoor && eligible(p, s)).length}</strong><span>Sheltered options</span></div>`; $('alternatives').innerHTML = places.filter(p => eligible(p, s) && (s.weather === 'clear' || p.indoor)).sort((a, b) => score(b, s) - score(a, s)).slice(0, 3).map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${fmt(single(p, s))} · ${money(totalCost(p))}</p></div><button data-open="${p.id}">Details</button></div>`).join('') || '<p>No alternatives fit current preferences.</p>';
    $('savedCount').textContent = `(${saved.size})`; $('savedList').innerHTML = places.filter(p => saved.has(p.id)).map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${cats[p.cat]}</p></div><div><button data-open="${p.id}">Details</button> <button data-unsave="${p.id}">Remove</button></div></div>`).join('') || '<p class="muted">Save a destination using the star on its discovery card.</p>';
    $('savedPlans').innerHTML = storedPlans.map((p, i) => `<div class="mini-row"><div><strong>Journey ${i + 1}</strong><p>${p.ids.map(id => byId(id)?.name || '').join(' · ')}</p></div><div><button data-load="${i}">Restore</button> <button data-delete="${i}">Delete</button></div></div>`).join('') || '<p class="muted">Save a generated itinerary in Journey Studio.</p>';
    const a = byId($('compareA').value), b = byId($('compareB').value); const fields = [['Category', p => cats[p.cat]], ['Visit duration', p => fmt(p.duration)], ['Round trip', p => fmt(single(p, s))], ['Total sample cost', p => money(totalCost(p))], ['Parking', p => money(p.parking)], ['Accessibility', p => p.access ? 'Step-free access' : 'Access varies'], ['Conditions', p => closure(p, s) || 'No demo closure'], ['Current fit', p => eligible(p, s) ? 'Fits preferences' : 'Does not fit']]; $('comparison').innerHTML = `<table><thead><tr><th scope="col">Compare</th><th scope="col">${a.name}</th><th scope="col">${b.name}</th></tr></thead><tbody>${fields.map(([n, f]) => `<tr><th scope="row">${n}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`).join('')}</tbody></table>`; $('results').classList.toggle('compact', $('compact').checked); if (!$('layerLabels').checked) { $('map').querySelectorAll('text').forEach(t => { if (['OLYMPIC', 'PENINSULA', 'PUGET SOUND', 'CASCADES'].includes(t.textContent)) t.style.display = 'none' }) }
}
const originalRender = render; render = function () { originalRender(); renderExtras() };
$('scenarios').onclick = e => { const b = e.target.closest('[data-weather]'); if (b) { $('weather').value = b.dataset.weather; render() } };
$('season').onchange = renderSeason; $('prepPlace').onchange = renderPrep; $('prepType').onchange = renderGuide; $('compareA').onchange = renderExtras; $('compareB').onchange = renderExtras;
$('prepChecks').onchange = e => { const i = Number(e.target.dataset.prep), id = $('prepPlace').value; const set = new Set(prep[id] || []); e.target.checked ? set.add(i) : set.delete(i); prep[id] = [...set]; write('polaris-prep', prep); const n = set.size; $('prepProgress').innerHTML = `<strong>${n} of ${prepItems.length} tasks marked</strong><div class="prep-meter"><span style="width:${n / prepItems.length * 100}%"></span></div>` };
for (const id of ['alternatives', 'savedList']) $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.open) detail(b.dataset.open); if (b.dataset.unsave) { saved.delete(b.dataset.unsave); write('polaris-saved', [...saved]); render() } };
$('timeline').addEventListener('click', e => { const b = e.target.closest('[data-move]'); if (!b) return; const i = plan.indexOf(b.dataset.move), j = i + Number(b.dataset.dir); if (j < 0 || j >= plan.length) return; const next = [...plan];[next[i], next[j]] = [next[j], next[i]]; if (fits(next, state())) { plan = next; render() } else notify('That order exceeds your constraints.') });
$('optimize').onclick = () => { if (plan.length < 2) { notify('Add at least two stops first.'); return } const s = state(); let best = [...plan], bestTime = metrics(best, s).minutes; function visit(prefix, left) { if (!left.length) { const t = metrics(prefix, s).minutes; if (t < bestTime && fits(prefix, s)) { best = prefix; bestTime = t } return } for (const id of left) visit([...prefix, id], left.filter(x => x !== id)) } if (plan.length <= 7) visit([], plan); else { let left = [...plan], order = [], prev = s.origin; while (left.length) { left.sort((a, b) => travel(prev, coord(byId(a))) - travel(prev, coord(byId(b)))); const id = left.shift(); order.push(id); prev = coord(byId(id)) } if (fits(order, s) && metrics(order, s).minutes < bestTime) best = order } plan = best; render(); notify('Stop order reviewed using sample travel estimates.') };
$('savePlan').onclick = () => { if (!plan.length) { notify('Create an itinerary first.'); return } storedPlans.push({ ids: [...plan], reach, settings: Object.fromEntries(['origin', 'time', 'budget', 'weather', 'pace', 'start', 'setting', 'departDate', 'returnDate', 'transport', 'stay', 'dailyHours', 'mealSort', 'mealBudget', 'mealCuisine'].map(id => [id, $(id).value])), flags: Object.fromEntries(['access', 'parking', 'meal', 'breakfast', 'lunch', 'dinner'].map(id => [id, $(id).checked])) }); write('polaris-plans', storedPlans); renderExtras(); notify('Itinerary saved on this browser.') };
$('savedPlans').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.delete !== undefined) { storedPlans.splice(Number(b.dataset.delete), 1); write('polaris-plans', storedPlans); renderExtras() } if (b.dataset.load !== undefined) { const item = storedPlans[Number(b.dataset.load)]; reach = item.reach ?? 999; $('dailyHours').value = '10'; $('mealSort').value = 'rated'; $('mealBudget').value = '25'; $('mealCuisine').value = 'any'; for (const id of ['breakfast', 'lunch', 'dinner']) $(id).checked = true; syncReach(); for (const [id, v] of Object.entries(item.settings)) $(id).value = v; for (const [id, v] of Object.entries(item.flags)) $(id).checked = v; plan = item.ids.filter(id => byId(id)); render(); notify('Saved itinerary restored.'); $('planner').scrollIntoView() } };
renderPrep(); renderGuide(); renderSeason(); render();

function syncReach() { $('reachButtons').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.reach === reach))); }
$('reachButtons').onclick = e => { const b = e.target.closest('[data-reach]'); if (!b) return; reach = +b.dataset.reach; syncReach(); render(); };
function enhanceProfile(p, s) { const body = $('detailBody'); body.insertAdjacentHTML('afterbegin', `<div class="profile-art">${destinationVisual(p)}<small class="art-label">Original category illustration · not a destination photograph</small></div>`); const nearby = places.filter(q => q.id !== p.id).sort((a, b) => distance(coord(p), coord(a)) - distance(coord(p), coord(b))); const picks = [...nearby.filter(q => q.cat === 'food').slice(0, 1), ...nearby.filter(q => q.cat !== 'food').slice(0, 2)]; const trail = p.cat === 'outdoor' ? `<section class="profile-section"><h3>Trail experience concept</h3><svg class="trail-diagram" viewBox="0 0 320 135" role="img" aria-label="Fictional trail diagram showing a start, junction and viewpoint"><rect width="320" height="135" rx="10" fill="#dce7db"/><path d="M30 105Q100 105 110 65T265 25M110 65Q160 110 225 95" fill="none" stroke="#3f6557" stroke-width="4" stroke-dasharray="6 4"/><g fill="#142d3d"><circle cx="30" cy="105" r="6"/><circle cx="110" cy="65" r="6"/><circle cx="265" cy="25" r="6"/><circle cx="225" cy="95" r="6"/><g font-size="11"><text x="12" y="125">Trailhead</text><text x="72" y="48">Junction</text><text x="210" y="16">Viewpoint</text><text x="193" y="116">Side path</text></g></g></svg><p class="muted">Fictional wayfinding layout, not the actual trail or a navigation guide.</p></section>` : ''; body.insertAdjacentHTML('beforeend', `<section class="profile-section"><p class="eyebrow">PLAN THE DETAILS</p><h3>Experience at a glance</h3><dl class="detail-list"><div><dt>One-way travel</dt><dd>${fmt(travel(s.origin, coord(p)))}</dd></div><div><dt>Distance</dt><dd>${miles(s.origin, coord(p)).toFixed(1)} mi straight-line</dd></div><div><dt>Effort</dt><dd>${effort(p)}</dd></div><div><dt>Season inspiration</dt><dd>${seasons(p).join(', ')}</dd></div></dl><p>Restrooms, passes, parking availability and accessible routes: verify before departure. </p></section>${trail}<section class="profile-section"><h3>Explore nearby</h3><p class="muted">Nearby destinations by straight-line distance.</p>${picks.map(q => `<div class="mini-row"><div><strong>${q.name}</strong><p>${cats[q.cat]} · ${miles(coord(p), coord(q)).toFixed(1)} mi straight-line · ${closure(q, s) || 'Nearby destination'}</p></div><button data-nearby="${q.id}">View</button></div>`).join('')}</section>`); body.querySelectorAll('[data-nearby]').forEach(b => b.onclick = () => { detail(b.dataset.nearby); $('detailTitle').scrollIntoView({ block: 'start' }); $('closeDetails').focus(); }); }

$('durationPreset').onchange = () => { if ($('durationPreset').value === 'custom') { $('time').focus(); return; } $('time').value = Number($('durationPreset').value); render() };
$('journeyAlternative').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.altAdd) { add(b.dataset.altAdd); return; } if (b.dataset.altSwap) { const id = $('journeyAlternative').querySelector(`[data-alt-replace="${b.dataset.altSwap}"]`).value; if (!id) { notify('Choose a stop to replace.'); return; } const next = plan.map(x => x === id ? b.dataset.altSwap : x); if (!fits(next, state())) { notify('Replacement exceeds your constraints.'); return; } plan = next; render(); notify('Stop replaced.'); return; } if (b.dataset.alt) { if (plan.length && !confirm('Replace the entire current itinerary?')) return; if (!fits([b.dataset.alt], state())) return; plan = [b.dataset.alt]; render(); notify('New journey selected.'); } };
$('plannerBudget').addEventListener('change', () => { $('budget').value = $('plannerBudget').value; render(); });
$('plannerDensity').addEventListener('change', () => { $('timeline').classList.toggle('planner-compact', $('plannerDensity').value === 'compact'); });
$('export').onclick = () => { const s = state(), m = metrics(plan, s); const lines = ['POLARIS — DEMONSTRATION ITINERARY', 'Not live or validated for travel.', `Departure: ${$('departDate').value || 'Date unspecified'} ${clock(0)} · ${s.origin[2]} · ${s.transport}`, ...(s.limit >= 1440 ? [`Daily exploration window: ${plannerTime(0)} – ${plannerTime(dailyWindow(s))}`] : []), ...m.events.map(e => `${clock(e.at)} | ${e.type === 'visit' ? e.p.name : e.type} | ${fmt(e.duration)}`), `Return: ${clock(m.minutes)}`, `Total: ${fmt(m.minutes)} / ${money(m.cost)}`, `Activity ${money(m.activity)} | Dining ${money(m.food)} | Parking ${money(m.parking)} | Transport ${money(m.transport)} | Lodging ${money(m.lodging)}`]; const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'polaris-itinerary.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000) };

// Environmental observatory: compare without mutating the active itinerary.
function renderEnvironment() {
    const s = state(), preview = { ...s, weather: $('envPreview').value };
    const restricted = places.filter(p => closure(p, s));
    const available = places.filter(p => eligible(p, s));
    const stats = [['Active scenario', scenarioInfo[s.weather][0]], ['Catalog restrictions', restricted.length + ' / ' + places.length], ['Eligible samples', available.length], ['Sheltered eligible', available.filter(p => p.indoor).length]];
    $('envMetrics').innerHTML = stats.map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join('');
    $('envCompare').innerHTML = Object.entries(scenarioInfo).map(([key, [label]]) => { const scenario = { ...s, weather: key }, n = places.filter(p => eligible(p, scenario)).length, r = places.filter(p => closure(p, scenario)).length; return `<div class="env-bar-row"><div><strong>${label}</strong><small>${n} eligible · ${r} restricted</small></div><div class="env-track" aria-hidden="true"><span style="width:${100 * n / places.length}%"></span></div></div>` }).join('');
    const affected = plan.map(byId).filter(p => !eligible(p, preview));
    $('envImpact').innerHTML = plan.length ? `<p><strong>${affected.length} of ${plan.length} stops affected</strong></p>${affected.length ? `<ul>${affected.map(p => `<li>${p.name} — ${closure(p, preview) || 'Does not fit preferences'}</li>`).join('')}</ul>` : '<p>No individual stops fail the preview constraints.</p>'}<p class="muted">Full itinerary constraints are checked when applied.</p>` : '<p>No active itinerary. Generate a journey to preview its affected stops.</p>';
    $('envApply').disabled = preview.weather === s.weather;
    const entries = $('envScope').value === 'all' ? places : restricted;
    $('envRestrictions').innerHTML = entries.map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${closure(p, s) || 'No restriction in this scenario'}</p></div><button data-open="${p.id}">Details</button></div>`).join('') || '<p>No restrictions in this fictional scenario.</p>';
    $('envAlternatives').innerHTML = places.filter(p => eligible(p, preview) && !plan.includes(p.id)).sort((a, b) => score(b, preview) - score(a, preview)).slice(0, 5).map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${fmt(single(p, preview))} · ${money(metrics([p.id], preview).cost)} sample cost</p></div><button data-open="${p.id}">Details</button></div>`).join('') || '<p>No alternatives match your current constraints. Try adjusting time, budget or travel range.</p>';
}
const renderBeforeEnvironment = render; render = function () { renderBeforeEnvironment(); renderEnvironment() };
$('envPreview').value = $('weather').value;
$('envPreview').onchange = renderEnvironment; $('envScope').onchange = renderEnvironment;
$('envApply').onclick = () => { if (plan.some(id => !eligible(byId(id), { ...state(), weather: $('envPreview').value })) && !confirm('This scenario may remove itinerary stops. Apply anyway?')) return; $('weather').value = $('envPreview').value; render(); };
for (const id of ['envRestrictions', 'envAlternatives']) $(id).onclick = e => { const b = e.target.closest('[data-open]'); if (b) detail(b.dataset.open) };
renderEnvironment();

// Advanced preparation workspace: separate from the original destination checklist.
const readyGuides = {
    hike: ['Hiking & trails', ['Confirm trailhead, route, distance and elevation', 'Verify trail closures and pass requirements', 'Pack navigation, water, layers and suitable footwear', 'Check daylight, turnaround time and emergency plan'], ['https://www.wta.org/', 'Washington Trails Association']],
    camp: ['Camping', ['Verify campsite availability and reservation dates', 'Confirm campsite size, water, toilets and vehicle access', 'Check fire restrictions and food storage rules', 'Pack shelter, sleeping gear and cooking supplies'], ['https://parks.wa.gov/', 'Washington State Parks']],
    fish: ['Fishing', ['Verify license, species, waterbody and season', 'Review emergency rules, legal gear and catch limits', 'Check water conditions and safe access', 'Prepare appropriate gear and required reporting'], ['https://wdfw.wa.gov/', 'Washington Department of Fish & Wildlife']],
    crab: ['Crabbing', ['Verify marine area, open days and license', 'Check legal gear, size and catch reporting rules', 'Confirm launch or pier access and water conditions', 'Prepare flotation and required equipment'], ['https://wdfw.wa.gov/', 'Washington Department of Fish & Wildlife']],
    squid: ['Squidding', ['Verify license and legal fishing location', 'Check pier hours, lighting and access rules', 'Review current gear and catch regulations', 'Pack suitable lighting and warm layers'], ['https://wdfw.wa.gov/', 'Washington Department of Fish & Wildlife']],
    shell: ['Clams & oysters', ['Verify fishery opening and species-specific rules', 'Check health and biotoxin closures independently', 'Review official tide information and safe exit route', 'Confirm license, limits and legal harvest gear'], ['https://doh.wa.gov/', 'Washington Department of Health']],
    wildlife: ['Wildlife viewing', ['Verify viewing site access and seasonal guidance', 'Review required wildlife distances and restrictions', 'Pack binoculars and suitable layers', 'Plan viewing without approaching or feeding wildlife'], ['https://wdfw.wa.gov/', 'Washington Department of Fish & Wildlife']],
    city: ['City exploration', ['Confirm opening hours and ticket requirements', 'Review parking or transit connections', 'Check accessible entrances and restrooms', 'Plan meals and backup indoor activities'], ['https://www.seattle.gov/', 'City of Seattle']],
    scenic: ['Scenic road trip', ['Review road closures and vehicle requirements', 'Confirm fuel or charging stops', 'Identify legal viewpoints and parking', 'Plan rest breaks and return route'], ['https://wsdot.wa.gov/', 'Washington State Department of Transportation']]
};
const readyFlags = ['readyAccess', 'readyKids', 'readyOvernight', 'readyOffline'];
let readyData = read('polaris-readiness-v1', {}); if (!readyData || typeof readyData !== 'object') readyData = {};
let readyMarks = readyData.marks || {}; let readyTripIds = Array.isArray(readyData.trip) ? readyData.trip.filter(id => byId(id)) : [];
$('readyDestination').innerHTML = opts; $('readyActivity').value = readyGuides[readyData.activity] ? readyData.activity : 'hike'; if (byId(readyData.destination)) $('readyDestination').value = readyData.destination;
for (const id of readyFlags) $(id).checked = !!readyData.flags?.[id]; $('readyNotes').value = typeof readyData.notes === 'string' ? readyData.notes : '';
function readyKey() { return $('readyActivity').value + '|' + $('readyDestination').value + '|' + readyTripIds.join(',') }
function readyGroups() { const g = [['Verify essentials', ['Confirm official hours, closures and fees', 'Check weather and travel conditions', 'Share itinerary and emergency contacts']], ['Activity preparation', readyGuides[$('readyActivity').value][1]]]; const extra = []; if ($('readyAccess').checked) extra.push('Confirm step-free routes, slopes, surfaces and accessible toilets'); if ($('readyKids').checked) extra.push('Plan child-appropriate activities, breaks and supplies'); if ($('readyOvernight').checked) extra.push('Confirm overnight booking, check-in and sleeping arrangements'); if ($('readyOffline').checked) extra.push('Save offline maps, contact information and reservation details'); if (extra.length) g.push(['Personal requirements', extra]); if (readyTripIds.length) g.push(['Itinerary verification', readyTripIds.map(id => 'Verify access and conditions for ' + byId(id).name)]); return g; }
function readySave() { write('polaris-readiness-v1', { activity: $('readyActivity').value, destination: $('readyDestination').value, flags: Object.fromEntries(readyFlags.map(id => [id, $(id).checked])), notes: $('readyNotes').value, trip: readyTripIds, marks: readyMarks }); }
function readyUpdateProgress() { const tasks = readyGroups().flatMap(g => g[1]), checked = readyMarks[readyKey()] || [], n = tasks.filter(t => checked.includes(t)).length; $('readyProgress').textContent = `${n} of ${tasks.length} tasks reviewed`; $('readyMeter').style.width = (100 * n / tasks.length) + '%'; }
function readyRender() { const a = $('readyActivity').value, p = byId($('readyDestination').value), g = readyGuides[a], checked = readyMarks[readyKey()] || []; $('readyTitle').textContent = g[0]; $('readySummary').innerHTML = `<div class="prep-info"><strong>${p.name}</strong><p>${p.details}</p><p>Sample catalog information — verify independently.</p></div>`; $('readyTrip').textContent = readyTripIds.length ? 'Active itinerary snapshot: ' + readyTripIds.map(id => byId(id).name).join(' · ') : 'Planning for one destination.'; $('readyResources').innerHTML = `<h3>Official & planning resources</h3><p><a href="${g[2][0]}" target="_blank" rel="noopener">${g[2][1]} ↗</a></p><p><a href="https://www.weather.gov/" target="_blank" rel="noopener">National Weather Service ↗</a></p>${a === 'shell' ? '<p><a href="https://wdfw.wa.gov/" target="_blank" rel="noopener">Fishery regulations ↗</a> · <a href="https://tidesandcurrents.noaa.gov/" target="_blank" rel="noopener">NOAA tides ↗</a></p>' : ''}`; const groups = readyGroups(); let index = 0; $('readyTasks').innerHTML = groups.map(([title, tasks]) => `<fieldset><legend>${title}</legend>${tasks.map(t => `<label class="check"><input type="checkbox" data-ready-task="${index++}" ${checked.includes(t) ? 'checked' : ''}>${t}</label>`).join('')}</fieldset>`).join(''); readyUpdateProgress(); readySave(); }
for (const id of ['readyActivity', ...readyFlags]) $(id).onchange = readyRender; $('readyDestination').onchange = () => { readyTripIds = []; readyRender() }; $('readyNotes').oninput = readySave;
$('readyImport').onclick = () => { if (!plan.length) { notify('Generate a journey first.'); return } readyTripIds = [...plan]; $('readyDestination').value = plan[0]; readyRender(); };
$('readyTasks').onchange = e => { if (!e.target.matches('[data-ready-task]')) return; const task = readyGroups().flatMap(g => g[1])[Number(e.target.dataset.readyTask)], set = new Set(readyMarks[readyKey()] || []); e.target.checked ? set.add(task) : set.delete(task); readyMarks[readyKey()] = [...set]; readyUpdateProgress(); readySave(); };
$('readyReset').onclick = () => { delete readyMarks[readyKey()]; readyRender() };
$('readyExport').onclick = () => { const checked = readyMarks[readyKey()] || [], text = ['POLARIS | Preparation plan', readyGuides[$('readyActivity').value][0], byId($('readyDestination').value).name, 'Planning aid only. Verify official conditions and regulations.', ...readyGroups().flatMap(([title, tasks]) => ['', title, ...tasks.map(t => (checked.includes(t) ? '[x] ' : '[ ] ') + t)]), '', 'Notes: ' + $('readyNotes').value, '', 'Resource: ' + readyGuides[$('readyActivity').value][2][0]].join('\n'); const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'polaris-preparation.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
readyRender();

// Personal Explorer: local collections and destination journal.
let personal = read('polaris-personal-v1', { collections: [], journal: {} });
if (!personal || !Array.isArray(personal.collections) || !personal.journal) personal = { collections: [], journal: {} };
let personalActive = 'all';
const personalEsc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const personalSave = () => write('polaris-personal-v1', personal);
const personalCurrent = () => personal.collections.find(c => c.id === personalActive);
$('personalCategory').innerHTML = Object.entries(cats).map(([id, n]) => `<option value="${id}">${n}</option>`).join('');
for (const id of ['personalA', 'personalB', 'personalC']) $(id).innerHTML = (id === 'personalC' ? '<option value="">None</option>' : '') + opts;
$('personalB').selectedIndex = 1;
function personalCompare() { const s = state(), ps = [...new Set(['personalA', 'personalB', 'personalC'].map(id => $(id).value).filter(Boolean))].map(byId).filter(Boolean); const fields = [['Category', p => cats[p.cat]], ['One-way travel', p => fmt(travel(s.origin, coord(p)))], ['Visit duration', p => fmt(p.duration)], ['Standalone journey time', p => fmt(metrics([p.id], s).minutes)], ['Standalone estimated budget', p => money(metrics([p.id], s).cost)], ['Parking sample', p => money(p.parking)], ['Effort', p => effort(p)], ['Access', p => p.access ? 'Step-free access' : 'Access varies'], ['Conditions', p => closure(p, s) || 'No demo closure'], ['Fits current journey constraints', p => fits([p.id], s) ? 'Yes' : 'No']]; $('personalCompare').innerHTML = `<table><thead><tr><th scope="col">Compare</th>${ps.map(p => `<th scope="col">${p.name}</th>`).join('')}</tr></thead><tbody>${fields.map(([n, f]) => `<tr><th scope="row">${n}</th>${ps.map(p => `<td>${f(p)}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }
function personalRender() { const c = personalCurrent(); const stats = [['Collections', personal.collections.length], ['Favorites', saved.size], ['Visited', places.filter(p => personal.journal[p.id]?.status === 'visited').length]]; $('personalStats').innerHTML = stats.map(([n, v]) => `<div><strong>${v}</strong><span>${n}</span></div>`).join(''); $('personalCollections').innerHTML = [{ id: 'all', name: 'All destinations', ids: places.map(p => p.id) }, { id: 'favorites', name: 'Favorites', ids: [...saved] }, ...personal.collections].map(x => `<div class="personal-collection"><button data-personal-select="${personalEsc(x.id)}" aria-pressed="${personalActive === x.id}">${personalEsc(x.name)} (${x.ids.length})</button>${['all', 'favorites'].includes(x.id) ? '' : `<button data-personal-rename="${personalEsc(x.id)}" aria-label="Rename ${personalEsc(x.name)}">✎</button><button data-personal-delete="${personalEsc(x.id)}" aria-label="Delete ${personalEsc(x.name)}">×</button>`}</div>`).join(''); $('personalTitle').textContent = c ? c.name : personalActive === 'favorites' ? 'Favorites' : 'All destinations'; const q = $('personalSearch').value.toLowerCase(), st = $('personalStatus').value, cat = $('personalCategory').value; const list = places.filter(p => (c ? c.ids.includes(p.id) : personalActive === 'favorites' ? saved.has(p.id) : true) && (!q || `${p.name} ${p.desc}`.toLowerCase().includes(q)) && (st === 'all' || (personal.journal[p.id]?.status || 'none') === st) && (cat === 'all' || p.cat === cat)); $('personalItems').innerHTML = list.map(p => { const j = personal.journal[p.id] || {}; return `<article class="personal-item"><h4>${p.name}</h4><p>${cats[p.cat]} · ${fmt(p.duration)} visit</p><label>Visit status<select data-personal-status="${p.id}">${[['none', 'Not marked'], ['wish', 'Want to visit'], ['visited', 'Visited']].map(([v, n]) => `<option value="${v}" ${(j.status || 'none') === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>Personal notes<textarea data-personal-note="${p.id}" rows="2" maxlength="1000" placeholder="Ideas, memories, reminders…">${personalEsc(j.note)}</textarea></label><label>Add to collection<select data-personal-add="${p.id}"><option value="">Choose collection</option>${personal.collections.filter(x => !x.ids.includes(p.id)).map(x => `<option value="${personalEsc(x.id)}">${personalEsc(x.name)}</option>`).join('')}</select></label><div class="personal-actions"><button data-personal-detail="${p.id}">Details</button><button data-personal-fav="${p.id}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id) ? '★ Saved' : '☆ Save'}</button>${c ? `<button data-personal-remove="${p.id}">Remove</button>` : ''}</div></article>` }).join('') || '<p class="muted">No matching destinations. Choose All destinations to add places to a collection.</p>'; $('personalPlan').disabled = !c || !c.ids.length; personalCompare(); }
$('personalCreate').onsubmit = e => { e.preventDefault(); const name = $('personalName').value.trim(); if (!name) return; if (personal.collections.some(c => c.name.toLowerCase() === name.toLowerCase())) { notify('A collection with that name already exists.'); return } const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); personal.collections.push({ id, name, ids: [] }); personalActive = 'all'; $('personalName').value = ''; personalSave(); personalRender(); notify('Collection created. Add places from the library.'); };
$('personalCollections').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.personalSelect) { personalActive = b.dataset.personalSelect; personalRender(); $('personalCollections').querySelector('[aria-pressed="true"]')?.focus(); return } const id = b.dataset.personalRename || b.dataset.personalDelete, c = personal.collections.find(x => x.id === id); if (!c) return; if (b.dataset.personalRename) { const name = prompt('Rename collection', c.name)?.trim().slice(0, 60); if (!name) return; if (personal.collections.some(x => x !== c && x.name.toLowerCase() === name.toLowerCase())) { notify('That name is already in use.'); return } c.name = name } else if (confirm('Delete this collection? Favorites and notes will remain.')) { personal.collections = personal.collections.filter(x => x !== c); if (personalActive === id) personalActive = 'all' } personalSave(); personalRender(); };
$('personalItems').oninput = e => { const id = e.target.dataset.personalNote; if (!id) return; (personal.journal[id] ??= {}).note = e.target.value; personalSave(); };
$('personalItems').onchange = e => { const el = e.target, id = el.dataset.personalStatus || el.dataset.personalAdd; if (!id) return; if (el.dataset.personalStatus) { (personal.journal[id] ??= {}).status = el.value } else { const c = personal.collections.find(x => x.id === el.value); if (!c) return; if (!c.ids.includes(id)) c.ids.push(id); notify('Added to ' + c.name) } personalSave(); personalRender(); };
$('personalItems').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.personalDetail) { detail(b.dataset.personalDetail); return } if (b.dataset.personalFav) { const id = b.dataset.personalFav; saved.has(id) ? saved.delete(id) : saved.add(id); write('polaris-saved', [...saved]); render(); return } if (b.dataset.personalRemove) { const c = personalCurrent(); if (c) c.ids = c.ids.filter(id => id !== b.dataset.personalRemove); personalSave(); personalRender() } };
for (const id of ['personalSearch', 'personalStatus', 'personalCategory']) $(id).addEventListener('input', personalRender);
for (const id of ['personalA', 'personalB', 'personalC']) $(id).onchange = personalCompare;
$('personalPlan').onclick = () => { const c = personalCurrent(); if (!c) return; let added = 0, skipped = 0; for (const id of c.ids) { if (plan.includes(id)) continue; if (fits([...plan, id], state())) { plan.push(id); added++ } else skipped++ } render(); notify(`${added} added; ${skipped} did not fit current constraints.`) };
$('personalExport').onclick = () => { const payload = { version: 1, collections: personal.collections.map(c => ({ ...c, places: c.ids.map(id => byId(id)?.name) })), favorites: [...saved].map(id => ({ id, name: byId(id)?.name })), journal: personal.journal }; const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = 'polaris-library.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000) };
const personalPreviousExtras = renderExtras; renderExtras = function () { personalPreviousExtras(); personalRender() }; personalRender();

// Developer workbench: same approximate catalog, no live routing or basemap.
(() => {
    const colors = { outdoor: '#39745b', city: '#9b6a9e', camp: '#89733d', coast: '#287e9b', wildlife: '#b76a40', scenic: '#5476a4', food: '#a45167' };
    const styles = { atlas: ['#f1f2e9', '#aab8b3', '#233e43'], night: ['#142d3d', '#496474', '#f5f2e9'], terrain: ['#e2e7d8', '#9aa98e', '#314d39'] };
    let devSelected = null, devZoom = 1, devCenter = null;
    const ids = ['devCategory', 'devQuery', 'devStyle', 'devSize', 'devGrid', 'devLabels', 'devOrigin', 'devRoute', 'devAccess'];
    $('devCategory').innerHTML = Object.entries(cats).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
    const features = () => places.filter(p => ($('devCategory').value === 'all' || p.cat === $('devCategory').value) && p.name.toLowerCase().includes($('devQuery').value.trim().toLowerCase()) && (!$('devAccess').checked || p.access));
    const geo = () => ({ type: 'FeatureCollection', features: features().map(p => ({ type: 'Feature', id: p.id, geometry: { type: 'Point', coordinates: [p.lon, p.lat] }, properties: { name: p.name, category: p.cat, visitMinutes: p.duration, sampleCostUSD: p.cost, sampleParkingUSD: p.parking, sampleStepFree: p.access, indoor: p.indoor, dataStatus: 'illustrative' } })) });
    const config = () => ({ version: 1, projection: 'local equirectangular approximation', category: $('devCategory').value, search: $('devQuery').value, style: $('devStyle').value, markerSize: +$('devSize').value, zoom: devZoom, layers: { grid: $('devGrid').checked, labels: $('devLabels').checked, origin: $('devOrigin').checked, itinerary: $('devRoute').checked }, sampleStepFreeOnly: $('devAccess').checked });
    function draw() { const ps = features(), c = config(), [bg, grid, ink] = styles[c.style]; if (!ps.some(p => p.id === devSelected)) devSelected = ps[0]?.id || null; const chosen = byId(devSelected); const all = ps.length ? ps : places; const origin = state().origin; const coords = all.map(p => [p.lat, p.lon]); if (c.layers.origin) coords.push(origin); if (c.layers.itinerary && plan.length) coords.push(origin, ...plan.map(byId).filter(Boolean).map(p => [p.lat, p.lon])); const lat0 = (Math.min(...coords.map(p => p[0])) + Math.max(...coords.map(p => p[0]))) / 2, lon0 = (Math.min(...coords.map(p => p[1])) + Math.max(...coords.map(p => p[1]))) / 2; const center = devCenter || [lat0, lon0], cos = Math.cos(lat0 * Math.PI / 180), spanX = Math.max(.08, ...coords.map(p => Math.abs(p[1] - lon0) * cos)) * 2, spanY = Math.max(.08, ...coords.map(p => Math.abs(p[0] - lat0))) * 2, scale = Math.min(580 / spanX, 380 / spanY) * devZoom; const xy = (lat, lon) => [340 + (lon - center[1]) * cos * scale, 235 - (lat - center[0]) * scale]; let svg = `<rect width="680" height="470" fill="${bg}"/><defs><clipPath id="devClip"><rect width="680" height="470"/></clipPath></defs><g clip-path="url(#devClip)">`; if (c.layers.grid) { for (let lat = 46; lat <= 50; lat += .25) { const [, y] = xy(lat, lon0); if (y > 10 && y < 460) svg += `<path d="M0 ${y}H680" stroke="${grid}" stroke-dasharray="3 5"/><text x="8" y="${y - 4}" fill="${ink}" font-size="10">${lat.toFixed(2)}°N</text>` } for (let lon = -124; lon <= -120; lon += .25) { const [x] = xy(lat0, lon); if (x > 10 && x < 650) svg += `<path d="M${x} 0V470" stroke="${grid}" stroke-dasharray="3 5"/><text x="${x + 4}" y="459" fill="${ink}" font-size="10">${Math.abs(lon).toFixed(2)}°W</text>` } } if (c.layers.itinerary && plan.length) { const pts = [origin, ...plan.map(byId).filter(Boolean).map(p => [p.lat, p.lon]), origin].map(p => xy(...p).join(',')).join(' '); svg += `<polyline points="${pts}" fill="none" stroke="#b78739" stroke-width="3" stroke-dasharray="6 5"/>` } if (c.layers.origin) { const [x, y] = xy(...origin); svg += `<path d="M${x} ${y - 8}l8 8 -8 8 -8 -8Z" fill="${ink}"/><text x="${x + 12}" y="${y - 10}" fill="${ink}" font-size="12">Origin</text>` } for (const p of ps) { const [x, y] = xy(p.lat, p.lon), sel = p.id === devSelected; svg += `<g role="button" tabindex="0" aria-label="Inspect ${p.name}" aria-pressed="${sel}" data-dev-point="${p.id}"><circle cx="${x}" cy="${y}" r="${Math.max(14, c.markerSize + 4)}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${c.markerSize + (sel ? 3 : 0)}" fill="${colors[p.cat]}" stroke="${sel ? ink : bg}" stroke-width="${sel ? 3 : 2}"/><title>${p.name}</title>${c.layers.labels || sel ? `<text x="${x + 12}" y="${y - 12}" font-size="11" fill="${ink}" stroke="${bg}" stroke-width="3" paint-order="stroke">${p.name}</text>` : ''}</g>` } svg += '</g>'; $('devMap').innerHTML = svg; $('devLegend').innerHTML = [...new Set(ps.map(p => p.cat))].map(k => `<span><i style="background:${colors[k]}"></i>${cats[k]}</span>`).join('') + (c.layers.itinerary ? '<span>– – Sample itinerary connections</span>' : ''); $('devMetrics').innerHTML = [[ps.length, 'Visible features'], [new Set(ps.map(p => p.cat)).size, 'Categories'], [ps.filter(p => p.access).length, 'Sample step-free features']].map(([v, n]) => `<div><strong>${v}</strong><small>${n}</small></div>`).join(''); $('devRows').innerHTML = ps.map(p => `<tr><td><button type="button" data-dev-row="${p.id}" aria-pressed="${p.id === devSelected}">${p.name}</button></td><td>${cats[p.cat]}</td><td>${p.lat.toFixed(3)}</td><td>${p.lon.toFixed(3)}</td></tr>`).join('') || '<tr><td colspan="4">No matching features.</td></tr>'; $('devInspector').innerHTML = chosen ? `<strong>${chosen.name}</strong><dl><dt>Feature ID</dt><dd>${chosen.id}</dd><dt>Geometry</dt><dd>Point</dd><dt>Longitude</dt><dd>${chosen.lon}</dd><dt>Latitude</dt><dd>${chosen.lat}</dd><dt>Visit duration</dt><dd>${fmt(chosen.duration)}</dd><dt>Sample access</dt><dd>${chosen.access ? 'Selected step-free routes' : 'Not marked step-free'}</dd></dl><small>Illustrative metadata · verify independently.</small>` : 'No feature selected.'; $('devCode').value = JSON.stringify(geo(), null, 2); $('devSizeValue').value = c.markerSize; }
    function select(id, source) { devSelected = id; draw(); $(source === 'map' ? 'devMap' : 'devRows').querySelector(`[data-dev-${source === 'map' ? 'point' : 'row'}="${id}"]`)?.focus() }
    $('devMap').onclick = e => { const g = e.target.closest('[data-dev-point]'); if (g) select(g.dataset.devPoint, 'map') }; $('devMap').onkeydown = e => { const g = e.target.closest('[data-dev-point]'); if (g && ['Enter', ' '].includes(e.key)) { e.preventDefault(); select(g.dataset.devPoint, 'map') } }; $('devRows').onclick = e => { const b = e.target.closest('[data-dev-row]'); if (b) select(b.dataset.devRow, 'row') }; for (const id of ids) $(id).addEventListener('input', () => { devCenter = null; draw() }); $('devZoomIn').onclick = () => { devZoom = Math.min(4, devZoom * 1.25); draw() }; $('devZoomOut').onclick = () => { devZoom = Math.max(.5, devZoom / 1.25); draw() }; $('devFit').onclick = () => { devZoom = 1; devCenter = null; draw() }; $('devReset').onclick = () => { $('devCategory').value = 'all'; $('devQuery').value = ''; $('devStyle').value = 'atlas'; $('devSize').value = 7; for (const id of ['devGrid', 'devOrigin', 'devRoute']) $(id).checked = true; for (const id of ['devLabels', 'devAccess']) $(id).checked = false; devZoom = 1; devCenter = null; draw() }; function download(data, name) { const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); $('devMessage').textContent = 'Export prepared: ' + name; } $('devGeo').onclick = () => download(geo(), 'polaris-features.geojson'); $('devConfig').onclick = () => download(config(), 'polaris-map-config.json'); $('devCopy').onclick = async () => { try { await navigator.clipboard.writeText($('devCode').value); $('devMessage').textContent = 'GeoJSON copied.' } catch { $('devCode').focus(); $('devCode').select(); $('devMessage').textContent = 'Clipboard unavailable. Copy the selected text manually.' } }; const previous = renderExtras; renderExtras = function () { previous(); draw() }; draw();
})();

// Editorial entry points are independent of discovery filters; existing profile eligibility still applies.
(function editorial() {
    const stories = [['rattlesnake', '01 / INTO THE EVERGREENS', 'Find your mountain moment.'], ['snoqualmie', '02 / WATER & WONDER', 'Follow the sound of water.'], ['edmonds', '03 / ALONG THE SOUND', 'Slow down by the shore.'], ['pike', '04 / CITY STORIES', 'Find something unexpected.']]; const gallery = $('editorialGallery'); gallery.innerHTML = stories.map(([id, k, title]) => { const p = byId(id); return `<article class="editorial-story"><div class="editorial-art">${destinationVisual(p)}<span class="art-label">Illustration</span></div><div class="editorial-copy"><p class="eyebrow">${k}</p><h3>${title}</h3><p>${p.name} · ${p.desc}</p><button data-story="${id}">Explore destination ↗</button></div></article>` }).join(''); gallery.addEventListener('click', e => { const b = e.target.closest('[data-story]'); if (b) { detail(b.dataset.story); $('details').addEventListener('close', () => b.focus(), { once: true }); } });

    const credits = places.filter(p => photoMarkup(p)).map(p => {
        const photo = destinationPhotos[p.id];

        return `
        <li>
            <strong>${photoEscape(p.name)}</strong>
            — ${photoEscape(photo.credit)}
            ${photo.source ? `
                · <a href="${photoEscape(photo.source)}"
                     target="_blank"
                     rel="noopener noreferrer">Original photograph</a>
            ` : ''}
            ${photo.licenseUrl ? `
                · <a href="${photoEscape(photo.licenseUrl)}"
                     target="_blank"
                     rel="noopener noreferrer">License</a>
            ` : ''}
        </li>
    `;
    });

    $('photoCredits').innerHTML = '<p>Original category illustrations are included as fallback artwork. Photographs may be resized or cropped for display. Credits refer to the linked source photographs.</p>' + (credits.length ? '<ul>' + credits.join('') + '</ul>' : '<p>No destination photographs have been installed.</p>');
})();

// Update photograph labels
function updatePhotoLabel(img) {
    const label = img.parentElement.querySelector('.art-label');

    if (label) {
        label.textContent = 'Photo';

        // Hide photo labels in Pacific Northwest Field Notes
        if (label.closest('.editorial-art')) {
            label.style.display = 'none';
        }
    }
}

document.addEventListener('load', e => {
    if (e.target.matches?.('.destination-photo')) {
        updatePhotoLabel(e.target);
    }
}, true);

document.querySelectorAll('.destination-photo').forEach(img => {
    if (img.complete && img.naturalWidth) {
        updatePhotoLabel(img);
    }
});
$('timeline').addEventListener('click', e => { const b = e.target.closest('[data-meal-from]'); if (!b) return; const s = state(), trial = plan.map(id => id === b.dataset.mealFrom ? b.dataset.mealTo : id); const old = metrics(plan, s).legs.find(l => l.p.id === b.dataset.mealFrom), m = metrics(trial, s), replacement = m.legs.find(l => l.p.id === b.dataset.mealTo); if (old && replacement && fits(trial, s) && mealSlot(old) === mealSlot(replacement) && m.legs.filter(l => l.p.dining).every(l => mealSlot(l))) { plan = trial; render(); notify('Meal replaced.'); } else notify('This alternative no longer fits.'); });
