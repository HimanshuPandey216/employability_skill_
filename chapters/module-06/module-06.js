/* ==========================================================================
   SkillQuest — Module 06 Progress Store & Shared Utilities
   Persists takeaway checks, budget drafts, and reflections locally.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'skillquest_mod06_progress_v1';
  const TOTALS = { l1: 6, l2: 3, l3: 4 };

  const DEFAULT_STATE = {
    takeaways: { l1: [], l2: [], l3: [] },
    notes: {
      l1Goals: [],
      l1Skills: [],
      l3Rajesh: ''
    }
  };

  function defaults() { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults();
      const p = JSON.parse(raw);
      return {
        takeaways: { ...defaults().takeaways, ...(p.takeaways || {}) },
        notes: { ...defaults().notes, ...(p.notes || {}) }
      };
    } catch { return defaults(); }
  }

  function saveState(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function getLessonPct(state, key) {
    const arr = (state.takeaways && state.takeaways[key]) || [];
    return Math.round((Math.min(arr.length, TOTALS[key]) / TOTALS[key]) * 100);
  }

  function getModulePct(state) {
    const sum = Object.keys(TOTALS).reduce((a, k) => a + Math.min(((state.takeaways && state.takeaways[k]) || []).length, TOTALS[k]), 0);
    const max = Object.values(TOTALS).reduce((a, b) => a + b, 0);
    return Math.round((sum / max) * 100);
  }

  function renderTakeaways(gridId, lessonKey, items, miniFillId, miniPctId) {
    const grid = document.getElementById(gridId);
    const miniFill = document.getElementById(miniFillId);
    const miniPct = document.getElementById(miniPctId);
    if (!grid) return;

    const CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;
    const state = loadState();
    const arr = state.takeaways[lessonKey] || [];

    function sync() {
      const pct = getLessonPct(state, lessonKey);
      if (miniFill) miniFill.style.width = `${pct}%`;
      if (miniPct) miniPct.textContent = `${pct}%`;
    }

    items.forEach((tk, idx) => {
      const id = `${lessonKey}-${idx + 1}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `m6-tk-card${arr.includes(id) ? ' is-checked' : ''}`;
      btn.innerHTML = `<span class="m6-tk-box">${CHECK}</span><div><strong>Takeaway ${String(idx + 1).padStart(2, '0')}</strong><span>${tk}</span></div>`;
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-checked');
        const list = state.takeaways[lessonKey];
        const i = list.indexOf(id);
        if (i === -1) list.push(id); else list.splice(i, 1);
        saveState(state);
        sync();
      });
      grid.appendChild(btn);
    });
    sync();
  }

  function initSubnavSpy() {
    const pills = Array.from(document.querySelectorAll('.m6-subnav-pill[href^="#"]'));
    if (!pills.length || !('IntersectionObserver' in window)) return;
    const map = pills.map((p) => ({ p, t: document.querySelector(p.getAttribute('href')) })).filter((x) => x.t);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          pills.forEach((p) => p.classList.remove('is-active'));
          const m = map.find((x) => x.t === e.target);
          if (m) m.p.classList.add('is-active');
        }
      });
    }, { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 });
    map.forEach((x) => obs.observe(x.t));
  }

  window.Module6Store = { loadState, saveState, getLessonPct, getModulePct, renderTakeaways };
  document.addEventListener('DOMContentLoaded', initSubnavSpy);
})();
