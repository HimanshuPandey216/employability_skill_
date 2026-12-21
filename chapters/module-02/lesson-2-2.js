/* ==========================================================================
   SkillQuest — Lesson 2.2 Interactive Logic
   Top 5 list, My Identity, Editable 3-Column Strengths/Weaknesses Worksheet,
   Strengths Discovery Chips + Live Introduction Builder & Key Takeaways.
   ========================================================================== */

(function () {
  const CHECK_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;

  const CATEGORIES = [
    {
      key: 'quality',
      title: 'Quality',
      color: '#315DA8',
      items: ['Honest', 'Caring', 'Hardworking', 'Innovative', 'Career-focused', 'Loyal']
    },
    {
      key: 'talent',
      title: 'Talent',
      color: '#E65D41',
      items: ['Good painter', 'Singer', 'Magician', 'Actor', 'Director', 'Artist']
    },
    {
      key: 'skill',
      title: 'Skill / Ability',
      color: '#1FA8A0',
      items: ['Good leader', 'Good cook', 'Use computer', 'Speak English', 'Drive well', 'Play a sport']
    }
  ];

  function initLesson() {
    const store = window.Module2Store;
    if (!store) return;
    const state = store.loadState();

    /* ---- Top 5 Things I Do Very Well ---- */
    const top5Wrap = document.getElementById('top5-inputs');
    if (top5Wrap) {
      for (let i = 0; i < 5; i++) {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.placeholder = `${i + 1}. Something I do well...`;
        inp.value = (state.notes.top5 && state.notes.top5[i]) || '';
        inp.style.cssText = 'width:100%;padding:0.6rem 0.85rem;border-radius:11px;border:1.5px solid rgba(20,45,82,0.14);background:#fff;font-size:0.88rem;';
        inp.addEventListener('input', () => {
          state.notes.top5[i] = inp.value;
          store.saveState(state);
        });
        top5Wrap.appendChild(inp);
      }
    }

    /* ---- My Identity ---- */
    const idName = document.getElementById('id-name');
    const idAge = document.getElementById('id-age');
    const idBest = document.getElementById('id-best');
    const idFree = document.getElementById('id-free');
    const saveId = document.getElementById('save-identity-btn');
    const idSaved = document.getElementById('identity-saved');
    if (idName) idName.value = state.notes.identityName || '';
    if (idAge) idAge.value = state.notes.identityAge || '';
    if (idBest) idBest.value = state.notes.identityBest || '';
    if (idFree) idFree.value = state.notes.identityFree || '';
    if (saveId) {
      saveId.addEventListener('click', () => {
        state.notes.identityName = idName.value;
        state.notes.identityAge = idAge.value;
        state.notes.identityBest = idBest.value;
        state.notes.identityFree = idFree.value;
        store.saveState(state);
        if (idSaved) idSaved.style.display = 'inline-block';
        if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('Identity card saved locally!');
      });
    }

    /* ---- Editable 3-Column Strengths & Weaknesses Worksheet ---- */
    const swWrap = document.getElementById('sw-rows');
    const addBtn = document.getElementById('add-sw-btn');
    const saveSw = document.getElementById('save-sw-btn');
    const swSaved = document.getElementById('sw-saved');

    function renderSwRows() {
      if (!swWrap) return;
      swWrap.innerHTML = '';
      if (!state.notes.swRows.length) state.notes.swRows.push({ strength: '', weakness: '', action: '' });
      state.notes.swRows.forEach((row, idx) => {
        const div = document.createElement('div');
        div.className = 'sw-row';
        div.innerHTML = `
          <input type="text" placeholder="Strength..." value="${(row.strength || '').replace(/"/g, '&quot;')}" aria-label="Strength row ${idx + 1}" />
          <input type="text" placeholder="Area to improve..." value="${(row.weakness || '').replace(/"/g, '&quot;')}" aria-label="Weakness row ${idx + 1}" />
          <input type="text" placeholder="Action I will take..." value="${(row.action || '').replace(/"/g, '&quot;')}" aria-label="Action row ${idx + 1}" />
          <button type="button" class="sw-del-btn" aria-label="Remove row">&times;</button>
        `;
        const inputs = div.querySelectorAll('input');
        inputs[0].addEventListener('input', () => { state.notes.swRows[idx].strength = inputs[0].value; });
        inputs[1].addEventListener('input', () => { state.notes.swRows[idx].weakness = inputs[1].value; });
        inputs[2].addEventListener('input', () => { state.notes.swRows[idx].action = inputs[2].value; });
        div.querySelector('.sw-del-btn').addEventListener('click', () => {
          state.notes.swRows.splice(idx, 1);
          store.saveState(state);
          renderSwRows();
        });
        swWrap.appendChild(div);
      });
    }
    renderSwRows();

    if (addBtn) addBtn.addEventListener('click', () => {
      state.notes.swRows.push({ strength: '', weakness: '', action: '' });
      renderSwRows();
    });
    if (saveSw) saveSw.addEventListener('click', () => {
      store.saveState(state);
      if (swSaved) swSaved.style.display = 'inline-block';
      if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('Worksheet saved on this device!');
    });

    /* ---- Strengths Discovery Cards + Live Introduction Builder ---- */
    const sdGrid = document.getElementById('sd-three-grid');
    const iName = document.getElementById('intro-name');
    const iStr = document.getElementById('intro-strengths');
    const iImp = document.getElementById('intro-improve');
    const iPlan = document.getElementById('intro-plan');
    const iOut = document.getElementById('intro-output');
    const copyBtn = document.getElementById('copy-intro-btn');
    const saveIntroBtn = document.getElementById('save-intro-btn');

    const picked = new Set();

    function updateIntroPreview() {
      if (!iOut) return;
      const n = (iName && iName.value.trim()) || '[your name]';
      const s = (iStr && iStr.value.trim()) || '[2–3 strengths]';
      const m = (iImp && iImp.value.trim()) || '[1–2 areas to improve]';
      const p = (iPlan && iPlan.value.trim()) || '[ways you plan to improve]';
      iOut.value = `My name is ${n}. I am ${s}. I am currently working on improving ${m}. To grow stronger, I will ${p}.`;
    }

    if (sdGrid) {
      CATEGORIES.forEach((cat) => {
        const box = document.createElement('div');
        box.className = 'sd-cat-box';
        box.style.setProperty('--cat-color', cat.color);
        const chipsWrap = document.createElement('div');
        chipsWrap.className = 'sd-chips';

        function addChip(text, preselect) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = `sd-chip${preselect ? ' is-selected' : ''}`;
          b.textContent = text;
          if (preselect) picked.add(text);
          b.addEventListener('click', () => {
            const on = b.classList.toggle('is-selected');
            if (on) picked.add(text); else picked.delete(text);
            if (iStr) {
              iStr.value = Array.from(picked).slice(0, 4).join(', ');
              updateIntroPreview();
            }
          });
          chipsWrap.appendChild(b);
        }

        cat.items.forEach((item) => addChip(item, false));

        const addRow = document.createElement('div');
        addRow.className = 'sd-add-row';
        addRow.innerHTML = `<input type="text" placeholder="Add your own..." aria-label="Add custom ${cat.title}" /><button type="button" class="btn btn-secondary btn-sm" style="padding:0.4rem 0.75rem;">+</button>`;
        const cInp = addRow.querySelector('input');
        const cBtn = addRow.querySelector('button');
        cBtn.addEventListener('click', () => {
          const val = cInp.value.trim();
          if (!val) return;
          addChip(val, true);
          if (iStr) {
            iStr.value = Array.from(picked).slice(0, 4).join(', ');
            updateIntroPreview();
          }
          cInp.value = '';
        });

        box.innerHTML = `<h3>${cat.title}</h3>`;
        box.appendChild(chipsWrap);
        box.appendChild(addRow);
        sdGrid.appendChild(box);
      });
    }

    if (iName) iName.value = state.notes.introName || state.notes.identityName || '';
    if (iStr) iStr.value = state.notes.introStrengths || '';
    if (iImp) iImp.value = state.notes.introImprove || '';
    if (iPlan) iPlan.value = state.notes.introPlan || '';
    [iName, iStr, iImp, iPlan].forEach((el) => {
      if (el) el.addEventListener('input', updateIntroPreview);
    });
    updateIntroPreview();

    if (copyBtn && iOut) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(iOut.value).then(() => {
          if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('Introduction copied to clipboard!');
        }).catch(() => {
          iOut.select();
          document.execCommand('copy');
          if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('Introduction copied!');
        });
      });
    }
    if (saveIntroBtn) {
      saveIntroBtn.addEventListener('click', () => {
        state.notes.introName = iName.value;
        state.notes.introStrengths = iStr.value;
        state.notes.introImprove = iImp.value;
        state.notes.introPlan = iPlan.value;
        store.saveState(state);
        if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('Introduction draft saved locally!');
      });
    }

    /* ---- Key Takeaways (4) ---- */
    const TAKEAWAYS = [
      { id: 'l22-1', label: 'Takeaway 01', text: 'Knowing yourself helps identify interests and abilities.' },
      { id: 'l22-2', label: 'Takeaway 02', text: 'Understanding strengths helps with career planning.' },
      { id: 'l22-3', label: 'Takeaway 03', text: 'Weaknesses can be improved through hard work.' },
      { id: 'l22-4', label: 'Takeaway 04', text: 'Describing your strengths and skills is useful in job interviews.' }
    ];
    const grid = document.getElementById('l22-takeaways');
    const miniFill = document.getElementById('l22-mini-fill');
    const miniPct = document.getElementById('l22-mini-pct');

    function sync() {
      const pct = store.getLessonPct(state, 'l2');
      if (miniFill) miniFill.style.width = `${pct}%`;
      if (miniPct) miniPct.textContent = `${pct}%`;
    }
    if (grid) {
      TAKEAWAYS.forEach((tk) => {
        const checked = state.l2Takeaways.includes(tk.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `m2-takeaway-card${checked ? ' is-checked' : ''}`;
        btn.innerHTML = `<span class="m2-tk-check">${CHECK_SVG}</span><div><strong>${tk.label}</strong><span>${tk.text}</span></div>`;
        btn.addEventListener('click', () => {
          btn.classList.toggle('is-checked');
          const i = state.l2Takeaways.indexOf(tk.id);
          if (i === -1) state.l2Takeaways.push(tk.id); else state.l2Takeaways.splice(i, 1);
          store.saveState(state);
          sync();
        });
        grid.appendChild(btn);
      });
    }
    sync();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('l22-year').textContent = new Date().getFullYear();
    initLesson();
    if (window.SkillQuestUI && window.SkillQuestUI.observeReveals) window.SkillQuestUI.observeReveals();
  });
})();
