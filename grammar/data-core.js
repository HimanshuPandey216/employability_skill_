/* ==========================================================================
   SkillQuest Grammar Academy — Core Curriculum Data (17 Modules)
   Includes ALL concepts & examples from Basic English Grammar.docx & Grammar Notes.doc
   plus complete standard English grammar teaching expansions.
   ========================================================================== */

window.GRAMMAR_META = [
  { num: 1, title: 'Introduction to English Grammar', level: 'Beginner', time: '25 mins', color: '#315DA8', soft: '#EAF3FF', desc: 'What grammar is, why it matters, subject & predicate, S+V+O word order, and basic rules.' },
  { num: 2, title: 'Parts of Speech (All 8)', level: 'Beginner', time: '45 mins', color: '#5A54D1', soft: '#EBEAFE', desc: 'Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection in depth.' },
  { num: 3, title: 'Sentence Structure & Sentence Types', level: 'Beginner', time: '40 mins', color: '#1FA8A0', soft: '#E0F7F5', desc: 'Objects, complements, clauses, simple/compound/complex sentences, and word-order builder.' },
  { num: 4, title: 'Articles: A, An and The', level: 'Beginner', time: '25 mins', color: '#22A06B', soft: '#E3F7EE', desc: 'Vowel vs consonant sounds, definite/indefinite rules, zero-article cases, and practice.' },
  { num: 5, title: 'Subject-Verb Agreement', level: 'Beginner', time: '30 mins', color: '#D98F00', soft: '#FFF1CC', desc: 'Singular/plural rules, he/she/it + s/es, compound subjects, either/or, and collective nouns.' },
  { num: 6, title: 'Complete English Tenses (All 12)', level: 'Intermediate', time: '90 mins', color: '#E65D41', soft: '#FFE6E0', desc: 'Dedicated dashboard for all 12 tenses, timeline, comparison table, converter & practice.' },
  { num: 7, title: 'Modal Verbs', level: 'Intermediate', time: '35 mins', color: '#B84C8F', soft: '#F9E6F2', desc: 'Can, could, may, might, must, should, would, ought to, have to, and polite requests.' },
  { num: 8, title: 'Active and Passive Voice', level: 'Intermediate', time: '40 mins', color: '#2589D8', soft: '#E4F2FC', desc: 'Flip Object-Verb-Subject, “to be” verbs, tense compatibility, and omitting the doer.' },
  { num: 9, title: 'Direct and Indirect Speech', level: 'Intermediate', time: '40 mins', color: '#315DA8', soft: '#EAF3FF', desc: 'Reporting statements, questions, commands, and requests with pronoun, tense & time shifts.' },
  { num: 10, title: 'Prepositions in Detail', level: 'Intermediate', time: '35 mins', color: '#1FA8A0', soft: '#E0F7F5', desc: 'In, on, at, by, between, among, during, since, for, until, and prepositional phrases.' },
  { num: 11, title: 'Conjunctions & Connecting Sentences', level: 'Intermediate', time: '30 mins', color: '#22A06B', soft: '#E3F7EE', desc: 'Coordinating, subordinating, and correlative conjunctions to join ideas smoothly.' },
  { num: 12, title: 'Question Formation & WH Questions', level: 'Intermediate', time: '30 mins', color: '#D98F00', soft: '#FFF1CC', desc: 'All WH words, Yes/No questions, Do/Does/Did/Is/Have/Modals, and correct word order.' },
  { num: 13, title: 'Conditional Sentences', level: 'Advanced', time: '35 mins', color: '#5A54D1', soft: '#EBEAFE', desc: 'Zero, First, Second, Third, and Mixed conditionals with real-life everyday scenarios.' },
  { num: 14, title: 'Punctuation & Capitalisation', level: 'Beginner', time: '25 mins', color: '#B84C8F', soft: '#F9E6F2', desc: 'Full stop, comma, ?, !, apostrophe, quotes, colon, semicolon, and capital letters.' },
  { num: 15, title: 'Common Grammar Errors', level: 'Intermediate', time: '35 mins', color: '#E65D41', soft: '#FFE6E0', desc: 'Fix everyday mistakes with clear explanations and play the Grammar Mistake Detective.' },
  { num: 16, title: 'Speaking Grammar & Daily Conversation', level: 'Advanced', time: '60 mins', color: '#1FA8A0', soft: '#E0F7F5', desc: 'Speaking Studio: 10 real-life dialogues from introductions to workplace interviews.' },
  { num: 17, title: 'Writing Grammar & Practical Writing', level: 'Advanced', time: '60 mins', color: '#315DA8', soft: '#EAF3FF', desc: 'Writing Studio: paragraphs, emails, WhatsApp updates, applications & live checklist.' }
];

