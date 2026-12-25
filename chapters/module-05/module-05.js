/* ==========================================================================
   SkillQuest — Module 05 Progress Store & Shared Utilities
   Persists takeaway checks, drafts, reflections, and activities locally.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'skillquest_mod05_progress_v1';
  const TOTALS = { l1: 4, l2: 4, l3: 7, l4: 7, l5: 5 };

  const DEFAULT_STATE = {
    takeaways: { l1: [], l2: [], l3: [], l4: [], l5: [] },
    notes: {
      l1Thinking: '',
      l2Thinking: '',
      l2Countries: '',
      l2People: '',
      l3Thinking: '',
      l3SafeWhy: '',
      l3Shilpa: '',
      l4Thinking: '',
      l4Email: { to: 'classmate@example.com', cc: '', bcc: '', subject: 'Something interesting I learnt this week', body: '' },
      l5Thinking: ''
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
        notes: {
          ...defaults().notes,
          ...(p.notes || {}),
          l4Email: { ...defaults().notes.l4Email, ...((p.notes && p.notes.l4Email) || {}) }
        }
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
      btn.className = `m5-tk-card${arr.includes(id) ? ' is-checked' : ''}`;
      btn.innerHTML = `<span class="m5-tk-box">${CHECK}</span><div><strong>Takeaway ${String(idx + 1).padStart(2, '0')}</strong><span>${tk}</span></div>`;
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
    const pills = Array.from(document.querySelectorAll('.m5-subnav-pill[href^="#"]'));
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

  window.Module5Store = { loadState, saveState, getLessonPct, getModulePct, renderTakeaways };
  document.addEventListener('DOMContentLoaded', initSubnavSpy);
})();
