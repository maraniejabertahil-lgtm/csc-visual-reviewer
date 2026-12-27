import { FullLecture } from '../types';

export const EXTRA_LECTURES_5: Record<string, FullLecture> = {
  '18.1': {
    id: '18.1',
    code: '18.1',
    title: 'Building the Bridge Sentence',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'Word analogies (A : B :: C : D) look tricky only when you compare words vaguely. Lock the first pair into one tight sentence — then plug every choice into that EXACT same sentence.',
    sections: [
      {
        heading: '1. The 3-Step Bridge Sentence Method',
        paragraphs: [
          'Read the colon “:” as “is related to,” and the double colon “::” as “in the exact same way as.” Do not look at the choices yet! First write ONE short, clear sentence linking word A to word B.',
        ],
        diagramLabel: 'Example:  CARPENTER : HAMMER :: PAINTER : ___',
        diagram: `Step 1: Build the bridge from A → B (strict LEFT-TO-RIGHT order!)
  "A CARPENTER uses a HAMMER as their main tool."

Step 2: Plug C into the exact same slot:
  "A PAINTER uses a  [ ____ ]  as their main tool."

Step 3: Test A–D:
  • brush    → "A painter uses a brush as their main tool." ✓
  • wall     → That is what they paint, NOT the tool! ✗
  • canvas   → That is the surface, NOT the tool! ✗
  • gallery  → That is the place, NOT the tool! ✗`,
      },
      {
        heading: '2. Watch the Exact Direction (A → B ≠ B → A)!',
        paragraphs: [
          'The #1 analogy trap on the Professional exam is giving the RIGHT relationship in the BACKWARD order. If the question is Worker : Tool, a choice written as Tool : Worker is ALWAYS wrong!',
        ],
        diagramLabel: 'Direction Trap Check',
        diagram: `Question:   DOCTOR : STETHOSCOPE  (Worker : Tool)

  ✗ TRAP:   hammer : carpenter    (Tool : Worker — BACKWARD!)
  ✓ RIGHT:  chef   : knife        (Worker : Tool — SAME order!)`,
        tone: 'trap',
      },
      {
        heading: '3. Make Your Bridge Specific Enough',
        paragraphs: [
          'Never use lazy bridges like “A goes with B.” If two choices both pass your sentence, tighten your bridge with one extra detail (for example, “A measures B” or “A is a young B” or “A is the opposite of B”).',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 18.1',
      lines: [
        'Write ONE short sentence linking A → B before reading A–D',
        'Direction MUST match: Worker : Tool ≠ Tool : Worker',
        'If 2 choices still fit, make your bridge sentence more specific',
      ],
    },
    practiceSubject: 'analytical',
  },

  '18.2': {
    id: '18.2',
    code: '18.2',
    title: 'Common Relationship Types (Part–Whole, Tool–Worker, Opposite)',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'Almost every Civil Service word analogy comes from just 7 repeating relationship patterns. Recognizing them on sight cuts solving time in half.',
    sections: [
      {
        heading: '1. The 7 Relationship Patterns That Repeat Most Often',
        paragraphs: [
          'Scan this table once and notice how plain and everyday every single relationship is:',
        ],
        diagramLabel: 'The 7 CSC Analogy Types',
        diagram: `1. PART → WHOLE        petal : flower      ·  page : book
2. TOOL → WORKER       brush : painter     ·  scalpel : surgeon
3. SYNONYM (same)      brave : courageous  ·  brief : short
4. ANTONYM (opposite)  scarce : abundant   ·  expand : shrink
5. DEGREE (intensity)  warm : scorching    ·  drizzle : downpour
6. CAUSE → EFFECT      drought : famine    ·  virus : fever
7. WORKER → PLACE      teacher : school    ·  judge : courtroom`,
      },
      {
        heading: '2. Also Check Word Form (Part of Speech)!',
        paragraphs: [
          'If the starting pair is Noun : Noun, your answer MUST also be Noun : Noun — not Verb : Noun! If the starting pair is Adjective : Adjective (like hot : cold), eliminate noun pairs right away.',
        ],
        bullets: [
          'Degree trap: “warm : scorching” goes from MILD → EXTREME. So “cool : freezing” matches, NOT “freezing : cool” (extreme → mild).',
          'Member → Group example: “ant : colony” and “wolf : pack” — both match single animal : collective group.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Quick Check Before Shading',
        paragraphs: [
          'Check BOTH: (1) Same relationship type? AND (2) Same left-to-right order? AND (3) Same word type (noun/verb/adjective)? All three must match.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 18.2',
      lines: [
        'Top 7: Part–Whole · Tool–Worker · Synonym · Antonym · Degree · Cause–Effect · Worker–Place',
        'Check intensity order on Degree pairs (mild → extreme)',
        'Match parts of speech (Noun:Noun stays Noun:Noun)',
      ],
    },
    practiceSubject: 'analytical',
  },

  '19.2': {
    id: '19.2',
    code: '19.2',
    title: 'Seating, Ranking & Order Puzzles (Line Drawings)',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 5,
    level: 'prof',
    preview:
      'Never juggle 5 names and 4 seating clues purely in your head. Draw numbered empty slots right away, lock the definite clues first, and snap the rest in like puzzle pieces.',
    sections: [
      {
        heading: '1. The Empty-Slots Line Method',
        paragraphs: [
          'For every line, queue, ranking (tallest to shortest), or seating-row puzzle, draw empty numbered boxes first. Then place clues strictly in order from MOST definite to MOST flexible:',
        ],
        diagramLabel: 'Step-by-Step Priority Order',
        diagram: `Step 1: Draw numbered boxes:  [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]
Step 2: Lock FIXED clues first  ("Ana is at the far left" → slot 1!)
Step 3: Snap TOGETHER clues next ("Ben sits right next to Ana" → slot 2!)
Step 4: Place NEGATIVE clues last ("Dan is NOT next to Ben")`,
      },
      {
        heading: '2. Full Walkthrough Example',
        paragraphs: [
          'Five clerks (Ana, Ben, Carlo, Dan, Eva) sit in a row left to right (1 to 5):',
        ],
        diagramLabel: 'Solve It Slowly Line by Line',
        diagram: `Clue 1: Ana sits at the far left.         ──►  [Ana] [   ] [   ] [   ] [   ]
Clue 2: Eva sits immediately right of Ana. ──►  [Ana] [Eva] [   ] [   ] [   ]
Clue 3: Dan sits at the far right.        ──►  [Ana] [Eva] [   ] [   ] [Dan]
Clue 4: Ben is NOT next to Dan.
        Only slots 3 and 4 remain!
        Slot 4 is next to Dan → Ben CANNOT sit in 4!
        So Ben sits in 3, and Carlo sits in 4!

FINAL ROW:  [Ana] [Eva] [Ben] [Carlo] [Dan]
             (1)   (2)   (3)    (4)    (5)

Verify ALL 4 clues again:
  Ana far left? ✓   Eva right of Ana? ✓   Dan far right? ✓   Ben not next to Dan? ✓`,
      },
      {
        heading: '3. Watch “Between” & “Immediately Right” vs. “To the Right”',
        paragraphs: [
          'Read wording carefully! “IMMEDIATELY right of Ana” means directly touching (slot 2 if Ana is 1). Plain “to the right of Ana” only means anywhere further right (slot 2, 3, 4, or 5)!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 19.2',
      lines: [
        'Draw numbered slots first: [1] [2] [3] [4] [5]',
        'Order: Fixed clues → Together clues → “Not next to” elimination',
        '“Immediately right” = touching  ·  “to the right” = anywhere right',
      ],
    },
    practiceSubject: 'analytical',
  },

  '20.1': {
    id: '20.1',
    code: '20.1',
    title: 'Fact vs. Opinion',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 3,
    level: 'prof',
    preview:
      'One simple test separates every fact from every opinion: “Can a neutral investigator prove this true or false using records, measurements, or dates?”',
    sections: [
      {
        heading: '1. The Provable Test',
        paragraphs: [
          'A FACT is a statement that can be checked, measured, or verified objectively — using records, calendars, numbers, science, or documents. Note: even if a statement turns out to be factually wrong (like “Manila has 50 million people”), it is still a factual claim because it CAN be checked!',
          'An OPINION expresses a personal judgment, value, feeling, belief, or recommendation that reasonable people can disagree on.',
        ],
        diagramLabel: 'Spot the Signal Words Fast',
        diagram: `FACT signals (verifiable):
  • Exact dates, counts, percentages, laws, measurements
  • "According to the 2020 census..."
  • "Republic Act 6713 took effect in 1989."

OPINION signals (judgment / feeling):
  • should · must · ought to · better · best · worst · unfair
  • wonderful · boring · too expensive · deserves · I believe
  • "Every agency SHOULD extend office hours to 7 PM."`,
      },
      {
        heading: '2. The Mixed-Sentence Trap',
        paragraphs: [
          'Watch out when a writer glues a real number onto a judgment! Example: “Because the 2025 budget rose by 12%, it is the BEST decision the city ever made.” Even though “12%” is a fact, adding “BEST decision” makes the whole sentence an OPINION.',
        ],
        tone: 'trap',
      },
      {
        heading: '3. Quick Check',
        paragraphs: [
          'If two honest experts with the same data could still disagree with each other on the sentence, it is an OPINION.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 20.1',
      lines: [
        'FACT = can be verified true/false with data, records, or measurements',
        'OPINION = judgment, feeling, belief, or “should / best / worst / unfair”',
        'One opinion word mixed with numbers turns the whole sentence into an opinion',
      ],
    },
    practiceSubject: 'analytical',
  },

  '21.1': {
    id: '21.1',
    code: '21.1',
    title: 'Reading Tables Without Losing Your Place',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 4,
    level: 'prof',
    preview:
      'Data interpretation points are free if you slow down for 5 seconds at the start: read the title, check the UNITS, and trace row + column with your fingers.',
    sections: [
      {
        heading: '1. Always Read the Units Before Looking at Numbers!',
        paragraphs: [
          'Exam tables often shrink huge numbers by printing “(in thousands)” or “(in ₱ millions)” right below the title. Reading “45” as 45 pesos instead of ₱45,000 is the most common careless mistake on the Professional exam.',
        ],
        diagramLabel: 'Sample Table Walkthrough',
        diagram: `OFFICE APPLICATIONS PROCESSED (in thousands)
┌──────────────┬────────┬────────┬────────┐
│ Branch       │  2023  │  2024  │  2025  │
├──────────────┼────────┼────────┼────────┤
│ Branch A     │   120  │   150  │   180  │
│ Branch B     │    80  │   100  │   110  │
│ TOTAL        │   200  │   250  │   290  │
└──────────────┴────────┴────────┴────────┘

Q1: How many applications did Branch A process in 2024?
    Row "Branch A" + Col "2024" = 150 → × 1,000 = 150,000!

Q2: Percent increase for Branch A from 2023 to 2024?
    Change = 150 − 120 = 30
    OLD value (2023)   = 120
    30 ÷ 120 = 1/4 = 0.25 ──► 25% increase ✓`,
      },
      {
        heading: '2. Crosshair Scanning & Total-Row Shortcuts',
        paragraphs: [
          'Use one finger (or pencil tip) on the ROW label and another straight down from the COLUMN header so you never drift one line off.',
        ],
        bullets: [
          'Check if a TOTAL row or column already exists — do NOT waste time adding numbers that the table already summed for you.',
          'For “Which year had the BIGGEST jump?” compare differences only (skip dividing!) — unless it asks for “BIGGEST PERCENT increase,” which requires dividing by the OLD year!',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch “Increase” vs. “Percent Increase”',
        paragraphs: [
          'If Branch A jumped from 120 to 150 (+30) and Branch B jumped from 80 to 105 (+25): Branch A had the bigger numeric increase (+30), while Branch B had the bigger PERCENT increase (25÷80 = 31.25% vs. 30÷120 = 25%)!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 21.1',
      lines: [
        'Check title + UNITS first (“in thousands,” “in millions,” or “%”)',
        'Trace row and column carefully so you never slide off by one line',
        'Biggest increase (subtract) ≠ Biggest PERCENT increase (divide by OLD)',
      ],
    },
    practiceSubject: 'analytical',
  },

  '22.2': {
    id: '22.2',
    code: '22.2',
    title: 'Names with Prefixes, Initials, Jr./Sr., Dr./Atty. & Hyphens',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 4,
    level: 'subprof',
    preview:
      'Filipino surnames like “De la Cruz,” “Dela Santos,” and “San Jose” trip up Sub-Professional takers every year. Learn the 5 exact filing rules and lock in easy points.',
    sections: [
      {
        heading: '1. Prefixes & Hyphens Stay Glued to the Surname',
        paragraphs: [
          'In standard filing order (ARMA/CSC indexing), surname prefixes (De, Del, Dela, De la, De los, San, Santa, Mac, Mc, Van) are treated as ONE single unit with the surname — ignore spaces, apostrophes, and hyphens when comparing letters.',
        ],
        diagramLabel: 'Treat Prefixes as One Solid Word',
        diagram: `De Guzman   →  compare as  DEGUZMAN
Dela Cruz   →  compare as  DELACRUZ
De la Peña  →  compare as  DELAPENA
Delos Reyes →  compare as  DELOSREYES

Sort vertically letter by letter:
  1. D-E-G-U-Z-M-A-N   (De Guzman)   ◄── 3rd letter G
  2. D-E-L-A-C-R-U-Z   (Dela Cruz)   ◄── 5th letter C
  3. D-E-L-A-P-E-N-A   (De la Peña)  ◄── 5th letter P
  4. D-E-L-O-S-R-E-Y   (Delos Reyes) ◄── 4th letter O

Hyphenated surname:  Gomez-Reyes  →  compare as  GOMEZREYES`,
      },
      {
        heading: '2. Initials, Suffixes (Jr./Sr./II/III) & Titles (Dr./Atty.)',
        paragraphs: [
          'Keep these three tie-breaker rules strictly in order:',
        ],
        bullets: [
          'Initials (“nothing before something”): “Santos, J.” files BEFORE “Santos, Jose.”',
          'Suffixes (Jr., Sr., II, III): IGNORE them unless Last + First + Middle are 100% identical! If identical, compare numerically (II before III) or alphabetically (Jr. before Sr.).',
          'Titles (Dr., Atty., Prof., Mr., Mrs.): IGNORE them during sorting — only use them as a final tie-breaker if two names are completely identical.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Trap: Sorting by “Dr.” or by “Cruz” Instead of “Dela Cruz”',
        paragraphs: [
          'Never file “Dr. Ana Reyes” under D (Dr.) — file under REYES, Ana! And never strip “Dela” off “Dela Cruz” — keep DELACRUZ together under D.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 22.2',
      lines: [
        'Prefixes (De, Dela, San, Mc, Mac) & hyphens stay glued as one unit',
        'Initials: shorter comes first (Cruz, J. before Cruz, Jose)',
        'Jr. / Sr. / II / III and Dr. / Atty. / Mr. are tie-breakers ONLY',
      ],
    },
    practiceSubject: 'clerical',
  },

  '22.3': {
    id: '22.3',
    code: '22.3',
    title: 'Companies, Government Agencies & Numbers in Names',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 4,
    level: 'subprof',
    preview:
      'Filing company folders is slightly different from filing people’s names. Do not flip company words backward — just know how to handle “The,” “&,” numbers, and government offices.',
    sections: [
      {
        heading: '1. Business Names: Keep Word Order, Drop Leading “The / A / An”',
        paragraphs: [
          'Unlike personal names (Last, First), business names are filed in the exact order written — EXCEPT leading articles (“The,” “A,” “An”) move to the very end and are ignored when sorting.',
        ],
        diagramLabel: 'How to Index Companies Correctly',
        diagram: `"The Manila Bookstore"  ──►  Manila Bookstore (The)   [file under M!]
"A Prime Motors Corp."  ──►  Prime Motors Corp. (A)   [file under P!]

Short words like "of", "and", "&" inside names:
  Compare unit by unit:
  • Bank of Asia       → Unit 1: Bank  ·  Unit 2: of  ·  Unit 3: Asia
  • Bank of Cebu       → Unit 1: Bank  ·  Unit 2: of  ·  Unit 3: Cebu
  (Asia comes before Cebu!)`,
      },
      {
        heading: '2. Government Agencies & Numbers in Names',
        paragraphs: [
          'Two frequent Sub-Professional filing rules:',
        ],
        bullets: [
          'Government agencies: ignore generic prefixes like “Republic of the Philippines” or “Department of” / “Bureau of” when filing government offices together — index by the distinctive name first: “Education, Department of” before “Health, Department of.”',
          'Numbers in company names (digits): under standard numeric-first filing (ARMA rule), digit-leading names come BEFORE letter-leading names in ascending number order (e.g., 7-Eleven before 24-Hour Pharmacy before Alpha Mart). Note: if a number is spelled out (“Seven Seas”), file it alphabetically under S!',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “The” Trap!',
        paragraphs: [
          'Putting “The Alpha Corp.” under T instead of A is the #1 business-filing mistake. Always cross out a leading “The,” “A,” or “An” before comparing.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 22.3',
      lines: [
        'Drop leading “The / A / An” to the end (The Alpha → Alpha)',
        'Government agencies: file by distinctive keyword (Education, Dept. of)',
        'Digits (7, 24) sort in numeric order before A–Z · spelled numbers sort under letter',
      ],
    },
    practiceSubject: 'clerical',
  },

  '23.1': {
    id: '23.1',
    code: '23.1',
    title: 'Alphabetical, Numerical, Subject & Geographic Filing',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 4,
    level: 'subprof',
    preview:
      'Every office chooses one of 4 main filing systems depending on how workers look up records. Match the office clue straight to the right system.',
    sections: [
      {
        heading: '1. Match the Real-Life Office Need to the Right System',
        paragraphs: [
          'Exam questions describe an office scenario and ask which filing system works BEST. Memorize the exact trigger keyword for each:',
        ],
        diagramLabel: 'The 4 Filing Systems (+ Chronological)',
        diagram: `1. ALPHABETICAL  →  Best when looking up by PERSON or COMPANY NAME
                    (HR employee records, student files, client list)

2. NUMERICAL     →  Best for CONFIDENTIAL files or NUMBERED RECORDS
                    (Official receipts, invoices, bank/case ID numbers,
                     patient charts — hides names for privacy!)

3. SUBJECT       →  Best for TOPICS, POLICIES, or GENERAL MEMOS
                    ("Budget," "Training," "Leave Rules," "Supplies")

4. GEOGRAPHIC    →  Best when organized by LOCATION / TERRITORY
                    (Branches, regions, provinces, cities, barangays)

+ CHRONOLOGICAL  →  Sorted strictly by DATE (oldest or newest on top)
                    (Daily logs, attendance sheets, incoming mail log)`,
      },
      {
        heading: '2. Privacy Clue = Always Numerical!',
        paragraphs: [
          'If a question mentions a hospital, police office, or bank needing to protect privacy so outsiders cannot read names on folder tabs, the answer is ALWAYS NUMERICAL filing (paired with a separate name-to-number index card).',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Don’t Confuse Subject vs. Alphabetical',
        paragraphs: [
          'If memos are grouped under broad category folders like “Equipment,” “Payroll,” and “Travel,” that is SUBJECT filing — even though the category folder labels themselves are placed A–Z!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 23.1',
      lines: [
        'Names = Alphabetical  ·  IDs/Invoices/Privacy = Numerical',
        'Topics/Categories = Subject  ·  Regions/Cities/Branches = Geographic',
        'Dates = Chronological (daily logs & incoming correspondence)',
      ],
    },
    practiceSubject: 'clerical',
  },

  '24.1': {
    id: '24.1',
    code: '24.1',
    title: 'Fast Eye-Scanning for Errors in Codes, IDs & Addresses',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 4,
    level: 'subprof',
    preview:
      'Error-checking questions try to tire your eyes with tiny look-alike swaps. Break every long code into 3-digit chunks and hunt strictly for the 4 classic traps.',
    sections: [
      {
        heading: '1. The 3-Digit Chunking Trick',
        paragraphs: [
          'Never compare a 12-character code in one giant blur! Your brain drops swapped digits when reading fast. Slice both strings into 3- or 4-character blocks and verify one tiny block at a time:',
        ],
        diagramLabel: 'Chunk Both Sides Side by Side',
        diagram: `Original:   482 - 905 - 173 - 64
Choice A:   482 - 905 - 137 - 64   ◄── STOP! Block 3 flipped 73 → 37!

Compare block 1 (482=482 ✓), block 2 (905=905 ✓), block 3 (173≠137 ✗)!`,
      },
      {
        heading: '2. The 4 Sneakiest Clerical Traps',
        paragraphs: [
          'Almost every CSC error-spotting item hides ONE of these 4 exact mistakes:',
        ],
        bullets: [
          'Trap 1 — Transposed (swapped) digits or letters: 5842 vs. 5482 · “recieve” vs. “receive.”',
          'Trap 2 — Look-alike characters: letter O vs. digit 0 · capital I vs. lowercase l vs. digit 1 · “rn” vs. “m.”',
          'Trap 3 — Doubled vs. single letters: “accomodate” (missing m!) vs. “accommodate” · “committee” (double m, t, e!).',
          'Trap 4 — Punctuation, spacing, or street suffix: “St.” vs. “Ave.” · “#104-B” vs. “#104 B” · “Apt. 3” vs. “Apt. 8.”',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Check Exact Instruction: “IDENTICAL” vs. “DIFFERENT”!',
        paragraphs: [
          'Before scanning all four pairs, circle whether the question asks which pair is the SAME (identical) or which choice has an ERROR (different). Speed means nothing if you pick the exact opposite!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 24.1',
      lines: [
        'Chunk long codes into 3–4 character pieces and compare block by block',
        'Hunt for: (1) flipped digits, (2) O/0 or I/l/1, (3) double letters, (4) St./Ave./punctuation',
        'Circle whether the prompt asks for SAME or DIFFERENT before scanning',
      ],
    },
    practiceSubject: 'clerical',
  },
};
