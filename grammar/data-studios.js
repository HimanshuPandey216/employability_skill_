/* ==========================================================================
   SkillQuest Grammar Academy — Studios, Flashcards & Quick Reference Data
   ========================================================================== */

window.SPEAKING_SCENARIOS = [
  {
    id: 'intro', title: '1. Introducing Yourself', grammar: 'Simple Present + Present Perfect',
    lines: [
      { who: 'You', text: 'Good morning! My name is Kavya. I am from Madurai and I have completed my ITI training in COPA. I enjoy learning digital tools and my goal is to become a software support executive.' }
    ],
    why: 'Simple Present (“am”, “enjoy”, “is”) states facts & goals; Present Perfect (“have completed”) highlights finished training relevant right now.',
    avoid: '✗ “Myself Kavya. I am belong to Madurai.” → ✓ “My name is Kavya. I am from Madurai.”'
  },
  {
    id: 'routine', title: '2. Daily Routine Conversations', grammar: 'Simple Present + Present Continuous',
    lines: [
      { who: 'A', text: 'What do you usually do in the evening?' },
      { who: 'B', text: 'I usually practise English for 30 minutes. Today I am preparing for my presentation.' }
    ],
    why: 'Simple Present for repeated habits; Present Continuous (“am preparing”) for today’s temporary task.',
    avoid: '✗ “I am waking up at 6 AM every day.” → ✓ “I wake up at 6 AM every day.”'
  },
  {
    id: 'past', title: '3. Talking About Past Experiences', grammar: 'Simple Past + Present Perfect + Past Continuous',
    lines: [
      { who: 'A', text: 'Have you ever attended a job fair?' },
      { who: 'B', text: 'Yes, I attended one last month. While I was waiting for my turn, I met a helpful HR mentor.' }
    ],
    why: '“Have you ever” asks about life experience; Simple Past specifies “last month”; Past Continuous sets the scene.',
    avoid: '✗ “I have attended one last month.” → ✓ “I attended one last month.”'
  },
  {
    id: 'future', title: '4. Talking About Future Plans', grammar: 'Will + Going To + Future Continuous',
    lines: [
      { who: 'A', text: 'What are your plans after your course?' },
      { who: 'B', text: 'I am going to apply for apprenticeships. Next month, I will be attending interviews!' }
    ],
    why: '“Going to” shows a pre-decided plan; “will be attending” pictures an action in progress next month.',
    avoid: '✗ “I will going to apply.” → ✓ “I am going to apply.”'
  },
  {
    id: 'questions', title: '5. Asking Questions Naturally', grammar: 'WH + Yes/No + Follow-up',
    lines: [
      { who: 'A', text: 'Where did you learn Excel?' },
      { who: 'B', text: 'I learned it through an online portal. Do you also want the link?' }
    ],
    why: 'WH word + helping verb (“did”) + subject + V1 keeps questions crisp and natural.',
    avoid: '✗ “Where you learned Excel?” → ✓ “Where did you learn Excel?”'
  },
  {
    id: 'requests', title: '6. Making Polite Requests', grammar: 'Modal Verbs (Can/Could/Would/May)',
    lines: [
      { who: 'A', text: 'May I come in, ma’am? Could you please check my leave form when you have a moment?' },
      { who: 'B', text: 'Of course! Would you please place it on my desk?' }
    ],
    why: '“May I…”, “Could you please…”, and “Would you please…” sound polite and professional.',
    avoid: '✗ “Check my form now.” → ✓ “Could you please check my form?”'
  },
  {
    id: 'opinions', title: '7. Giving Opinions Respectfully', grammar: 'Opinion Phrases + Because',
    lines: [
      { who: 'A', text: 'In my opinion, group practice helps us learn faster because we hear new ideas.' },
      { who: 'B', text: 'I agree with you, though I also think quiet revision is important.' }
    ],
    why: 'Opinion phrases soften disagreement and keep conversations respectful.',
    avoid: '✗ “I am agree with you.” → ✓ “I agree with you.”'
  },
  {
    id: 'feelings', title: '8. Expressing Feelings', grammar: 'State Verbs + Adjectives + Because',
    lines: [
      { who: 'You', text: 'I feel proud because I completed my project on time. Earlier, I was worried about the deadline.' }
    ],
    why: 'Pair “I feel / am / was” with emotion adjectives and explain why using “because”.',
    avoid: '✗ “I am feeling very happily.” → ✓ “I feel very happy.”'
  },
  {
    id: 'workplace', title: '9. Workplace Conversations', grammar: 'Present Continuous + Polite Modals',
    lines: [
      { who: 'You', text: 'Hi Arjun, I am updating the client sheet right now. Could you please confirm the meeting time for Thursday?' },
      { who: 'Arjun', text: 'Sure! It is at 3 PM in Conference Room B.' }
    ],
    why: 'Short, clear, courteous sentences follow the workplace 6Cs.',
    avoid: '✗ “Give time fast.” → ✓ “Could you please confirm the meeting time?”'
  },
  {
    id: 'interview', title: '10. Interview Communication', grammar: 'Present Simple + Present Perfect + Future',
    lines: [
      { who: 'HR', text: 'Tell me about your strengths and career goals.' },
      { who: 'You', text: 'I am organised and a quick learner. I have led a 4-member college project, and I want to grow with your team.' }
    ],
    why: 'Combines present identity, past/perfect proof, and future motivation.',
    avoid: '✗ “I don’t have any weakness.” → Share an honest area you are actively improving!'
  }
];

