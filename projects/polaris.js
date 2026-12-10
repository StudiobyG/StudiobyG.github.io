'use strict';
// All metadata below is illustrative, not a live travel database.
const $ = id => document.getElementById(id);
const origins = { seattle: [47.606, -122.332, 'Seattle'], lynnwood: [47.82, -122.315, 'Lynnwood'], bellevue: [47.61, -122.20, 'Bellevue'], everett: [47.98, -122.20, 'Everett'] };
const cats = { all: 'All experiences', outdoor: 'Hiking & outdoors', city: 'City & culture', camp: 'Camping', coast: 'Water & coastal activities', wildlife: 'Wildlife', scenic: 'Scenic escapes', food: 'Dining', sports: 'Recreation & leisure', creative: 'Arts & creative experiences', spectator: 'Sporting events', event: 'Local events' };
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
raw.push(['sports-cycle', 'Burke-Gilman Trail cycling', 'sports', 47.67, -122.31, 60, 0, 0, false, false, 'A recreational cycling outing.', 'Bring a bicycle; verify trail conditions.'], ['sports-golf', 'Lynnwood Golf Course', 'sports', 47.816, -122.328, 120, 35, 0, false, false, 'A recreational golf outing.', 'Estimated cost; verify tee times and fees.']);
const places = raw.map(([id, name, cat, lat, lon, duration, cost, parking, access, indoor, desc, details]) => ({ id, name, cat, lat, lon, duration, cost, parking, access, indoor, desc, details }));
// Real dining locations; planning estimates only, no verified reviews.
const mealWindows = { breakfast: [420, 660], lunch: [660, 900], dinner: [1020, 1260] };
const mealNames = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };
const diningCatalog = [["starbucks-pike", "Starbucks at Pike Place Market", "Seattle", 47.61, -122.342, "Cafe", 12, 0, 0, "breakfast", false, false], ["ivars-acres", "Ivar’s Acres of Clams", "Seattle", 47.604, -122.338, "Seafood", 25, 0, 0, "lunch", true, false], ["pink-door", "The Pink Door", "Seattle", 47.61, -122.34, "Italian", 40, 0, 0, "dinner", false, false], ["muse-everett", "The Muse", "Everett", 48.005, -122.224, "Cafe", 15, 0, 0, "breakfast", true, false], ["larsens-bakery", "Larsen’s Bakery", "Ballard", 47.6873, -122.3872, "Cafe", 12, 0, 0, "breakfast", false, true], ["little-oddfellows", "Little Oddfellows", "Seattle", 47.614747, -122.320175, "Cafe", 15, 0, 0, "breakfast", false, true], ["thai-tom", "Thai Tom", "Seattle", 47.662, -122.313, "Thai", 22, 0, 0, "lunch", false, true], ["sam-oh-jung", "Sam Oh Jung", "Lynnwood", 47.840707, -122.297793, "Korean", 30, 0, 0, "dinner", false, true]];
for (const [id, name, area, lat, lon, cuisine, cost, rating, reviews, meal, scenic, local] of diningCatalog) {
    places.push({ id, name, cat: 'food', lat, lon, duration: meal === 'breakfast' ? 30 : meal === 'lunch' ? 45 : 60, cost, parking: area === 'Seattle' ? 5 : 0, access: false, indoor: true, desc: `${cuisine} · ${area} · Actual location`, details: 'Estimated meal cost and visit duration; check official hours, menu, parking and accessibility.', dining: { cuisine, rating, reviews, meal, scenic, local } });
}
function mealClock(n) { return (Number(($('start').value || '09:00').split(':')[0]) * 60 + Number(($('start').value || '09:00').split(':')[1]) + n) % 1440; }
function mealSlot(leg) { if (!leg.p.dining) return ''; const [a, b] = mealWindows[leg.p.dining.meal], t = mealClock(leg.arrival); return t >= a && t + leg.p.duration <= b ? `${plannerDay(leg.arrival)}-${leg.p.dining.meal}` : ''; }
function diningText(p) { return p.dining ? `${p.dining.cuisine} · $${p.cost}/person estimated · ${mealNames[p.dining.meal]} · Planning meal window, not opening hours` : ""; }
function selectedCuisines() { const boxes = [...$('cuisinePreferences').querySelectorAll('input:checked')].map(x => x.value); const legacy = $('mealCuisine').value; return legacy === (boxes[0] || 'any') ? boxes : (legacy === 'any' ? [] : [legacy]); }
function cuisineMatches(p) { const choices = selectedCuisines(); return !choices.length || (p.dining && choices.includes(p.dining.cuisine)); }
function mealCandidates(s, kind) { return places.filter(p => p.dining && (!kind || p.dining.meal === kind) && p.cost <= Number($('mealBudget').value) && cuisineMatches(p) && eligible(p, s)); }
function diningRank(p, extra) { const d = p.dining; switch ($('mealSort').value) { case 'popular': return d.reviews; case 'budget': return -p.cost; case 'near': return -extra; case 'local': return (d.local ? 100 : 0) + d.rating; case 'scenic': return (d.scenic ? 100 : 0) + d.rating; default: return d.rating * 10000 + d.reviews; } }
function insertMeals(base, s) { let next = [...base]; const days = plannerDay(Math.max(0, s.limit - 1)); for (let day = 1; day <= days; day++) { for (const kind of Object.keys(mealWindows)) { if (!mealChosen(kind)) continue; const key = `${day}-${kind}`; const existing = metrics(next, s); const oldSlots = existing.legs.filter(l => l.p.dining).map(mealSlot); if (oldSlots.includes(key)) continue; let best = null; for (const p of mealCandidates(s, kind)) { if (next.includes(p.id)) continue; for (let i = 0; i <= next.length; i++) { const trial = [...next.slice(0, i), p.id, ...next.slice(i)]; if (!fits(trial, s)) continue; const m = metrics(trial, s), slots = m.legs.filter(l => l.p.dining).map(mealSlot); if (!slots.includes(key) || oldSlots.some(k => !slots.includes(k)) || slots.some(k => !k) || new Set(slots).size !== slots.length) continue; const rank = diningRank(p, m.driveTotal - existing.driveTotal); if (!best || rank > best.rank || (rank === best.rank && m.minutes < best.minutes)) best = { trial, rank, minutes: m.minutes }; } } if (best) next = best.trial; } } return next; }
// Real event venues and teams; simulated occurrences only.
const eventCatalog = [["ballard-market", "Ballard Farmers Market", "Markets & festivals", "Ballard", 47.6664, -122.3819, 90, 5, false, 600, [0], true, false, 0], ["mariners", "Seattle Mariners at T-Mobile Park", "Sports", "Seattle", 47.5914, -122.3325, 180, 20, false, 780, [6], true, true, 30], ["seahawks", "Seattle Seahawks at Lumen Field", "Sports", "Seattle", 47.5952, -122.3316, 180, 25, false, 780, [0], true, true, 55], ["sounders", "Seattle Sounders at Lumen Field", "Sports", "Seattle", 47.5952, -122.3316, 120, 15, false, 780, [6], true, true, 25], ["kraken", "Seattle Kraken at Climate Pledge Arena", "Sports", "Seattle", 47.622, -122.354, 150, 15, true, 1080, [6], true, true, 40], ["everett-market", "Everett Farmers Market", "Markets & festivals", "Everett", 47.978, -122.208, 90, 5, false, 630, [0], true, false, 0], ["symphony", "Seattle Symphony at Benaroya Hall", "Music & entertainment", "Seattle", 47.608, -122.337, 120, 15, true, 1140, [6], false, true, 45], ["storm", "Seattle Storm at Climate Pledge Arena", "Sports", "Seattle", 47.622, -122.354, 120, 15, true, 1080, [6], true, true, 35], ["art", "Gallery exhibition at Schack Art Center", "Arts & culture", "Everett", 47.978, -122.207, 60, 0, true, 660, [0, 6], true, false, 0], ["market", "Craft market at Seattle Center", "Markets & festivals", "Seattle", 47.621, -122.35, 60, 5, false, 660, [0, 6], true, false, 0], ["music", "Live music at Edmonds Center for the Arts", "Music & entertainment", "Edmonds", 47.815, -122.377, 90, 0, true, 840, [0, 6], true, false, 25], ["season", "Seasonal celebration at Seattle Center", "Seasonal celebrations", "Seattle", 47.621, -122.35, 60, 5, false, 720, [0, 6], true, false, 0], ["family", "Family activity at Imagine Children’s Museum", "Family & community", "Everett", 47.978, -122.207, 90, 0, true, 660, [0, 6], true, false, 20], ["nature", "Guided garden walk at Washington Park Arboretum", "Nature & outdoors", "Seattle", 47.64, -122.29, 60, 0, false, 660, [0, 6], true, false, 0], ["class", "Art workshop at Schack Art Center", "Workshops & classes", "Everett", 47.978, -122.207, 90, 0, true, 780, [0, 6], true, false, 25]];
eventCatalog.push(...[["aquasox", "Everett AquaSox at Funko Field", "Sports", "Everett", 47.967, -122.202, 150, 0, false, 780, [0, 6], true, false, 20], ["uw-football", "Washington Huskies at Husky Stadium", "Sports", "Seattle", 47.65, -122.302, 180, 20, false, 780, [0, 6], true, false, 45], ["uw-basketball", "Washington Huskies basketball at Alaska Airlines Arena", "Sports", "Seattle", 47.652, -122.302, 120, 10, true, 780, [0, 6], true, false, 25], ["uw-soccer", "Washington Huskies soccer at Husky Soccer Stadium", "Sports", "Seattle", 47.653, -122.299, 120, 10, false, 780, [0, 6], true, false, 15], ["uw-tennis", "Washington Huskies tennis at Nordstrom Tennis Center", "Sports", "Seattle", 47.653, -122.301, 90, 10, true, 780, [0, 6], true, false, 0], ["boeing-classic", "Boeing Classic at Snoqualmie Ridge", "Sports", "Snoqualmie", 47.53, -121.87, 180, 10, false, 780, [0, 6], true, false, 35], ["uw-volleyball", "Washington Huskies volleyball at Alaska Airlines Arena", "Sports", "Seattle", 47.652, -122.302, 120, 10, true, 780, [0, 6], true, false, 15], ["uw-gymnastics", "Washington Huskies gymnastics at Alaska Airlines Arena", "Sports", "Seattle", 47.652, -122.302, 120, 10, true, 780, [0, 6], true, false, 20]]);
// Local event scenarios: recurrence and seasonal windows are illustrative, not official schedules.
eventCatalog.push(...[["edmonds-concert", "Edmonds Summer Outdoor Concerts", "Music & entertainment", "Edmonds", 47.81, -122.38, 60, 0, false, 900, [0, 6], true, false, 0], ["bellevue-lunch", "Bellevue Live at Lunch concerts", "Music & entertainment", "Bellevue", 47.61, -122.2, 60, 5, false, 720, [0, 6], true, false, 0], ["edmonds-artwalk", "Art Walk Edmonds", "Arts & culture", "Edmonds", 47.81, -122.377, 90, 0, true, 780, [0, 6], true, false, 0], ["edmonds-summer-market", "Edmonds Summer Market", "Markets & festivals", "Edmonds", 47.81, -122.377, 60, 0, false, 660, [6], true, false, 0], ["garden-lights", "Garden d’Lights", "Seasonal celebrations", "Bellevue", 47.61, -122.18, 60, 0, false, 1020, [0, 6], true, true, 10], ["sand-sculpting", "Edmonds Sand Sculpting Contest", "Family & community", "Edmonds", 47.81, -122.385, 90, 0, false, 660, [0, 6], true, false, 0], ["garden-tour", "Bellevue Botanical Garden tours", "Nature & outdoors", "Bellevue", 47.61, -122.18, 60, 0, false, 660, [0, 6], true, false, 0], ["garden-workshop", "Bellevue Botanical Garden workshops", "Workshops & classes", "Bellevue", 47.61, -122.18, 90, 0, true, 780, [0, 6], true, true, 25]]);
// Illustrative weekday recurrence, not verified venue opening hours or event dates.
const modeledEventDays = { art: [2, 3, 4, 5, 6, 0], family: [2, 3, 4, 5, 6, 0], music: [4, 5, 6, 0], class: [3, 4, 6, 0], symphony: [4, 5, 6, 0], 'garden-lights': [0, 1, 2, 3, 4, 5, 6], 'garden-tour': [3, 4, 6, 0], 'garden-workshop': [3, 6, 0], 'bellevue-lunch': [2, 3, 4], 'edmonds-artwalk': [4] };
for (const row of eventCatalog) if (modeledEventDays[row[0]]) row[10] = modeledEventDays[row[0]];
// Approximate prototype month windows; unlisted events are modeled year-round.
const eventSeasonMonths = { "mariners": [3, 4, 5, 6, 7, 8, 9, 10], "seahawks": [8, 9, 10, 11, 12, 1], "sounders": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], "kraken": [9, 10, 11, 12, 1, 2, 3, 4, 5, 6], "everett-market": [5, 6, 7, 8, 9, 10], "symphony": [9, 10, 11, 12, 1, 2, 3, 4, 5, 6], "storm": [5, 6, 7, 8, 9, 10], "aquasox": [4, 5, 6, 7, 8, 9], "uw-football": [8, 9, 10, 11, 12], "uw-basketball": [11, 12, 1, 2, 3], "uw-soccer": [8, 9, 10, 11], "uw-tennis": [1, 2, 3, 4, 5], "boeing-classic": [8], "uw-volleyball": [8, 9, 10, 11, 12], "uw-gymnastics": [1, 2, 3, 4], "edmonds-concert": [7, 8], "bellevue-lunch": [7, 8], "edmonds-summer-market": [5, 6, 7, 8, 9, 10], "garden-lights": [11, 12], "sand-sculpting": [7, 8], "garden-tour": [4, 5, 6, 7, 8, 9, 10] };
function eventInSeason(p, date) { return !p.event?.months || p.event.months.includes(date.getMonth() + 1); }
function eventSeasonFits(p, s) { if (!p.event) return true; const [h, m] = ($("start").value || "09:00").split(":").map(Number); for (let day = 0; day <= 7 && day * 1440 - h * 60 - m < s.limit; day++) { const t = day * 1440 + p.event.start - h * 60 - m; if (t >= 0 && t + p.duration <= s.limit && eventInSeason(p, eventDate(day))) return true; } return false; }
for (const [id, name, type, area, lat, lon, duration, parking, indoor, start, days, family, registration, cost = 0] of eventCatalog) { places.push({ id: 'event-' + id, name, cat: type === 'Sports' ? 'spectator' : 'event', lat, lon, duration, cost, parking, access: false, indoor, desc: `${cost ? 'A ticketed' : 'A free'} ${type.toLowerCase()} experience in ${area}. Actual venue · Simulated schedule.`, details: 'Real venue or recurring experience; dates, seasonal windows, admission and registration are illustrative. Verify official schedules before visiting.', event: { type, area, start, days, family, registration, months: eventSeasonMonths[id] || null } }); }

