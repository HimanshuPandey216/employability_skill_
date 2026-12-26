/* ==========================================================================
   SkillQuest Data Registry — Single Source of Truth
   --------------------------------------------------------------------------
   PROGRESSIVE CHAPTER INTEGRATION GUIDE:
   When a new chapter PDF is provided in Phase 2+:
   1. Create the interactive chapter page inside /chapters/module-XX/
   2. Add a chapter entry object to that module's `chapters` array below:
      { id: 'ch-01', title: 'Chapter Title', href: 'chapters/module-01/ch-01.html', duration: '30 mins' }
   3. Change the module's `status` from 'coming_soon' to 'available'
   The homepage, module counter, and "My Learning" overview update automatically!
   ========================================================================== */

window.SKILLQUEST_DATA = {
  brand: {
    name: 'SkillQuest',
    tagline: 'Learn Today. Lead Tomorrow.',
    description:
      'An interactive learning adventure that helps students develop essential life skills, confidence, communication abilities, digital knowledge and career readiness.'
  },

  book: {
    title: 'EMPLOYABILITY SKILLS',
    subtitle: 'Student Learning Edition',
    totalModules: 8,
    totalHours: 30,
    description:
      'Your complete interactive companion for building real-world confidence, workplace habits, smart communication, digital fluency, financial wisdom, and career readiness — step by step.'
  },

  modules: [
    {
      id: 'module-01',
      number: '01',
      title: 'Introduction to Employability Skills',
      duration: '2 Hours',
      hours: 2,
      iconKey: 'compass',
      accentColor: '#315DA8',
      softBg: '#EAF3FF',
      status: 'available',
      href: 'chapters/module-01/index.html',
      chapters: [
        {
          id: 'ch-1-1',
          title: '1.1 Importance of Employability Skills',
          href: 'chapters/module-01/lesson-1-1.html',
          duration: '2 Hours'
        },
        {
          id: 'ch-1-2',
          title: '1.2 Learning Employability Skills Online',
          href: 'chapters/module-01/lesson-1-2.html',
          duration: '3 Hours'
        }
      ]
    },
    {
      id: 'module-02',
      number: '02',
      title: 'Becoming a Professional in the 21st Century',
      duration: '3 Hours',
      hours: 3,
      iconKey: 'sparkStar',
      accentColor: '#D98F00',
      softBg: '#FFF1CC',
      status: 'available',
      href: 'chapters/module-02/index.html',
      chapters: [
        {
          id: 'ch-2-1',
          title: '2.1 21st Century Employability Skills',
          href: 'chapters/module-02/lesson-2-1.html',
          duration: '1 Hour'
        },
        {
          id: 'ch-2-2',
          title: '2.2 Know Yourself',
          href: 'chapters/module-02/lesson-2-2.html',
          duration: '1 Hour'
        },
        {
          id: 'ch-2-3',
          title: '2.3 Critical Thinking & Decision Making',
          href: 'chapters/module-02/lesson-2-3.html',
          duration: '1 Hour'
        }
      ]
    },
    {
      id: 'module-03',
      number: '03',
      title: 'Basic English Skills',
      duration: '5 Hours',
      hours: 5,
      iconKey: 'bookChat',
      accentColor: '#1FA8A0',
      softBg: '#E0F7F5',
      status: 'available',
      href: 'chapters/module-03/index.html',
      chapters: [
        { id: 'ch-3-1', title: '3.1 Describing Objects, Surroundings and Processes', href: 'chapters/module-03/lesson-3-1.html', duration: '1 Hour' },
        { id: 'ch-3-2', title: '3.2 Asking and Responding to Questions', href: 'chapters/module-03/lesson-3-2.html', duration: '1 Hour' },
        { id: 'ch-3-3', title: '3.3 Speaking', href: 'chapters/module-03/lesson-3-3.html', duration: '1 Hour' },
        { id: 'ch-3-4', title: '3.4 Reading and Understanding Job Descriptions', href: 'chapters/module-03/lesson-3-4.html', duration: '1 Hour' },
        { id: 'ch-3-5', title: '3.5 Writing Applications & Cover Letters', href: 'chapters/module-03/lesson-3-5.html', duration: '1 Hour' }
      ]
    },
    {
      id: 'module-04',
      number: '04',
      title: 'Communication Skills',
      duration: '4 Hours',
      hours: 4,
      iconKey: 'speechBubbles',
      accentColor: '#E65D41',
      softBg: '#FFE6E0',
      status: 'available',
      href: 'chapters/module-04/index.html',
      chapters: [
        { id: 'ch-4-1', title: '4.1 Importance of Communication', href: 'chapters/module-04/lesson-4-1.html', duration: '1 Hour' },
        { id: 'ch-4-2', title: '4.2 Practicing Effective Communication', href: 'chapters/module-04/lesson-4-2.html', duration: '1 Hour' },
        { id: 'ch-4-3', title: '4.3 Workplace Communication: Introduction', href: 'chapters/module-04/lesson-4-3.html', duration: '1 Hour' },
        { id: 'ch-4-4', title: '4.4 Effective Teamwork', href: 'chapters/module-04/lesson-4-4.html', duration: '1 Hour' }
      ]
    },
    {
      id: 'module-05',
      number: '05',
      title: 'Essential Digital Skills',
      duration: '5 Hours',
      hours: 5,
      iconKey: 'laptopPulse',
      accentColor: '#5A54D1',
      softBg: '#EBEAFE',
      status: 'available',
      href: 'chapters/module-05/index.html',
      chapters: [
        { id: 'ch-5-1', title: '5.1 Basics of Computers', href: 'chapters/module-05/lesson-5-1.html', duration: '1 Hour' },
        { id: 'ch-5-2', title: '5.2 Using Search Engines', href: 'chapters/module-05/lesson-5-2.html', duration: '1 Hour' },
        { id: 'ch-5-3', title: '5.3 Internet Safety', href: 'chapters/module-05/lesson-5-3.html', duration: '1 Hour' },
        { id: 'ch-5-4', title: '5.4 Communication Using Email', href: 'chapters/module-05/lesson-5-4.html', duration: '1 Hour' },
        { id: 'ch-5-5', title: '5.5 Using Online Meeting Tools for Interviews', href: 'chapters/module-05/lesson-5-5.html', duration: '1 Hour' }
      ]
    },
    {
      id: 'module-06',
      number: '06',
      title: 'Financial and Legal Literacy',
      duration: '3 Hours',
      hours: 3,
      iconKey: 'walletShield',
      accentColor: '#22A06B',
      softBg: '#E3F7EE',
      status: 'available',
      href: 'chapters/module-06/index.html',
      chapters: [
        { id: 'ch-6-1', title: '6.1 Introduction to Money Management', href: 'chapters/module-06/lesson-6-1.html', duration: '1 Hour' },
        { id: 'ch-6-2', title: '6.2 Online Banking and Digital Transactions', href: 'chapters/module-06/lesson-6-2.html', duration: '1 Hour' },
        { id: 'ch-6-3', title: '6.3 Legal Literacy', href: 'chapters/module-06/lesson-6-3.html', duration: '1 Hour' }
      ]
    },
    {
      id: 'module-07',
      number: '07',
      title: 'Career Development and Goal-Setting',
      duration: '3 Hours',
      hours: 3,
      iconKey: 'targetFlag',
      accentColor: '#B84C8F',
      softBg: '#F9E6F2',
      status: 'coming_soon',
      href: null,
      chapters: []
    },
    {
      id: 'module-08',
      number: '08',
      title: 'Getting Ready for Apprenticeships and Jobs',
      duration: '5 Hours',
      hours: 5,
      iconKey: 'briefcaseRocket',
      accentColor: '#2589D8',
      softBg: '#E4F2FC',
      status: 'coming_soon',
      href: null,
      chapters: []
    }
  ],

  skillHighlights: [
    {
      title: 'Communicate with Confidence',
      description:
        'Speak clearly, listen actively and express your ideas with poise in classrooms, interviews and everyday conversations.',
      iconKey: 'highlightCommunicate',
      color: '#E65D41',
      softBg: '#FFE6E0'
    },
    {
      title: 'Think and Solve Problems',
      description:
        'Stay calm when challenges pop up, ask smart questions and turn tricky situations into practical, creative solutions.',
      iconKey: 'highlightThink',
      color: '#D98F00',
      softBg: '#FFF1CC'
    },
    {
      title: 'Work Better as a Team',
      description:
        'Respect different viewpoints, collaborate smoothly with peers and contribute reliably to shared goals.',
      iconKey: 'highlightTeam',
      color: '#1FA8A0',
      softBg: '#E0F7F5'
    },
    {
      title: 'Become Digitally Smart',
      description:
        'Use computers, online tools and digital platforms safely, responsibly and productively for study and work.',
      iconKey: 'highlightDigital',
      color: '#5A54D1',
      softBg: '#EBEAFE'
    },
    {
      title: 'Manage Money Wisely',
      description:
        'Build smart habits around budgeting, saving and understanding basic rights so you can make confident life decisions.',
      iconKey: 'highlightMoney',
      color: '#22A06B',
      softBg: '#E3F7EE'
    },
    {
      title: 'Build Your Career Path',
      description:
        'Discover your strengths, set meaningful goals and step into internships, apprenticeships and jobs with readiness.',
      iconKey: 'highlightCareer',
      color: '#315DA8',
      softBg: '#EAF3FF'
    }
  ]
};