window.WRITING_GUIDES = [
  {
    id: 'sentence', title: '1. Correct Sentence Writing',
    tips: 'Start with a capital letter • Follow S + V + O • Match Subject & Verb • End with . ? or !',
    template: 'I am learning English grammar every day. She works carefully in our team.'
  },
  {
    id: 'paragraph', title: '2. Paragraph Writing',
    tips: 'Topic sentence (main idea) → 2–3 supporting sentences → Concluding sentence.',
    template: 'Learning English opens many doors. It helps students speak confidently in interviews and understand workplace emails easily. With daily practice, anyone can improve. Truly, English is a valuable life skill.'
  },
  {
    id: 'email', title: '3. Formal Email Writing',
    tips: 'Clear Subject Line • Polite Greeting • Purpose • Key Details • Thank You & Formal Sign-off.',
    template: 'Subject: Leave Request – Friday, June 12\n\nDear Ma’am,\n\nI am writing to request one day of leave on Friday, June 12, for a family function. I will return on Monday, June 15.\n\nThank you for your understanding.\n\nSincerely,\n[Your Full Name]'
  },
  {
    id: 'chat', title: '4. Professional Message / Chat',
    tips: 'Correct spelling (no “ur”/“omg”) • Minimal emojis • Respect working hours • Clear ask.',
    template: 'Hi Priya, quick update: the client moved our presentation meeting from 10 AM to 11 AM on Wednesday. Does that work for you? Thank you!'
  },
  {
    id: 'application', title: '5. Leave / Permission / Internship Application',
    tips: 'State exact date, reason, return date or role applied for, and polite closing.',
    template: 'Subject: Internship Application – [Your Name]\n\nDear Sir/Madam,\n\nI am writing to apply for the internship position at your organisation. My resume is attached for your review. Please let me know the next steps.\n\nBest regards,\n[Your Full Name]'
  },
  {
    id: 'descriptive', title: '6. Descriptive Writing (Person / Place / Event)',
    tips: 'Use adjectives for size, colour, shape, texture, and quality.',
    template: 'Our college library is a large, quiet room with tall wooden shelves. Clean white walls and warm lights make it a wonderful place to read and learn.'
  },
  {
    id: 'transitions', title: '7. Connecting Ideas (Transitions)',
    tips: 'Use: first, next, however, therefore, because, although, finally.',
    template: 'First, I read the job description carefully. Next, I updated my resume. Therefore, I felt confident during the interview.'
  }
];