const activityGroups = { "sports": { "Casual entertainment": ["Bowling", "Pool & billiards", "Board games", "Chess", "Arcades", "Movie theaters", "VR experiences", "Escape rooms", "Laser tag", "Go-karting", "Miniature golf"], "Sports & games": ["Pickleball", "Tennis", "Basketball", "Flag football", "Golf", "Disc golf", "Volleyball", "Badminton", "Table tennis", "Soccer", "Baseball & softball"], "Active recreation": ["Walking", "Running & jogging", "Cycling", "Ice skating", "Roller skating", "Rock climbing", "Horseback riding"] }, "creative": { "Creative activities": ["Candle making", "Pottery classes", "Painting", "Art walks", "Glassblowing", "Jewelry making", "Photography", "Flower arranging", "Cooking classes", "Craft workshops", "Dance classes"] }, "coast": { "Water activities": ["Paddleboarding", "Kayaking", "Sailing", "Canoeing", "Swimming", "Rowing", "Surfing", "Boating", "Fishing", "Crabbing", "Squidding", "Clam digging", "Oyster digging"] }, "spectator": { "Sports to watch": ["Baseball", "Football", "Basketball", "Soccer", "Hockey", "Tennis", "Golf", "Other sports"] } };
const activityTags = { "bellevue": ["Walking", "Running & jogging"], "edmonds": ["Walking", "Running & jogging"], "alki": ["Walking", "Running & jogging"], "everett": ["Walking", "Running & jogging"], "arboretum": ["Walking"], "sports-cycle": ["Cycling"], "sports-golf": ["Golf"], "golden": ["Fishing"], "shilshole": ["Crabbing", "Squidding"], "kayak": ["Clam digging", "Oyster digging"], "event-mariners": ["Baseball"], "event-seahawks": ["Football"], "event-sounders": ["Soccer"], "event-kraken": ["Hockey"], "event-storm": ["Basketball"], "event-class": ["Craft workshops"], "event-art": ["Art walks"] };
Object.assign(activityTags, { "event-aquasox": ["Baseball"], "event-uw-football": ["Football"], "event-uw-basketball": ["Basketball"], "event-uw-soccer": ["Soccer"], "event-uw-tennis": ["Tennis"], "event-boeing-classic": ["Golf"], "event-uw-volleyball": ["Other sports"], "event-uw-gymnastics": ["Other sports"] });
for (const [id, name, cat, lat, lon, duration, cost, indoor, tags] of [["rec-bowl", "Lynnwood Bowl & Skate", "sports", 47.82, -122.3, 75, 20, true, ["Bowling", "Roller skating"]], ["rec-arcade", "Dave & Buster’s Lynnwood", "sports", 47.83, -122.27, 90, 30, true, ["Arcades"]], ["rec-pool", "Golden Fleece Billiards", "sports", 47.81, -122.32, 60, 15, true, ["Pool & billiards"]], ["rec-games", "Mox Boarding House Bellevue", "sports", 47.62, -122.18, 90, 15, true, ["Board games", "Chess"]], ["rec-movie", "AMC Alderwood Mall 16", "sports", 47.83, -122.27, 120, 20, true, ["Movie theaters"]], ["rec-courts", "Lynnwood Recreation Center", "sports", 47.82, -122.31, 60, 10, true, ["Swimming"]], ["rec-park", "Green Lake Park", "sports", 47.68, -122.33, 60, 0, false, ["Walking", "Running & jogging", "Basketball", "Tennis"]], ["rec-field", "Marymoor Park", "sports", 47.66, -122.12, 90, 0, false, ["Flag football", "Soccer", "Baseball & softball"]], ["rec-pickle", "Green Lake Park courts", "sports", 47.68, -122.33, 60, 0, false, ["Pickleball"]], ["water-lake", "Lake Union (general exploration)", "coast", 47.64, -122.33, 90, 35, false, []], ["creative-pottery", "Paint the Town Seattle", "creative", 47.67, -122.32, 90, 35, true, ["Pottery classes", "Painting"]], ["creative-candle", "Elm Candle Bar", "creative", 47.61, -122.32, 60, 35, true, ["Candle making"]], ["creative-dance", "Century Ballroom", "creative", 47.61, -122.32, 60, 20, true, ["Dance classes"]], ["creative-art", "Schack Art Center", "creative", 47.978, -122.207, 60, 0, true, ["Art walks", "Craft workshops", "Glassblowing"]]]) { places.push({ id, name, cat, lat, lon, duration, cost, parking: 0, access: false, indoor, desc: tags.join(" · ") + " · Illustrative activity scenario", details: "Verify venue, activity availability, fees, equipment, hours, parking and reservations before visiting." }); activityTags[id] = tags; }

// Recreation expansion: approximate map pins and planning estimates, not live availability.
for (const [id, name, lat, lon, duration, cost, tags, details, source] of [["rec-ice", "Lynnwood Ice Center", 47.819, -122.325, 90, 20, ["Ice skating"], "Public skating and skate rentals. Check session schedule.", "https://www.lynnwoodicecenter.com/"], ["rec-vr", "Sandbox VR Kirkland", 47.714, -122.181, 60, 50, ["VR experiences"], "Group virtual reality; check booking and age requirements.", "https://sandboxvr.com/seattle/kirkland?lang=en"], ["rec-badminton", "Bellevue Badminton Club – Mukilteo", 47.916, -122.282, 60, 20, ["Badminton", "Pickleball"], "Indoor courts; check reservation and equipment requirements.", "https://www.bellevuebadminton.com/"], ["rec-mini", "Flatstick Pub Redmond", 47.67, -122.12, 60, 15, ["Miniature golf"], "Indoor nine-hole mini golf; check age restrictions and tee times.", "https://flatstickpub.com/redmond/"], ["rec-dropin", "South Bellevue Community Center", 47.577, -122.192, 60, 5, ["Badminton", "Basketball", "Pickleball", "Volleyball"], "Drop-in sports; bring equipment and check session schedules.", "https://bellevuewa.gov/city-government/departments/parks/community-centers/sbcc/drop-sports"], ["rec-climb", "Edgeworks Bellevue", 47.617, -122.13, 90, 30, ["Rock climbing"], "Indoor climbing; check orientation, rental and admission requirements.", "https://bellevuewa.gov/sites/default/files/media/pdf_document/2025/pcs-2025-25-30495-recreation-program-plan-web.pdf"]]) {
    places.push({ id, name, cat: "sports", lat, lon, duration, cost, parking: 0, access: false, indoor: true, desc: tags.join(" · ") + " · Estimated visit", details: details + " Parking, accessibility, cost and map pin are unverified estimates. Official information: " + source, source }); activityTags[id] = tags;
}

// Recreation batch 2: real venues; approximate planning data.
for (const [id, name, lat, lon, duration, cost, indoor, tags, details, source] of [["rec-escape", "FLEE Escape Rooms Redmond", 47.63, -122.138, 75, 40, true, ["Escape rooms", "VR experiences"], "Private group games; reserve a session.", "https://fleeescape.com/"], ["rec-laser", "Arena Sports Mill Creek", 47.875, -122.218, 60, 20, true, ["Laser tag", "Bowling", "Arcades", "Miniature golf"], "Laser tag reservations encouraged; activity fees vary.", "https://www.arenasports.net/locations/mill-creek/"], ["rec-kart", "K1 Speed Redmond", 47.63, -122.139, 75, 45, true, ["Go-karting"], "Indoor electric kart racing; check height rules, license fees and wait times.", "https://www.k1speed.com/seattle-location.html"], ["rec-disc", "Terrace Creek Park", 47.78904, -122.29734, 90, 0, false, ["Disc golf", "Walking"], "18-hole wooded course; bring discs and course map. Portable restroom.", "https://www.cityofmlt.com/1986/Terrace-Creek-Park"], ["rec-table", "Seattle Pacific Table Tennis Club", 47.628, -122.163, 75, 16, true, ["Table tennis"], "Open play; check hours and equipment availability.", "https://spttc.net/"], ["rec-horse", "Brackenhollow Horsemanship Center", 47.663, -122.063, 60, 90, false, ["Horseback riding"], "Instruction program, not a walk-in trail ride. Contact center about enrollment and lesson availability.", "https://www.brackenhollowhc.org/"], ["rec-flag", "Grass Lawn Park – flag football", 47.668, -122.143, 60, 15, false, ["Flag football"], "Listed league venue; organized play requires registration and confirmed schedule. Cost is a per-game planning estimate, not a registration fee.", "https://www.underdogseattle.com/locations/"], ["rec-chess", "Seattle Chess Club", 47.68, -122.326, 90, 0, true, ["Chess"], "Free casual Wednesday evenings; first-time visitors should email ahead. Other events may charge fees. Check calendar; itinerary does not validate club hours.", "https://seattlechess.club/"]]) {
    places.push({ id, name, cat: "sports", lat, lon, duration, cost, parking: 0, access: false, indoor, desc: tags.join(" · ") + " · Estimated visit", details: details + " Verify hours, availability, parking, accessibility and fees. Map pin approximate. Official information: " + source, source }); activityTags[id] = tags;
}

// Water expansion: real venues, approximate map pins and planning estimates.
for (const [id, name, lat, lon, duration, cost, parking, tags, details, source] of [["water-greenlake", "Green Lake Boathouse", 47.68, -122.327, 75, 32, 0, ["Paddleboarding", "Kayaking", "Rowing", "Boating"], "Seasonal rentals, typically April–September; weather dependent. Life jackets and paddles included.", "https://greenlakeboathouse.com/"], ["water-aguaverde", "Agua Verde Paddle Club", 47.651, -122.315, 90, 30, 5, ["Kayaking", "Paddleboarding"], "Seasonal rentals; closed for winter 2026, reopening planned March 2027. Check weather, rental rules and reservations.", "https://aguaverdepaddleclub.com/how-to-rent/"], ["water-sands", "Sail Sand Point", 47.685, -122.253, 90, 40, 0, ["Sailing", "Kayaking", "Paddleboarding"], "Small craft rentals and classes; skills checks may apply. Verify seasonal operations.", "https://www.sailsandpoint.org/"], ["water-wooden", "The Center for Wooden Boats", 47.627, -122.336, 90, 35, 5, ["Boating", "Rowing"], "Historic small boats and rental programs; check reservation and skill requirements.", "https://www.cwb.org/"], ["water-craft", "Green Lake Small Craft Center", 47.672, -122.344, 90, 45, 0, ["Rowing", "Canoeing", "Sailing", "Kayaking"], "Instruction and registered programs, not drop-in rentals. Check course schedules and prerequisites.", "https://www.seattle.gov/parks/sports/green-lake-small-craft-center"], ["water-westport", "Westport Light State Park", 46.887, -124.122, 120, 65, 10, ["Surfing"], "Pacific surf; lessons seasonal. Check surf conditions, instructor availability, cold-water gear and parking pass. Ocean swimming not recommended.", "https://parks.wa.gov/find-parks/state-parks/westport-light-state-park"]]) {
    places.push({ id, name, cat: "coast", lat, lon, duration, cost, parking, access: false, indoor: false, desc: tags.join(" · ") + " · Estimated visit", details: details + " Verify current availability, fees, access and parking. Map pin approximate. Official information: " + source }); activityTags[id] = tags;
}
const swimVenue = places.find(p => p.id === "rec-courts");
if (swimVenue) { swimVenue.details = "Indoor swimming, lap pool and recreation swims. Advance registration for public swims; check available sessions and fees. Official information: https://www.lynnwoodwa.gov/Community/Play-Lynnwood/Swimming-Pool-Schedule"; }

