/* ==========================================================================
   SkillQuest — Module 04 Progress Store & Shared Utilities
   Persists learner drafts, chats, reflections, and takeaway checks locally.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'skillquest_mod04_progress_v1';
  const TOTALS = { l1: 4, l2: 4, l3: 5, l4: 5 };

  const DEFAULT_STATE = {
    takeaways: { l1: [], l2: [], l3: [], l4: [] },
    notes: {
      introSelf: '',
      travelEmail: { to: 'team@travelagency.example', subject: 'Meeting on Thursday', body: '' },
      chatMessages: [
        { sender: 'Azim', text: 'Hi Priya, quick update: the client moved our presentation meeting from 10 AM to 11 AM on Wednesday. Does that work for you?' },
        { sender: 'Priya', text: 'Thanks for letting me know, Azim! Yes, 11 AM on Wednesday works well. I will update the slides by Tuesday evening.' }
      ],
      teamReflection: '',
      teamChecks: []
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
          travelEmail: { ...defaults().notes.travelEmail, ...((p.notes && p.notes.travelEmail) || {}) },
          chatMessages: Array.isArray(p.notes && p.notes.chatMessages) ? p.notes.chatMessages : defaults().notes.chatMessages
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
      btn.className = `m4-tk-card${arr.includes(id) ? ' is-checked' : ''}`;
      btn.innerHTML = `<span class="m4-tk-box">${CHECK}</span><div><strong>Takeaway 0${idx + 1}</strong><span>${tk}</span></div>`;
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
    const pills = Array.from(document.querySelectorAll('.m4-subnav-pill[href^="#"]'));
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

  window.Module4Store = { loadState, saveState, getLessonPct, getModulePct, renderTakeaways };
  document.addEventListener('DOMContentLoaded', initSubnavSpy);
})();