window.GRAMMAR_CHEATSHEET = [
  { topic: 'Noun', category: 'Parts of Speech', rule: 'Naming word — person, place, thing, animal, or idea.', ex: 'Ravi, Chennai, book, dog, honesty' },
  { topic: 'Pronoun', category: 'Parts of Speech', rule: 'Replaces a noun to avoid repetition.', ex: 'I, you, he, she, it, we, they' },
  { topic: 'Verb', category: 'Parts of Speech', rule: 'Action or state of being.', ex: 'run, eat, play, am, is, are' },
  { topic: 'Adjective', category: 'Parts of Speech', rule: 'Describes a noun (colour, size, quality, number).', ex: 'big house, red flower, smart student' },
  { topic: 'Adverb', category: 'Parts of Speech', rule: 'Describes a verb, adjective, or adverb (often -ly).', ex: 'quickly, clearly, carefully, regularly' },
  { topic: 'Preposition', category: 'Parts of Speech', rule: 'Shows position, time, or relationship.', ex: 'in, on, at, under, between, behind' },
  { topic: 'Conjunction', category: 'Parts of Speech', rule: 'Joins words, phrases, or sentences.', ex: 'and, but, or, because, although' },
  { topic: 'Interjection', category: 'Parts of Speech', rule: 'Shows sudden emotion or feeling.', ex: 'Wow! Hurray! Alas! Oh!' },
  { topic: 'Sentence Order', category: 'Structure', rule: 'Subject + Verb + Object', ex: 'She reads books. / They play football.' },
  { topic: 'Articles (A / An / The)', category: 'Articles', rule: 'a = consonant sound, an = vowel sound, the = specific/unique.', ex: 'a book, an apple, an umbrella, the sun' },
  { topic: 'Subject-Verb Agreement', category: 'Agreement', rule: 'Singular Subject → Singular Verb; Plural → Plural.', ex: 'He works. / She studies. / They work.' },
  { topic: 'Present Tense', category: 'Tenses', rule: 'Action now / habit / completed with present link.', ex: 'I study English. / She is cooking.' },
  { topic: 'Past Tense', category: 'Tenses', rule: 'Action completed in the past.', ex: 'I studied yesterday. / She worked last year.' },
  { topic: 'Future Tense', category: 'Tenses', rule: 'Action yet to happen.', ex: 'I will study tomorrow. / We will attend.' },
  { topic: 'WH Questions', category: 'Questions', rule: 'What (thing), Where (place), When (time), Who (person), Why (reason), How (method).', ex: 'Where are you going?' },
  { topic: 'Passive Voice', category: 'Voice', rule: 'Object + be + V3 (+ by Subject).', ex: 'The seeds were eaten by the bird.' },
  { topic: 'Indirect Speech', category: 'Speech', rule: 'Shift pronoun, tense, and time words when reporting.', ex: 'He said that he was busy.' },
  { topic: 'Conditionals', category: 'Advanced', rule: 'Zero (fact), First (real future), Second (unreal), Third (past regret).', ex: 'If you heat water, it boils.' },
  { topic: 'Memory Trick', category: 'Cheat Sheet', rule: 'Nice People Visit All Amazing Places Carrying Ice-creams!', ex: 'Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, Interjection' }
];

window.GRAMMAR_FLASHCARDS = [
  { front: 'What is the basic English sentence formula?', back: 'Subject + Verb + Object (e.g., “She reads books.”)' },
  { front: 'When do you use “an” instead of “a”?', back: 'Before a VOWEL SOUND (an apple, an umbrella, an hour)!' },
  { front: 'Fix: “He go to school.”', back: '“He goes to school.” — Add -s/-es for he/she/it in Simple Present.' },
  { front: 'Fix: “She did not went.”', back: '“She did not go.” — Always use V1 after did / didn’t.' },
  { front: 'Simple Past vs Present Perfect?', back: 'Use Simple Past with finished times (“yesterday”). Use Present Perfect when time is unspecified or connected to now.' },
  { front: 'Since vs For?', back: '“Since” = starting point (since morning). “For” = duration (for two hours).' },
  { front: 'Active → Passive: “The bird ate the seeds.”', back: '“The seeds were eaten by the bird.”' },
  { front: 'Direct → Indirect: He said, “I am busy.”', back: '“He said that he was busy.”' },
  { front: 'Name the 8 Parts of Speech trick!', back: 'Nice People Visit All Amazing Places Carrying Ice-creams!' },
  { front: 'Which conditional is “If I study, I will pass”?', back: 'First Conditional (If + Present Simple, will + V1) — real future possibility.' }
];
