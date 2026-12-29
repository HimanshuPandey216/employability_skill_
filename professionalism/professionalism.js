/* ==========================================================================
   SkillQuest — Professionalism Progress Store (LocalStorage)
   ========================================================================== */
(function () {
  const KEY = 'skillquest_professionalism_v1';
  const DEFAULT_STATE = {
    traitsChecked: [],
    assessmentScores: {},
    challengeText: '',
    commDraft: ''
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      return { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...JSON.parse(raw) };
    } catch { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }
  }

  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  }

  function getPct(s) {
    const t = Array.isArray(s.traitsChecked) ? s.traitsChecked.length : 0;
    const assessed = Object.keys(s.assessmentScores || {}).length >= 8 ? 1 : 0;
    const chal = (s.challengeText || '').trim().length > 10 ? 1 : 0;
    return Math.round(((Math.min(t, 8) + assessed + chal) / 10) * 100);
  }

  window.ProfStore = { load, save, getPct };
})();