// Creative expansion: venue-backed activities, not live class schedules.
for (const [id, name, lat, lon, duration, cost, parking, tags, details, source] of [["creative-clay-night", "Pottery Northwest", 47.619, -122.341, 120, 95, 10, ["Pottery classes"], "Introductory clay nights and workshops; advance registration. Finished pieces may require later pickup.", "https://www.potterynorthwest.org/overview"], ["creative-graphite", "Graphite Arts Center", 47.81, -122.38, 120, 65, 0, ["Painting", "Craft workshops"], "Beginner-friendly workshops; supplies generally included. Some drop-in art sessions; check calendar.", "https://graphiteartscenter.org/workshops-and-classes/"], ["creative-artwalk", "Cascadia Art Museum – Art Walk Edmonds", 47.809, -122.385, 60, 0, 0, ["Art walks"], "Free third-Thursday evening admission; verify event date. Not a daily free event.", "https://www.cascadiaartmuseum.org/events-and-programs/"], ["creative-glass", "Seattle Glassblowing Studio", 47.615, -122.344, 30, 160, 10, ["Glassblowing"], "Guided beginner glassmaking; book ahead. Create-your-own experience listed at $160 per piece; check current price.", "https://seattleglassblowing.com/pages/experiences"], ["creative-jewelry", "Danaca Design Studio", 47.661, -122.313, 180, 125, 5, ["Jewelry making"], "Instructor-led metalworking and jewelry fabrication; register for a specific class.", "https://danacadesign.com/pages/classes-and-supplies"], ["creative-photo", "Photographic Center Northwest", 47.61, -122.317, 180, 100, 5, ["Photography"], "One-day and multi-week photography workshops; check equipment requirements and registration.", "https://pcnw.myshopify.com/"], ["creative-floral", "The Works Seattle", 47.66, -122.37, 90, 125, 5, ["Flower arranging", "Craft workshops"], "Instructor-led floral arranging; materials included; check workshop calendar and booking.", "https://www.theworksseattle.com/class-collection"], ["creative-cooking", "The Pantry", 47.679, -122.375, 180, 150, 0, ["Cooking classes"], "Hands-on community cooking classes; advance booking and dietary requirements should be checked.", "https://www.thepantryseattle.com/"]]) {
    places.push({ id, name, cat: "creative", lat, lon, duration, cost, parking, access: false, indoor: true, desc: tags.join(" · ") + " · Estimated visit", details: details + " Planning estimates; verify schedule, fees, access and parking. Map pin approximate. Official information: " + source }); activityTags[id] = tags;
}
function eventDate(day = 0) { const date = $('departDate').value; const d = date ? new Date(date + 'T12:00:00') : new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + day); return d; }
// Approximate solar times in Pacific local time; not verified trail conditions.
const solarCache = new Map();
function solarWindow(date, lat, lon) {
    const y = date.getFullYear(), mo = date.getMonth(), d = date.getDate(), utc = Date.UTC(y, mo, d), key = `${utc}/${lat}/${lon}`;
    if (solarCache.has(key)) return solarCache.get(key);
    const n = (utc - Date.UTC(y, 0, 1)) / 86400000 + 1, g = 2 * Math.PI / 365 * (n - 1), r = Math.PI / 180;
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const ha = Math.acos(Math.max(-1, Math.min(1, (Math.cos(90.833 * r) - Math.sin(lat * r) * Math.sin(dec)) / (Math.cos(lat * r) * Math.cos(dec))))) / r;
    const offset = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hourCycle: 'h23' }).format(new Date(utc + 12 * 3600000))) - 12;
    const noon = 720 - 4 * lon - eq + offset * 60, result = [Math.ceil(noon - 4 * ha), Math.floor(noon + 4 * ha)];
    if (solarCache.size > 5000) solarCache.clear(); solarCache.set(key, result); return result;
}
function daylightRequired(p, s) { return s.daylight && !p.indoor && (!p.event || ['Nature & outdoors', 'Markets & festivals'].includes(p.event.type)); }
function daylightBounds(p, at) { const day = plannerDay(at) - 1, [h, m] = ($('start').value || '09:00').split(':').map(Number), [rise, set] = solarWindow(eventDate(day), p.lat, p.lon); return [day * 1440 + rise - h * 60 - m, day * 1440 + set - h * 60 - m]; }
function daylightFits(p, at, s) { if (!daylightRequired(p, s)) return true; const [rise, set] = daylightBounds(p, at); return at >= rise && at + p.duration + 30 <= set; }
function solarClock(t) { return `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, '0')} ${t < 720 ? 'AM' : 'PM'}`; }
function renderDaylight(s) { const d = eventDate(), [rise, set] = solarWindow(d, s.origin[0], s.origin[1]); $('daylightInfo').innerHTML = `<strong>${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · ${s.origin[2]}</strong><div class="solar-times"><span>Sunrise <b>${solarClock(rise)}</b></span><span>Sunset <b>${solarClock(set)}</b></span></div><div class="solar-track" aria-hidden="true"><span style="left:${rise / 14.4}%;width:${(set - rise) / 14.4}%"></span></div><p class="muted">Daylight duration: ${fmt(Math.round(set - rise))}. Sunrise, sunset and after-dark visits remain available. Approximate solar times, not verified access or trail safety.${$('departDate').value ? '' : ' Using today because no departure date is selected.'}</p>`; }
// Deterministic illustrative weather model; no live forecast or measured elevation.
function comfortModel(p, date, minute, weather) {
    const n = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 1)) / 86400000;
    const base = 54 + 15 * Math.cos(2 * Math.PI * (n - 205) / 365);
    const [delta, wind, rain] = ({ clear: [2, 5, 5], rain: [-3, 9, 70], heavyRain: [-5, 16, 95], snow: [-19, 12, 85], wind: [-2, 28, 20], fog: [-4, 4, 15], heat: [23, 6, 5], smoke: [7, 7, 5], storm: [-3, 22, 90] })[weather] || [0, 5, 10];
    const mountain = ['mountsi', 'rattlesnake'].includes(p.id) ? -9 : 0;
    const mid = base + delta + mountain - (p.lat - 47.6) * 2;
    const low = Math.round(mid - 6), high = Math.round(mid + 6);
    const temp = Math.round(mid + 6 * Math.cos(2 * Math.PI * (minute - 900) / 1440));
    const feel = temp <= 50 && wind > 3 ? Math.round(35.74 + .6215 * temp - 35.75 * Math.pow(wind, .16) + .4275 * temp * Math.pow(wind, .16)) : temp;
    return { temp, feel, low, high, wind, rain };
}
function comfortTemp(f) { return ($('comfortUnit').value === 'C' ? Math.round((f - 32) * 5 / 9) + '°C' : Math.round(f) + '°F'); }
function comfortClothes(w, p) { const a = []; const t = Math.min(w.temp, w.feel); if (t < 32) a.push('Thermal layers', 'Insulated outerwear', 'Warm hat and gloves'); else if (t < 45) a.push('Warm layers', 'Insulated jacket', 'Hat and gloves'); else if (t < 60) a.push('Long sleeves or fleece', 'Light jacket'); else if (t < 80) a.push('Breathable layers'); else a.push('Light breathable clothing', 'Sun hat'); if (w.rain >= 60) a.push('Waterproof jacket', 'Water-resistant footwear'); if (w.wind >= 15) a.push('Wind-resistant outer layer'); if (w.rain < 60 && t >= 60) a.push('Sun protection'); if (p.cat === 'outdoor' || ['mountsi', 'rattlesnake'].includes(p.id)) a.push('Trail footwear', 'Extra dry layer'); else a.push('Comfortable walking shoes'); if (p.cat === 'coast' || p.cat === 'wildlife') a.push('Extra layer for exposed areas'); a.push('Water bottle'); return [...new Set(a)]; }
function comfortAt(p, s, at) { const [h, m] = ($('start').value || '09:00').split(':').map(Number); const total = h * 60 + m + at; return comfortModel(p, eventDate(Math.floor(total / 1440)), total % 1440, s.weather); }
// Contextual conditions use the same scenario model at each planned or estimated arrival.
function visitComfort(p, s, at) { const samples = []; for (let offset = 0; offset < p.duration; offset += 60)samples.push(comfortAt(p, s, at + offset)); samples.push(comfortAt(p, s, at + p.duration)); return { arrival: samples[0], low: Math.min(...samples.map(w => w.temp)), high: Math.max(...samples.map(w => w.temp)), clothes: [...new Set(samples.flatMap(w => comfortClothes(w, p)))] }; }
function comfortStop(p, s, at, full = false, context = 'estimate') {
    const v = visitComfort(p, s, at), w = v.arrival, day = plannerDay(at), [rise, set] = solarWindow(eventDate(day - 1), p.lat, p.lon);
    const when = (context === 'scheduled' ? 'Scheduled arrival' : 'Estimated arrival') + ' · Day ' + day + ' · ' + plannerTime(at);
    const brief = `<strong>${comfortTemp(w.temp)} · ${photoEscape(scenarioInfo[s.weather][0])}</strong><span>Feels like ${comfortTemp(w.feel)} · ${p.indoor ? 'Outdoor travel' : 'Outdoor visit'}</span><small>${when} · Simulated</small>`;
    if (!full) return `<div class="comfort-stop contextual-compact">${brief}</div>`;
    const extra = `<div class="contextual-extra"><span>Visit temperature range: ${comfortTemp(v.low)} – ${comfortTemp(v.high)}</span><span>${w.wind} mph wind · ${w.rain}% precipitation scenario</span><span>Sunrise ${solarClock(rise)} · Sunset ${solarClock(set)}</span><span>Suggested clothing: ${v.clothes.join(' · ')}</span></div>`;
    return `<div class="comfort-stop">${brief}${context === 'scheduled' ? `<details class="contextual-disclosure"><summary>Weather & clothing details</summary>${extra}</details>` : extra}</div>`;
}
function comfortArrival(p, s) { const t = travel(s.origin, coord(p)); return p.event ? (eventStart(p, t, s) ?? t) : t; }
function renderComfort(s) { const p = { lat: s.origin[0], lon: s.origin[1] }, d = eventDate(), [h, m] = ($('start').value || '09:00').split(':').map(Number), w = comfortModel(p, d, h * 60 + m, s.weather), [rise, set] = solarWindow(d, p.lat, p.lon); $('comfortOutlook').innerHTML = `<p class="muted">${photoEscape(s.origin[2])} · ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · ${photoEscape(scenarioInfo[s.weather][0])}</p><div class="comfort-metrics"><div><small>At departure</small><strong>${comfortTemp(w.temp)}</strong><span>Feels like ${comfortTemp(w.feel)}</span></div><div><small>Daily range</small><strong>${comfortTemp(w.low)} – ${comfortTemp(w.high)}</strong><span>Low / high</span></div><div><small>Wind / precipitation</small><strong>${w.wind} mph / ${w.rain}%</strong><span>Scenario estimates</span></div></div><div class="comfort-hours">${[8, 12, 16, 20].map(hour => `<div><small>${solarClock(hour * 60)}</small><strong>${comfortTemp(comfortModel(p, d, hour * 60, s.weather).temp)}</strong></div>`).join('')}</div><p>Sunrise ${solarClock(rise)} · Sunset ${solarClock(set)}</p><h4>Suggested clothing</h4><div class="chips">${comfortClothes(w, p).map(x => `<span>${x}</span>`).join('')}</div><p class="muted">Simulated outlook, not a live forecast. Actual temperatures vary with elevation, exposure and local conditions.</p>`; }
function eventStart(p, earliest, s) { const [h, m] = ($('start').value || '09:00').split(':').map(Number), start = h * 60 + m; for (let day = 0; day <= 7; day++) { const t = day * 1440 + p.event.start - start; if (!eventInSeason(p, eventDate(day)) || !p.event.days.includes(eventDate(day).getDay()) || t < earliest || t < 0 || t + p.duration + s.buffer > s.limit) continue; if (!daylightFits(p, t, s)) continue; if (s.limit >= 1440 && (p.event.start < start || p.event.start + p.duration + s.buffer > start + dailyWindow(s))) continue; return t; } return null; }
function eventInfo(p, s) { const t = eventStart(p, travel(s.origin, coord(p)), s); const date = t === null ? 'No occurrence fits' : eventDate(plannerDay(t) - 1).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' + plannerTime(t) + ' – ' + plannerTime(t + p.duration); return `<div class="event-info"><strong>${p.cost ? 'Estimated admission ' + money(p.cost) : 'Estimated free admission'} · ${p.event.type}</strong><span>${date} · ${p.event.area}</span><span>${p.event.registration ? 'Registration required (concept)' : 'No registration required (concept)'} · ${p.indoor ? 'Indoor' : 'Outdoor'} · ${p.event.family ? 'Family-friendly' : 'General audience'} · Simulated occurrence</span></div>`; }
// Scheduled experiences share the discovery categories while retaining their event identity.
function categoryMatch(p, selectedCategory = category) {
    if (selectedCategory === 'all') return true;
    const choices = selectedCategory.split(',');
    return choices.some(k => categoryMembership(p, k));
}
function categoryMembership(p, k) {
    if (p.cat === k) return true;
    if (p.cat === 'spectator') return false;
    const tags = activityTags[p.id] || [];
    if (k === 'sports' && tags.some(t => Object.values(activityGroups.sports).flat().includes(t))) return true;
    if (k === 'coast' && tags.some(t => Object.values(activityGroups.coast).flat().includes(t))) return true;
    if (k === 'creative' && tags.some(t => Object.values(activityGroups.creative).flat().includes(t))) return true;
    const related = { 'Nature & outdoors': ['outdoor'], 'Markets & festivals': ['city'], 'Music & entertainment': ['city'], 'Arts & culture': ['city'], 'Family & community': ['city'], 'Seasonal celebrations': ['city'] };
    return !!p.event && (related[p.event.type] || []).includes(k);
}
function activityMatch(p) {
    if (category === 'all') return true;
    return category.split(',').some(k => { if (!categoryMembership(p, k)) return false; if (k === 'event') return true; const box = $(k + 'Preferences'); const choices = box ? [...box.querySelectorAll('input:checked')].map(x => x.value) : []; return !choices.length || choices.some(t => (activityTags[p.id] || []).includes(t)); });
}
function eventFilter(p) { if (!p.event) return true; const choices = [...$('eventPreferences').querySelectorAll('input:checked')].map(x => x.value); return (p.cat !== 'event' || !category.split(',').includes('event') || !choices.length || choices.includes(p.event.type)) && (!$('eventFamily').checked || p.event.family) && (!$('eventNoReg').checked || !p.event.registration); }
const byId = id => places.find(p => p.id === id);
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { } };
let category = 'all', selected = null, plan = [], zoom = 1, toastTimer;
const state = () => ({ origin: origins[$('origin').value], limit: journeyLimit(), daylight: false, preferDaylight: $('daylightAware').checked, shelterPreference: $('shelterPreference').checked, accessScenario: $('accessScenario').value, dailyHours: Number($('dailyHours').value) || 10, transport: $('transport').value, stay: $('stay').value, budget: +$('budget').value, weather: $('weather').value, query: $('query').value.trim().toLowerCase(), access: $('access').checked, parking: $('parking').checked, closed: $('closed').checked, buffer: { relaxed: 20, balanced: 10, active: 5 }[$('pace').value] });
const fmt = n => `${Math.floor(n / 1440) ? Math.floor(n / 1440) + 'd ' : ''}${Math.floor(n % 1440 / 60) ? Math.floor(n % 1440 / 60) + 'h ' : ''}${n % 60 ? n % 60 + 'm' : n === 0 ? '0m' : ''}`.trim();
const money = n => n ? '$' + n : 'Free';
function distance(a, b) { const r = Math.PI / 180, lat = (a[0] + b[0]) / 2 * r; return 111 * Math.hypot(a[0] - b[0], (a[1] - b[1]) * Math.cos(lat)) }
const coord = p => [p.lat, p.lon];
function travel(a, b) { const d = distance(a, b), mode = $('transport').value; const [speed, overhead] = { drive: [40, 8], walk: [4, 0], cycle: [15, 3], transit: [25, 15], ferry: [22, 30] }[mode]; return d < .4 ? 0 : Math.ceil((d / speed * 60 + overhead) / 5) * 5 }
const scenarioInfo = { "clear": ["Clear skies", "Normal outdoor exposure; verify local conditions."], "rain": ["Light rain", "Wet surfaces and slippery paths are possible."], "heavyRain": ["Heavy rain", "Flooding, muddy trails and reduced visibility are possible."], "snow": ["Snow & ice", "Icy roads and trails; check traction requirements."], "wind": ["Strong winds", "Exposed terrain, falling branches and rough water are possible."], "fog": ["Fog", "Reduced visibility on roads and trails."], "heat": ["Extreme heat", "Heat exposure and dehydration are possible."], "smoke": ["Wildfire & smoke", "Check air quality and official fire alerts."], "storm": ["Thunderstorms", "Lightning and exposed terrain hazards are possible."] };
function closure(p, s) { const a = s.accessScenario; if (a === 'road' && p.id === 'rattlesnake') return 'Access road closed in selected scenario — no alternate route verified'; if (a === 'park' && p.id === 'deception') return 'Park closed in selected scenario'; return ''; }
function accessAdvisory(p, s) { if (s.accessScenario === 'trail' && p.id === 'mountsi') return 'Partial trail closure — verify accessible paths'; if (s.accessScenario === 'parking' && p.id === 'discovery') return 'Parking lot closed — verify alternate access'; return ''; }
function weatherAdvisory(p, s) { return s.weather === 'clear' ? '' : (p.indoor ? 'Travel conditions: ' : 'Outdoor conditions: ') + scenarioInfo[s.weather][1]; }
function conditionsMarkup(p, s) { return [closure(p, s), accessAdvisory(p, s), weatherAdvisory(p, s)].filter(Boolean).map(x => `<p class="condition-advisory">${photoEscape(x)}</p>`).join(''); }
function totalCost(p) { return p.cost + p.parking }
function single(p, s) { return travel(s.origin, coord(p)) * 2 + p.duration + s.buffer }
function eligible(p, s) { return (s.planner || (($('setting').value === 'any' || ($('setting').value === 'indoor') === p.indoor) && (!s.access || p.access) && (!s.parking || !p.parking) && travel(s.origin, coord(p)) <= reach)) && !closure(p, s) && single(p, s) <= s.limit && metrics([p.id], s).scheduleOK && metrics([p.id], s).minutes <= s.limit && metrics([p.id], s).cost <= s.budget }
const manualStops = new Set();
function plannerPool(s) { return places.filter(p => !p.event && p.cat !== 'food' && eligible(p, s)).sort((a, b) => score(b, s) - score(a, s)); }
function score(p, s) { return (p.indoor && s.shelterPreference && s.weather !== 'clear' ? 80 : 0) + (s.preferDaylight && !p.indoor && daylightFits(p, travel(s.origin, coord(p)), { ...s, daylight: true }) ? 30 : 0) - single(p, s) / 10 - totalCost(p) / 5 }
function diningPreferenceMatch(p) {
    if (p.cat !== 'food' || !diningSelected()) return true;
    if (!p.dining) return selectedCuisines().length === 0;
    return cuisineMatches(p) && p.cost <= +$('mealBudget').value && mealChosen(p.dining.meal);
}
function visible(s) { return places.filter(p => eventSeasonFits(p, s) && eventFilter(p) && activityMatch(p) && diningPreferenceMatch(p) && discoveryMatch(p, s) && categoryMatch(p) && (!s.query || `${p.name} ${p.desc} ${p.details} ${cats[p.cat]} ${p.event?.type || ''}`.toLowerCase().includes(s.query)) && (eligible(p, s) || (s.closed && closure(p, s) && (!s.access || p.access) && (!s.parking || !p.parking) && single(p, s) <= s.limit && totalCost(p) <= s.budget))).sort((a, b) => $('sort').value === 'time' ? single(a, s) - single(b, s) : $('sort').value === 'cost' ? totalCost(a) - totalCost(b) : score(b, s) - score(a, s)) }
function journeyLimit() { const hours = Math.max(.25, Math.min(168, Number($('time').value) || .25)); let limit = Math.round(hours * 60); if (hours >= 48 && hours % 24 === 0) { const [h, m] = ($('start').value || '09:00').split(':').map(Number); limit -= h * 60 + m + 1; } const date = $('departDate').value, ret = $('returnDate').value; if (date && ret) { const delta = (new Date(ret) - new Date(date + 'T' + ($('start').value || '09:00'))) / 60000; if (Number.isFinite(delta) && delta > 0) limit = Math.min(limit, Math.floor(delta)); } return limit }
function dailyWindow(s) {
    const [h, m] = ($('start').value || '09:00').split(':').map(Number);
    return Math.min((s.dailyHours || 10) * 60, 1439 - h * 60 - m);
}
function metrics(ids, s) {
    let prev = s.origin, minutes = 0, activity = 0, food = 0, parking = 0, transport = 0, rest = 0, wait = 0, buffer = 0, driveTotal = 0, legs = [], events = [], nights = 0, dayWork = 0, scheduleOK = true; const nightCost = { camp: 25, hotel: 120, cabin: 85 }[s.stay]; const rate = { drive: .18, walk: 0, cycle: 0, transit: .10, ferry: .30 }[s.transport]; const addTravel = (a, b) => { const t = travel(a, b); transport += Math.round(distance(a, b) * rate); driveTotal += t; return t }; function sleepIfNeeded(next) { if (s.limit < 1440) return; const window = dailyWindow(s); if (next > window) scheduleOK = false; if (dayWork > 0 && dayWork + next > window) { const sleep = 1440 - dayWork; events.push({ type: 'rest', at: minutes, duration: sleep }); minutes += sleep; rest += sleep; nights++; dayWork = 0; } } for (const id of ids) {
        const p = byId(id); if (!p) continue; const drive = travel(prev, coord(p)); if (p.event) { const target = eventStart(p, minutes + drive, s); if (target === null) { scheduleOK = false; break; } const day = plannerDay(target) - 1; const departure = target - drive; if (departure < day * 1440) { scheduleOK = false; break; } if (s.limit >= 1440) { while (plannerDay(minutes) - 1 < day) { const sleep = 1440 - dayWork; events.push({ type: 'rest', at: minutes, duration: sleep }); minutes += sleep; rest += sleep; nights++; dayWork = 0; } if (departure < minutes || target + p.duration + s.buffer > day * 1440 + dailyWindow(s)) { scheduleOK = false; break; } } const delay = departure - minutes; if (delay > 0) { events.push({ type: 'wait', at: minutes, duration: delay }); minutes += delay; wait += delay; dayWork += delay; } } else {
            sleepIfNeeded(drive + p.duration + s.buffer); if (daylightRequired(p, s)) {
                let arrival = minutes + drive, [rise, set] = daylightBounds(p, arrival), delay = Math.max(0, rise - arrival);
                if (arrival + delay + p.duration + 30 > set && s.limit >= 1440 && dayWork > 0) { const sleep = 1440 - dayWork; events.push({ type: 'rest', at: minutes, duration: sleep }); minutes += sleep; rest += sleep; nights++; dayWork = 0; arrival = minutes + drive;[rise, set] = daylightBounds(p, arrival); delay = Math.max(0, rise - arrival); }
                if (!daylightFits(p, arrival + delay, s) || minutes + delay + drive + p.duration + s.buffer > s.limit || (s.limit >= 1440 && dayWork + delay + drive + p.duration + s.buffer > dailyWindow(s))) { scheduleOK = false; break; }
                if (delay) { events.push({ type: 'wait', reason: 'daylight', at: minutes, duration: delay }); minutes += delay; wait += delay; dayWork += delay; }
            }
        } const t = addTravel(prev, coord(p)); if (t) events.push({ type: 'travel', at: minutes, duration: t }); minutes += t; legs.push({ p, drive, arrival: minutes }); events.push({ type: 'visit', p, at: minutes, duration: p.duration }); minutes += p.duration; if (s.buffer) events.push({ type: 'buffer', at: minutes, duration: s.buffer }); minutes += s.buffer; buffer += s.buffer; dayWork += t + p.duration + s.buffer; if (p.cat === 'food') food += p.cost; else activity += p.cost; parking += p.parking; prev = coord(p)
    } const back = ids.length ? travel(prev, s.origin) : 0; if (back) { sleepIfNeeded(back); addTravel(prev, s.origin); events.push({ type: 'travel', at: minutes, duration: back }); minutes += back; } const lodging = nights * nightCost; return { scheduleOK, minutes, cost: activity + food + parking + transport + lodging, legs, back, events, nights, activity, food, parking, transport, lodging, rest, wait, buffer, driveTotal }
}
function fits(ids, s) { const m = metrics(ids, s); return m.scheduleOK && ids.every(id => eligible(byId(id), s)) && m.minutes <= s.limit && m.cost <= s.budget }
function notify(msg) { $('toast').textContent = msg; $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 3500) }
function mealChosen(kind) { return $(kind).checked || !['breakfast', 'lunch', 'dinner'].some(k => $(k).checked); }
function diningSelected() { return category.split(',').includes('food'); }
function categories() { for (const k of Object.keys(activityGroups)) $(k + 'Preferences').hidden = !category.split(',').includes(k); $('eventPreferences').hidden = !category.split(',').includes('event'); $('meal').checked = diningSelected(); $('mealPreferences').hidden = !diningSelected(); $('categories').innerHTML = Object.entries(cats).map(([id, name]) => `<button data-cat="${id}" aria-pressed="${category.split(',').includes(id)}">${name}</button>`).join('') }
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
    "event-edmonds-concert": { "file": "local-edmonds-music.jpeg", "alt": "Edmonds Summer Outdoor Concerts", "credit": "Photo attribution and reuse permission pending" },
    "event-bellevue-lunch": { "file": "local-bellevue-music.jpeg", "alt": "Bellevue Live at Lunch concerts", "credit": "Photo attribution and reuse permission pending" },
    "event-edmonds-artwalk": { "file": "local-artwalk.jpeg", "alt": "Art Walk Edmonds", "credit": "Photo attribution and reuse permission pending" },
    "event-edmonds-summer-market": { "file": "local-market.jpeg", "alt": "Edmonds Summer Market", "credit": "Photo attribution and reuse permission pending" },
    "event-garden-lights": { "file": "local-lights.jpeg", "alt": "Garden d\u2019Lights", "credit": "Photo attribution and reuse permission pending" },
    "event-sand-sculpting": { "file": "local-sand.jpeg", "alt": "Edmonds Sand Sculpting Contest", "credit": "Photo attribution and reuse permission pending" },
    "event-garden-tour": { "file": "local-garden-tour.jpeg", "alt": "Bellevue Botanical Garden tours", "credit": "Photo attribution and reuse permission pending" },
    "event-garden-workshop": { "file": "local-garden-class.jpeg", "alt": "Bellevue Botanical Garden workshops", "credit": "Photo attribution and reuse permission pending" },
    "event-aquasox": { "file": "sport-aquasox.jpeg", "alt": "Everett AquaSox at Funko Field", "credit": "Photo attribution and reuse permission pending" },
    "event-uw-football": { "file": "sport-uw-football.jpeg", "alt": "Husky Stadium football", "credit": "Photo attribution and reuse permission pending" },
    "event-uw-basketball": { "file": "sport-uw-basketball.jpeg", "alt": "Washington Huskies basketball", "credit": "Photo attribution and reuse permission pending" },
    "event-uw-soccer": { "file": "sport-uw-soccer.jpeg", "alt": "Husky Soccer Stadium", "credit": "Photo attribution and reuse permission pending" },
    "event-uw-tennis": { "file": "sport-uw-tennis.jpeg", "alt": "Nordstrom Tennis Center", "credit": "Photo attribution and reuse permission pending" },
    "event-boeing-classic": { "file": "sport-golf.jpeg", "alt": "Boeing Classic golf", "credit": "Photo attribution and reuse permission pending" },
    "event-uw-volleyball": { "file": "sport-uw-volleyball.jpeg", "alt": "Washington Huskies volleyball", "credit": "Photo attribution and reuse permission pending" },
    "event-uw-gymnastics": { "file": "sport-uw-gymnastics.jpeg", "alt": "Washington Huskies gymnastics", "credit": "Photo attribution and reuse permission pending" },

    "creative-pottery": { "file": "creative-pottery.jpeg", "alt": "Paint the Town", "credit": "Photo attribution and reuse permission pending" },
    "creative-candle": { "file": "creative-candle.jpeg", "alt": "Elm Candle Bar", "credit": "Photo attribution and reuse permission pending" },
    "creative-dance": { "file": "creative-dance.jpeg", "alt": "Century Ballroom", "credit": "Photo attribution and reuse permission pending" },
    "creative-clay-night": { "file": "creative-clay-night.jpeg", "alt": "Pottery Northwest", "credit": "Photo attribution and reuse permission pending" },
    "creative-graphite": { "file": "creative-graphite.jpeg", "alt": "Graphite Arts Center", "credit": "Photo attribution and reuse permission pending" },
    "creative-artwalk": { "file": "creative-artwalk.jpeg", "alt": "Cascadia Art Museum", "credit": "Photo attribution and reuse permission pending" },
    "creative-glass": { "file": "creative-glass.jpeg", "alt": "Seattle Glassblowing Studio", "credit": "Photo attribution and reuse permission pending" },
    "creative-jewelry": { "file": "creative-jewelry.jpeg", "alt": "Danaca Design Studio", "credit": "Photo attribution and reuse permission pending" },
    "creative-photo": { "file": "creative-photo.jpeg", "alt": "Photographic Center Northwest", "credit": "Photo attribution and reuse permission pending" },
    "creative-floral": { "file": "creative-floral.jpeg", "alt": "The Works Seattle", "credit": "Photo attribution and reuse permission pending" },
    "creative-cooking": { "file": "creative-cooking.jpeg", "alt": "The Pantry", "credit": "Photo attribution and reuse permission pending" },
    "creative-art": { "file": "schack-art-center.jpeg", "alt": "Schack Art Center", "credit": "Photo attribution and reuse permission pending" },

    "water-greenlake": { "file": "water-greenlake.jpeg", "alt": "Green Lake Boathouse" },
    "water-aguaverde": { "file": "water-aguaverde.jpeg", "alt": "Agua Verde Paddle Club" },
    "water-sands": { "file": "water-sailing.jpeg", "alt": "Sail Sand Point" },
    "water-wooden": { "file": "water-woodenboats.jpeg", "alt": "The Center for Wooden Boats" },
    "water-craft": { "file": "water-rowing.jpeg", "alt": "Green Lake Small Craft Center" },
    "water-westport": { "file": "water-surfing.jpeg", "alt": "Westport Light State Park" },
    "water-lake": { "file": "water-lakeunion.jpeg", "alt": "Lake Union" },

    "rec-bowl": { "file": "rec-bowl.jpeg", "alt": "Lynnwood Bowl & Skate" },
    "rec-arcade": { "file": "rec-arcade.jpeg", "alt": "Dave & Buster’s Lynnwood" },
    "rec-pool": { "file": "rec-pool.jpeg", "alt": "Golden Fleece Billiards" },
    "rec-games": { "file": "rec-games.jpeg", "alt": "Mox Boarding House Bellevue" },
    "rec-movie": { "file": "rec-movie.jpeg", "alt": "AMC Alderwood Mall 16" },
    "rec-courts": { "file": "rec-swimming.jpeg", "alt": "Lynnwood Recreation Center" },
    "rec-park": { "file": "rec-park.jpeg", "alt": "Green Lake Park" },
    "rec-field": { "file": "rec-field.jpeg", "alt": "Marymoor Park" },
    "rec-pickle": { "file": "rec-pickle.jpeg", "alt": "Green Lake Park courts" },
    "rec-escape": { "file": "rec-escape.jpeg", "alt": "FLEE Escape Rooms Redmond" },
    "rec-laser": { "file": "rec-arena.jpeg", "alt": "Arena Sports Mill Creek" },
    "rec-kart": { "file": "rec-kart.jpeg", "alt": "K1 Speed Redmond" },
    "rec-disc": { "file": "rec-discgolf.jpeg", "alt": "Terrace Creek Park" },
    "rec-table": { "file": "rec-tabletennis.jpeg", "alt": "Seattle Pacific Table Tennis Club" },
    "rec-flag": { "file": "rec-flagfootball.jpeg", "alt": "Flag football" },
    "rec-horse": { "file": "rec-horseback.jpeg", "alt": "Brackenhollow Horsemanship Center" },
    "rec-chess": { "file": "rec-chess.jpeg", "alt": "Seattle Chess Club" },

    "rec-ice": { "file": "rec-ice.jpeg", "alt": "Lynnwood Ice Center" },
    "rec-vr": { "file": "rec-vr.jpeg", "alt": "Sandbox VR Kirkland" },
    "rec-badminton": { "file": "rec-badminton.jpeg", "alt": "Bellevue Badminton Club Mukilteo" },
    "rec-mini": { "file": "rec-minigolf.jpeg", "alt": "Flatstick Redmond miniature golf" },
    "rec-dropin": { "file": "rec-courts.jpeg", "alt": "South Bellevue Community Center" },
    "rec-climb": { "file": "rec-climbing.jpeg", "alt": "Edgeworks Bellevue" },


    "sports-cycle": {
        file: "sports-cycle.jpeg",
        alt: "Burke-Gilman Trail"
    },
    "sports-golf": {
        file: "sports-golf.jpeg",
        alt: "Lynnwood Golf Course"
    },
    "event-art": {
        file: "schack-art-center.jpeg",
        alt: "Schack Art Center"
    },
    "event-market": {
        file: "event-market.jpeg",
        alt: "Seattle Center Armory"
    },
    "event-music": {
        file: "event-music.jpeg",
        alt: "Edmonds Center for the Arts"
    },
    "event-season": {
        file: "event-season.jpeg",
        alt: "Seattle Center International Fountain"
    },
    "event-family": {
        file: "event-family.jpeg",
        alt: "Imagine Children's Museum"
    },
    "event-nature": {
        file: "arboretum.jpeg",
        alt: "Washington Park Arboretum"
    },
    "event-class": {
        file: "schack-art-center.jpeg",
        alt: "Schack Art Center"
    },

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

