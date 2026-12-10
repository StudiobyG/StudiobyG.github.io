/* Workspace navigation: existing tools stay mounted and retain their state. */
(() => {
  'use strict';
  const sections = [...document.querySelectorAll('main > section')];
  const primary = { conditions: 'planner', experience: 'home' };
  const header = document.querySelector('.site');
  const more = document.querySelector('.workspace-more');
  const navLinks = [...document.querySelectorAll('[data-workspace]')];
  function mark(id) {
    navLinks.forEach(a => { if (a.dataset.workspace === (primary[id] || id)) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  }
  function updateOffset() { document.documentElement.style.setProperty('--polaris-header-offset', `${header.offsetHeight + 16}px`); }
  function active() {
    const threshold =
      header.getBoundingClientRect().bottom +
      Math.min(100, innerHeight * 0.15);

    const visibleSections = sections.filter(section => {
      const rect = section.getBoundingClientRect();
      const style = getComputedStyle(section);

      return !section.hidden &&
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        rect.width > 0 &&
        rect.height > 0;
    });

    if (!visibleSections.length) return;

    let current = visibleSections[0];

    for (const section of visibleSections) {
      const rect = section.getBoundingClientRect();

      if (rect.top <= threshold) {
        current = section;
      }
    }

    mark(current.id);
  }
  let queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; active(); }); }
  function show(scroll = true) {
    const oldId = location.hash.slice(1), id = ({ inspiration: 'explore', readinessAdvanced: 'readiness' })[oldId] || oldId, section = sections.find(s => s.id === id);
    if (!section) return;
    more.open = false;
    if (id === 'conditions') document.getElementById('journeyConditionsDetails').open = true;
    if (id === 'developer' || id === 'process') document.getElementById(id + 'Disclosure').open = true;
    mark(id);
    if (scroll) {
      const heading = section.querySelector('h1,h2');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
      section.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }
  sections.forEach(section => section.hidden = false);
  updateOffset();
  new ResizeObserver(() => { updateOffset(); schedule(); }).observe(header);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', () => show());
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash && sections.some(s => s.id === a.hash.slice(1))) { e.preventDefault(); show(); }
    if (e.target.closest('#savedPlans [data-load]')) { if (location.hash === '#planner') show(); else location.hash = 'planner'; }
  });
  // Mirror the existing model's rendered values, without a second forecast model.
  const brief = document.getElementById('journeyConditionsBrief');
  const outlook = document.getElementById('comfortOutlook');
  const stats = document.getElementById('conditionStats');
  function refreshBrief() {
    const values = [...outlook.querySelectorAll('.comfort-metrics > div')];
    const title = document.getElementById('conditionTitle').textContent;
    const lines = [['Weather scenario', title], ...values.map(v => [v.querySelector('small')?.textContent, v.querySelector('strong')?.textContent]), ['Catalog access closures', stats.children[1]?.querySelector('strong')?.textContent || '']];
    const frag = document.createDocumentFragment();
    for (const [label, value] of lines) { if (!label || !value) continue; const cell = document.createElement('div'), small = document.createElement('small'), strong = document.createElement('strong'); small.textContent = label; strong.textContent = value; cell.append(small, strong); frag.append(cell); }
    brief.replaceChildren(frag);
  }
  const observer = new MutationObserver(refreshBrief);
  for (const el of [outlook, stats, document.getElementById('conditionTitle')]) observer.observe(el, { childList: true, subtree: true, characterData: true });
  refreshBrief();
  if (location.hash) show(); else active();
})();
