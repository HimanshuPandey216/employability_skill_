/* ==========================================================================
   SkillQuest Grammar Academy — ALL 12 ENGLISH TENSES (Module 6)
   Every tense includes: definition, use, structure, +, -, Y/N, WH,
   5 practical examples, time expressions, mistake, speaking, writing, practice.
   ========================================================================== */

window.ALL_12_TENSES = [
  /* ======================= PRESENT TENSES ======================= */
  {
    id: 'simple-present', group: 'Present', name: 'Simple Present',
    def: 'Shows daily routines, habits, general truths, and permanent facts.',
    when: 'Use it for things you do regularly, universal truths, and facts about people or jobs.',
    structure: 'Subject + V1 / V1(+s/es) + Object',
    pos: 'She works in a company.',
    neg: 'She does not work on Sunday.',
    yn: 'Does she work in a company?',
    wh: 'Where does she work?',
    examples: ['I study English every day.', 'She works in a company.', 'They play cricket on weekends.', 'The sun rises in the east.', 'We attend college at 9 AM.'],
    time: 'always, usually, often, every day, sometimes, never',
    mistake: '✗ He go to college. → ✓ He goes to college. (Add -s/-es for he/she/it!)',
    speaking: '“I wake up at 6:30 AM and practise English for 20 minutes.”',
    writing: '“Our company provides reliable customer support across India.”'
  },
  {
    id: 'present-continuous', group: 'Present', name: 'Present Continuous',
    def: 'Shows an action happening right now or a temporary situation.',
    when: 'Use it for actions in progress at the moment of speaking or around this period.',
    structure: 'Subject + am/is/are + V1-ing + Object',
    pos: 'I am studying English.',
    neg: 'I am not watching TV.',
    yn: 'Are you studying right now?',
    wh: 'What are you studying?',
    examples: ['I am studying grammar now.', 'She is cooking dinner.', 'They are playing cricket.', 'We are preparing for our interview.', 'He is learning MS Excel this month.'],
    time: 'now, right now, at the moment, today, currently, this week',
    mistake: '✗ She cooking now. → ✓ She is cooking now. (Never drop am/is/are!)',
    speaking: '“Sorry, I am working on a report right now. Can I call you in 10 minutes?”',
    writing: '“We are currently reviewing applications for the Chennai office.”'
  },
  {
    id: 'present-perfect', group: 'Present', name: 'Present Perfect',
    def: 'Connects a completed past action to the present moment (experience or result).',
    when: 'Use it when the exact time is NOT important, or when the action affects NOW. Use “has” (he/she/it) and “have” (I/you/we/they).',
    structure: 'Subject + has/have + V3 + Object',
    pos: 'I have completed my work.',
    neg: 'I have not finished the email yet.',
    yn: 'Have you completed your work?',
    wh: 'Where has she visited?',
    examples: ['I have completed my work.', 'She has visited Chennai.', 'They have already sent the resume.', 'He has just joined the team.', 'Have you ever tried online courses?'],
    time: 'already, yet, just, ever, never, recently, so far',
    mistake: '✗ I have seen him yesterday. → ✓ I saw him yesterday. (Specific past time → Simple Past!)',
    speaking: '“Yes, I have worked on group projects during my ITI training.”',
    writing: '“I have attached my updated resume for your consideration.”'
  },
  {
    id: 'present-perfect-continuous', group: 'Present', name: 'Present Perfect Continuous',
    def: 'Shows an action that started in the past and is STILL continuing now.',
    when: 'Use it to emphasise how long something has been happening. Use “since” for starting point, “for” for duration.',
    structure: 'Subject + has/have + been + V1-ing + since/for + time',
    pos: 'I have been studying for two hours.',
    neg: 'I have not been sleeping well lately.',
    yn: 'Has she been working since morning?',
    wh: 'How long have you been learning English?',
    examples: ['I have been studying for two hours.', 'She has been working since morning.', 'They have been waiting for 30 minutes.', 'He has been practising typing since June.', 'We have been building SkillQuest together.'],
    time: 'since (morning, 2022, Monday), for (two hours, three days, a year)',
    mistake: '✗ I am studying since morning. → ✓ I have been studying since morning.',
    speaking: '“I have been practising English daily for the past three months.”',
    writing: '“Our team has been serving clients in this region since 2020.”'
  },

  /* ======================= PAST TENSES ======================= */
  {
    id: 'simple-past', group: 'Past', name: 'Simple Past',
    def: 'Shows an action fully completed at a specific time in the past.',
    when: 'Use it for stories, yesterday’s events, and finished past actions (regular verbs add -ed; irregular verbs change form like go→went).',
    structure: 'Subject + V2 + Object  (Neg/Q: did + V1)',
    pos: 'I visited Delhi.',
    neg: 'She did not attend the call.',
    yn: 'Did you complete your assignment?',
    wh: 'When did they visit the museum?',
    examples: ['I visited Delhi last year.', 'She completed her assignment.', 'They visited the museum yesterday.', 'I walked to school.', 'We worked hard last week.'],
    time: 'yesterday, last week/year, ago, in 2022, earlier today',
    mistake: '✗ She did not went. → ✓ She did not go. (Always V1 after did/didn’t!)',
    speaking: '“Yesterday I attended a workshop on interview skills.”',
    writing: '“During my internship, I managed customer calls and billing.”'
  },
  {
    id: 'past-continuous', group: 'Past', name: 'Past Continuous',
    def: 'Shows an ongoing action in progress at a specific moment in the past.',
    when: 'Often used with “while” and “when” to describe a longer action interrupted by a shorter past event.',
    structure: 'Subject + was/were + V1-ing + Object',
    pos: 'I was studying at 8 PM.',
    neg: 'They were not playing inside.',
    yn: 'Was she reading when you called?',
    wh: 'What were you doing at 5 PM?',
    examples: ['I was studying when the phone rang.', 'They were playing cricket at 4 PM.', 'While I was walking, it started raining.', 'She was preparing slides yesterday evening.', 'We were discussing the project in class.'],
    time: 'while, when, at 8 PM yesterday, all evening',
    mistake: '✗ They was playing. → ✓ They were playing. (Use “were” with you/we/they!)',
    speaking: '“I was travelling home when you sent the message.”',
    writing: '“While our team was testing the app, we spotted a small bug.”'
  },
  {
    id: 'past-perfect', group: 'Past', name: 'Past Perfect',
    def: 'Shows which of TWO past actions happened FIRST.',
    when: 'The earlier past action uses Past Perfect (had + V3); the later past action uses Simple Past (V2).',
    structure: 'Subject + had + V3 + Object',
    pos: 'I had completed my work before he arrived.',
    neg: 'She had not left when I called.',
    yn: 'Had you eaten before the meeting?',
    wh: 'What had they finished before noon?',
    examples: ['I had completed my work before he arrived.', 'She had left before the meeting started.', 'The train had departed when we reached.', 'He had already studied the chapter.', 'They had cleaned the room before guests came.'],
    time: 'before, after, already, by the time, when',
    mistake: '✗ When I arrived, he left already. → ✓ When I arrived, he had already left.',
    speaking: '“I had already saved the file before the power went off.”',
    writing: '“She had completed two years of training before applying.”'
  },
  {
    id: 'past-perfect-continuous', group: 'Past', name: 'Past Perfect Continuous',
    def: 'Shows how long an action had been happening before another past moment.',
    when: 'Use it to emphasise duration leading up to a point in the past.',
    structure: 'Subject + had been + V1-ing + since/for + time',
    pos: 'I had been studying for three hours before dinner.',
    neg: 'He had not been waiting long.',
    yn: 'Had they been working there long?',
    wh: 'How long had she been living in Chennai?',
    examples: ['I had been studying for three hours before dinner.', 'They had been working there for two years.', 'She had been practising since morning.', 'We had been walking for an hour before it rained.', 'He had been waiting for the bus since 8 AM.'],
    time: 'for (duration), since (starting point), before, until',
    mistake: '✗ I had studying for two hours. → ✓ I had been studying for two hours.',
    speaking: '“I was tired because I had been typing reports all morning.”',
    writing: '“Before her promotion, Priya had been assisting HR for two years.”'
  },

  /* ======================= FUTURE TENSES ======================= */
  {
    id: 'simple-future', group: 'Future', name: 'Simple Future',
    def: 'Shows actions that will happen later, promises, quick decisions, and plans.',
    when: 'Use “will + V1” for predictions/promises/quick decisions, “going to + V1” for pre-decided plans/intentions, and “shall” for polite offers/suggestions.',
    structure: 'Subject + will + V1 + Object',
    pos: 'I will call you tomorrow.',
    neg: 'We will not miss the training.',
    yn: 'Will you attend the meeting?',
    wh: 'When will you submit the form?',
    examples: ['I will call you tomorrow.', 'We will attend the meeting.', 'I am going to learn Excel next week.', 'She will finish the task on time.', 'Shall we start the presentation?'],
    time: 'tomorrow, next week/month, soon, later, tonight',
    mistake: '✗ I will calls you. → ✓ I will call you. (Always V1 after will!)',
    speaking: '“I will share the updated slides before 5 PM today.”',
    writing: '“We will notify shortlisted candidates by Friday.”'
  },
  {
    id: 'future-continuous', group: 'Future', name: 'Future Continuous',
    def: 'Shows an action that will be in progress at a particular time in the future.',
    when: 'Use it when picturing what someone will be doing at a future moment.',
    structure: 'Subject + will be + V1-ing + Object',
    pos: 'I will be studying tomorrow morning.',
    neg: 'She will not be working on Sunday.',
    yn: 'Will you be attending at 10 AM?',
    wh: 'Where will you be travelling next week?',
    examples: ['I will be studying tomorrow.', 'She will be travelling next week.', 'This time tomorrow, we will be writing the exam.', 'They will be hosting clients at 3 PM.', 'He will be practising English every evening.'],
    time: 'at this time tomorrow, next week, at 3 PM tomorrow',
    mistake: '✗ I will studying tomorrow. → ✓ I will be studying tomorrow.',
    speaking: '“I will be presenting our project at 11 AM on Wednesday.”',
    writing: '“Our office will be operating on reduced hours next Monday.”'
  },
  {
    id: 'future-perfect', group: 'Future', name: 'Future Perfect',
    def: 'Shows an action that will be finished BEFORE a specific future deadline.',
    when: 'Use it with “by” + future time (by Monday, by evening, by next year).',
    structure: 'Subject + will have + V3 + Object',
    pos: 'I will have completed the project by Monday.',
    neg: 'They will not have left by 5 PM.',
    yn: 'Will she have reached home by evening?',
    wh: 'How many lessons will you have finished by Sunday?',
    examples: ['I will have completed the project by Monday.', 'She will have reached home by evening.', 'By 2027, he will have graduated.', 'We will have practised all 12 tenses by Friday.', 'The team will have sent the email by noon.'],
    time: 'by Monday, by evening, by tomorrow, by next year, before 6 PM',
    mistake: '✗ I will have complete it. → ✓ I will have completed it. (Use V3!)',
    speaking: '“Don’t worry — I will have finished the slides by tomorrow morning.”',
    writing: '“All candidates will have received feedback by June 30th.”'
  },
  {
    id: 'future-perfect-continuous', group: 'Future', name: 'Future Perfect Continuous',
    def: 'Shows how LONG an action will have continued up to a future point.',
    when: 'Commonly used in career and milestone statements (“By next month, I will have been working here for one year.”).',
    structure: 'Subject + will have been + V1-ing + since/for + time',
    pos: 'By next month, I will have been working here for one year.',
    neg: 'She will not have been travelling for long.',
    yn: 'Will you have been studying for three hours by 5 PM?',
    wh: 'How long will they have been building it by December?',
    examples: ['By next month, I will have been working here for one year.', 'By 5 PM, she will have been studying for three hours.', 'By June, we will have been living in Chennai for five years.', 'At noon, he will have been driving for four hours.', 'By Friday, they will have been training for two weeks.'],
    time: 'by next month + for…, by 5 PM + for…, by 2028',
    mistake: '✗ By 5 PM I will working for 3 hours. → ✓ By 5 PM I will have been working for 3 hours.',
    speaking: '“By December, I will have been learning English for a full year!”',
    writing: '“By Q4, our team will have been collaborating with this client for three years.”'
  }
];

