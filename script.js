'use strict';

// This is a self-contained example, with no network calls or persistent data.
const tabs = [...document.querySelectorAll('[data-demo-tab]')];
function chooseTab(selected, focus = false) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
  if (focus) selected.focus();
}
for (const tab of tabs) {
  tab.addEventListener('click', () => chooseTab(tab));
  tab.addEventListener('keydown', event => {
    const index = tabs.indexOf(tab);
    const next = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0, End: tabs.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    chooseTab(tabs[next], true);
  });
}

const save = document.getElementById('save-example');
save.addEventListener('click', () => {
  const saved = save.getAttribute('aria-pressed') !== 'true';
  save.setAttribute('aria-pressed', String(saved));
  save.textContent = saved ? 'Sample role saved' : 'Save sample role';
  document.getElementById('demo-saved-state').textContent = saved ? 'One sample role saved. Select again to reset.' : 'Your shortlist starts with a decision.';
  document.getElementById('demo-announcement').textContent = saved ? 'Sample role saved in this illustration only.' : 'Sample illustration reset.';
});