window.GRAMMAR_LESSONS = {
  1: {
    intro: 'Welcome to English Grammar! You do not need to know any fancy terms to start. Grammar is simply the set of rules that helps us speak and write English clearly so others understand us easily.',
    sections: [
      {
        title: '1. What is Grammar & Why Does It Matter?',
        body: 'Grammar is the set of rules that helps us speak and write English correctly. Just like traffic rules keep roads safe and smooth, grammar rules keep our sentences clear!',
        bullets: [
          'Helps us communicate clearly in daily life.',
          'Improves confidence when speaking to teachers, friends, and employers.',
          'Reduces misunderstandings and embarrassing mistakes.',
          'Essential for job interviews, emails, college, and workplace communication.'
        ],
        examples: ['I <mark>am</mark> happy.', 'She <mark>is</mark> a student.', 'They <mark>play</mark> cricket.', 'He <mark>goes</mark> to college.']
      },
      {
        title: '2. Correct vs Incorrect English (and WHY)',
        body: 'Always notice <em>why</em> a sentence is wrong — that makes fixing future sentences easy!',
        compares: [
          { bad: 'I are happy.', ok: 'I am happy.', why: 'The subject “I” always takes “am” in the present, never “are”.' },
          { bad: 'The cat run fast.', ok: 'The cat runs fast.', why: 'One singular subject (“the cat”) needs -s on the verb in Simple Present.' },
          { bad: 'he lives in chennai', ok: 'He lives in Chennai.', why: 'Start sentences and proper place names with capital letters, and end with a full stop (.).' },
          { bad: 'Cricket they play.', ok: 'They play cricket.', why: 'Standard English follows Subject + Verb + Object order.' }
        ]
      },
      {
        title: '3. Basic Sentence Rules: Subject, Verb & Predicate',
        body: 'Every complete sentence must have a <strong>Subject</strong> (who or what the sentence is about) and a <strong>Verb</strong> (the action or state). Together with the rest of the sentence, the verb forms the <strong>Predicate</strong> (what the subject does or is).',
        formula: '<span>Subject</span> + <span>Verb</span> (+ <span>Object</span>)  |  Example: <span>She</span> + <span>eats</span> + <span>an apple</span>.',
        examples: [
          '<mark>The cat</mark> (subject) <mark>runs</mark> (verb).',
          '<mark>The bird</mark> (noun/subject) <mark>flew</mark> (verb).',
          'Subject: <mark>The angry bird</mark>  |  Predicate: <mark>flew across the sky.</mark>',
          'Subject: <mark>Ravi</mark>  |  Verb: <mark>lives</mark>  |  Details: in Chennai.'
        ],
        note: 'Basic rules checklist: 1) Every sentence needs a Subject + Verb. 2) Start with a CAPITAL letter. 3) End with proper punctuation (. ? !). 4) Follow Subject + Verb + Object word order.'
      }
    ],
    practice: [
      { prompt: 'Which sentence is grammatically correct?', opts: ['I are ready.', 'I am ready.', 'I is ready.'], ans: 1, exp: 'With the subject “I”, always use “am” in the present.' },
      { prompt: 'In “The angry bird flew across the sky”, what is the predicate?', opts: ['The angry bird', 'angry', 'flew across the sky'], ans: 2, exp: 'The predicate tells what the subject does or is.' },
      { prompt: 'Which order follows standard English word order?', opts: ['She eats an apple.', 'An apple she eats.', 'Eats she an apple.'], ans: 0, exp: 'Standard English statements follow Subject + Verb + Object.' }
    ]
  },

  2: {
    intro: 'Parts of Speech are categories of words based on their job in a sentence. There are 8 Parts of Speech. Easy memory trick from Grammar Notes: <strong>“Nice People Visit All Amazing Places Carrying Ice-creams”</strong> (Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, Interjection)!',
    sections: [
      {
        title: '1. Noun (Naming Word)',
        body: 'A noun names a <strong>person, place, thing, animal, or idea</strong>. Nouns can be Common (city, student), Proper (Chennai, Ravi, Rebecca), Concrete (pen, table), Abstract (honesty, happiness), Countable (pen → pens), or Uncountable (water, sugar). Most plurals add <em>-s</em> (car → cars), while irregular plurals change form (child → children, man → men).',
        examples: ['<mark>Rebecca</mark> lives in <mark>Chennai</mark>.', 'The <mark>student</mark> carries a <mark>bag</mark>.', 'We need <mark>water</mark> and <mark>sugar</mark>. (uncountable)', 'Two <mark>children</mark> played with a <mark>dog</mark>. (irregular plural)'],
        note: 'Speaking & Writing tip: Always capitalise Proper Nouns (Ravi, Chennai, Monday). Never add -s to uncountable nouns like “waters” or “sugars” for general amounts.'
      },
      {
        title: '2. Pronoun (Replacing Word)',
        body: 'A pronoun replaces a noun so we don’t repeat the same name again and again. Types include: <strong>Personal</strong> (I, you, he, she, it, we, they), <strong>Object</strong> (me, him, her, us, them), <strong>Possessive</strong> (mine, yours, hers, theirs), <strong>Reflexive</strong> (myself, yourself), <strong>Demonstrative</strong> (this, that, these, those), <strong>Interrogative</strong> (who, what, which), <strong>Relative</strong> (who, which, that), and <strong>Indefinite</strong> (everyone, someone, nobody).',
        examples: ['<mark>Rani</mark> is a teacher. <mark>She</mark> teaches English.', '<mark>Rebecca</mark> is a trainer. <mark>She</mark> teaches students.', '<mark>Ravi</mark> is absent → <mark>He</mark> is absent.', '<mark>Divya</mark> is studying → <mark>She</mark> is studying.'],
        compares: [{ bad: 'Me went to college.', ok: 'I went to college.', why: 'Use subject pronoun “I” before the verb, not object pronoun “me”.' }]
      },
      {
        title: '3. Verb (Action or State Word)',
        body: 'A verb shows an <strong>action</strong> (eat, run, write, speak, jump, walk, sit) or a <strong>state of being</strong> (am, is, are, was, were). Verbs also include <strong>Helping verbs</strong> (do, have, will, am), <strong>Main verbs</strong>, <strong>Regular</strong> (walk → walked) & <strong>Irregular</strong> (go → went), <strong>Transitive</strong> (needs an object: “She reads books.”) & <strong>Intransitive</strong> (“The bird flew.”), and <strong>Modal verbs</strong> (can, should, must).',
        examples: ['He <mark>is</mark> happy. (state verb)', 'She <mark>speaks</mark> clearly. (action verb)', 'They <mark>are</mark> <mark>studying</mark> now. (helping + main verb)'],
        compares: [{ bad: 'She do not know.', ok: 'She does not know.', why: 'Singular third-person “she” pairs with “does”.' }]
      },
      {
        title: '4. Adjective (Describing Word)',
        body: 'An adjective describes a noun (colour, size, quality, number). It can sit <strong>before a noun</strong> (“the angry bird”) or <strong>after a be-verb</strong> (“the bird is angry”). Types: Descriptive (tall, smart), Quantitative (two, many), Demonstrative (this, those), Possessive (my, her), Comparative (taller, better), Superlative (tallest, best). Typical order: Opinion → Size → Age → Shape → Colour → Material.',
        examples: ['A <mark>big</mark> house, a <mark>red</mark> flower.', 'My friend is <mark>kind</mark>, <mark>helpful</mark> and <mark>hardworking</mark>.', 'She is a <mark>smart</mark> student in a <mark>tall</mark> building.']
      },
      {
        title: '5. Adverb (Describes a Verb, Adjective, or Adverb)',
        body: 'An adverb often tells <strong>how</strong> an action happens (many end in <em>-ly</em>). Types: <strong>Manner</strong> (quickly, slowly, carefully, sincerely), <strong>Time</strong> (yesterday, tomorrow, now), <strong>Place</strong> (here, there, outside), <strong>Frequency</strong> (always, regularly, never), and <strong>Degree</strong> (very, too, quite).',
        examples: ['The bird ate <mark>quickly</mark>.', 'She speaks <mark>clearly</mark>.', 'He runs <mark>fast</mark>.', 'I study <mark>regularly</mark> and <mark>carefully</mark>.'],
        compares: [{ bad: 'She speaks clear.', ok: 'She speaks clearly.', why: 'Use the adverb “clearly” to describe the verb “speaks”.' }]
      },
      {
        title: '6. Preposition (Position, Time & Relationship)',
        body: 'Shows relationship between a noun/pronoun and other words. Categories: <strong>Place</strong> (in, on, under, between, behind), <strong>Time</strong> (at 5 pm, on Monday, in June), <strong>Movement/Direction</strong> (into, onto, to, from). Prepositional phrases add extra detail and may need a comma at the start of a sentence.',
        examples: ['The book is <mark>on</mark> the table.', 'It is <mark>under</mark> the chair and <mark>in</mark> the bag.', 'We meet <mark>at</mark> 5 pm.', '<mark>After lunchtime,</mark> the bird ate seeds.']
      },
      {
        title: '7. Conjunction (Joining Word)',
        body: 'Joins words, phrases, or sentences! <strong>Coordinating</strong> (and = add, but = contrast, or = choice, so), <strong>Subordinating</strong> (because, although, while, unless), and <strong>Correlative</strong> (either/or, neither/nor, not only/but also).',
        examples: ['I like tea <mark>but</mark> not coffee.', '<mark>Ravi and Divya</mark> attended class.', 'I studied hard <mark>because</mark> I had an exam.', 'I was tired, <mark>but</mark> I completed my work.']
      },
      {
        title: '8. Interjection (Emotion Word)',
        body: 'Short words that express strong, sudden emotions — usually followed by an exclamation mark (!). Great for natural speaking!',
        examples: ['<mark>Wow!</mark> What a beautiful mountain!', '<mark>Hurray!</mark> We passed the test!', '<mark>Alas!</mark> We missed the train.', '<mark>Oh!</mark> I forgot my umbrella.']
      }
    ],
    practice: [
      { prompt: 'In “She speaks clearly”, what part of speech is “clearly”?', opts: ['Adjective', 'Adverb', 'Pronoun'], ans: 1, exp: '“Clearly” describes how she speaks (a verb), so it is an adverb.' },
      { prompt: 'Join: “I was tired. I completed my work.”', opts: ['I was tired or I completed my work.', 'I was tired but I completed my work.', 'I was tired because I completed my work.'], ans: 1, exp: '“But” shows contrast between feeling tired and finishing the task.' },
      { prompt: 'Replace the noun: “Divya is studying.”', opts: ['He is studying.', 'They is studying.', 'She is studying.'], ans: 2, exp: '“She” replaces a singular female noun.' }
    ]
  },

  3: {
    intro: 'Understand how English sentences are built — from simple Subject + Verb sentences to Compound, Complex, and Compound-Complex sentences — then try arranging real words in our Sentence Builder!',
    sections: [
      {
        title: '1. Core Building Blocks: Subject, Predicate, Object & Complement',
        body: 'Master these 5 roles and every English sentence becomes transparent:',
        bullets: [
          '<strong>Subject:</strong> Who or what the sentence is about (“The angry bird”).',
          '<strong>Predicate:</strong> What the subject does or is (“flew across the sky”).',
          '<strong>Direct Object:</strong> The noun receiving the action (“The bird ate <em>seeds</em>.”).',
          '<strong>Indirect Object:</strong> Receiver of the direct object (“The bird gave seeds to <em>me</em>.”).',
          '<strong>Subject Complement:</strong> Describes the subject after a be-verb (“The bird is <em>green</em>.” / “The bird is <em>a dancer</em>.”).'
        ],
        formula: '<span>S</span> + <span>V</span> (The bird flew.)  |  <span>S</span> + <span>V</span> + <span>O</span> (She reads books.)'
      },
      {
        title: '2. Compound Subject, Compound Predicate & Clauses',
        body: 'An <strong>Independent Clause</strong> can stand alone (“The plane flew.”). A <strong>Dependent Clause</strong> begins with words like <em>because, when, that, which</em> and cannot stand alone (“When the bird sang…” is incomplete!).',
        examples: [
          '<strong>Compound Subject:</strong> <mark>The bird and the plane</mark> flew.',
          '<strong>Compound Predicate:</strong> The bird <mark>flew and sang</mark>.',
          '<strong>Independent Clause:</strong> <mark>The plane flew.</mark> (Complete thought!)',
          '<strong>Dependent Clause:</strong> <mark>When the bird sang...</mark> (Needs more info!)'
        ]
      },
      {
        title: '3. Four Structures of Sentences',
        body: 'Combine clauses to sound more natural and fluent in writing and speaking:',
        bullets: [
          '<strong>Simple:</strong> 1 independent clause — “They learn logistics.”',
          '<strong>Compound:</strong> 2 independent clauses joined by and/but/or/so — “The bird sang and the plane flew.”',
          '<strong>Complex:</strong> 1 independent + 1 dependent clause — “When the bird sang, the plane flew.”',
          '<strong>Compound-Complex:</strong> 2+ independent + 1+ dependent — “When I arrived, Ravi read a book and Divya took notes.”'
        ]
      },
      {
        title: '4. Four Purpose Types of Sentences',
        examples: [
          '<strong>Declarative (statement):</strong> I play cricket.',
          '<strong>Interrogative (question):</strong> Where are you going?',
          '<strong>Imperative (command/request — subject “you” is understood):</strong> Go away! / Please sit down.',
          '<strong>Exclamatory (strong feeling):</strong> What a wonderful day!'
        ]
      }
    ],
    widget: 'sentence-builder',
    practice: [
      { prompt: 'Arrange: “football / play / they”', opts: ['Play football they.', 'They play football.', 'Football they play.'], ans: 1, exp: 'Follow Subject (“They”) + Verb (“play”) + Object (“football”).' },
      { prompt: 'Which is a dependent (incomplete) clause?', opts: ['The plane flew.', 'When the bird sang...', 'She reads books.'], ans: 1, exp: 'A clause starting with “when” cannot stand alone as a full sentence.' }
    ]
  },

  4: {
    intro: 'Articles (<strong>a</strong>, <strong>an</strong>, <strong>the</strong>) are tiny words that make your English sound instantly natural! Remember the golden rule: choose <strong>a</strong> or <strong>an</strong> based on the <strong>sound</strong>, not just the spelling.',
    sections: [
      {
        title: '1. Indefinite Articles: A vs AN',
        body: 'Use <strong>a</strong> before singular countable nouns starting with a <strong>consonant sound</strong>. Use <strong>an</strong> before singular countable nouns starting with a <strong>vowel sound</strong> (a, e, i, o, u sounds).',
        examples: ['<mark>a</mark> book, <mark>a</mark> car, <mark>a</mark> university (“yoo” sound!)', '<mark>an</mark> apple, <mark>an</mark> umbrella, <mark>an</mark> hour (silent “h” → vowel sound!)'],
        compares: [{ bad: 'I saw a apple and an university.', ok: 'I saw an apple and a university.', why: '“Apple” begins with a vowel sound (an); “university” begins with a “y” consonant sound (a).' }]
      },
      {
        title: '2. Definite Article: THE',
        body: 'Use <strong>the</strong> when talking about a <strong>specific</strong> or unique person, place, or thing that both the speaker and listener know about.',
        examples: ['<mark>The</mark> sun rises in the east. (only one!)', '<mark>The</mark> moon looks bright tonight.', '<mark>The</mark> teacher explained the lesson. (specific teacher)']
      },
      {
        title: '3. Plural, Uncountable & Zero Article Cases',
        body: 'Never use <em>a/an</em> with plural or uncountable nouns (water, sugar, advice, information). Use NO article when talking generally about plural or uncountable nouns, countries, or languages.',
        examples: ['I like <mark>music</mark>. (no article — general)', 'She drinks <mark>water</mark> daily. (uncountable — no “a”)', 'I live in <mark>Chennai</mark>. (no article before most cities/countries)']
      }
    ],
    widget: 'articles-lab',
    practice: [
      { prompt: 'Fill in the blank: “___ apple a day keeps the doctor away.”', opts: ['A', 'An', 'The'], ans: 1, exp: '“Apple” starts with a vowel sound, so use “An”.' },
      { prompt: 'Fill in the blank: “___ moon is shining brightly.”', opts: ['A', 'An', 'The'], ans: 2, exp: 'There is only one moon — use specific article “The”.' }
    ]
  },

  5: {
    intro: 'Subject-Verb Agreement simply means the verb must match the subject in number: <strong>Singular Subject → Singular Verb</strong>, <strong>Plural Subject → Plural Verb</strong>.',
    sections: [
      {
        title: '1. Core Present-Tense Rule',
        formula: '<span>He / She / It</span> → verb + <span>s / es</span>  |  <span>I / You / We / They</span> → <span>base verb</span>',
        examples: ['He <mark>works</mark> in a company.', 'She <mark>studies</mark> English.', 'They <mark>work</mark> together.', 'We <mark>study</mark> daily.'],
        compares: [
          { bad: 'He go to school.', ok: 'He goes to school.', why: 'Singular subject “He” needs “-es” on “go”.' },
          { bad: 'They is ready.', ok: 'They are ready.', why: 'Plural subject “They” takes “are”, not “is”.' }
        ]
      },
      {
        title: '2. Tricky Subjects Made Simple',
        bullets: [
          '<strong>Compound subjects with AND:</strong> Usually plural — “Ravi and Divya <em>are</em> here.”',
          '<strong>Either / Or &amp; Neither / Nor:</strong> Verb matches the <em>closer</em> subject — “Neither Ravi nor his friends <em>are</em> late.”',
          '<strong>Everyone, Someone, Nobody, Everybody:</strong> Always SINGULAR — “Everyone <em>wants</em> to succeed.”',
          '<strong>Collective nouns (team, family, class):</strong> Usually singular as one group — “The team <em>is</em> practising.”'
        ]
      }
    ],
    practice: [
      { prompt: 'Choose the correct verb: “He (work/works) in a company.”', opts: ['work', 'works'], ans: 1, exp: '“He” is third-person singular → add -s: “works”.' },
      { prompt: 'Choose the correct verb: “They (play/plays) football.”', opts: ['play', 'plays'], ans: 0, exp: '“They” is plural → use base verb “play”.' },
      { prompt: 'Choose the correct verb: “Everyone ___ ready for the class.”', opts: ['is', 'are'], ans: 0, exp: '“Everyone” is treated as singular → use “is”.' }
    ]
  },

  7: {
    intro: 'Modal verbs are special helping verbs that add meaning like <strong>ability, permission, possibility, obligation, advice, requests, offers,</strong> and <strong>suggestions</strong>. Always follow a modal with the base verb (V1)!',
    sections: [
      {
        title: '1. Complete Modal Verbs Guide',
        table: {
          headers: ['Modal', 'Main Use', 'Example'],
          rows: [
            ['Can', 'Ability / informal request', 'Can you help me? / I can type fast.'],
            ['Could', 'Past ability / polite request', 'Could you please explain this?'],
            ['May', 'Formal permission / possibility', 'May I come in? / It may rain today.'],
            ['Might', 'Smaller possibility', 'She might join us later.'],
            ['Must', 'Strong obligation / rule', 'I must complete my assignment.'],
            ['Should / Ought to', 'Advice / right thing to do', 'You should practise English daily.'],
            ['Would', 'Polite request / offer / preference', 'Would you like some tea?'],
            ['Will / Shall', 'Future / willingness / suggestion', 'I will call you. / Shall we begin?'],
            ['Have to / Has to / Need to', 'External obligation / necessity', 'He has to wear a helmet at work.']
          ]
        }
      },
      {
        title: '2. Common Mistake to Avoid',
        compares: [
          { bad: 'She cans speak English.', ok: 'She can speak English.', why: 'Never add -s to a modal verb.' },
          { bad: 'You must to go now.', ok: 'You must go now.', why: 'Do not use “to” after can, could, must, should, may, might, or would.' }
        ]
      }
    ],
    practice: [
      { prompt: 'Which is the most polite way to ask a manager for help?', opts: ['Give me help.', 'Could you please explain this?'], ans: 1, exp: '“Could you please…” sounds respectful and professional.' },
      { prompt: 'Which modal expresses strong advice?', opts: ['should', 'might'], ans: 0, exp: '“Should” is used to give advice.' }
    ]
  },

  8: {
    intro: 'In <strong>Active Voice</strong>, the subject does the action. In <strong>Passive Voice</strong>, the focus shifts to the receiver of the action (Object → Verb → Subject)!',
    sections: [
      {
        title: '1. Active vs Passive Transformation',
        formula: 'Active: <span>The bird</span> (S) <span>ate</span> (V) <span>the seeds</span> (O).  →  Passive: <span>The seeds</span> <span>were eaten</span> by <span>the bird</span>.',
        bullets: [
          'Passive voice uses a <strong>“to be” verb</strong> (is, am, are, was, were, being, been) + <strong>V3 (past participle)</strong>.',
          '<strong>When passive is useful:</strong> When the action matters more than the person doing it, or in formal reports.',
          '<strong>Omitting the doer:</strong> “The seeds were eaten.” (No need to mention “by the bird” if it is unknown or obvious!)'
        ],
        examples: [
          'Present Simple: She writes an email. → An email <mark>is written</mark> by her.',
          'Past Simple: The team built the bridge. → The bridge <mark>was built</mark> by the team.',
          'Future Simple: They will finish the task. → The task <mark>will be finished</mark> by them.',
          'Present Continuous: He is fixing the laptop. → The laptop <mark>is being fixed</mark> by him.'
        ],
        note: 'Not every sentence sounds natural in passive voice! Intransitive verbs (sleep, arrive, happen, fly) have no object and cannot become passive.'
      }
    ],
    widget: 'passive-converter',
    practice: [
      { prompt: 'Convert to passive: “The bird ate the seeds.”', opts: ['The seeds were eaten by the bird.', 'The seeds are eat by the bird.'], ans: 0, exp: 'Past tense + plural object → “were eaten”.' }
    ]
  },

  9: {
    intro: 'Use <strong>Direct Speech</strong> to quote someone’s exact words inside quotation marks. Use <strong>Indirect (Reported) Speech</strong> to tell someone else what was said without repeating the exact quotes.',
    sections: [
      {
        title: '1. Key Changes in Indirect Speech',
        bullets: [
          '<strong>Reporting verbs:</strong> said, told, asked, requested, ordered, advised.',
          '<strong>Pronoun changes:</strong> “I” → “he/she”, “my” → “his/her”, “we” → “they”.',
          '<strong>Tense shift (backshift):</strong> am/is → was, are → were, play → played, will → would, can → could.',
          '<strong>Time &amp; Place shifts:</strong> today → that day, tomorrow → the next day, yesterday → the previous day, now → then, here → there.'
        ],
        examples: [
          'Direct: He said, “I am busy.” → Indirect: He said that <mark>he was busy</mark>.',
          'Question: She asked, “Where do you live?” → Indirect: She asked where <mark>I lived</mark>.',
          'Command: The teacher said, “Open your book.” → Indirect: The teacher told us <mark>to open our books</mark>.',
          'Request: He said, “Please help me.” → Indirect: He requested me <mark>to help him</mark>.'
        ]
      }
    ],
    practice: [
      { prompt: 'Report: He said, “I am busy.”', opts: ['He said that he was busy.', 'He said that I am busy.'], ans: 0, exp: 'Pronoun “I” changes to “he” and “am” shifts to “was”.' }
    ]
  },

  10: {
    intro: 'Prepositions show <strong>place, time, movement,</strong> and <strong>direction</strong>. Small switches like <em>in / on / at</em> change the whole meaning!',
    sections: [
      {
        title: '1. Essential Prepositions Map',
        table: {
          headers: ['Group', 'Prepositions', 'Clear Examples'],
          rows: [
            ['Place (General → Exact)', 'in, on, at', 'I live in Chennai. · The book is on the table. · Wait at the gate.'],
            ['Position', 'under, over, between, among, behind, beside', 'Under the chair · Between two friends · Behind the bus · Beside me'],
            ['Time', 'in, on, at, during, since, for, before, after, until', 'In June · On Monday · At 4 PM · For two hours · Since morning'],
            ['Movement / Direction', 'to, from, into, onto, by, with', 'Go to college · Walk into the room · Travel by bus · Write with a pen']
          ]
        },
        compares: [
          { bad: 'The meeting is on 4 PM in Monday.', ok: 'The meeting is at 4 PM on Monday.', why: 'Use “at” for exact clock times and “on” for days/dates.' },
          { bad: 'I have been studying since two hours.', ok: 'I have been studying for two hours.', why: 'Use “for” with a duration (two hours) and “since” with a starting point (morning).' }
        ]
      }
    ],
    practice: [
      { prompt: '“I live ___ Chennai.”', opts: ['in', 'on', 'at'], ans: 0, exp: 'Use “in” for cities and countries.' },
      { prompt: '“The meeting is ___ 4 PM.”', opts: ['in', 'on', 'at'], ans: 2, exp: 'Use “at” for exact clock times.' }
    ]
  },

  11: {
    intro: 'Conjunctions act like bridges — they connect short choppy sentences into smooth, natural English!',
    sections: [
      {
        title: '1. Three Families of Conjunctions',
        bullets: [
          '<strong>Coordinating:</strong> <em>and</em> (add), <em>but</em> (contrast), <em>or</em> (choice), <em>so</em> (result).',
          '<strong>Subordinating:</strong> <em>because, since</em> (reason), <em>although, though</em> (contrast), <em>while</em> (same time), <em>unless</em> (if not).',
          '<strong>Correlative (pairs):</strong> <em>either…or, neither…nor, not only…but also</em>.',
          '<strong>Connectors:</strong> <em>however</em> (contrast), <em>therefore</em> (result).'
        ],
        examples: [
          'I like tea <mark>but</mark> not coffee.',
          'I studied hard <mark>because</mark> I had an exam.',
          '<mark>Although</mark> it rained, we reached college on time.',
          'She is <mark>not only</mark> hardworking <mark>but also</mark> polite.'
        ]
      }
    ],
    practice: [
      { prompt: '“It was raining, ___ we stayed indoors.”', opts: ['so', 'but', 'or'], ans: 0, exp: '“So” shows the result of the rain.' }
    ]
  },

  12: {
    intro: 'Master question words and correct question word order so you can ask anything naturally in college, interviews, and daily life!',
    sections: [
      {
        title: '1. Complete WH Question Words',
        table: {
          headers: ['Question Word', 'Asks About', 'Example'],
          rows: [
            ['What', 'Thing / information', 'What is your name?'],
            ['Where', 'Place', 'Where do you live?'],
            ['When', 'Time', 'When does class start?'],
            ['Who / Whom / Whose', 'Person / Object person / Owner', 'Who is your teacher? / Whose pen is this?'],
            ['Why', 'Reason', 'Why are you late?'],
            ['Which', 'Choice from options', 'Which course do you prefer?'],
            ['How', 'Method / manner / condition', 'How are you?'],
            ['How much / many', 'Uncountable / Countable quantity', 'How much water? / How many books?'],
            ['How often / long / far', 'Frequency / Duration / Distance', 'How often do you practise?']
          ]
        }
      },
      {
        title: '2. Golden Rule of Question Word Order',
        formula: '<span>WH Word</span> + <span>Helping Verb</span> (do/does/did/is/are/was/were/has/have/can/will) + <span>Subject</span> + <span>Main Verb</span>?',
        compares: [{ bad: 'You are going where?', ok: 'Where are you going?', why: 'Place the WH word first and swap the helping verb (“are”) before the subject (“you”).' }]
      }
    ],
    widget: 'question-builder',
    practice: [
      { prompt: 'Fix the word order: “She does live where?”', opts: ['Where she does live?', 'Where does she live?'], ans: 1, exp: 'WH word + does + subject + base verb.' }
    ]
  },

  13: {
    intro: 'Conditional sentences are “If… then…” sentences that connect a condition to a result — from scientific facts to imaginary dreams!',
    sections: [
      {
        title: '1. All Conditional Types Explained',
        table: {
          headers: ['Type', 'Structure', 'Use & Example'],
          rows: [
            ['Zero Conditional', 'If + Present Simple, Present Simple', 'Facts & truths: “If you heat water, it boils.”'],
            ['First Conditional', 'If + Present Simple, will + V1', 'Real future possibilities: “If I study, I will pass.”'],
            ['Second Conditional', 'If + Past Simple, would + V1', 'Unreal/imaginary present or future: “If I had more time, I would travel.”'],
            ['Third Conditional', 'If + Past Perfect, would have + V3', 'Imagining a different past: “If I had studied, I would have passed.”'],
            ['Mixed (Intro)', 'If + Past Perfect, would + V1', 'Past action affecting present: “If I had saved money, I would be relaxed now.”']
          ]
        }
      }
    ],
    practice: [
      { prompt: '“If you heat ice, it ___.” (Zero Conditional)', opts: ['melts', 'would melt'], ans: 0, exp: 'General scientific truths use Present Simple in both parts.' },
      { prompt: '“If I study hard, I ___ pass.” (First Conditional)', opts: ['will', 'would have'], ans: 0, exp: 'Real future possibility uses will + base verb.' }
    ]
  },

  14: {
    intro: 'Clean punctuation and capital letters make your emails, messages, and resumes look sharp, respectful, and easy to read!',
    sections: [
      {
        title: '1. Essential Punctuation Marks',
        table: {
          headers: ['Mark', 'Purpose', 'Example'],
          rows: [
            ['. Full stop', 'Ends a statement', 'Ravi lives in Chennai.'],
            [', Comma', 'Short pause, lists, after intro phrase', 'After lunchtime, the bird ate seeds.'],
            ['? Question mark', 'Ends a direct question', 'Where are you?'],
            ['! Exclamation mark', 'Strong feeling / interjection', 'Wow! Great job!'],
            ['’ Apostrophe', 'Contractions & possession', 'It’s Ravi’s notebook.'],
            ['“ ” Quotation marks', 'Exact spoken words', 'He said, “I am busy.”'],
            [': Colon', 'Introduces a list or explanation', 'Bring three things: pen, notebook, ID.'],
            ['; Semicolon', 'Connects closely linked clauses', 'I love English; I practise daily.']
          ]
        },
        examples: ['Capitalise: 1) Start of every sentence. 2) Names (<mark>Ravi, Rebecca</mark>). 3) Places (<mark>Chennai</mark>). 4) Days &amp; Months (<mark>Monday, June</mark>). 5) The pronoun <mark>I</mark>.']
      }
    ],
    practice: [
      { prompt: 'Which sentence is punctuated correctly?', opts: ['ravi lives in chennai', 'Ravi lives in Chennai.'], ans: 1, exp: 'Capitalise the start of the sentence, proper noun “Chennai”, and end with a full stop.' }
    ]
  },

  15: {
    intro: 'Making mistakes is a normal part of learning! Becoming a <strong>Grammar Mistake Detective</strong> helps you spot and fix the most common errors in speaking and writing.',
    sections: [
      {
        title: '1. Top Everyday Grammar Mistakes (From Reference Notes + Bonus)',
        compares: [
          { bad: 'He go to school.', ok: 'He goes to school.', why: 'Singular third-person “he” needs “-es”.' },
          { bad: 'I are happy.', ok: 'I am happy.', why: '“I” always pairs with “am”.' },
          { bad: 'She have a pen.', ok: 'She has a pen.', why: 'Singular “she” uses “has”, not “have”.' },
          { bad: 'They is ready.', ok: 'They are ready.', why: 'Plural “they” uses “are”.' },
          { bad: 'I am agree.', ok: 'I agree.', why: '“Agree” is already a verb — do not add “am”.' },
          { bad: 'He don’t know.', ok: 'He doesn’t know.', why: 'Use “doesn’t” with he/she/it.' },
          { bad: 'She did not went.', ok: 'She did not go.', why: 'After “did not”, always use the base verb (V1).' },
          { bad: 'I have seen him yesterday.', ok: 'I saw him yesterday.', why: 'Finished past time (“yesterday”) takes Simple Past, not Present Perfect.' }
        ]
      }
    ],
    widget: 'mistake-detective',
    practice: [
      { prompt: 'Fix: “She did not went to class.”', opts: ['She did not go to class.', 'She did not goes to class.'], ans: 0, exp: 'After “did not”, always use V1 (“go”).' }
    ]
  }
};
