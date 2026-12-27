import { FullLecture } from '../types';

export const EXTRA_LECTURES_10: Record<string, FullLecture> = {
  '19.3': {
    id: '19.3',
    code: '19.3',
    title: 'Cause & Effect vs. Coincidence',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'Just because Event B happened right AFTER Event A does NOT automatically mean A caused B. Learn the 3 quick checks that separate real causes from pure coincidence.',
    sections: [
      {
        heading: '1. The 3 Relationships Between Two Events',
        paragraphs: [
          'Analytical cause-and-effect items give you two statements (Statement I and Statement II) and ask how they connect. Test all 3 possibilities in order:',
        ],
        diagramLabel: 'Check All 3 Patterns',
        diagram: `1. CAUSE → EFFECT:      A directly made B happen.
   ("Heavy typhoon hit Cebu" → "Classes and flights were suspended.")

2. COMMON CAUSE:        A THIRD hidden event caused BOTH A and B!
   ("Umbrella sales jumped" & "Jeepney traffic slowed"
    ← Both caused by HEAVY RAIN, NOT by each other!)

3. COINCIDENCE:         Totally unrelated events happening the same week!
   ("Ana bought a new pen" & "Electricity rates fell by ₱0.20.")`,
      },
      {
        heading: '2. Quick Test: Time Order & Mechanism',
        paragraphs: [
          'Ask two calm questions: (1) Did the cause happen BEFORE the effect? (2) Can you explain HOW one physically/logically produced the other? If not, check for a hidden common cause or coincidence!',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch the “After This, Therefore Because of This” Trap',
        paragraphs: [
          'Example: “I wore my blue shirt, and our team passed the audit — so my blue shirt caused the pass!” Timing alone never proves causation.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 19.3',
      lines: [
        'Cause must happen BEFORE effect AND have a real logical link',
        'Ask: could a 3rd hidden event (like rain or inflation) have caused BOTH?',
        'Happening at the same time ≠ causing each other',
      ],
    },
    practiceSubject: 'analytical',
  },

  '20.2': {
    id: '20.2',
    code: '20.2',
    title: 'Hidden Assumptions (What Must Be True Underneath)',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 5,
    level: 'prof',
    preview:
      'An assumption is the unspoken glue holding an argument together. Flip a choice to “NOT true” — if the whole argument collapses, you found the real assumption!',
    sections: [
      {
        heading: '1. What Is a Hidden Assumption?',
        paragraphs: [
          'Imagine someone says: “We should put a water dispenser in the lobby so employees stay hydrated.” Notice what they NEVER said out loud, yet silently assumed: “Employees will actually use it” AND “The lobby has access/space for a dispenser.”',
        ],
        diagramLabel: 'The Negation (Flip) Test — 100% Reliable!',
        diagram: `Statement:  "Our agency should switch to online forms to save paper."

Test a choice by FLIPPING it to its opposite ("NOT"):
  Choice:  "Applicants have reliable access to the internet."
  Flip it: "Applicants do NOT have reliable access to the internet."
  ──► Does the plan collapse?  YES! So that choice IS a true assumption!

Test a weak/wrong choice:
  Choice:  "Printing uses blue ink."
  Flip it: "Printing does NOT use blue ink."
  ──► Does the plan collapse?  NO! So NOT the assumption!`,
      },
      {
        heading: '2. Strong vs. Weak Assumptions',
        paragraphs: [
          'On CSC “Evaluating Assumptions” items, watch out for choices that simply repeat the sentence in new words — a true assumption fills a GAP underneath the claim, it does not just parrot it.',
        ],
        bullets: [
          'Reject choices with wild exaggerations (“every single,” “impossible,” “never”).',
          'Pick the quiet, necessary bridge between the premise and the conclusion.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 20.2',
      lines: [
        'Assumption = unspoken belief required for the argument to make sense',
        'Negation Test: flip the choice to “NOT” — if the argument breaks, it IS the assumption',
        'Avoid extreme words and choices that merely repeat the prompt verbatim',
      ],
    },
    practiceSubject: 'analytical',
  },

  '20.3': {
    id: '20.3',
    code: '20.3',
    title: 'Strong vs. Weak Conclusions',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'A valid conclusion MUST be forced by the given statements — nothing more, nothing less. If you can invent even ONE exception where the clues stay true but the conclusion fails, cross it out!',
    sections: [
      {
        heading: '1. The “100% Forced” Rule',
        paragraphs: [
          'Compare a safe conclusion with a stretched/over-reaching conclusion:',
        ],
        diagramLabel: 'Only Accept What Cannot Be Broken',
        diagram: `Clues:  "All permanent staff receive health insurance."
        "Ramon is a permanent staff member."

  ✓ VALID:    "Ramon receives health insurance."  (100% forced!)
  ✗ INVALID:  "Everyone with health insurance is permanent staff."
              (Counterexample: maybe some contractual staff also get it!)
  ✗ INVALID:  "Ramon is the happiest employee."
              (Outside guess never mentioned in the clues!)`,
      },
      {
        heading: '2. Spot Strong vs. Weak Arguments',
        paragraphs: [
          'When a question asks whether an argument is “STRONG” or “WEAK”:',
        ],
        bullets: [
          'STRONG: directly addresses the exact problem, backed by practical logic or solid cause-effect.',
          'WEAK: emotional only, vague, off-topic, relies on “everyone else does it,” or jumps to extreme results.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “Only” / “All” / “Always”',
        paragraphs: [
          'One sneaky extreme word inside a conclusion choice almost always lets you invent a counterexample and eliminate it immediately.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 20.3',
      lines: [
        'Valid conclusion = 100% forced with zero counterexamples',
        'Try to break each choice using the clues — if it breaks, eliminate it',
        'Strong arguments stay relevant and logical; weak ones stay vague or emotional',
      ],
    },
    practiceSubject: 'analytical',
  },

  '21.2': {
    id: '21.2',
    code: '21.2',
    title: 'Bar Graphs & Line Graphs (Trends Up/Down)',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'Bar graphs compare categories side by side. Line graphs track changes across TIME. Check the vertical axis scale first — sometimes each line jumps by 20 or 50, not by 1!',
    sections: [
      {
        heading: '1. Read the Axes & Scale BEFORE Reading Any Bar/Dot',
        paragraphs: [
          'Trace these three spots in 5 seconds: (1) Title + units, (2) Horizontal axis (months/quarters/years), (3) Vertical axis step size (0, 20, 40, 60… or 0, 50, 100…).',
        ],
        diagramLabel: 'Reading a Quarterly Trend Example',
        diagram: `Quarterly Applications Processed:
  Q1:  80   ·   Q2:  120   ·   Q3:  100   ·   Q4:  140

  • Steepest RISE:   Q1 → Q2  (+40)  and  Q3 → Q4  (+40)
  • Only DROP:       Q2 → Q3  (−20)
  • Overall change:  Q1 → Q4  = 140 − 80 = +60
  • % increase Q1→Q4:  (60 ÷ 80) × 100% = 3/4 = 75% increase ✓`,
      },
      {
        heading: '2. Spot Steepness = Speed of Change',
        paragraphs: [
          'On a line graph, you don’t always have to subtract every pair! A STEEPER upward slope means a BIGGER jump; a FLAT horizontal line means zero change; a downward slope means a decrease.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch for Truncated (Non-Zero) Axes!',
        paragraphs: [
          'If the vertical axis starts at 80 instead of 0, a bar at 100 looks huge next to a bar at 85 — even though 100 is nowhere near double 85! Always read the actual axis numbers, never just visual bar height.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 21.2',
      lines: [
        'Bar = compare groups · Line = track trend over time',
        'Check axis step size AND whether the vertical axis starts at 0',
        'Steeper line = bigger jump · Flat line = no change',
      ],
    },
    practiceSubject: 'analytical',
  },

  '21.3': {
    id: '21.3',
    code: '21.3',
    title: 'Pie Charts (Linking Slices to Percentages)',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'Every full pie chart equals EXACTLY 100% — and EXACTLY 360°. Once you remember 1% = 3.6° and use your 10%/5%/1% math moves, every slice converts effortlessly.',
    sections: [
      {
        heading: '1. Full Pie = 100% = 360°',
        paragraphs: [
          'Watch how clean one sample ₱200,000 agency budget becomes when you link % → pesos → degrees:',
        ],
        diagramLabel: 'Sample Budget Pie Chart (Total = ₱200,000)',
        diagram: `Category     % Share    Peso Amount (of ₱200,000)    Degrees (× 3.6°)
─────────────────────────────────────────────────────────────────────
Salaries       50%      ₱100,000  (half!)            180°  (half circle)
Supplies       25%       ₱50,000  (quarter!)          90°  (right angle)
Utilities      15%       ₱30,000  (10% + 5%)          54°  (36° + 18°)
Training       10%       ₱20,000  (dot 1 left)        36°  (1/10 of 360°)
─────────────────────────────────────────────────────────────────────
TOTAL         100%      ₱200,000                     360° ✓`,
      },
      {
        heading: '2. Finding One Missing Slice Quickly',
        paragraphs: [
          'Add all the percentages you can see, then subtract from 100% (or from 360° if labeled in degrees). To compare two slices (“How many times bigger is Salaries than Supplies?”), just divide their percentages directly (50% ÷ 25% = 2×) — skip converting to pesos!',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch “Percentage Point Difference” vs. “Percent More”',
        paragraphs: [
          '50% minus 25% is 25 percentage points — NOT “25% more.” In pesos, ₱100,000 is ₱50,000 more than ₱50,000, which is 100% more (double!). Read carefully!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 21.3',
      lines: [
        'Full pie = 100% = 360°  (10% = 36° · 25% = 90° · 50% = 180° · 1% = 3.6°)',
        'To compare two slices, divide their % directly — skip big peso math',
        'Check that all percentages add up to 100% when finding a missing slice',
      ],
    },
    practiceSubject: 'analytical',
  },

  '23.2': {
    id: '23.2',
    code: '23.2',
    title: 'Chronological Filing & Cross-Referencing Basics',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 4,
    level: 'subprof',
    preview:
      'What if ONE document belongs under TWO different names — like a memo from both Finance and HR? Use a Cross-Reference sheet instead of making extra messy copies.',
    sections: [
      {
        heading: '1. Chronological Filing (By Date)',
        paragraphs: [
          'Chronological filing arranges documents strictly in DATE order — most offices put the MOST RECENT date in front (top) so today’s urgent records are grabbed first, while archives/ledgers often run oldest → newest.',
        ],
        diagramLabel: 'Common Uses of Chronological Filing',
        diagram: `  • Daily attendance / time sheets
  • Incoming & outgoing mail logbooks
  • Follow-up / “tickler” reminder files (pending deadlines!)
  • Monthly bank statements & utility bills`,
      },
      {
        heading: '2. Cross-Referencing (“See” Pointer Sheet)',
        paragraphs: [
          'A CROSS-REFERENCE sheet is a thin colored pointer placed in Folder B saying: “Original file is kept in Folder A — see Folder A.” It prevents losing track of documents that could reasonably be searched under two names (like married vs. maiden name, acronym vs. full agency name, or company DBA nickname).',
        ],
        bullets: [
          'Keep the ORIGINAL document inside the most commonly searched folder.',
          'Place the cross-reference (“SEE…” card) inside the secondary name folder.',
          'Never skip writing an OUT-card (charge-out card) when temporarily removing a folder from the cabinet — note WHO borrowed it and the DATE!',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 23.2',
      lines: [
        'Chronological = filed by DATE (mail logs, tickler/follow-up reminders)',
        'Cross-reference = “SEE ___” sheet for files searchable under 2+ names',
        'Out-card / Charge-out card = marks who borrowed a removed folder & when',
      ],
    },
    practiceSubject: 'clerical',
  },

  '24.2': {
    id: '24.2',
    code: '24.2',
    title: 'Basic Office Correspondence, Records & Mail Handling',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 4,
    level: 'subprof',
    preview:
      'Every smooth government office follows the same quiet mail-and-memo workflow: log it, date-stamp it, route it properly, and keep clean copies with clear labels.',
    sections: [
      {
        heading: '1. Incoming vs. Outgoing Mail Workflow',
        paragraphs: [
          'Memorize the exact safe order for handling official incoming mail:',
        ],
        diagramLabel: 'Incoming Mail Step by Step',
        diagram: `1. Sort mail (separate PERSONAL / CONFIDENTIAL envelopes — never open them!)
2. Open routine official envelopes carefully & check ALL attachments/enclosures
3. Stamp DATE & TIME RECEIVED right away (starts the 15-working-day clock!)
4. Log in the Incoming Mail / Routing Register
5. Route / deliver promptly to the right office or signatory`,
      },
      {
        heading: '2. Essential Business Letter Parts & Memo Tips',
        paragraphs: [
          'Keep these common office terms straight for Sub-Professional Clerical items:',
        ],
        bullets: [
          'Letterhead / Heading → Date → Inside Address → Salutation (“Dear Mr. Santos:”) → Body → Complimentary Close (“Sincerely,”) → Signature Block.',
          'cc: (carbon copy / courtesy copy) = sends an informational copy to another person listed.',
          'Enclosure (Enc.) / Attachment = reminds the reader extra papers are included inside.',
          'Confidential / Personal mail: deliver UNOPENED straight to the addressee.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “Confidential” & “Missing Attachment” Traps!',
        paragraphs: [
          'Never open an envelope stamped “Confidential” or “Personal.” And if a letter mentions “Enclosed is check #402” yet nothing is inside, clip a short note on the letter right away and record it in the log!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 24.2',
      lines: [
        'Incoming mail: Sort → Open routine → Check enclosures → Date-stamp → Log → Route',
        'Confidential / Personal mail → ALWAYS leave UNOPENED for the addressee',
        'cc: = copy sent to others · Enc. / Attachment = extra papers included',
      ],
    },
    practiceSubject: 'clerical',
  },
};
