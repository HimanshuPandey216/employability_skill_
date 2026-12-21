/* ==========================================================================
   SkillQuest — Module 02 Progress Store & Shared Interactive Utilities
   Stores learner reflection notes & takeaway checks safely in localStorage.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'skillquest_mod02_progress_v1';

  const DEFAULT_STATE = {
    l1Takeaways: [],
    l2Takeaways: [],
    l3Takeaways: [],
    notes: {
      c21Ways: '',
      smartQ1: '',
      smartQ2: '',
      top5: ['', '', '', '', ''],
      identityName: '',
      identityAge: '',
      identityBest: '',
      identityFree: '',
      swRows: [
        { strength: 'Good communication', weakness: 'Public speaking confidence', action: 'Practise speaking in front of friends regularly' },
        { strength: '', weakness: '', action: '' }
      ],
      introName: '',
      introStrengths: '',
      introImprove: '',
      introPlan: '',
      dmState: ['', '', '', '', '']
    }
  };

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefaults(),
        ...parsed,
        notes: {
          ...cloneDefaults().notes,
          ...(parsed.notes || {})
        }
      };
    } catch {
      return cloneDefaults();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable (private mode); silently keep working
    }
  }

  const TOTALS = { l1: 5, l2: 4, l3: 5 };

  function getLessonPct(state, key) {
    const arr = state[`${key}Takeaways`] || [];
    const total = TOTALS[key] || 4;
    return Math.round((Math.min(arr.length, total) / total) * 100);
  }

  function getModulePct(state) {
    const done =
      Math.min((state.l1Takeaways || []).length, TOTALS.l1) +
      Math.min((state.l2Takeaways || []).length, TOTALS.l2) +
      Math.min((state.l3Takeaways || []).length, TOTALS.l3);
    const total = TOTALS.l1 + TOTALS.l2 + TOTALS.l3;
    return Math.round((done / total) * 100);
  }

  function initSubnavSpy() {
    const pills = Array.from(document.querySelectorAll('.m2-subnav-pill[href^="#"]'));
    if (!pills.length || !('IntersectionObserver' in window)) return;

    const map = pills
      .map((pill) => {
        const target = document.querySelector(pill.getAttribute('href'));
        return target ? { pill, target } : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            pills.forEach((p) => p.classList.remove('is-active'));
            const match = map.find((m) => m.target === entry.target);
            if (match) match.pill.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 }
    );

    map.forEach(({ target }) => observer.observe(target));
  }

  window.Module2Store = {
    loadState,
    saveState,
    getLessonPct,
    getModulePct
  };

  document.addEventListener('DOMContentLoaded', initSubnavSpy);
})();