window.TENSE_COMPARISONS = [
  {
    pair: 'Simple Present vs Present Continuous',
    a: 'I study English every day. (Routine / habit)',
    b: 'I am studying English right now. (Happening at this moment)',
    tip: 'Ask yourself: Is it a repeated habit or happening right now?'
  },
  {
    pair: 'Present Perfect vs Simple Past',
    a: 'I have completed my work. (Focus on present result — no exact past time)',
    b: 'I completed my work yesterday. (Specific finished time: yesterday)',
    tip: 'If you mention yesterday / last week / in 2022, use Simple Past!'
  },
  {
    pair: 'Past Simple vs Past Continuous',
    a: 'The phone rang. (Short completed event)',
    b: 'I was studying when the phone rang. (Longer background action)',
    tip: 'Use Past Continuous for the ongoing background scene.'
  },
  {
    pair: 'Past Perfect vs Simple Past',
    a: 'She had left (1st action) before the meeting started (2nd action).',
    b: 'Use had + V3 to clearly show which past action happened earlier.',
    tip: 'Two past events? Earlier = Past Perfect.'
  },
  {
    pair: 'Will vs Going To',
    a: 'I will help you! (Quick decision made right now / promise)',
    b: 'I am going to study tonight. (Already planned intention)',
    tip: 'Instant decision = will. Prior plan = going to.'
  },
  {
    pair: 'Future Continuous vs Future Perfect',
    a: 'At 5 PM, I will be studying. (In progress at 5 PM)',
    b: 'By 5 PM, I will have finished studying. (Already completed before 5 PM)',
    tip: '“At” → in progress. “By” → completed!'
  }
];