Object.assign(destinationPhotos, { "starbucks-pike": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/FirstStarbucks.jpg/960px-FirstStarbucks.jpg", "source": "https://commons.wikimedia.org/wiki/File:FirstStarbucks.jpg", "credit": "Liz525 · CC BY 3.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/", "alt": "Actual Pike Place Starbucks interior, 2008" }, "ivars-acres": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Seatttle_-_Ivar%27s_Acres_of_Clams_01.jpg/960px-Seatttle_-_Ivar%27s_Acres_of_Clams_01.jpg", "source": "https://commons.wikimedia.org/wiki/File:Seatttle_-_Ivar%27s_Acres_of_Clams_01.jpg", "credit": "Joe Mabel · CC BY-SA 4.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "alt": "Actual Ivar’s Acres of Clams, 2024" }, "pink-door": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Seattle_-_The_Pink_Door_interior.jpg/960px-Seattle_-_The_Pink_Door_interior.jpg", "source": "https://commons.wikimedia.org/wiki/File:Seattle_-_The_Pink_Door_interior.jpg", "credit": "Joe Mabel · CC BY-SA 3.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "alt": "Actual Pink Door dining room, 2008" }, "muse-everett": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/The_Muse_restaurant_in_Everett%2C_WA_02.jpg/960px-The_Muse_restaurant_in_Everett%2C_WA_02.jpg", "source": "https://commons.wikimedia.org/wiki/File:The_Muse_restaurant_in_Everett%2C_WA_02.jpg", "credit": "Joe Mabel · CC BY-SA 4.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "alt": "Actual Muse restaurant, 2026" }, "event-ballard-market": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Seattle_Ballard_Farmers_Market.jpg/960px-Seattle_Ballard_Farmers_Market.jpg", "source": "https://commons.wikimedia.org/wiki/File:Seattle_Ballard_Farmers_Market.jpg", "credit": "HMPinnsvinet · CC BY-SA 3.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "alt": "Actual Ballard Farmers Market, 2010" }, "event-mariners": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/T-Mobile_Park.jpg/960px-T-Mobile_Park.jpg", "source": "https://commons.wikimedia.org/wiki/File:T-Mobile_Park.jpg", "credit": "Ian D'Andrea · CC BY-SA 2.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "alt": "Actual T-Mobile Park, 2021; not the proposed game" }, "event-seahawks": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Lumen_Field_%40_Seattle_%286258750489%29.jpg/960px-Lumen_Field_%40_Seattle_%286258750489%29.jpg", "source": "https://commons.wikimedia.org/wiki/File:Lumen_Field_%40_Seattle_%286258750489%29.jpg", "credit": "Guilhem Vellut · CC BY 2.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "alt": "Actual Lumen Field, 2011; not the proposed game" }, "event-sounders": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Lumen_Field_%40_Seattle_%286258750489%29.jpg/960px-Lumen_Field_%40_Seattle_%286258750489%29.jpg", "source": "https://commons.wikimedia.org/wiki/File:Lumen_Field_%40_Seattle_%286258750489%29.jpg", "credit": "Guilhem Vellut · CC BY 2.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "alt": "Actual Lumen Field, 2011; not the proposed match" }, "event-kraken": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Climate_Pledge_Arena_in_Kraken_configuration_-_view_from_south_end.jpg/960px-Climate_Pledge_Arena_in_Kraken_configuration_-_view_from_south_end.jpg", "source": "https://commons.wikimedia.org/wiki/File:Climate_Pledge_Arena_in_Kraken_configuration_-_view_from_south_end.jpg", "credit": "SounderBruce · CC BY-SA 4.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "alt": "Actual Climate Pledge Arena in Kraken configuration, 2021; not the proposed game" } });

Object.assign(destinationPhotos, { "larsens-bakery": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Seattle_-_Larsen%27s_Bakery_01.jpg/960px-Seattle_-_Larsen%27s_Bakery_01.jpg", "source": "https://commons.wikimedia.org/wiki/File:Seattle_-_Larsen%27s_Bakery_01.jpg", "credit": "Joe Mabel · CC BY-SA 3.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "alt": "Larsen’s Bakery exterior, 2011" }, "little-oddfellows": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/View_of_Little_Oddfellows_caf%C3%A9%2C_Elliott_Bay_Book_Company%2C_Capitol_Hill%2C_Seattle%2C_Washington%2C_USA_-_20150813.jpg/960px-View_of_Little_Oddfellows_caf%C3%A9%2C_Elliott_Bay_Book_Company%2C_Capitol_Hill%2C_Seattle%2C_Washington%2C_USA_-_20150813.jpg", "source": "https://commons.wikimedia.org/wiki/File:View_of_Little_Oddfellows_caf%C3%A9%2C_Elliott_Bay_Book_Company%2C_Capitol_Hill%2C_Seattle%2C_Washington%2C_USA_-_20150813.jpg", "credit": "Jacklee · CC BY-SA 4.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "alt": "Little Oddfellows café interior, 2015" }, "thai-tom": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Thai_Tom_02A.jpg/960px-Thai_Tom_02A.jpg", "source": "https://commons.wikimedia.org/wiki/File:Thai_Tom_02A.jpg", "credit": "Joe Mabel · CC BY-SA 3.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "alt": "Thai Tom interior, 2007" }, "hosoonyi": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Korean_Food_at_Hosoonyi_in_Edmonds%2C_WA.jpg/960px-Korean_Food_at_Hosoonyi_in_Edmonds%2C_WA.jpg", "source": "https://commons.wikimedia.org/wiki/File:Korean_Food_at_Hosoonyi_in_Edmonds%2C_WA.jpg", "credit": "John Herschell · CC BY-SA 2.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "alt": "Food photographed at Hosoonyi, 2008" }, "event-everett-market": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Everett_Farmers%27_Market_on_Wetmore_Avenue%2C_Aug._2026.jpg/960px-Everett_Farmers%27_Market_on_Wetmore_Avenue%2C_Aug._2026.jpg", "source": "https://commons.wikimedia.org/wiki/File:Everett_Farmers%27_Market_on_Wetmore_Avenue%2C_Aug._2026.jpg", "credit": "SounderBruce · CC BY-SA 4.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "alt": "Everett Farmers Market on Wetmore Avenue, August 2026" }, "event-symphony": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Benaroya_Hall%2C_Seattle%2C_Washington%2C_USA.jpg/960px-Benaroya_Hall%2C_Seattle%2C_Washington%2C_USA.jpg", "source": "https://commons.wikimedia.org/wiki/File:Benaroya_Hall%2C_Seattle%2C_Washington%2C_USA.jpg", "credit": "Andrew A Smith · CC BY-SA 3.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "alt": "Benaroya Hall exterior, 2009" }, "event-storm": { "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Climate_Pledge_Arena_View_from_Section_103.jpg/960px-Climate_Pledge_Arena_View_from_Section_103.jpg", "source": "https://commons.wikimedia.org/wiki/File:Climate_Pledge_Arena_View_from_Section_103.jpg", "credit": "Gold Broth · CC BY 4.0 · Display resized or cropped", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "alt": "Chicago Sky versus Seattle Storm, August 16, 2026" } });

destinationPhotos['event-nature'] = { ...destinationPhotos.arboretum };
const photoEscape = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Local prototype photo; obtain permission before public publication.
destinationPhotos['sam-oh-jung'] = { file: 'sam-oh-jung.png', source: 'https://samohjung.com/', credit: 'Sam Oh Jung · Official restaurant website', alt: 'Bulgogi hot pot at Sam Oh Jung' };
function photoMarkup(p) { const f = destinationPhotos[p.id]; if (!f) return ''; const src = f.remote && /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\//.test(f.remote) ? f.remote : f.file && /^[-a-zA-Z0-9_]+\.(jpg|jpeg|png|webp)$/i.test(f.file) ? '../assets/images/polaris/' + f.file : ''; if (!src) return ''; return `<img class="destination-photo" src="${photoEscape(src)}" alt="${photoEscape(f.alt || p.name)}" ${f.remote ? 'referrerpolicy="no-referrer"' : ''} loading="lazy" decoding="async">`; }
function destinationVisual(p) { return landscape(p) + photoMarkup(p); }
// The illustration remains visible if an optional image fails to load.
document.addEventListener('error', e => { if (e.target.matches?.('.destination-photo')) e.target.remove() }, true);
function landscape(p) { const palette = { outdoor: ['#b5c9b3', '#466b60', '#244d49'], scenic: ['#c6d8df', '#648b91', '#365a68'], coast: ['#c4d7d6', '#638d91', '#325c68'], wildlife: ['#c4d3b5', '#708d73', '#365b55'], camp: ['#d9c5a2', '#718675', '#344d46'], city: ['#d8c9b6', '#9b897a', '#536571'], food: ['#e0c5a6', '#a77e61', '#665344'], event: ['#e4d6b7', '#8d9c8a', '#435c60'], sports: ['#c4d7c1', '#63856a', '#365b49'] }[p.cat] || ['#c6d8df', '#648b91', '#365a68']; const [sky, mid, fg] = palette; const urban = ['city', 'food', 'event'].includes(p.cat); return `<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="140" fill="${sky}"/><circle cx="250" cy="34" r="22" fill="#f5e5bb"/>${urban ? `<g fill="${mid}">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 44}" y="${35 + (i * 17) % 50}" width="38" height="110"/>`).join('')}</g><g fill="${fg}"><path d="M0 102L38 75 72 102 105 64 143 102 190 72 230 102 280 65 320 100V140H0Z"/></g>` : `<path d="M0 96L70 24 125 78 185 12 270 88 320 52V140H0Z" fill="${mid}"/><path d="M0 114Q70 76 135 107T320 85V140H0Z" fill="${fg}"/>${['coast', 'scenic', 'wildlife'].includes(p.cat) ? '<path d="M0 118Q80 106 160 119T320 112V140H0Z" fill="#a4b9c5"/>' : Array.from({ length: 9 }, (_, i) => `<path d="M${i * 41} 122l12 -40 12 40Z" fill="#183e38"/>`).join('')}`}</svg>`; }
function reachSummary(s) { const base = places.filter(p => !closure(p, s) && single(p, s) <= s.limit && totalCost(p) <= s.budget); $('reachStats').innerHTML = [15, 30, 60, 120].map(n => `<div><strong>${base.filter(p => travel(s.origin, coord(p)) <= n).length}</strong><span>within ${n} min</span></div>`).join(''); }
// Upcoming suggestions are separate from eligible journey stops.
function upcomingEvents(list, s) {
    if (!category.split(',').some(c => ['all', 'event', 'spectator'].includes(c))) return [];
    const ids = new Set(list.map(p => p.id));
    const [h, m] = ($('start').value || '09:00').split(':').map(Number);
    return places.filter(p => p.event && !ids.has(p.id) && eventFilter(p) && activityMatch(p) && categoryMatch(p) && discoveryMatch(p, s) && !closure(p, s) && totalCost(p) <= s.budget && (!s.access || p.access) && (!s.parking || !p.parking) && ($('setting').value === 'any' || ($('setting').value === 'indoor') === p.indoor) && (!s.query || `${p.name} ${p.desc} ${p.details} ${p.event.type}`.toLowerCase().includes(s.query))).map(p => {
        for (let day = 0; day <= 14; day++) { const date = eventDate(day); if (!eventInSeason(p, date) || !p.event.days.includes(date.getDay()) || (day === 0 && p.event.start < h * 60 + m + travel(s.origin, coord(p)))) continue; return { p, date, day }; } return null;
    }).filter(Boolean).sort((a, b) => a.day - b.day || a.p.event.start - b.p.event.start);
}
function appendUpcoming(list, s) {
    const upcoming = upcomingEvents(list, s); if (!upcoming.length) return;
    $('count').textContent = `${list.length} matching experiences · ${upcoming.length} upcoming events`;
    if (!list.length) $('results').innerHTML = '<div class="empty">No events fit your current journey, but upcoming events are listed below.</div>';
    const section = document.createElement('section'); section.style.gridColumn = '1 / -1';
    section.innerHTML = `<h2>Coming up soon</h2><p>Within 14 days of your departure date (today if blank). Simulated occurrences, not confirmed schedules. Choose an event date to update your journey and search again.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px">` + upcoming.map(({ p, date }) => { const t = p.event.start; const time = `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, '0')} ${t < 720 ? 'AM' : 'PM'}`; const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; return `<article class="place"><div class="place-art" data-kind="${p.cat}">${destinationVisual(p)}<span>${cats[p.cat].toUpperCase()} <span class="art-label">· ILLUSTRATION</span></span></div><div class="place-body"><h3>${photoEscape(p.name)}</h3><p>${photoEscape(p.event.type)} · ${photoEscape(p.event.area)}</p><p>${photoEscape(date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }))} · ${time}</p><div class="chips"><span>${money(totalCost(p))} est.</span><span>${fmt(p.duration)} event</span><span>${fmt(travel(s.origin, coord(p)))} one way</span></div><p>Simulated occurrence</p><div class="actions"><button data-action="plan-date" data-id="${p.id}" data-date="${iso}">Plan for this date</button></div></div></article>` }).join('') + '</div>';
    $('results').append(section);
}
function renderResults(list, s) { $('count').textContent = `${list.length} matching experience${list.length === 1 ? '' : 's'}`; $('results').innerHTML = list.length ? list.map(p => `<article class="place ${selected === p.id ? 'selected' : ''}" id="place-${p.id}"><div class="place-art" data-kind="${p.cat}">${destinationVisual(p)}<span>${cats[p.cat].toUpperCase()} <span class="art-label">· ILLUSTRATION</span></span></div><div class="place-body"><h3>${p.name}</h3><p>${p.desc}</p>${p.event ? eventInfo(p, s) : ''}${conditionsMarkup(p, s)}${comfortStop(p, s, comfortArrival(p, s), false)}${p.dining ? `<p>${photoEscape(diningText(p))}</p>` : ''}<div class="chips"><span>${fmt(travel(s.origin, coord(p)))} one way</span><span>${miles(s.origin, coord(p)).toFixed(1)} mi straight-line</span><span>${effort(p)}</span><span>${fmt(p.event ? metrics([p.id], s).minutes : single(p, s))} round trip</span><span>${money(totalCost(p))} est.</span><span>${p.access ? 'Step-free access' : 'Access varies'}</span><span>${p.parking ? 'Parking ' + money(p.parking) : 'Free parking'}</span></div><div class="actions"><button data-action="detail" data-id="${p.id}">Details</button><button data-action="add" data-id="${p.id}" ${closure(p, s) || plan.includes(p.id) ? 'disabled' : ''}>${plan.includes(p.id) ? 'Added' : '＋ Add to plan'}</button></div></div></article>`).join('') : '<div class="empty">No experiences fit your current journey. Check upcoming suggestions below, if available, or try another departure date, more time, a higher budget or fewer filters.</div>' }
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
function appendReasons(p, s) { const trial = [...plan, p.id], m = metrics(trial, s), reasons = []; if (!m.scheduleOK && s.daylight && trial.some(id => daylightRequired(byId(id), s))) reasons.push('Schedule: daylight, event time or daily hours do not fit'); else if (!m.scheduleOK) reasons.push(trial.some(id => byId(id).event) ? 'Schedule: fixed event time or daily hours do not fit' : 'Daily hours: a travel or visit block exceeds the exploration window'); if (m.minutes > s.limit) reasons.push(`Time: ${fmt(m.minutes - s.limit)} over`); if (m.cost > s.budget) reasons.push(`Budget: $${m.cost - s.budget} over`); if (!trial.every(id => eligible(byId(id), s))) reasons.push('Preferences: stop not eligible'); return reasons; }
function mealSwapMarkup(p, arrival, s) { const slot = mealSlot({ p, arrival }), i = plan.indexOf(p.id); if (!slot) return ''; const options = mealCandidates(s, p.dining.meal).filter(q => !plan.includes(q.id)).map(q => { const trial = plan.map((id, k) => k === i ? q.id : id), m = metrics(trial, s); return { q, trial, m }; }).filter(({ q, trial, m }) => fits(trial, s) && mealSlot(m.legs.find(l => l.p.id === q.id)) === slot && m.legs.filter(l => l.p.dining).every(l => mealSlot(l))).sort((a, b) => diningRank(b.q, b.m.minutes) - diningRank(a.q, a.m.minutes)).slice(0, 3); return options.length ? `<details class="meal-swap"><summary>Meal alternatives</summary>${options.map(({ q }) => `<p>${photoEscape(q.name)} · ${photoEscape(diningText(q))}<br><button data-meal-from="${p.id}" data-meal-to="${q.id}">Replace meal</button></p>`).join('')}</details>` : ''; }
function renderPlan(s) {
    const escape = photoEscape;
    $('simpleJourneySummary').innerHTML = `<p class="eyebrow">EXPLORE PREFERENCES</p><strong>${escape(s.origin[2])} · ${fmt(s.limit)} · ${money(s.budget)}</strong><p class="muted">${escape(category.split(',').map(id => cats[id]).join(', '))} · ${plan.length} selected ${plan.length === 1 ? 'place' : 'places'}${diningSelected() && selectedCuisines().length ? ' · ' + escape(selectedCuisines().join(', ')) + ' dining' : ''}</p>`;
    s = { ...s, planner: true };
    const m = metrics(plan, s); $('summary').innerHTML = `<div><strong>${fmt(m.minutes)}</strong><span>Total time</span></div><div><strong>${money(m.cost)}</strong><span>Estimated cost</span></div><div><strong>${fmt(Math.max(0, s.limit - m.minutes))}</strong><span>Time remaining</span></div>`; const segments = [['Travel', m.driveTotal, '#668b9b'], ['Experiences', m.legs.reduce((a, l) => a + l.p.duration, 0), '#3f6557'], ['Buffer', m.buffer, '#c5a878'], ['Waiting time', m.wait, '#a58d68'], ['Overnight rest', m.rest, '#85839e'], ['Unallocated', Math.max(0, s.limit - m.minutes), '#b7bdb7']]; $('journeyBreakdown').innerHTML = `<div class="journey-box"><p class="eyebrow">TIME ALLOCATION</p><div class="journey-bar" aria-hidden="true">${segments.filter(x => x[1]).map(([n, v, c]) => `<span style="flex:${v};background:${c}"></span>`).join('')}</div><div class="journey-legend">${segments.map(([n, v, c]) => `<span><i style="background:${c}"></i>${n} · ${fmt(v)}</span>`).join('')}</div></div><div class="journey-box"><p class="eyebrow">BUDGET BREAKDOWN · PER PERSON</p><div class="journey-costs">${[['Activities', m.activity], ['Dining', m.food], ['Parking', m.parking], ['Transport', m.transport], ['Lodging', m.lodging], ['Budget remaining', Math.max(0, s.budget - m.cost)]].map(([n, v]) => `<div><span>${n}</span><strong>${money(v)}</strong></div>`).join('')}</div></div>`;
    const mode = { drive: 'drive', walk: 'walk', cycle: 'cycle', transit: 'transit journey', ferry: 'ferry + ground journey' }[s.transport] || 'travel';
    const icons = { depart: '↗', travel: '→', visit: '✦', buffer: '◷', rest: '☾', wait: '◷', return: '⚑' };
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
            return stop('visit', time, `<article class="planner-visit">${art(p)}<div class="planner-visit-body"><p class="eyebrow">${escape(p.dining ? mealNames[p.dining.meal] : cats[p.cat])}</p><h3>${escape(p.name)}</h3><p>${escape(p.desc)}</p>${conditionsMarkup(p, s)}${comfortStop(p, s, e.at, true, 'scheduled')}${p.event ? `<p class="event-fixed">Fixed event time · ${p.cost ? 'Estimated admission ' + money(p.cost) : 'Estimated free admission'} · Simulated occurrence</p>` : ''}${p.dining ? `<p>${escape(diningText(p))}</p>${mealSlot({ p, arrival: e.at }) ? '' : '<p class="notice">Outside preferred meal hours. Reorder or regenerate.</p>'}${mealSwapMarkup(p, e.at, s)}` : ''}<div class="chips"><span>${fmt(p.duration)}</span><span>Admission / meal ${money(p.cost)}</span><span>Parking ${money(p.parking)} estimated</span><span>Parking availability unknown</span></div><div class="reorder"><button data-move="${p.id}" data-dir="-1" ${index === 0 ? 'disabled' : ''}>↑ Earlier</button><button data-move="${p.id}" data-dir="1" ${index === plan.length - 1 ? 'disabled' : ''}>↓ Later</button><button data-remove="${p.id}">Remove</button></div></div></article>`);
        }
        return stop(e.type, time, `<p><strong>${e.type === 'rest' ? 'Overnight rest · ' + escape(s.stay) : e.type === 'wait' ? (e.reason === 'daylight' ? 'Wait for daylight' : 'Time before scheduled event') : 'Flexible buffer'}</strong></p><p class="muted">${e.type === 'rest' ? 'Conceptual rest period; no accommodation booked.' : e.type === 'wait' ? (e.reason === 'daylight' ? 'Reserved time before estimated sunrise.' : 'Reserved time until the fixed event begins.') : 'Time to unwind or accommodate small delays.'}</p>`);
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
    renderDaylight(s); $('plannerBudget').value = $('budget').value;
    $('plannerView').hidden = !plan.length;
    $('timeline').classList.toggle('planner-compact', $('plannerDensity').value === 'compact');
    const remaining = Math.max(0, s.limit - m.minutes), cash = Math.max(0, s.budget - m.cost);
    const unused = plannerPool(s).filter(p => !plan.includes(p.id));
    const checks = unused.map(p => ({ p, reasons: appendReasons(p, s) }));
    const possible = checks.filter(x => !x.reasons.length);
    const blocked = checks.filter(x => x.reasons.length);
    const countReason = key => blocked.filter(x => x.reasons.some(r => r.startsWith(key))).length;
    const reasons = [['Time', 'exceed the time window'], ['Budget', 'exceed the budget'], ['Preferences', 'do not meet current preferences'], ['Daily hours', 'exceed the daily exploration window'], ['Schedule', 'do not fit scheduling constraints']].map(([key, label]) => { const n = countReason(key); return n ? `${n} ${n === 1 ? 'option would' : 'options would'} ${label}.` : ''; }).filter(Boolean);
    const suggestions = possible.length ? ` ${possible.length} matching ${possible.length === 1 ? 'stop can' : 'stops can'} still be appended. Try Flexible Alternatives below or add a stop in Discovery.` : unused.length ? ' No remaining matching stop fits when appended to the current journey. Try replacing a stop, increasing the relevant limit, or keeping the free time.' : ' No unused eligible destinations fit the current journey limits. Adjust your time or budget, or keep the free time.';
    $('plannerFeedback').hidden = !plan.length;
    $('plannerFeedback').innerHTML = `<p class="eyebrow">PLANNING INSIGHT</p><strong>${fmt(remaining)} available · $${cash} budget remaining</strong><p class="muted">${escape(reasons.join(' ') + suggestions)}</p><p class="muted">${!$('meal').checked ? 'Automatic generation excludes dining unless requested. ' : ''}These checks test appending a stop, not every possible ordering. Unused time is optional.</p>${$('meal').checked ? `<p class="muted">${m.legs.filter(l => l.p.dining && mealSlot(l)).length} requested meal stops scheduled within meal hours. Other meals may not fit the route, daily hours, cuisine or budget. Review meal timing in the itinerary; opening hours are not verified.</p>` : ''}`;
    $('export').disabled = !plan.length;
    $('optimize').disabled = plan.length < 2;
    $('savePlan').disabled = $('clearPlan').disabled = !plan.length;
    $('plannerOvernight').hidden = s.limit < 1440; $('dailyWindowHint').textContent = `Daily window: ${plannerTime(0)} – ${plannerTime(dailyWindow(s))}${dailyWindow(s) < s.dailyHours * 60 ? ' (limited to 11:59 PM)' : ''}. Includes travel, visits and buffers. Each new day starts at your selected start time.`;
    const alt = visible(s).filter(p => !plan.includes(p.id) && fits([p.id], s)).sort((a, b) => appendReasons(a, s).length - appendReasons(b, s).length).slice(0, 3);
    $('journeyAlternative').innerHTML = `<div class="journey-box"><p class="eyebrow">FLEXIBLE ALTERNATIVES</p><h3>A different direction?</h3><p class="muted">Standalone round-trip estimates. Adding or replacing a stop recalculates your whole journey.</p>${alt.map(p => { const reasons = appendReasons(p, s); const replacements = plan.map((id, i) => ({ id, ok: fits(plan.map((x, k) => k === i ? p.id : x), s) })); return `<div class="mini-row planner-alternative">${art(p)}<div class="planner-alt-copy"><strong>${escape(p.name)}</strong><p>${escape(cats[p.cat])}</p><p>${fmt(metrics([p.id], s).minutes)} · ${money(metrics([p.id], s).cost)} estimated</p>${reasons.length ? `<p class="planner-alt-reason">Cannot add: ${escape(reasons.join(' · '))}</p>` : ''}</div><div class="planner-alt-actions"><button data-alt-add="${p.id}" ${reasons.length ? 'disabled' : ''}>Add to journey</button><details class="planner-alt-more"><summary>More options</summary>${plan.length ? `<label for="replace-${p.id}">Replace a stop</label><select id="replace-${p.id}" data-alt-replace="${p.id}"><option value="">Choose stop</option>${replacements.map(({ id, ok }) => `<option value="${id}" ${ok ? '' : 'disabled'}>${escape(byId(id).name)}${ok ? '' : ' (does not fit)'}</option>`).join('')}</select><button data-alt-swap="${p.id}" ${replacements.some(x => x.ok) ? '' : 'disabled'}>Replace stop</button>` : ''}<button data-alt="${p.id}">Start new journey</button></details></div></div>`; }).join('') || '<p>No additional options fit.</p>'}</div>`;
}
let discoverySearched = false;
function discoveryVisibility(show, edited = false) {
    discoverySearched = show;
    $('discoveryMatches').hidden = !show;
    $('discoveryEmpty').hidden = show;
    $('discoveryPrompt').textContent = edited ? 'Your preferences have changed. Select Search experiences to see updated matches.' : 'Choose your preferences, then select Search experiences to find places that fit your day.';
}
function searchDiscovery() {
    if (!$('time').checkValidity()) { $('time').reportValidity(); return; }
    discoveryVisibility(true); render();
    $('count').tabIndex = -1; $('count').focus({ preventScroll: true });
    $('discoveryMatches').scrollIntoView({ block: 'nearest' });
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
}
$('discoverySearch').onclick = searchDiscovery;
$('departDate').addEventListener('input', () => { if ($('returnDate').value && $('returnDate').value <= $('departDate').value) $('returnDate').value = ''; render(); });
$('query').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); searchDiscovery(); } });
// Shared journey preferences still update the planner; Discovery results are revealed only on search.
document.querySelector('#discoveryWorkspace .filters').addEventListener('input', () => discoveryVisibility(false, true), true);
document.querySelector('#discoveryWorkspace .filters').addEventListener('click', e => { if (e.target.closest('[data-cat],[data-reach]')) discoveryVisibility(false, true); }, true);
function render() { const s = state(); $('timeValue').textContent = fmt(s.limit); const preset = [...$('durationPreset').options].find(o => o.value !== 'custom' && +o.value === +$('time').value); $('durationPreset').value = preset ? preset.value : 'custom'; const before = plan.length; while (plan.length && !fits(plan, s)) { const invalid = plan.findIndex(id => !eligible(byId(id), s)); if (invalid >= 0) plan.splice(invalid, 1); else plan.pop() } if (before !== plan.length) notify('Itinerary adjusted to fit your new preferences.'); for (const id of manualStops) if (!plan.includes(id)) manualStops.delete(id); const list = visible(s); if (!list.some(p => p.id === selected)) selected = null; if (discoverySearched) { renderResults(list, s); appendUpcoming(list, s); reachSummary(s); } else { $('results').replaceChildren(); $('count').textContent = ''; } renderMap(discoverySearched ? list : [], s); renderPlan(s); $('alerts').textContent = scenarioInfo[s.weather][1] + ' Weather is advisory; access closures are separate prototype scenarios.' }
function add(id) { const s = state(); if (plan.includes(id)) return; if (!fits([...plan, id], s)) { notify('This stop would exceed your time, budget or preferences.'); return } plan.push(id); manualStops.add(id); render(); notify('Added to itinerary.'); }
function detail(id) { const p = byId(id), s = state(); if (!p) return; selected = id; render(); $('detailTitle').textContent = p.name; $('detailBody').innerHTML = `<p>${p.desc}</p>${p.event ? eventInfo(p, s) : ''}${conditionsMarkup(p, s)}${comfortStop(p, s, comfortArrival(p, s), true)}${p.dining ? `<p>${photoEscape(diningText(p))}</p>` : ''}<dl class="detail-list"><div><dt>Visit duration</dt><dd>${fmt(p.duration)}</dd></div><div><dt>Round trip estimate</dt><dd>${fmt(p.event ? metrics([p.id], s).minutes : single(p, s))}</dd></div><div><dt>Activity cost</dt><dd>${money(p.cost)}</dd></div><div><dt>Parking estimate</dt><dd>${money(p.parking)} · ${p.parking ? 'paid / availability unknown' : 'free / availability unknown'}</dd></div><div><dt>Access</dt><dd>${p.access ? 'Selected step-free routes' : 'Uneven terrain or access unknown'}</dd></div><div><dt>Weather</dt><dd>${p.indoor ? 'Indoor / sheltered option' : 'Outdoor exposure'}</dd></div></dl><p>${p.details}</p><button class="primary" id="detailAdd" ${plan.includes(id) || !eligible(p, s) ? 'disabled' : ''}>${plan.includes(id) ? 'Already added' : 'Add to itinerary'}</button>`; enhanceProfile(p, s); $('detailBody').insertAdjacentHTML('beforeend', '<p class="destination-disclaimer muted"><em>Destination information, costs, travel times and environmental conditions are provided for prototype exploration. Verify current information before visiting.</em></p>'); if (!$('details').open) $('details').showModal(); $('detailAdd').onclick = () => { add(id); $('details').close() } }
function generationFeedback(message) {
    const host = $('plannerFeedback');
    host.hidden = false;
    const note = document.createElement('p');
    note.className = 'notice';
    note.textContent = message;
    host.prepend(note);
    notify(message);
}
function generate() {
    const s = state();
    const chosen = plan.filter(id => manualStops.has(id));
    if (!chosen.length) { recommendJourney(); return; }
    if (!fits(chosen, s)) { generationFeedback('Your selected places exceed the available time or budget. Adjust preferences in Explore.'); return; }
    plan = chosen;
    render(); generationFeedback(`Created ${plan.length}-stop itinerary from your selected places.`);
}
function recommendJourney() {
    const s = state(), dining = diningSelected();
    const pool = visible(s).filter(p => eligible(p, s) && (p.cat !== 'food' || (dining && diningPreferenceMatch(p))));
    const meals = pool.filter(p => p.dining).sort((a, b) => score(b, s) - score(a, s));
    let next = [];
    if (dining) { const first = meals.find(p => fits([p.id], s)); if (first) next.push(first.id); }
    for (const p of pool) {
        if (next.length >= Math.min(16, Math.max(4, Math.ceil(s.limit / 720) * 5))) break;
        if (next.includes(p.id) || (p.cat === 'food' && next.some(id => byId(id).cat === 'food'))) continue;
        // Try each insertion position, including before a scheduled event.
        const trials = Array.from({ length: next.length + 1 }, (_, i) => [...next.slice(0, i), p.id, ...next.slice(i)]).filter(ids => fits(ids, s));
        trials.sort((a, b) => metrics(a, s).minutes - metrics(b, s).minutes);
        if (trials.length) next = trials[0];
    }
    if (!next.length) { generationFeedback('No matching journey fits your current Explore preferences and schedule.' + (plan.length ? ' Your previous itinerary is unchanged.' : '') + ' Try a longer trip, another experience type or a different departure date or time. Events may be outside their modeled season.'); return; }
    plan = next; manualStops.clear(); render();
    generationFeedback(`Created ${plan.length}-stop recommended journey.` + (dining && !next.some(id => byId(id).cat === 'food') ? ' No requested dining stop fits your preferences.' : ''));
}
function runGeneration(action) {
    try { action(); } catch (error) { console.error('Polaris itinerary generation:', error); generationFeedback('Polaris could not finish displaying your itinerary. Check the developer console for details.'); }
}
$('recommendJourney').onclick = () => runGeneration(recommendJourney);
$('categories').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; const id = b.dataset.cat; const choices = category === 'all' ? [] : category.split(','); category = id === 'all' ? 'all' : (choices.includes(id) ? choices.filter(x => x !== id) : [...choices, id]).join(',') || 'all'; categories(); render(); $('categories').querySelector(`[data-cat="${id}"]`).focus() });
$('results').addEventListener('click', e => { const b = e.target.closest('[data-action]'); if (!b) return; const { id, action } = b.dataset; if (action === 'detail') detail(id); if (action === 'add') add(id); if (action === 'plan-date') { const p = byId(id); if (!p?.event || !b.dataset.date) return; const s = state(); const depart = Math.max(0, p.event.start - Math.ceil(travel(s.origin, coord(p))) - 15); $('departDate').value = b.dataset.date; $('returnDate').value = ''; $('start').value = `${String(Math.floor(depart / 60)).padStart(2, '0')}:${String(depart % 60).padStart(2, '0')}`; searchDiscovery(); notify('Departure date and time updated. Review your journey duration and matching events.'); } });
$('map').addEventListener('click', e => { const pin = e.target.closest('[data-pin]'); if (pin) detail(pin.dataset.pin) }); $('map').addEventListener('keydown', e => { const pin = e.target.closest('[data-pin]'); if (pin && ['Enter', ' '].includes(e.key)) { e.preventDefault(); detail(pin.dataset.pin) } });
$('closeDetails').onclick = () => $('details').close(); $('details').addEventListener('close', () => { if (selected) $('results').querySelector(`[data-action="detail"][data-id="${selected}"]`)?.focus() });
for (const id of ['origin', 'time', 'budget', 'weather', 'query', 'access', 'parking', 'closed', 'sort', 'start', 'pace', 'setting', 'layerRange', 'layerRoute', 'layerLabels', 'compact', 'difficulty', 'discoverySeason', 'distanceLimit', 'parkingLimit', 'departDate', 'returnDate', 'transport', 'stay', 'dailyHours', 'meal', 'breakfast', 'lunch', 'dinner', 'mealSort', 'mealBudget', 'mealCuisine', 'eventType', 'eventFamily', 'eventNoReg', 'daylightAware', 'accessScenario', 'shelterPreference']) $(id).addEventListener('input', () => render());
for (const k of Object.keys(activityGroups)) $(k + 'Preferences').addEventListener('change', () => { discoveryVisibility(false, true); render(); });
$('cuisinePreferences').addEventListener('input', () => { $('mealCuisine').value = $('cuisinePreferences').querySelector('input:checked')?.value || 'any'; discoveryVisibility(false, true); render(); });
$('mealCuisine').addEventListener('change', () => { const value = $('mealCuisine').value; $('cuisinePreferences').querySelectorAll('input').forEach(x => x.checked = x.value === value); render(); });
$('eventPreferences').addEventListener('change', () => { discoveryVisibility(false, true); render(); });
$('reset').onclick = () => { $('cuisinePreferences').querySelectorAll('input').forEach(x => x.checked = false); for (const k of Object.keys(activityGroups)) $(k + 'Preferences').querySelectorAll('input').forEach(x => x.checked = false); $('eventPreferences').querySelectorAll('input').forEach(x => x.checked = false); discoveryVisibility(false); for (const [id, v] of Object.entries({ origin: 'seattle', time: '4', budget: '60', weather: 'clear', accessScenario: 'none', query: '', sort: 'recommended', pace: 'balanced', start: '09:00', departDate: '', returnDate: '', transport: 'drive', stay: 'camp', dailyHours: '10', mealSort: 'rated', mealBudget: '999', mealCuisine: 'any', eventType: 'any', setting: 'any', difficulty: 'any', discoverySeason: 'any', distanceLimit: '999', parkingLimit: '999' })) $(id).value = v; for (const id of ['access', 'parking', 'closed', 'meal', 'eventFamily', 'eventNoReg']) $(id).checked = false; $('daylightAware').checked = false; $('shelterPreference').checked = false; $('accessScenario').value = 'none'; $('closed').checked = true; for (const id of ['breakfast', 'lunch', 'dinner']) $(id).checked = true; category = 'all'; reach = 999; syncReach(); zoom = 1; for (const id of ['layerRange', 'layerRoute', 'layerLabels']) $(id).checked = true; $('compact').checked = false; categories(); render(); notify('Preferences reset.') };
$('zoomIn').onclick = () => { zoom = Math.min(2.5, zoom + .25); render() }; $('zoomOut').onclick = () => { zoom = Math.max(1, zoom - .25); render() }; $('mapReset').onclick = () => { zoom = 1; render() }; $('generate').onclick = () => runGeneration(generate); $('clearPlan').onclick = () => { plan = []; manualStops.clear(); render() }; $('timeline').addEventListener('click', e => { const b = e.target.closest('[data-remove]'); if (b) { manualStops.delete(b.dataset.remove); plan = plan.filter(id => id !== b.dataset.remove); render() } });
$('export').onclick = () => { const s = state(), m = metrics(plan, s); const lines = ['POLARIS — DEMONSTRATION ITINERARY', 'Not live or validated for travel. Verify official sources.', `Start: ${s.origin[2]} ${clock(0)}`, ...m.legs.map(({ p, arrival, drive }) => `${clock(arrival)} | ${p.name} | ${fmt(p.duration)} visit | ${fmt(drive)} travel | ${money(totalCost(p))}`), `Return: ${clock(m.minutes)}`, `Total: ${fmt(m.minutes)} / ${money(m.cost)}`]; const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'polaris-itinerary.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000) };
function theme(dark) { document.body.classList.toggle('dark', dark); $('theme').setAttribute('aria-pressed', String(dark)); $('theme').textContent = dark ? '☀ Light mode' : '◐ Dark mode'; write('polaris-dark', dark) } $('theme').onclick = () => theme(!document.body.classList.contains('dark')); theme(read('polaris-dark', false)); categories();
// Additional studios: local collections, scenario exploration.
const opts = places.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
for (const id of ['compareA', 'compareB']) $(id).innerHTML = opts; $('compareB').value = 'pike';
let storedPlans = [];

const seasonal = { Spring: ['Garden walks', 'Waterfall viewpoints', 'Indoor culture'], Summer: ['Waterfront strolls', 'Camping inspiration', 'Scenic day trips'], Autumn: ['Fall foliage', 'Market visits', 'Forest walks'], Winter: ['Museum visits', 'Indoor marine exhibits', 'Neighborhood dining'] };
function renderSeason() { $('seasonCards').innerHTML = seasonal[$('season').value].map((x, i) => `<article><p class="eyebrow">0${i + 1} / INSPIRATION</p><h3>${x}</h3><p>Consider this activity when planning your seasonal outing.</p></article>`).join(''); }
function renderExtras() {
    const s = state(), [title, desc] = scenarioInfo[s.weather]; $('conditionTitle').textContent = title; $('conditionText').textContent = desc; $('scenarios').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.weather === s.weather))); $('conditionStats').innerHTML = `<div><strong>${places.filter(p => eligible(p, s)).length}</strong><span>Eligible destinations</span></div><div><strong>${places.filter(p => closure(p, s)).length}</strong><span>Access closures</span></div><div><strong>${places.filter(p => p.indoor && eligible(p, s)).length}</strong><span>Sheltered options</span></div>`; $('alternatives').innerHTML = places.filter(p => eligible(p, s) && (s.weather === 'clear' || p.indoor)).sort((a, b) => score(b, s) - score(a, s)).slice(0, 3).map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${fmt(single(p, s))} · ${money(totalCost(p))}</p></div><button data-open="${p.id}">Details</button></div>`).join('') || '<p>No alternatives fit current preferences.</p>';
    renderPossibilities();
    const a = byId($('compareA').value), b = byId($('compareB').value); const fields = [['Category', p => cats[p.cat]], ['Visit duration', p => fmt(p.duration)], ['Round trip', p => fmt(single(p, s))], ['Total sample cost', p => money(totalCost(p))], ['Parking', p => money(p.parking)], ['Accessibility', p => p.access ? 'Step-free access' : 'Access varies'], ['Conditions', p => closure(p, s) || 'No access restriction in scenario'], ['Current fit', p => eligible(p, s) ? 'Fits preferences' : 'Does not fit']]; $('comparison').innerHTML = `<table><thead><tr><th scope="col">Compare</th><th scope="col">${a.name}</th><th scope="col">${b.name}</th></tr></thead><tbody>${fields.map(([n, f]) => `<tr><th scope="row">${n}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`).join('')}</tbody></table>`; $('results').classList.toggle('compact', $('compact').checked); if (!$('layerLabels').checked) { $('map').querySelectorAll('text').forEach(t => { if (['OLYMPIC', 'PENINSULA', 'PUGET SOUND', 'CASCADES'].includes(t.textContent)) t.style.display = 'none' }) }
}
const originalRender = render; render = function () { originalRender(); renderExtras() };
$('scenarios').onclick = e => { const b = e.target.closest('[data-weather]'); if (b) { $('weather').value = b.dataset.weather; render() } };
$('season').onchange = renderSeason; $('compareA').onchange = renderExtras; $('compareB').onchange = renderExtras;
$('alternatives').onclick = e => { const b = e.target.closest('button'); if (b?.dataset.open) detail(b.dataset.open); };
$('timeline').addEventListener('click', e => { const b = e.target.closest('[data-move]'); if (!b) return; const i = plan.indexOf(b.dataset.move), j = i + Number(b.dataset.dir); if (j < 0 || j >= plan.length) return; const next = [...plan];[next[i], next[j]] = [next[j], next[i]]; if (fits(next, state())) { plan = next; render() } else notify('That order exceeds your constraints.') });
$('optimize').onclick = () => { if (plan.length < 2) { notify('Add at least two stops first.'); return } const s = state(); let best = [...plan], bestTime = metrics(best, s).minutes; function visit(prefix, left) { if (!left.length) { const t = metrics(prefix, s).minutes; if (t < bestTime && fits(prefix, s)) { best = prefix; bestTime = t } return } for (const id of left) visit([...prefix, id], left.filter(x => x !== id)) } if (plan.length <= 7) visit([], plan); else { let left = [...plan], order = [], prev = s.origin; while (left.length) { left.sort((a, b) => travel(prev, coord(byId(a))) - travel(prev, coord(byId(b)))); const id = left.shift(); order.push(id); prev = coord(byId(id)) } if (fits(order, s) && metrics(order, s).minutes < bestTime) best = order } plan = best; render(); notify('Stop order reviewed using sample travel estimates.') };
let possibilitySerial = 0;
function capturePossibility() {
    const s = state(), m = metrics(plan, s), controls = [...document.querySelectorAll('#explore input[id], #explore select[id], #planner input[id], #planner select[id], #weather, #accessScenario, #closed')].filter(e => !['comfortUnit'].includes(e.id));
    const days = {}; for (const l of m.legs) { const day = plannerDay(l.arrival); (days[day] ??= { date: plannerDayDate(day), stops: [] }).stops.push(clock(l.arrival) + ' — ' + l.p.name); }
    const temps = m.legs.map(l => visitComfort(l.p, s, l.arrival));
    return { number: ++possibilitySerial, ids: [...plan], reach, category, settings: Object.fromEntries(controls.filter(e => e.type !== 'checkbox').map(e => [e.id, e.value])), flags: Object.fromEntries(controls.filter(e => e.type === 'checkbox').map(e => [e.id, e.checked])), origin: s.origin[2], date: $('departDate').value, weather: scenarioInfo[s.weather][0], minutes: m.minutes, cost: m.cost, drive: m.driveTotal, parking: m.parking, food: m.food, experience: m.events.filter(e => e.type === 'visit').reduce((n, e) => n + e.duration, 0), wait: m.wait, buffer: m.buffer, rest: m.rest, low: Math.min(...temps.map(t => t.low)), high: Math.max(...temps.map(t => t.high)), days };
}
function renderPossibilities() {
    const host = $('savedPlans'), ps = storedPlans; $('possibilityStatus').textContent = `${ps.length} of 3 possibilities added.`; $('clearPossibilities').disabled = !ps.length;
    if (!ps.length) { host.innerHTML = '<p class="muted">Your possibilities will appear here after you add an itinerary.</p>'; return; }
    const themes = { outdoor: 'Fresh air and active exploration', city: 'Culture and urban discovery', camp: 'Outdoor immersion', coast: 'Coastal exploration', wildlife: 'Wildlife observation', scenic: 'Scenic views', food: 'Local flavors', sports: 'Active recreation', creative: 'Creative discovery', spectator: 'Sporting events', event: 'Local happenings' };
    const titles = { outdoor: 'Into the outdoors', city: 'A day of cultural discovery', camp: 'Closer to nature', coast: 'Along the water', wildlife: 'A wildlife discovery', scenic: 'A scenic escape', food: 'A taste of the region', sports: 'An active escape', creative: 'A creative day out', spectator: 'Game day', event: 'A day of local discoveries' };
    const esc = photoEscape;
    const describe = q => q.event ? `${q.event.type} in ${q.event.area}.` : q.dining ? `${q.dining.cuisine === 'Cafe' ? 'Café' : q.dining.cuisine + ' dining'} stop.` : q.desc.replace(/ · (Illustrative activity scenario|Estimated visit)$/, '');
    host.innerHTML = ps.map((p, i) => {
        const stops = p.ids.map(byId).filter(Boolean), kinds = [...new Set(stops.map(q => q.cat))], has = k => kinds.includes(k);
        const title = has('coast') && (has('wildlife') || has('outdoor')) ? 'A coastal escape into nature' : has('event') && has('food') ? 'Local flavors & discoveries' : has('creative') && has('food') ? 'Creativity & local flavors' : has('scenic') && has('food') ? 'Scenic views & local flavors' : titles[kinds[0]] || 'A day of discovery';
        const distinct = stops.filter(q => !ps.some(other => other !== p && other.ids.includes(q.id))), highlights = (distinct.length ? distinct : stops).slice(0, 3), cover = stops.find(q => photoMarkup(q));
        const special = highlights.map(q => q.name).join(' · ');
        const trade = [stops.some(q => !q.indoor) ? 'Outdoor stops depend on weather and access.' : 'Indoor stops depend on opening hours.', stops.some(q => q.event) ? 'Fixed event times shape the schedule.' : '', p.drive > p.minutes / 3 ? 'More than a third of the journey is travel.' : '', p.cost > Math.min(...ps.map(q => q.cost)) ? 'Costs more than the lowest-cost option.' : ''].filter(Boolean).join(' ');
        const section = (heading, body) => `<section class="possibility-section"><h4>${heading}</h4>${body}</section>`;
        return `<article class="panel possibility-card"><div class="possibility-cover">${cover ? photoMarkup(cover) : ''}</div><div class="possibility-heading"><p class="eyebrow">POSSIBILITY ${p.number}</p><div class="possibility-tags">${kinds.map(k => `<span>${esc(cats[k])}</span>`).join('')}</div><p class="muted">Departure: ${esc(p.date || 'Date unspecified')}</p><h3>${esc(title)}</h3></div>${section('What makes it special', `<p>${esc(special)}</p>`)}${section('Experience highlights', `<ul>${highlights.map(q => `<li><strong>${esc(q.name)}</strong><br>${esc(describe(q))}</li>`).join('')}</ul>`)}${section('Perfect for', `<p>${esc(kinds.map(k => themes[k] || cats[k]).join(' · '))}</p>`)}${section('Worth your time', `<p><strong>${fmt(p.experience)}</strong> at destinations · ${stops.length} stops${ps.length > 1 ? ` · ${distinct.length} unique to this option` : ''}.</p><p class="muted">${fmt(p.wait)} waiting · ${fmt(p.buffer)} buffer · ${fmt(p.rest)} overnight rest</p>`)}${section('The trade-off', `<p>${esc(trade)}</p>`)}<div class="commitment"><p class="eyebrow">ESTIMATED COMMITMENT</p><h3>${fmt(p.minutes)} · ${money(p.cost)}</h3><p>${fmt(p.drive)} travel · ${money(p.parking)} parking · ${has('food') ? money(p.food) + ' dining' : 'No dining planned'}</p><p class="muted">Prototype estimates${stops.some(q => q.event) ? ' · Simulated event schedules' : ''}</p><details><summary>View itinerary and daily schedules</summary>${Object.entries(p.days).map(([d, v]) => `<h4>Day ${esc(d)} · ${esc(v.date)}</h4><ul>${v.stops.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</details></div><div class="personal-actions"><button data-load="${i}">Use this journey</button><button data-delete="${i}">Remove</button></div></article>`;
    }).join('');
}
$('savePlan').onclick = () => { if (!plan.length) { notify('Create an itinerary first.'); return; } if (storedPlans.length >= 3) { notify('Remove a possibility before adding another.'); return; } storedPlans.push(capturePossibility()); renderPossibilities(); notify('Journey added to comparison.'); };
$('clearPossibilities').onclick = () => { storedPlans = []; renderPossibilities(); };
$('savedPlans').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.delete !== undefined) { storedPlans.splice(+b.dataset.delete, 1); renderPossibilities(); return; } if (b.dataset.load !== undefined) { const item = storedPlans[+b.dataset.load]; if (!item) return; reach = item.reach; category = item.category; for (const [id, v] of Object.entries(item.settings)) if ($(id)) $(id).value = v; for (const [id, v] of Object.entries(item.flags)) if ($(id)) $(id).checked = v; syncReach(); categories(); plan = [...item.ids]; manualStops.clear(); plan.forEach(id => manualStops.add(id)); render(); notify('Journey selected. Review the active itinerary.'); $('planner').scrollIntoView(); } };
renderSeason(); render();

