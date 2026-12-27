import { FullLecture } from '../types';

export const EXTRA_LECTURES_6: Record<string, FullLecture> = {
  '25.3': {
    id: '25.3',
    code: '25.3',
    title: 'Philippine Citizenship & Suffrage (Voting)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Articles IV and V of the 1987 Constitution show up constantly in General Information. Keep the bloodline rule (jus sanguinis) and the 18 / 1-year / 6-month voting numbers locked in memory.',
    sections: [
      {
        heading: '1. Article IV — Who Is a Filipino Citizen?',
        paragraphs: [
          'The Philippines follows the bloodline rule (jus sanguinis), NOT place of birth. Under Article IV, Section 1 of the 1987 Constitution, there are 4 groups of Philippine citizens:',
        ],
        diagramLabel: '4 Groups of Philippine Citizens (Art. IV, Sec. 1)',
        diagram: `1. Those who are citizens at the time of the 1987 Constitution’s adoption
2. Those whose FATHERS OR MOTHERS are citizens of the Philippines
   (either parent passes citizenship by blood!)
3. Those born BEFORE January 17, 1973 of Filipino mothers who elect
   Philippine citizenship upon reaching the age of majority
4. Those who are NATURALIZED in accordance with law

Natural-born citizen (Sec. 2):
  A citizen from birth without needing to do any act to acquire citizenship
  (includes Group 3 who formally elected citizenship!).`,
      },
      {
        heading: '2. Article V — Who Can Vote? (18 · 1 Year · 6 Months)',
        paragraphs: [
          'Memorize these exact three numbers for Philippine suffrage (the right to vote) under Article V, Section 1:',
        ],
        diagramLabel: 'The 4 Voting Requirements',
        diagram: `1. Citizen of the Philippines (and not disqualified by law)
2. At least  18 YEARS OLD
3. Resided in the Philippines for at least  1 YEAR
4. Resided in the city/town where you will vote for at least  6 MONTHS
   immediately before election day

NO literacy, property, or wealth requirement may ever be added!`,
        tone: 'tip',
      },
      {
        heading: '3. Two Classic Exam Traps',
        paragraphs: [
          'Watch carefully for these two favorite General Information twists:',
        ],
        bullets: [
          'Trap 1 — Place of birth trap (jus soli): A baby born in another country to Filipino parents IS still a natural-born Filipino citizen (bloodline rule).',
          'Trap 2 — Swapping 1 year and 6 months: 1 YEAR in the PHILIPPINES · 6 MONTHS in your specific city/municipality — never flipped!',
          'Note: Dual allegiance is declared inimical to the national interest under Article IV, Section 5.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 25.3',
      lines: [
        'Citizenship follows bloodline (jus sanguinis) — father OR mother is Filipino',
        'Voting: 18+ yrs old · 1 year in PH · 6 months in voting place',
        'NO literacy, property, or tax requirement can stop a qualified voter',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '25.4': {
    id: '25.4',
    code: '25.4',
    title: 'The 3 Branches of Government (Executive, Legislative, Judicial)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 5,
    level: 'both',
    preview:
      'Think of the Philippine government as three equal teammates that check each other so no single person holds all the power: Make laws, Enforce laws, Interpret laws.',
    sections: [
      {
        heading: '1. Side-by-Side Map of the 3 Branches',
        paragraphs: [
          'Almost every Constitution question in the CSC exam tests ONE number from this single box:',
        ],
        diagramLabel: 'Articles VI, VII & VIII at a Glance',
        diagram: `┌──────────────────────────────────────────────────────────────┐
│ LEGISLATIVE (Art. VI) — MAKES the laws                       │
│   Congress of the Philippines (Bicameral = 2 houses):        │
│   • Senate: 24 Senators · 6-year term · max 2 straight terms │
│   • House of Reps: District + Party-list (20%)               │
│     3-year term · max 3 straight terms                       │
├──────────────────────────────────────────────────────────────┤
│ EXECUTIVE (Art. VII) — ENFORCES / CARRIES OUT the laws       │
│   • President: 6-year term · NO reelection!                  │
│   • Vice President: 6-year term · max 2 straight terms       │
│   • Qualifications (both): natural-born, 40+ yrs old,        │
│     registered voter, able to read/write, 10-yr PH resident  │
├──────────────────────────────────────────────────────────────┤
│ JUDICIAL (Art. VIII) — INTERPRETS the laws                   │
│   • Supreme Court: 1 Chief Justice + 14 Associate Justices   │
│     = 15 members total                                       │
│   • Retirement age: 70 years old (good behavior)             │
│   • Qualifications: natural-born, 40+ yrs old, 15+ yrs as    │
│     judge or law practitioner in the Philippines             │
└──────────────────────────────────────────────────────────────┘`,
      },
      {
        heading: '2. How Checks & Balances Work',
        paragraphs: [
          'Each branch can stop another branch from overstepping its power:',
        ],
        bullets: [
          'President can VETO a bill passed by Congress.',
          'Congress can OVERRIDE a presidential veto by a 2/3 vote of all members of EACH House voting separately.',
          'Supreme Court can declare a law or executive order UNCONSTITUTIONAL (judicial review).',
          'Congress controls the national budget (“power of the purse”) and confirms key appointments via the Commission on Appointments.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Don’t Mix Up Terms & Ages!',
        paragraphs: [
          'Keep the exact numbers cleanly separated: President = 6 yrs (no reelection) · VP = 6 yrs (max 2 consecutive) · Senator = 6 yrs (max 2 consecutive) · House Rep = 3 yrs (max 3 consecutive) · Supreme Court Justice = retires at 70.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 25.4',
      lines: [
        'Legislative = MAKES (24 Senators: 6yr/2 terms · House: 3yr/3 terms)',
        'Executive = ENFORCES (Pres: 6yr NO reelection · VP: 6yr/2 terms · age 40+)',
        'Judicial = INTERPRETS (15 Supreme Court Justices · retire at age 70)',
        'Override a Presidential veto = 2/3 vote in EACH House separately',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '25.5': {
    id: '25.5',
    code: '25.5',
    title: 'Constitutional Commissions (CSC, COMELEC, COA)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Article IX creates three independent watchdog agencies — CSC, COMELEC, and COA. Remember ONE shared number (7-year term, NO reappointment) and each agency’s exact headcount.',
    sections: [
      {
        heading: '1. Compare All 3 Constitutional Commissions',
        paragraphs: [
          'Notice how clean and easy this comparison table is. All three are independent, enjoy fiscal autonomy (their approved budget is released automatically), and share a fixed 7-year term WITHOUT reappointment:',
        ],
        diagramLabel: 'Article IX Quick Table',
        diagram: `┌──────────┬────────────────────┬──────────┬────────────────────────────┐
│ Agency   │ Members            │ Term     │ Main Job                   │
├──────────┼────────────────────┼──────────┼────────────────────────────┤
│ CSC      │ 1 Chair + 2 Comm.  │ 7 years  │ Central personnel agency;  │
│ (IX-B)   │ = 3 members        │ (no re-  │ civil service exams &      │
│          │                    │ appoint) │ merit/fitness rules        │
├──────────┼────────────────────┼──────────┼────────────────────────────┤
│ COMELEC  │ 1 Chair + 6 Comm.  │ 7 years  │ Runs elections, recall,    │
│ (IX-C)   │ = 7 members        │ (no re-  │ plebiscite, referendum     │
│          │                    │ appoint) │ & initiative               │
├──────────┼────────────────────┼──────────┼────────────────────────────┤
│ COA      │ 1 Chair + 2 Comm.  │ 7 years  │ Audits ALL government      │
│ (IX-D)   │ = 3 members        │ (no re-  │ funds, revenues, spending  │
│          │                    │ appoint) │ & property accounts        │
└──────────┴────────────────────┴──────────┴────────────────────────────┘

Shared qualifications (all 3):
  • Natural-born Filipino citizen  ·  At least 35 years old at appointment
  • Not a candidate in the election immediately preceding appointment`,
      },
      {
        heading: '2. Extra Details Exam Writers Love to Test',
        paragraphs: [
          'Read these three profession rules carefully — they show up frequently on CSC General Information items:',
        ],
        bullets: [
          'CSC: Members must have proven capacity for public administration.',
          'COMELEC: Majority (at least 4 of 7) must be lawyers who practiced law for at least 10 years.',
          'COA: Members must be CPAs (with 10+ yrs auditing experience) OR lawyers (with 10+ yrs law practice) — and NOT all 3 members may belong to the same profession!',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Trap: Ombudsman Is NOT One of the 3!',
        paragraphs: [
          'If a question asks “Which is NOT a Constitutional Commission?” and lists CSC, COMELEC, COA, and Office of the Ombudsman (or CHR / Sandiganbayan) — pick Ombudsman! Only CSC, COMELEC, and COA are under Article IX.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 25.5',
      lines: [
        'Only 3 Constitutional Commissions: CSC (3) · COMELEC (7) · COA (3)',
        'ALL share: 7-year term · NO reappointment · fiscal autonomy · age 35+',
        'Ombudsman and CHR are NOT part of Article IX’s 3 Commissions',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '26.4': {
    id: '26.4',
    code: '26.4',
    title: 'Filing of SALN (What It Is & Who Must File)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Under Section 8 of R.A. 6713, public officials and employees must report what they own and owe through the SALN. Memorize the 3 exact deadlines and the 3 exempted groups.',
    sections: [
      {
        heading: '1. What Does SALN Stand For & What Goes Inside?',
        paragraphs: [
          'SALN means Statement of Assets, Liabilities, and Net Worth (together with disclosure of business interests and financial connections). Think of it as an honest yearly snapshot of your finances so the public can see government workers are not gaining unexplained wealth.',
          'Net Worth is simply: Total Assets (what you own) MINUS Total Liabilities (what you owe). It covers the filer, spouse, and unmarried children under 18 years old living in the household.',
        ],
      },
      {
        heading: '2. The 3 Mandatory Filing Deadlines (R.A. 6713, Sec. 8)',
        paragraphs: [
          'These three numbers appear constantly in General Information exams — do NOT mix up April 30 with April 15 (income tax)!',
        ],
        diagramLabel: 'When Must You File Your SALN?',
        diagram: `1. UPON ENTRY:       Within 30 DAYS after assuming office
2. EVERY YEAR:       On or before APRIL 30 of every year thereafter
3. UPON LEAVING:     Within 30 DAYS after separation from the service

Quick trap check:
  • Income Tax Return (BIR)  =  April 15
  • Annual SALN (R.A. 6713)  =  APRIL 30  ◄── DO NOT SWAP!`,
      },
      {
        heading: '3. Who Is Exempted From Filing a SALN?',
        paragraphs: [
          'Under R.A. 6713, almost ALL government officials and employees must file — EXCEPT these 3 specific groups:',
        ],
        bullets: [
          'Those serving in an HONORARY capacity (no salary / volunteer role).',
          'LABORERS.',
          'CASUAL or TEMPORARY workers.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 26.4',
      lines: [
        'SALN = Statement of Assets, Liabilities, and Net Worth (Net Worth = Assets − Liabilities)',
        'Deadlines: 30 days after assuming · On or before April 30 yearly · 30 days after leaving',
        'Exempt: honorary capacity, laborers, and casual/temporary workers',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '28.1': {
    id: '28.1',
    code: '28.1',
    title: 'Solid Waste Management (R.A. 9003 — Segregation & 3Rs)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Republic Act 9003 (Ecological Solid Waste Management Act of 2000) is the #1 most tested environmental law in the Civil Service Exam. Know its exact core rules.',
    sections: [
      {
        heading: '1. Mandatory Segregation at Source (4 Waste Bins)',
        paragraphs: [
          'The heart of R.A. 9003 is simple: trash must be separated RIGHT WHERE IT IS MADE (homes, schools, offices) — not dumped together into one bag for someone else to sort later.',
        ],
        diagramLabel: 'The 4 Waste Categories Under R.A. 9003',
        diagram: `1. BIODEGRADABLE / COMPOSTABLE (nabubulok)
   Food scraps, vegetable peelings, leaves, garden trimmings

2. RECYCLABLE (nareresiklo)
   Clean paper, cardboard, PET plastic bottles, glass, tin/aluminum cans

3. RESIDUAL / NON-RECYCLABLE (di-nabubulok)
   Soiled wrappers, sachets, used diapers, styrofoam

4. SPECIAL / HAZARDOUS WASTE
   Busted bulbs, batteries, paint cans, expired medicine, e-waste`,
      },
      {
        heading: '2. The 3Rs Hierarchy & Barangay MRF',
        paragraphs: [
          'Remember the exact priority order — Reduce comes FIRST (best), Reuse is second, Recycle is third:',
        ],
        bullets: [
          'REDUCE: Prevent waste from being created (bring reusable eco-bags & tumblers).',
          'REUSE: Use items again without remanufacturing (reuse glass jars, boxes, scrap paper).',
          'RECYCLE: Process waste materials into brand-new useful raw materials or products.',
          'MRF (Materials Recovery Facility): R.A. 9003 requires every BARANGAY (or cluster of barangays) to set up an MRF to sort, store recyclables, and compost biodegradable waste.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Bonus: Don’t Mix Up the 4 Famous PH Environmental Law Numbers!',
        paragraphs: [
          'General Information loves pairing R.A. 9003 with three sister laws — scan them together once so you never swap their numbers:',
        ],
        bullets: [
          'R.A. 9003 — Ecological Solid Waste Management Act of 2000 (trash, segregation, 3Rs, MRF).',
          'R.A. 8749 — Philippine Clean Air Act of 1999 (air pollution, smoke-belching, ban on incineration).',
          'R.A. 9275 — Philippine Clean Water Act of 2004 (protect rivers, lakes, seas, wastewater).',
          'R.A. 6969 — Toxic Substances and Hazardous and Nuclear Wastes Control Act of 1990.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 28.1',
      lines: [
        'R.A. 9003 = Ecological Solid Waste Management Act of 2000',
        'Core rule: Segregation at source (Biodegradable · Recyclable · Residual · Special)',
        'Every BARANGAY (or cluster) must establish a Materials Recovery Facility (MRF)',
        'Sister laws: R.A. 8749 Clean Air · R.A. 9275 Clean Water · R.A. 6969 Toxic/Hazardous',
      ],
    },
    practiceSubject: 'geninfo',
  },
};
