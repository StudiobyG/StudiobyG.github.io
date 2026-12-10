/* Optional guided entry; existing Discovery controls remain the source of truth. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const entry = el('guideEntry'), wizard = el('guideWizard'), workspace = el('discoveryWorkspace');
  const steps = [
    { id: 'origin', title: 'Where are you starting from?', hint: 'Choose a starting point in the prototype region.' },
    { id: 'time', title: 'How much time do you have?', hint: 'Include travel, activities and the return trip.', options: [['.25', '15 minutes'], ['.5', '30 minutes'], ['1', '1 hour'], ['2', '2 hours'], ['4', 'Half day · 4 hours'], ['8', 'Full day · 8 hours'], ['12', 'Extended day · 12 hours'], ['24', 'Overnight · 24 hours'], ['48', '2 days'], ['72', '3 days'], ['168', '7 days']] },
    { id: 'category', title: 'What are you in the mood for?', hint: 'Choose one main interest, or explore all experiences. You can change categories later.' },
    { id: 'budget', title: 'What is your budget per person?', hint: 'Includes estimated activity, parking and journey costs.' }
  ];
  let index = 0, draft = {};
  const options = step => step.options || (step.id === 'category' ? [...el('categories').querySelectorAll('[data-cat]')].map(b => [b.dataset.cat, b.textContent]) : [...el(step.id).options].map(o => [o.value, o.textContent]));
  function draw() {
    const step = steps[index], choices = el('guideChoices');
    el('guideProgress').textContent = `STEP ${index + 1} OF ${steps.length}`;
    el('guideBar').value = index + 1; el('guideHeading').textContent = step.title; el('guideHint').textContent = step.hint;
    choices.replaceChildren();
    const opts = options(step);
    if (!opts.some(([v]) => v === draft[step.id])) opts.unshift([draft[step.id], `${draft[step.id]} hours · current setting`]);
    for (const [value, label] of opts) {
      const item = document.createElement('label'), radio = document.createElement('input'), span = document.createElement('span');
      item.className = 'guide-choice'; radio.type = 'radio'; radio.name = 'polaris-guide-choice'; radio.value = value; radio.checked = value === draft[step.id]; span.textContent = label;
      radio.addEventListener('change', () => { draft[step.id] = value; }); item.append(radio, span); choices.append(item);
    }
    el('guideBack').disabled = index === 0; el('guideNext').textContent = index === 3 ? 'Explore possibilities →' : 'Continue →'; el('guideHeading').focus();
  }
  function close(focus) { wizard.hidden = true; entry.hidden = false; workspace.hidden = false; requestAnimationFrame(() => window.dispatchEvent(new Event('resize'))); if (focus) el(focus).focus(); }
  el('guideOpen').addEventListener('click', () => {
    draft = { origin: el('origin').value, time: el('time').value, category: el('categories').querySelector('[aria-pressed="true"]')?.dataset.cat || 'all', budget: el('budget').value };
    // Normalize numeric duration so preset radio selection matches .25/.5.
    const match = steps[1].options.find(([v]) => Number(v) === Number(draft.time)); if (match) draft.time = match[0];
    index = 0; entry.hidden = true; workspace.hidden = true; wizard.hidden = false; el('guideStatus').hidden = true; draw();
  });
  el('guideCancel').addEventListener('click', () => close('guideOpen'));
  el('guideSkip').addEventListener('click', () => { el('origin').focus(); });
  el('guideBack').addEventListener('click', () => { if (index > 0) { index--; draw(); } });
  el('guideNext').addEventListener('click', () => {
    if (index < 3) { index++; draw(); return; }
    if ((draft.origin !== el('origin').value || Number(draft.time) !== Number(el('time').value) || draft.budget !== el('budget').value) && el('timeline').querySelector('[data-remove]') && !window.confirm('Changing your trip preferences may adjust your existing itinerary. Continue?')) return;
    for (const id of ['origin', 'time', 'budget']) el(id).value = draft[id];
    close();
    const categoryButton = [...el('categories').querySelectorAll('[data-cat]')].find(b => b.dataset.cat === draft.category);
    if (categoryButton) categoryButton.click(); else el('origin').dispatchEvent(new Event('input', { bubbles: true }));
    el('discoverySearch').click();
    const status = el('guideStatus'); status.textContent = 'Your preferences are applied. Browse matching experiences below, or customize your filters. Existing advanced filters still apply.'; status.hidden = false;
    el('count').tabIndex = -1; el('count').focus();
  });
  window.addEventListener('hashchange', () => { if (!wizard.hidden && location.hash !== '#explore') close(); });
})();