window.TENSE_CONVERTER_PRESETS = {
  play: {
    label: 'I play cricket.',
    forms: {
      'Simple Present': 'I play cricket.',
      'Present Continuous': 'I am playing cricket.',
      'Present Perfect': 'I have played cricket.',
      'Present Perfect Continuous': 'I have been playing cricket for two hours.',
      'Simple Past': 'I played cricket yesterday.',
      'Past Continuous': 'I was playing cricket at 5 PM.',
      'Past Perfect': 'I had played cricket before dinner.',
      'Past Perfect Continuous': 'I had been playing cricket for an hour before it rained.',
      'Simple Future': 'I will play cricket tomorrow.',
      'Future Continuous': 'I will be playing cricket at 5 PM tomorrow.',
      'Future Perfect': 'I will have played cricket by evening.',
      'Future Perfect Continuous': 'By 6 PM, I will have been playing cricket for two hours.'
    }
  },
  study: {
    label: 'She studies English.',
    forms: {
      'Simple Present': 'She studies English.',
      'Present Continuous': 'She is studying English.',
      'Present Perfect': 'She has studied English.',
      'Present Perfect Continuous': 'She has been studying English since morning.',
      'Simple Past': 'She studied English yesterday.',
      'Past Continuous': 'She was studying English when I called.',
      'Past Perfect': 'She had studied English before the exam.',
      'Past Perfect Continuous': 'She had been studying English for three hours before dinner.',
      'Simple Future': 'She will study English tomorrow.',
      'Future Continuous': 'She will be studying English next week.',
      'Future Perfect': 'She will have studied English by Monday.',
      'Future Perfect Continuous': 'By 5 PM, she will have been studying English for three hours.'
    }
  },
  work: {
    label: 'They work in Chennai.',
    forms: {
      'Simple Present': 'They work in Chennai.',
      'Present Continuous': 'They are working in Chennai.',
      'Present Perfect': 'They have worked in Chennai.',
      'Present Perfect Continuous': 'They have been working in Chennai since 2023.',
      'Simple Past': 'They worked in Chennai last year.',
      'Past Continuous': 'They were working in Chennai when we met.',
      'Past Perfect': 'They had worked in Chennai before moving.',
      'Past Perfect Continuous': 'They had been working in Chennai for two years.',
      'Simple Future': 'They will work in Chennai next month.',
      'Future Continuous': 'They will be working in Chennai next week.',
      'Future Perfect': 'They will have worked in Chennai for a year by June.',
      'Future Perfect Continuous': 'By next month, they will have been working in Chennai for one year.'
    }
  }
};
