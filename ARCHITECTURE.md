# SkillQuest — Project Architecture & Progressive Chapter Guide

**Phase 1 Status:** Homepage, Introduction, 3D Digital Book Showcase, 8 Module Overview Cards, 6 Skill Highlights, Motivational Section, and Footer are complete. No chapter content has been added yet.

## Folder Structure

```text
employability_skill_instructor/
├── index.html                  # Homepage (Phase 1)
├── assets/
│   └── images/                 # Original custom illustrations
│       ├── hero-students.jpg
│       ├── intro-skills.jpg
│       ├── book-cover-art.jpg
│       └── motivational-journey.jpg
├── css/
│   ├── design-system.css       # Shared tokens, colors, typography, buttons, nav, modal, footer
│   ├── animations.css          # Motion keyframes, floating effects, scroll reveal, reduced-motion
│   └── home.css                # Homepage sections & interactive 3D book card
├── js/
│   ├── modules-data.js         # Single source of truth for book metadata, modules & chapter registry
│   ├── skill-icons.js          # Original multi-color SVG icon/illustration library
│   ├── shared.js               # Reusable header, progress bar, mobile drawer, modal, reveal, toast
│   └── home.js                 # Homepage module/skill renderers, 3D book tilt & parallax
├── chapters/                   # Reserved for Phase 2+ interactive chapters (organized by module-XX/)
│   └── .gitkeep
└── ARCHITECTURE.md             # This guide
```

## How Future Chapters Plug In (Phase 2+)

When a new chapter PDF is provided:

1. Create a new chapter page under `chapters/module-XX/chapter-YY.html` reusing `../../css/design-system.css`, `../../css/animations.css`, and `../../js/shared.js` for consistent SkillQuest branding.
2. Add a dedicated chapter stylesheet/script inside the same module folder (e.g., `chapters/module-XX/chapter-YY.css` and `chapter-YY.js`) so previous chapters remain completely untouched.
3. Register the chapter inside `js/modules-data.js` under the matching module object:
   - Append `{ id, title, href, duration }` to `chapters: []`.
   - Set `href` to the module index or first live chapter.
   - Change `status: 'coming_soon'` to `status: 'available'`.
4. The homepage automatically unlocks that module card, updates the chapter count badge, switches the button to active, and updates the **My Learning** hub counters.