function syncReach() { $('reachButtons').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.reach === reach))); }
$('reachButtons').onclick = e => { const b = e.target.closest('[data-reach]'); if (!b) return; reach = +b.dataset.reach; syncReach(); render(); };
function enhanceProfile(p, s) { const body = $('detailBody'); body.insertAdjacentHTML('afterbegin', `<div class="profile-art">${destinationVisual(p)}<small class="art-label">Original category illustration · not a destination photograph</small></div>`); const nearby = places.filter(q => q.id !== p.id).sort((a, b) => distance(coord(p), coord(a)) - distance(coord(p), coord(b))); const picks = [...nearby.filter(q => q.cat === 'food').slice(0, 1), ...nearby.filter(q => q.cat !== 'food').slice(0, 2)]; const trail = p.cat === 'outdoor' ? `<section class="profile-section"><h3>Trail experience concept</h3><svg class="trail-diagram" viewBox="0 0 320 135" role="img" aria-label="Fictional trail diagram showing a start, junction and viewpoint"><rect width="320" height="135" rx="10" fill="#dce7db"/><path d="M30 105Q100 105 110 65T265 25M110 65Q160 110 225 95" fill="none" stroke="#3f6557" stroke-width="4" stroke-dasharray="6 4"/><g fill="#142d3d"><circle cx="30" cy="105" r="6"/><circle cx="110" cy="65" r="6"/><circle cx="265" cy="25" r="6"/><circle cx="225" cy="95" r="6"/><g font-size="11"><text x="12" y="125">Trailhead</text><text x="72" y="48">Junction</text><text x="210" y="16">Viewpoint</text><text x="193" y="116">Side path</text></g></g></svg><p class="muted">Fictional wayfinding layout, not the actual trail or a navigation guide.</p></section>` : ''; body.insertAdjacentHTML('beforeend', `<section class="profile-section"><p class="eyebrow">PLAN THE DETAILS</p><h3>Experience at a glance</h3><dl class="detail-list"><div><dt>One-way travel</dt><dd>${fmt(travel(s.origin, coord(p)))}</dd></div><div><dt>Distance</dt><dd>${miles(s.origin, coord(p)).toFixed(1)} mi straight-line</dd></div><div><dt>Effort</dt><dd>${effort(p)}</dd></div><div><dt>Season inspiration</dt><dd>${seasons(p).join(', ')}</dd></div></dl><p>Restrooms, passes, parking availability and accessible routes: verify before departure. </p></section>${trail}<section class="profile-section"><h3>Explore nearby</h3><p class="muted">Nearby destinations by straight-line distance.</p>${picks.map(q => `<div class="mini-row"><div><strong>${q.name}</strong><p>${cats[q.cat]} · ${miles(coord(p), coord(q)).toFixed(1)} mi straight-line · ${closure(q, s) || 'Nearby destination'}</p></div><button data-nearby="${q.id}">View</button></div>`).join('')}</section>`); body.querySelectorAll('[data-nearby]').forEach(b => b.onclick = () => { detail(b.dataset.nearby); $('detailTitle').scrollIntoView({ block: 'start' }); $('closeDetails').focus(); }); }

