/* Keep journey status connected without a separate preparation workspace. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const count = n => `${n} ${n === 1 ? 'stop' : 'stops'}`;
  function update() {
    const n = plan.length;
    const exploreStatus = el('connectedExploreStatus');
    const plannerStatus = el('connectedPlannerStatus');
    if (exploreStatus) {
      exploreStatus.textContent = n ? `${count(n)} in your active journey. Keep exploring or review your plan.` : 'Add places as you explore, or generate a journey from your preferences.';
    }
    if (plannerStatus) {
      plannerStatus.textContent = n ? `${count(n)} planned. Review destination checklists and activity guidance before leaving.` : 'Review preparation guidance whenever you need it.';
    }
  }
  const previousRender = render;
  render = function () { previousRender(); update(); };
  update();
})();
