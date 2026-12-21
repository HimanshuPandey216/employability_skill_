/* ==========================================================================
   SkillQuest — Lesson 1.2 Interactive Behavior
   Covers 7 Online Learning Portals, 11-Step Bharat Skills Walkthrough,
   Local Reflection Journal, Warm-up Note & Lesson 1.2 Takeaways.
   ========================================================================== */

(function () {
  const CHECK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;
  const EXTERNAL_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

  /* ------------------------------------------------------------------------
     1. All 7 Official Online Learning Portals (Workbook pp. 17–18)
     ------------------------------------------------------------------------ */
  const PORTALS = [
    {
      name: 'Bharat Skills Portal',
      domain: 'bharatskills.gov.in',
      url: 'https://bharatskills.gov.in/',
      purpose: 'Access online lessons and study materials for trade skills and employability skills.',
      accent: '#315DA8',
      soft: '#EAF3FF',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
    },
    {
      name: 'eSkill India',
      domain: 'eskillindia.org',
      url: 'https://eskillindia.org/',
      purpose: 'Access free, certified online courses and learning opportunities.',
      accent: '#1FA8A0',
      soft: '#E0F7F5',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`
    },
    {
      name: 'ASEEM',
      domain: 'smis.nsdcindia.org',
      url: 'https://smis.nsdcindia.org/',
      purpose: 'Explore sustainable livelihood opportunities.',
      accent: '#E65D41',
      soft: '#FFE6E0',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`
    },
    {
      name: 'NSDC',
      domain: 'nsdcindia.org',
      url: 'https://nsdcindia.org/',
      purpose: 'Information about vocational skill development, training initiatives, and support for setting up training centers.',
      accent: '#D98F00',
      soft: '#FFF1CC',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>`
    },
    {
      name: 'NIMI Portal',
      domain: 'nimi.gov.in/ver2_/',
      url: 'https://nimi.gov.in/ver2_/',
      purpose: 'Access instructional materials, e-content and question banks for trainees.',
      accent: '#5A54D1',
      soft: '#EBEAFE',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>`
    },
    {
      name: 'NAPS Portal',
      domain: 'apprenticeshipindia.gov.in',
      url: 'https://www.apprenticeshipindia.gov.in/',
      purpose: 'Explore and apply for apprenticeship opportunities relevant to your trade.',
      accent: '#22A06B',
      soft: '#E3F7EE',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`
    },
    {
      name: 'Government Scheme Portals',
      domain: 'india.gov.in/my-government/schemes',
      url: 'https://www.india.gov.in/my-government/schemes',
      purpose: 'Explore information about government welfare schemes.',
      accent: '#B84C8F',
      soft: '#F9E6F2',
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
    }
  ];

  function renderPortals() {
    const grid = document.getElementById('portals-grid');
    if (!grid) return;

    PORTALS.forEach((p, idx) => {
      const card = document.createElement('article');
      card.className = 'portal-card reveal';
      card.style.setProperty('--p-accent', p.accent);
      card.style.setProperty('--p-soft', p.soft);
      card.style.transitionDelay = `${Math.min(idx * 45, 300)}ms`;
      card.innerHTML = `
        <div class="portal-card-top">
          <div class="portal-icon" aria-hidden="true">${p.icon}</div>
          <div>
            <h3>${p.name}</h3>
            <span class="portal-domain">${p.domain}</span>
          </div>
        </div>
        <p>${p.purpose}</p>
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          Visit Portal ${EXTERNAL_SVG}
        </a>
      `;
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     2. 11-Step Bharat Skills Portal Interactive Walkthrough
     ------------------------------------------------------------------------ */
  const STEPS = [
    { num: '01', title: 'Check your internet connectivity', desc: 'Make sure your device is connected to Wi-Fi or mobile data before opening the portal.' },
    { num: '02', title: 'Open a modern web browser', desc: 'Launch a browser such as Google Chrome or Mozilla Firefox on your computer, tablet, or phone.' },
    { num: '03', title: 'Visit bharatskills.gov.in', desc: 'Type the portal address carefully into the browser address bar and press Enter.' },
    { num: '04', title: 'Explore the portal dashboard', desc: 'Look through the available courses, training options, and latest notifications on the home screen.' },
    { num: '05', title: 'Select a training course', desc: 'Choose the course or trade area you are most interested in exploring.' },
    { num: '06', title: 'Explore ITI Blended Learning', desc: 'Check the ITI Blended Learning option for online trade-related learning, where available.' },
    { num: '07', title: 'Use the enrolment option', desc: 'If a course requires registration, click the Enroll button to begin.' },
    { num: '08', title: 'Complete registration', desc: 'Fill in the details requested by the official portal (such as username, email, and a strong private password).' },
    { num: '09', title: 'Log in with your registered details', desc: 'Sign in on the official portal using the credentials you created during registration.' },
    { num: '10', title: 'Explore learning materials', desc: 'Browse course materials, Employability Skills resources, study guides, and practice resources.' },
    { num: '11', title: 'Check alternative login options', desc: 'If currently supported by the portal, explore OTP-based login options under menus such as “Useful Links”.' }
  ];

  function initWalkthrough() {
    const timeline = document.getElementById('bharat-timeline');
    const kicker = document.getElementById('spot-kicker');
    const title = document.getElementById('spot-title');
    const desc = document.getElementById('spot-desc');
    const prevBtn = document.getElementById('step-prev');
    const nextBtn = document.getElementById('step-next');
    if (!timeline || !kicker || !title || !desc) return;

    let current = 0;

    STEPS.forEach((step, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `timeline-step${idx === 0 ? ' is-active' : ''}`;
      btn.innerHTML = `
        <span class="step-badge">${step.num}</span>
        <div>
          <h4>${step.title}</h4>
          <p>${step.desc}</p>
        </div>
      `;
      btn.addEventListener('click', () => setStep(idx));
      timeline.appendChild(btn);
    });

    const stepButtons = Array.from(timeline.querySelectorAll('.timeline-step'));

    function setStep(idx) {
      current = Math.max(0, Math.min(STEPS.length - 1, idx));
      const s = STEPS[current];
      kicker.textContent = `Step ${s.num} of ${STEPS.length}`;
      title.textContent = s.title;
      desc.textContent = s.desc;
      stepButtons.forEach((b, i) => b.classList.toggle('is-active', i === current));
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.textContent = current === STEPS.length - 1 ? 'Restart Guide' : 'Next Step →';
    }

    if (prevBtn) prevBtn.addEventListener('click', () => setStep(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setStep(current === STEPS.length - 1 ? 0 : current + 1));
    setStep(0);
  }

  /* ------------------------------------------------------------------------
     3. Warm-Up Note & Personal Learning Reflection (Saved Locally)
     ------------------------------------------------------------------------ */
  function initReflections() {
    const store = window.Module1Store;
    if (!store) return;
    const state = store.loadState();

    const warmInput = document.getElementById('thinking-online');
    const warmNote = document.getElementById('thinking-save-note');
    const topThree = document.getElementById('ref-top-three');
    const dreamJob = document.getElementById('ref-dream-job');
    const skillsNeeded = document.getElementById('ref-skills-needed');
    const saveBtn = document.getElementById('save-journal-btn');
    const clearBtn = document.getElementById('clear-journal-btn');
    const status = document.getElementById('journal-status');

    // Hydrate saved values
    if (warmInput) warmInput.value = state.reflectionNotes.thinkingOnline || '';
    if (topThree) topThree.value = state.reflectionNotes.topThree || '';
    if (dreamJob) dreamJob.value = state.reflectionNotes.dreamJob || '';
    if (skillsNeeded) skillsNeeded.value = state.reflectionNotes.skillsNeeded || '';

    if (warmInput) {
      let timer;
      warmInput.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.reflectionNotes.thinkingOnline = warmInput.value;
          store.saveState(state);
          if (warmNote) warmNote.style.display = 'inline-flex';
        }, 350);
      });
    }

    function saveJournal() {
      state.reflectionNotes.topThree = topThree ? topThree.value : '';
      state.reflectionNotes.dreamJob = dreamJob ? dreamJob.value : '';
      state.reflectionNotes.skillsNeeded = skillsNeeded ? skillsNeeded.value : '';
      store.saveState(state);
      if (status) {
        status.textContent = '✓ Saved locally in your browser';
        status.style.display = 'inline-flex';
      }
      if (window.SkillQuestUI && window.SkillQuestUI.showToast) {
        window.SkillQuestUI.showToast('Your learning reflection has been saved on this device!');
      }
    }

    if (saveBtn) saveBtn.addEventListener('click', saveJournal);

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (topThree) topThree.value = '';
        if (dreamJob) dreamJob.value = '';
        if (skillsNeeded) skillsNeeded.value = '';
        state.reflectionNotes.topThree = '';
        state.reflectionNotes.dreamJob = '';
        state.reflectionNotes.skillsNeeded = '';
        store.saveState(state);
        if (status) status.style.display = 'none';
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Lesson 1.2 Key Takeaways (Persisted via Module1Store)
     ------------------------------------------------------------------------ */
  const TAKEAWAYS = [
    { id: 'l2-t1', label: 'Takeaway 01', text: 'E-learning means learning online through digital devices such as computers, tablets, and smartphones.' },
    { id: 'l2-t2', label: 'Takeaway 02', text: 'It improves digital skills and creates opportunities to develop job-related skills.' },
    { id: 'l2-t3', label: 'Takeaway 03', text: 'E-learning supports continuous, lifelong learning beyond school and college.' },
    { id: 'l2-t4', label: 'Takeaway 04', text: 'Different portals provide learning resources and career opportunities — such as Bharat Skills, NSDC, NAPS, and NIMI.' }
  ];

  function initTakeaways() {
    const grid = document.getElementById('l2-takeaways');
    const miniFill = document.getElementById('l2-mini-fill');
    const miniPct = document.getElementById('l2-mini-pct');
    const store = window.Module1Store;
    if (!grid || !store) return;

    const state = store.loadState();

    function syncProgress() {
      const pct = store.getLessonPct(state, 'l2');
      if (miniFill) miniFill.style.width = `${pct}%`;
      if (miniPct) miniPct.textContent = `${pct}%`;
    }

    TAKEAWAYS.forEach((t) => {
      const checked = state.lesson2Takeaways.includes(t.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `takeaway-card${checked ? ' is-checked' : ''}`;
      btn.innerHTML = `
        <span class="takeaway-check">${CHECK_SVG}</span>
        <div>
          <strong>${t.label}</strong>
          <span>${t.text}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-checked');
        const idx = state.lesson2Takeaways.indexOf(t.id);
        if (idx === -1) state.lesson2Takeaways.push(t.id);
        else state.lesson2Takeaways.splice(idx, 1);
        state.lesson2Completed = state.lesson2Takeaways.length === TAKEAWAYS.length;
        store.saveState(state);
        syncProgress();
      });
      grid.appendChild(btn);
    });

    syncProgress();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const y = document.getElementById('l2-year');
    if (y) y.textContent = new Date().getFullYear();

    renderPortals();
    initWalkthrough();
    initReflections();
    initTakeaways();

    if (window.SkillQuestUI && typeof window.SkillQuestUI.observeReveals === 'function') {
      window.SkillQuestUI.observeReveals();
    }
  });
})();