$('durationPreset').onchange = () => { if ($('durationPreset').value === 'custom') { $('time').focus(); return; } $('time').value = Number($('durationPreset').value); render() };
$('journeyAlternative').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.altAdd) { add(b.dataset.altAdd); return; } if (b.dataset.altSwap) { const id = $('journeyAlternative').querySelector(`[data-alt-replace="${b.dataset.altSwap}"]`).value; if (!id) { notify('Choose a stop to replace.'); return; } const next = plan.map(x => x === id ? b.dataset.altSwap : x); if (!fits(next, state())) { notify('Replacement exceeds your constraints.'); return; } plan = next; if (manualStops.delete(id)) manualStops.add(b.dataset.altSwap); render(); notify('Stop replaced.'); return; } if (b.dataset.alt) { if (plan.length && !confirm('Replace the entire current itinerary?')) return; if (!fits([b.dataset.alt], state())) return; plan = [b.dataset.alt]; manualStops.clear(); manualStops.add(b.dataset.alt); render(); notify('New journey selected.'); } };
$('plannerBudget').addEventListener('change', () => { $('budget').value = $('plannerBudget').value; render(); });
$('plannerDensity').addEventListener('change', () => { $('timeline').classList.toggle('planner-compact', $('plannerDensity').value === 'compact'); });
$('export').onclick = () => { const s = state(), m = metrics(plan, s); const lines = ['POLARIS — DEMONSTRATION ITINERARY', 'Not live or validated for travel.', `Departure: ${$('departDate').value || 'Date unspecified'} ${clock(0)} · ${s.origin[2]} · ${s.transport}`, ...(s.limit >= 1440 ? [`Daily exploration window: ${plannerTime(0)} – ${plannerTime(dailyWindow(s))}`] : []), ...m.events.map(e => `${clock(e.at)} | ${e.type === 'visit' ? e.p.name : e.type} | ${fmt(e.duration)}`), `Return: ${clock(m.minutes)}`, `Total: ${fmt(m.minutes)} / ${money(m.cost)}`, `Activity ${money(m.activity)} | Dining ${money(m.food)} | Parking ${money(m.parking)} | Transport ${money(m.transport)} | Lodging ${money(m.lodging)}`]; const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'polaris-itinerary.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000) };

// Environmental observatory: compare without mutating the active itinerary.
function renderEnvironment() {
    renderComfort(state());
    const s = state(), preview = { ...s, weather: $('envPreview').value };
    const restricted = places.filter(p => closure(p, s) || accessAdvisory(p, s));
    const available = places.filter(p => eligible(p, s));
    const stats = [['Active scenario', scenarioInfo[s.weather][0]], ['Catalog restrictions', restricted.length + ' / ' + places.length], ['Eligible destinations', available.length], ['Sheltered eligible', available.filter(p => p.indoor).length]];
    $('envMetrics').innerHTML = stats.map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join('');
    $('envCompare').innerHTML = Object.entries(scenarioInfo).map(([key, [label]]) => { const scenario = { ...s, weather: key }, n = places.filter(p => eligible(p, scenario)).length, r = places.filter(p => closure(p, scenario)).length; return `<div class="env-bar-row"><div><strong>${label}</strong><small>${n} eligible · ${r} restricted</small></div><div class="env-track" aria-hidden="true"><span style="width:${100 * n / places.length}%"></span></div></div>` }).join('');
    const affected = plan.map(byId).filter(p => !eligible(p, preview) || (preview.weather !== s.weather && preview.weather !== 'clear'));
    $('envImpact').innerHTML = plan.length ? `<p><strong>${affected.length} of ${plan.length} stops affected</strong></p>${affected.length ? `<ul>${affected.map(p => `<li>${p.name} — ${closure(p, preview) || weatherAdvisory(p, preview) || 'Does not fit preferences'}</li>`).join('')}</ul>` : '<p>No new advisories or access conflicts for these stops.</p>'}<p class="muted">Full itinerary constraints are checked when applied.</p>` : '<p>No active itinerary. Generate a journey to preview its affected stops.</p>';
    $('envApply').disabled = preview.weather === s.weather;
    const entries = $('envScope').value === 'all' ? places : restricted;
    $('envRestrictions').innerHTML = entries.map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${closure(p, s) || accessAdvisory(p, s) || 'No access restriction in this scenario'}</p></div><button data-open="${p.id}">Details</button></div>`).join('') || '<p>No restrictions in this fictional scenario.</p>';
    $('envAlternatives').innerHTML = places.filter(p => eligible(p, preview) && !plan.includes(p.id)).sort((a, b) => score(b, preview) - score(a, preview)).slice(0, 5).map(p => `<div class="mini-row"><div><strong>${p.name}</strong><p>${fmt(single(p, preview))} · ${money(metrics([p.id], preview).cost)} sample cost</p></div><button data-open="${p.id}">Details</button></div>`).join('') || '<p>No alternatives match your current constraints. Try adjusting time, budget or travel range.</p>';
}
const renderBeforeEnvironment = render; render = function () { renderBeforeEnvironment(); renderEnvironment() };
$('envPreview').value = $('weather').value;
$('envPreview').onchange = renderEnvironment; $('envScope').onchange = renderEnvironment;
$('envApply').onclick = () => { if (plan.some(id => !eligible(byId(id), { ...state(), weather: $('envPreview').value })) && !confirm('This scenario may remove itinerary stops. Apply anyway?')) return; $('weather').value = $('envPreview').value; render(); };
for (const id of ['envRestrictions', 'envAlternatives']) $(id).onclick = e => { const b = e.target.closest('[data-open]'); if (b) detail(b.dataset.open) };
renderEnvironment();

// Developer workbench: same approximate catalog, no live routing or basemap.
(() => {
    const colors = { outdoor: '#39745b', city: '#9b6a9e', camp: '#89733d', coast: '#287e9b', wildlife: '#b76a40', scenic: '#5476a4', food: '#a45167' };
    const styles = { atlas: ['#f1f2e9', '#aab8b3', '#233e43'], night: ['#142d3d', '#496474', '#f5f2e9'], terrain: ['#e2e7d8', '#9aa98e', '#314d39'] };
    let devSelected = null, devZoom = 1, devCenter = null;
    const ids = ['devCategory', 'devQuery', 'devStyle', 'devSize', 'devGrid', 'devLabels', 'devOrigin', 'devRoute', 'devAccess'];
    $('devCategory').innerHTML = Object.entries(cats).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
    const features = () => places.filter(p => categoryMatch(p, $('devCategory').value) && p.name.toLowerCase().includes($('devQuery').value.trim().toLowerCase()) && (!$('devAccess').checked || p.access));
    const geo = () => ({ type: 'FeatureCollection', features: features().map(p => ({ type: 'Feature', id: p.id, geometry: { type: 'Point', coordinates: [p.lon, p.lat] }, properties: { name: p.name, category: p.cat, visitMinutes: p.duration, sampleCostUSD: p.cost, sampleParkingUSD: p.parking, sampleStepFree: p.access, indoor: p.indoor, dataStatus: 'illustrative' } })) });
    const config = () => ({ version: 1, projection: 'local equirectangular approximation', category: $('devCategory').value, search: $('devQuery').value, style: $('devStyle').value, markerSize: +$('devSize').value, zoom: devZoom, layers: { grid: $('devGrid').checked, labels: $('devLabels').checked, origin: $('devOrigin').checked, itinerary: $('devRoute').checked }, sampleStepFreeOnly: $('devAccess').checked });
    function draw() { const ps = features(), c = config(), [bg, grid, ink] = styles[c.style]; if (!ps.some(p => p.id === devSelected)) devSelected = ps[0]?.id || null; const chosen = byId(devSelected); const all = ps.length ? ps : places; const origin = state().origin; const coords = all.map(p => [p.lat, p.lon]); if (c.layers.origin) coords.push(origin); if (c.layers.itinerary && plan.length) coords.push(origin, ...plan.map(byId).filter(Boolean).map(p => [p.lat, p.lon])); const lat0 = (Math.min(...coords.map(p => p[0])) + Math.max(...coords.map(p => p[0]))) / 2, lon0 = (Math.min(...coords.map(p => p[1])) + Math.max(...coords.map(p => p[1]))) / 2; const center = devCenter || [lat0, lon0], cos = Math.cos(lat0 * Math.PI / 180), spanX = Math.max(.08, ...coords.map(p => Math.abs(p[1] - lon0) * cos)) * 2, spanY = Math.max(.08, ...coords.map(p => Math.abs(p[0] - lat0))) * 2, scale = Math.min(580 / spanX, 380 / spanY) * devZoom; const xy = (lat, lon) => [340 + (lon - center[1]) * cos * scale, 235 - (lat - center[0]) * scale]; let svg = `<rect width="680" height="470" fill="${bg}"/><defs><clipPath id="devClip"><rect width="680" height="470"/></clipPath></defs><g clip-path="url(#devClip)">`; if (c.layers.grid) { for (let lat = 46; lat <= 50; lat += .25) { const [, y] = xy(lat, lon0); if (y > 10 && y < 460) svg += `<path d="M0 ${y}H680" stroke="${grid}" stroke-dasharray="3 5"/><text x="8" y="${y - 4}" fill="${ink}" font-size="10">${lat.toFixed(2)}°N</text>` } for (let lon = -124; lon <= -120; lon += .25) { const [x] = xy(lat0, lon); if (x > 10 && x < 650) svg += `<path d="M${x} 0V470" stroke="${grid}" stroke-dasharray="3 5"/><text x="${x + 4}" y="459" fill="${ink}" font-size="10">${Math.abs(lon).toFixed(2)}°W</text>` } } if (c.layers.itinerary && plan.length) { const pts = [origin, ...plan.map(byId).filter(Boolean).map(p => [p.lat, p.lon]), origin].map(p => xy(...p).join(',')).join(' '); svg += `<polyline points="${pts}" fill="none" stroke="#b78739" stroke-width="3" stroke-dasharray="6 5"/>` } if (c.layers.origin) { const [x, y] = xy(...origin); svg += `<path d="M${x} ${y - 8}l8 8 -8 8 -8 -8Z" fill="${ink}"/><text x="${x + 12}" y="${y - 10}" fill="${ink}" font-size="12">Origin</text>` } for (const p of ps) { const [x, y] = xy(p.lat, p.lon), sel = p.id === devSelected; svg += `<g role="button" tabindex="0" aria-label="Inspect ${p.name}" aria-pressed="${sel}" data-dev-point="${p.id}"><circle cx="${x}" cy="${y}" r="${Math.max(14, c.markerSize + 4)}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${c.markerSize + (sel ? 3 : 0)}" fill="${colors[p.cat]}" stroke="${sel ? ink : bg}" stroke-width="${sel ? 3 : 2}"/><title>${p.name}</title>${c.layers.labels || sel ? `<text x="${x + 12}" y="${y - 12}" font-size="11" fill="${ink}" stroke="${bg}" stroke-width="3" paint-order="stroke">${p.name}</text>` : ''}</g>` } svg += '</g>'; $('devMap').innerHTML = svg; $('devLegend').innerHTML = [...new Set(ps.map(p => p.cat))].map(k => `<span><i style="background:${colors[k]}"></i>${cats[k]}</span>`).join('') + (c.layers.itinerary ? '<span>– – Sample itinerary connections</span>' : ''); $('devMetrics').innerHTML = [[ps.length, 'Visible features'], [new Set(ps.map(p => p.cat)).size, 'Categories'], [ps.filter(p => p.access).length, 'Sample step-free features']].map(([v, n]) => `<div><strong>${v}</strong><small>${n}</small></div>`).join(''); $('devRows').innerHTML = ps.map(p => `<tr><td><button type="button" data-dev-row="${p.id}" aria-pressed="${p.id === devSelected}">${p.name}</button></td><td>${cats[p.cat]}</td><td>${p.lat.toFixed(3)}</td><td>${p.lon.toFixed(3)}</td></tr>`).join('') || '<tr><td colspan="4">No matching features.</td></tr>'; $('devInspector').innerHTML = chosen ? `<strong>${chosen.name}</strong><dl><dt>Feature ID</dt><dd>${chosen.id}</dd><dt>Geometry</dt><dd>Point</dd><dt>Longitude</dt><dd>${chosen.lon}</dd><dt>Latitude</dt><dd>${chosen.lat}</dd><dt>Visit duration</dt><dd>${fmt(chosen.duration)}</dd><dt>Sample access</dt><dd>${chosen.access ? 'Selected step-free routes' : 'Not marked step-free'}</dd></dl><small>Illustrative metadata · verify independently.</small>` : 'No feature selected.'; $('devCode').value = JSON.stringify(geo(), null, 2); $('devSizeValue').value = c.markerSize; }
    function select(id, source) { devSelected = id; draw(); $(source === 'map' ? 'devMap' : 'devRows').querySelector(`[data-dev-${source === 'map' ? 'point' : 'row'}="${id}"]`)?.focus() }
    $('devMap').onclick = e => { const g = e.target.closest('[data-dev-point]'); if (g) select(g.dataset.devPoint, 'map') }; $('devMap').onkeydown = e => { const g = e.target.closest('[data-dev-point]'); if (g && ['Enter', ' '].includes(e.key)) { e.preventDefault(); select(g.dataset.devPoint, 'map') } }; $('devRows').onclick = e => { const b = e.target.closest('[data-dev-row]'); if (b) select(b.dataset.devRow, 'row') }; for (const id of ids) $(id).addEventListener('input', () => { devCenter = null; draw() }); $('devZoomIn').onclick = () => { devZoom = Math.min(4, devZoom * 1.25); draw() }; $('devZoomOut').onclick = () => { devZoom = Math.max(.5, devZoom / 1.25); draw() }; $('devFit').onclick = () => { devZoom = 1; devCenter = null; draw() }; $('devReset').onclick = () => { $('devCategory').value = 'all'; $('devQuery').value = ''; $('devStyle').value = 'atlas'; $('devSize').value = 7; for (const id of ['devGrid', 'devOrigin', 'devRoute']) $(id).checked = true; for (const id of ['devLabels', 'devAccess']) $(id).checked = false; devZoom = 1; devCenter = null; draw() }; function download(data, name) { const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); $('devMessage').textContent = 'Export prepared: ' + name; } $('devGeo').onclick = () => download(geo(), 'polaris-features.geojson'); $('devConfig').onclick = () => download(config(), 'polaris-map-config.json'); $('devCopy').onclick = async () => { try { await navigator.clipboard.writeText($('devCode').value); $('devMessage').textContent = 'GeoJSON copied.' } catch { $('devCode').focus(); $('devCode').select(); $('devMessage').textContent = 'Clipboard unavailable. Copy the selected text manually.' } }; const previous = renderExtras; renderExtras = function () { previous(); draw() }; draw();
})();

// Destination photograph credits.
(function photoCredits() {
    const credits = places.filter(p => photoMarkup(p)).map(p => {
        const photo = destinationPhotos[p.id];

        return `
        <li>
            <strong>${photoEscape(p.name)}</strong>
            — ${photoEscape(photo.credit || 'Photo credit and reuse permission pending verification')}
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

    $('photoCredits').innerHTML = '<p>Original category illustrations are included as fallback artwork. Photographs may be resized or cropped for display. New dining and event photographs show the actual locations or venues at the time of photography, not a guaranteed upcoming event. Credits refer to the linked source photographs.</p>' + (credits.length ? '<ul>' + credits.join('') + '</ul>' : '<p>No destination photographs have been installed.</p>');
})();

// Update photograph labels
function updatePhotoLabel(img) {
    const label = img.parentElement.querySelector('.art-label');

    if (label) {
        label.textContent = img.dataset.representative ? 'Representative photo' : 'Photo';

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


$('comfortUnit').onchange = () => render();

function renderContextualJourney() {
    const host = $('contextualJourneyDays'), s = state(), visits = metrics(plan, s).events.filter(e => e.type === 'visit');
    if (!visits.length) { host.innerHTML = '<p class="muted">Add a stop or generate a journey to see visit-specific conditions.</p>'; return; }
    const days = new Map(); for (const e of visits) { const day = plannerDay(e.at); if (!days.has(day)) days.set(day, []); days.get(day).push(e); }
    host.innerHTML = '<h4>Conditions at your planned stops</h4>' + [...days].map(([day, entries]) => { const ranges = entries.map(e => visitComfort(e.p, s, e.at)); const low = Math.min(...ranges.map(v => v.low)), high = Math.max(...ranges.map(v => v.high)); const alerts = entries.filter(e => closure(e.p, s) || accessAdvisory(e.p, s)); return `<div class="contextual-day"><strong>Day ${day} · ${comfortTemp(low)} – ${comfortTemp(high)}</strong><span>${entries.length} planned stop${entries.length === 1 ? '' : 's'} · ${photoEscape(scenarioInfo[s.weather][0])}</span><span>${alerts.length ? alerts.map(e => photoEscape(e.p.name + ': ' + (closure(e.p, s) || accessAdvisory(e.p, s)))).join(' · ') : 'No simulated access alerts at planned stops'}</span></div>`; }).join('') + '<p class="muted">Estimated visit ranges, including outdoor travel for indoor stops. Not a live forecast.</p>';
}
const contextualPreviousRender = render; render = function () { contextualPreviousRender(); renderContextualJourney(); }; renderContextualJourney();
