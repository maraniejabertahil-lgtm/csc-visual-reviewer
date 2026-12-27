import { Question } from '../types';

export const QUESTIONS_PART_2: Question[] = [
  // ===================== ANALYTICAL ABILITY (6 — Prof) =====================
  {
    id: 'ana-1',
    subject: 'analytical',
    level: 'prof',
    topic: 'Logical Reasoning (All / Some)',
    relatedLessonId: '19.1',
    prompt: 'All permanent employees receive benefits. Some clerks are permanent employees. Which statement MUST be true?',
    choices: [
      'All clerks receive benefits.',
      'Some clerks receive benefits.',
      'No clerks receive benefits.',
      'All who receive benefits are clerks.',
    ],
    correctIndex: 1,
    explanationTitle: 'Draw Circles — Never Guess Beyond the Clues',
    plainIntro:
      'Logic questions try to push you into stretching a clue too far. Stop trying to solve it inside your head! Draw a quick 2-second circle diagram on your scratch paper and mark the guaranteed overlap with a star (★). Only trust what your drawing forces to be true.',
    visualDiagram: `┌─────────────────────── BENEFITS ───────────────────────┐
│   ┌────────────── PERMANENT ──────────────┐            │
│   │                                       │            │
│   │            (  ★  Clerks )             │            │
│   └───────────────────────────────────────┘            │
└────────────────────────────────────────────────────────┘

Look at ★:
  1. Inside Clerks?     YES!
  2. Inside Permanent?  YES!
  3. Inside Benefits?   YES — because ALL of Permanent sits inside Benefits!`,
    diagramCaption: 'Only the star (★) is 100% guaranteed — we know nothing about the empty part of Clerks.',
    steps: [
      {
        label: 'Step 1: Draw the “ALL” clue first',
        detail:
          '“All permanent employees receive benefits.” Draw a small circle called Permanent completely inside a larger circle called Benefits. Nothing in Permanent is allowed outside Benefits.',
      },
      {
        label: 'Step 2: Draw the “SOME” clue and drop a star ★',
        detail:
          '“Some clerks are permanent employees.” Draw a circle called Clerks that crosses slightly into Permanent. Put a star ★ inside the overlap — that represents at least one clerk who is permanent.',
      },
      {
        label: 'Step 3: Check what MUST be true about ★',
        detail:
          'Because ★ sits inside Permanent, and every single permanent worker sits inside Benefits, ★ is automatically inside Benefits too. So “Some clerks receive benefits” is 100% proven.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Over-stretches the clue! We only know SOME clerks are permanent — the other clerks might be contractual without benefits.',
      },
      {
        choiceIndex: 2,
        reason: 'Directly contradicts our ★! At least some clerks ARE permanent, so they DO receive benefits.',
      },
      {
        choiceIndex: 3,
        reason: 'Reverses an “ALL” clue illegally! Teachers, accountants, and managers can also receive benefits without being clerks.',
      },
    ],
    memoryRule: 'Never upgrade “SOME” into “ALL,” and never reverse an “ALL” statement.',
  },

  {
    id: 'ana-2',
    subject: 'analytical',
    level: 'prof',
    topic: 'Word Analogies',
    relatedLessonId: '18.1',
    prompt: 'SCALPEL : SURGEON  ::  CHISEL : ___',
    choices: ['painter', 'singer', 'sculptor', 'driver'],
    correctIndex: 2,
    explanationTitle: 'Build a Short Bridge Sentence First',
    plainIntro:
      'In word analogies, the two pairs MUST share the exact same relationship in the exact same order. Write one super short “bridge sentence” using the first pair, then test each answer choice inside that exact sentence.',
    visualDiagram: `First pair:   SCALPEL  :  SURGEON
Bridge:       “A SCALPEL is a sharp hand tool used by a SURGEON.”

Test every choice:
  A. “A chisel is a tool used by a painter.”   → NO (paintbrush)
  B. “A chisel is a tool used by a singer.”    → NO (microphone)
  C. “A chisel is a tool used by a sculptor.”  → YES! (carves stone/wood)
  D. “A chisel is a tool used by a driver.”    → NO (steering wheel)`,
    diagramCaption: 'Relationship type: Tool → Worker who uses it.',
    steps: [
      {
        label: 'Step 1: Define the link between SCALPEL and SURGEON',
        detail:
          'A scalpel is a precision cutting/carving tool. A surgeon is the specialist who holds and uses that tool at work.',
      },
      {
        label: 'Step 2: Keep the exact same order (Tool → Person)',
        detail:
          'Chisel is the tool, so the blank MUST be the person who uses a chisel to carve wood or stone.',
      },
      {
        label: 'Step 3: Match to the right worker',
        detail:
          'A sculptor carves statues out of stone, marble, or wood using a chisel and mallet.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'A painter uses a brush, roller, or palette knife — not a carving chisel.',
      },
      {
        choiceIndex: 1,
        reason: 'A singer uses a microphone/voice, not a carving tool.',
      },
      {
        choiceIndex: 3,
        reason: 'A driver operates a vehicle, not a chisel.',
      },
    ],
    memoryRule: 'Always write a 1-line bridge sentence for the first pair and plug in every choice.',
  },

  {
    id: 'ana-3',
    subject: 'analytical',
    level: 'prof',
    topic: 'Seating & Order Puzzles',
    relatedLessonId: '19.2',
    prompt: 'Four applicants sit in a row facing forward. Lina sits immediately to the left of Marco. Ben sits immediately to the right of Marco. Cora sits immediately to the left of Lina. Who sits SECOND from the left?',
    choices: ['Cora', 'Lina', 'Marco', 'Ben'],
    correctIndex: 1,
    explanationTitle: 'Draw Four Empty Chairs and Fill One Clue at a Time',
    plainIntro:
      'Never juggle left-and-right clues purely in your memory! Draw four blank lines representing the chairs, place the easiest middle anchor first, and read the final line carefully (SECOND from the LEFT, not right!).',
    visualDiagram: `Start with Marco in the middle:   [ ___ ]  [ Marco ]  [ ___ ]

Clue 1: “Lina left of Marco”    →   [ Lina ] [ Marco ]  [ ___ ]
Clue 2: “Ben right of Marco”    →   [ Lina ] [ Marco ]  [ Ben ]
Clue 3: “Cora left of Lina”     → [ Cora ] [ Lina ] [ Marco ] [ Ben ]

Count from the LEFT side:
  1st  =  Cora
  2nd  =  LINA  ◄── ANSWER!
  3rd  =  Marco
  4th  =  Ben`,
    diagramCaption: 'Always double-check every clue against your finished row before shading.',
    steps: [
      {
        label: 'Step 1: Anchor the person mentioned most often',
        detail:
          'Marco appears in two clues, so drop [Marco] near the center of your scratch paper.',
      },
      {
        label: 'Step 2: Attach Lina and Ben on either side',
        detail:
          'Lina sits immediately LEFT of Marco. Ben sits immediately RIGHT of Marco. Row so far: Lina – Marco – Ben.',
      },
      {
        label: 'Step 3: Add Cora on the far left',
        detail:
          'Cora sits immediately LEFT of Lina. Final row from left to right: Cora – Lina – Marco – Ben.',
      },
      {
        label: 'Step 4: Count carefully from the requested side',
        detail:
          'The question asks for SECOND from the LEFT. 1st = Cora, 2nd = Lina.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Cora is FIRST (1st) from the left, not second.',
      },
      {
        choiceIndex: 2,
        reason: 'Marco is THIRD (3rd) from the left — or SECOND from the RIGHT (watch the direction!).',
      },
      {
        choiceIndex: 3,
        reason: 'Ben is FOURTH (4th) from the left (far right seat).',
      },
    ],
    memoryRule: 'Draw chairs left-to-right on paper and verify EVERY clue once placed.',
  },

  {
    id: 'ana-4',
    subject: 'analytical',
    level: 'prof',
    topic: 'Fact vs. Opinion',
    relatedLessonId: '20.1',
    prompt: 'Which of the following statements is a FACT rather than an opinion?',
    choices: [
      'Morning shifts are far more enjoyable than afternoon shifts.',
      'The new office layout looks much friendlier to visitors.',
      'The 1987 Philippine Constitution contains 18 articles.',
      'Reading print books is always better than reading on a tablet.',
    ],
    correctIndex: 2,
    explanationTitle: 'Can You Prove It With Official Records or Measurements?',
    plainIntro:
      'Use the plain-English check: a FACT can be checked and proven true or false using a ruler, clock, calendar, or official document — everyone must agree. An OPINION expresses someone’s personal taste, feeling, or judgment using words like “better,” “enjoyable,” or “looks friendlier.”',
    visualDiagram: `FACT test:    “Can two people disagree after checking the real document?”
                → NO  = FACT
                → YES = OPINION

Look for opinion warning words:
  “more enjoyable” · “much friendlier” · “always better”`,
    diagramCaption: 'Personal feeling words almost always expose an opinion immediately.',
    steps: [
      {
        label: 'Step 1: Hunt for judgment/feeling words in each choice',
        detail:
          'Choice A uses “far more enjoyable.” Choice B uses “much friendlier.” Choice D uses “always better.” All three depend on personal preference.',
      },
      {
        label: 'Step 2: Verify the objective statement',
        detail:
          'You can open the official 1987 Philippine Constitution and physically count Article I through Article XVIII — exactly 18 articles. That makes Choice C a verifiable fact.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '“more enjoyable” is a personal feeling — night owls might prefer afternoon shifts.',
      },
      {
        choiceIndex: 1,
        reason: '“looks much friendlier” is a personal impression, not something you can measure objectively.',
      },
      {
        choiceIndex: 3,
        reason: '“always better” is a value judgment — others prefer tablets for zoom and portability.',
      },
    ],
    memoryRule: 'Facts can be counted or checked in records; opinions use feeling words (best, better, nice, unfair).',
  },

  {
    id: 'ana-5',
    subject: 'analytical',
    level: 'prof',
    topic: 'Word Analogies (Tool → Measurement)',
    relatedLessonId: '18.2',
    prompt: 'THERMOMETER : TEMPERATURE  ::  BAROMETER : ___',
    choices: ['air pressure', 'rainfall depth', 'wind direction', 'time elapsed'],
    correctIndex: 0,
    explanationTitle: 'Match the Measuring Instrument to What It Measures',
    plainIntro:
      'Think of the bridge sentence in plain English: “A thermometer measures temperature.” Now ask: what everyday weather instrument measures with a barometer?',
    visualDiagram: `THERMOMETER  ──(measures)──►  TEMPERATURE
BAROMETER    ──(measures)──►  AIR PRESSURE  (helps predict storms!)

Other quick weather tool pairs to remember:
  Rain gauge   → rainfall depth
  Wind vane    → wind direction
  Anemometer   → wind speed`,
    diagramCaption: 'Instrument → What it measures (keep the exact direction).',
    steps: [
      {
        label: 'Step 1: State the exact bridge sentence',
        detail:
          'A thermometer is a tool that measures temperature (how hot or cold something is).',
      },
      {
        label: 'Step 2: Identify the job of a barometer',
        detail:
          'A barometer measures atmospheric/air pressure. Falling pressure often warns that a storm or rain is approaching.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Rainfall depth is measured by a rain gauge, not a barometer.',
      },
      {
        choiceIndex: 2,
        reason: 'Wind direction is shown by a wind vane (weather vane).',
      },
      {
        choiceIndex: 3,
        reason: 'Time elapsed is measured by a stopwatch or clock.',
      },
    ],
    memoryRule: 'Barometer = air pressure · Thermometer = temperature · Anemometer = wind speed.',
  },

  {
    id: 'ana-6',
    subject: 'analytical',
    level: 'prof',
    topic: 'Data Interpretation (Reading Tables)',
    relatedLessonId: '21.1',
    prompt: 'Based on the table below, how many forms were printed in TOTAL by BOTH offices in February?\n\nJanuary  — Office A: 200  |  Office B: 300\nFebruary — Office A: 250  |  Office B: 270',
    choices: ['500', '520', '550', '570'],
    correctIndex: 1,
    explanationTitle: 'Lock onto the Right Row First Before Adding',
    plainIntro:
      'Data table questions are usually easy math — people miss them simply because their eyes slip up one row to January or add the wrong column. Circle the exact row requested (“February”) before touching a single number.',
    visualDiagram: `            Office A    Office B    TOTAL
January       200         300        500  (ignore this row!)
FEBRUARY      250         270        ???  ◄── circle this row!

Add cleanly without a calculator:
  200 + 200 = 400
   50 +  70 = 120
  400 + 120 = 520`,
    diagramCaption: 'Split numbers into hundreds and tens so you never make a careless carry mistake.',
    steps: [
      {
        label: 'Step 1: Read the exact row asked',
        detail:
          'The question asks for “BOTH offices in FEBRUARY.” Ignore the January numbers (200 and 300) completely.',
      },
      {
        label: 'Step 2: Pull the two February numbers',
        detail:
          'Office A in February = 250. Office B in February = 270.',
      },
      {
        label: 'Step 3: Add neatly by place value',
        detail:
          'Add hundreds first: 200 + 200 = 400. Add tens next: 50 + 70 = 120. Combine: 400 + 120 = 520 forms.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '500 is the JANUARY total (200 + 300) — classic wrong-row trap!',
      },
      {
        choiceIndex: 2,
        reason: '550 mixes Office A Feb (250) with Office B Jan (300) diagonally.',
      },
      {
        choiceIndex: 3,
        reason: '570 adds Office B for BOTH months (300 + 270), ignoring Office A.',
      },
    ],
    memoryRule: 'Circle the row + underline the column first — check labels BEFORE calculating.',
  },

  // ===================== CLERICAL ABILITY (6 — Sub-Prof) =====================
  {
    id: 'cle-1',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Alphabetizing (Letter-by-Letter)',
    relatedLessonId: '22.1',
    prompt: 'Which of the following names comes FIRST in standard alphabetical filing order?',
    choices: ['Santos, Maria C.', 'Santos, Mario A.', 'Santos, Maricel B.', 'Santos, Mark D.'],
    correctIndex: 0,
    explanationTitle: 'Stop at the VERY First Letter That Differs',
    plainIntro:
      'When all four last names are identical (“Santos”), cross them out mentally so your eyes stay calm. Now line up the first names vertically and walk right one letter column at a time.',
    visualDiagram: `  M - a - r - i - A  (Maria)    ◄── 1st!  (5th letter is A)
  M - a - r - i - C  (Maricel)  ◄── 2nd   (5th letter is C)
  M - a - r - i - O  (Mario)    ◄── 3rd   (5th letter is O)
  M - a - r - K      (Mark)     ◄── 4th   (4th letter is K, after I)`,
    diagramCaption: 'A comes before C, which comes before O. And I comes before K.',
    steps: [
      {
        label: 'Step 1: Skip identical units',
        detail:
          'All four share “Santos,” so look only at the first names: Maria, Mario, Maricel, Mark.',
      },
      {
        label: 'Step 2: Compare column 4 (I vs. K)',
        detail:
          'In the alphabet, I comes BEFORE K. So Mark automatically moves to last place (4th).',
      },
      {
        label: 'Step 3: Compare column 5 among the remaining three',
        detail:
          'MariA (A) vs. MariCel (C) vs. MariO (O). Since A comes first in the alphabet, “Santos, Maria C.” is FIRST.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Mario has “O” as the 5th letter, which comes AFTER both A (Maria) and C (Maricel).',
      },
      {
        choiceIndex: 2,
        reason: 'Maricel has “C” as the 5th letter, which comes AFTER A (Maria).',
      },
      {
        choiceIndex: 3,
        reason: 'Mark has “K” as the 4th letter, which comes AFTER “I” (Maria, Maricel, Mario).',
      },
    ],
    memoryRule: 'Stack similar names vertically and compare one letter column at a time.',
  },

  {
    id: 'cle-2',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Alphabetizing (Nothing Before Something)',
    relatedLessonId: '22.1',
    prompt: 'Which name should be filed FIRST according to standard indexing rules?',
    choices: ['Lee, Martin', 'Lees, Anna', 'Lee, Martha', 'Lee, Mark'],
    correctIndex: 3,
    explanationTitle: '“Nothing Comes Before Something”',
    plainIntro:
      'Think of a blank space after “Lee” as ZERO — smaller than the letter “s” in “Lees.” So ALWAYS sort every “Lee” folder completely before moving on to “Lees.”',
    visualDiagram: `Unit 1 (Last Name):
  Lee  (3 letters — ENDS HERE!)  ──► comes BEFORE Lees (4 letters)!

Now compare Unit 2 among the three “Lee” folders:
  M - a - r - K     (Mark)    ◄── 1st!  (K beats T)
  M - a - r - T - h (Martha)  ◄── 2nd   (H beats I)
  M - a - r - T - i (Martin)  ◄── 3rd`,
    diagramCaption: 'Even though “Anna” starts with A, the last name “Lees” pushes it to 4th place!',
    steps: [
      {
        label: 'Step 1: Sort by Last Name (Unit 1) first',
        detail:
          '“Lee” is shorter than “Lees.” Under the rule “nothing comes before something,” all three “Lee” names come BEFORE “Lees, Anna.”',
      },
      {
        label: 'Step 2: Compare First Names (Unit 2) for Lee',
        detail:
          'Mark, Martha, and Martin all start with “M-a-r.” Look at the 4th letter: K (Mark) vs. T (Martha, Martin).',
      },
      {
        label: 'Step 3: Pick the earliest letter',
        detail:
          'K comes well before T in the alphabet, so “Lee, Mark” files FIRST.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Martin starts with “Marti,” which comes AFTER Mark and Martha.',
      },
      {
        choiceIndex: 1,
        reason: 'Trap! “Anna” starts with A, but her last name is “Lees” (longer than “Lee”), so she files LAST (4th).',
      },
      {
        choiceIndex: 2,
        reason: 'Martha has “T” as the 4th letter, which comes AFTER “K” in Mark.',
      },
    ],
    memoryRule: 'Always finish sorting Unit 1 (last name) completely before even looking at Unit 2 (first name).',
  },

  {
    id: 'cle-3',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Alphabetizing (Ignoring Titles)',
    relatedLessonId: '22.2',
    prompt: 'When professional titles are ignored for indexing, which entry comes LAST in alphabetical order?',
    choices: ['Atty. Reyes, Ana', 'Dr. Reyes, Bea', 'Mr. Reyes, Carlo', 'Prof. Reyes, Dan'],
    correctIndex: 3,
    explanationTitle: 'Cross Out Titles Like Atty., Dr., Mr., and Prof.',
    plainIntro:
      'In standard office filing, titles (Dr., Atty., Mr., Mrs., Prof.) are ignored during normal sorting — you only use them as a final tie-breaker if two people have the exact same full name.',
    visualDiagram: `Ignore titles:
  [Atty.] Reyes, Ana    →  Reyes, A-na    (1st)
  [Dr.]   Reyes, Bea    →  Reyes, B-ea    (2nd)
  [Mr.]   Reyes, Carlo  →  Reyes, C-arlo  (3rd)
  [Prof.] Reyes, Dan    →  Reyes, D-an    (4th / LAST!)`,
    diagramCaption: 'Always circle whether the question asks for FIRST or LAST before picking.',
    steps: [
      {
        label: 'Step 1: Ignore the titles in front',
        detail:
          'Cross out Atty., Dr., Mr., and Prof. — they do NOT decide alphabetical order here.',
      },
      {
        label: 'Step 2: Compare last names and then first names',
        detail:
          'All four share “Reyes.” Compare first names: Ana (A), Bea (B), Carlo (C), Dan (D).',
      },
      {
        label: 'Step 3: Check the keyword “LAST”',
        detail:
          'D comes latest among A, B, C, D — so “Prof. Reyes, Dan” is filed LAST.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '“Atty. Reyes, Ana” is FIRST — picked only if you misread LAST as FIRST.',
      },
      {
        choiceIndex: 1,
        reason: '“Dr. Reyes, Bea” comes 2nd (B).',
      },
      {
        choiceIndex: 2,
        reason: '“Mr. Reyes, Carlo” comes 3rd (C).',
      },
    ],
    memoryRule: 'Ignore titles (Dr., Atty., Mr., Prof.) unless two full names are 100% identical.',
  },

  {
    id: 'cle-4',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Proofreading & Error Checking',
    relatedLessonId: '24.1',
    prompt: 'Which choice is an EXACT copy of the reference code:   PH-2026-84719-B',
    choices: ['PH-2026-84791-B', 'PH-2026-84719-D', 'PH-2026-84719-B', 'PH-2026-84179-B'],
    correctIndex: 2,
    explanationTitle: 'Scan in Small Chunks of 2–3 Characters',
    plainIntro:
      'Reading a long code in one fast glance makes your brain auto-correct flipped digits (like reading 84791 as 84719). Split every code into small blocks separated by dashes and check one block at a time.',
    visualDiagram: `Target:  [PH] - [2026] - [84] [719] - [B]

  A:     PH   -  2026  -  84   791  -  B   ✗ (91 instead of 19!)
  B:     PH   -  2026  -  84   719  -  D   ✗ (D instead of B!)
  C:     PH   -  2026  -  84   719  -  B   ✓ EXACT MATCH!
  D:     PH   -  2026  -  84   179  -  B   ✗ (17 instead of 71!)`,
    diagramCaption: 'Checking the middle digits in pairs catches 99% of clerical swaps instantly.',
    steps: [
      {
        label: 'Step 1: Verify the end letter first',
        detail:
          'Target ends in “-B.” Choice B ends in “-D,” so cross out Choice B right away.',
      },
      {
        label: 'Step 2: Read the 5 middle digits carefully: 8-4-7-1-9',
        detail:
          'Choice A reads 8-4-7-9-1 (flipped 1 and 9). Choice D reads 8-4-1-7-9 (flipped 7 and 1). Only Choice C reads 8-4-7-1-9.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Last two digits are flipped: 791 instead of 719.',
      },
      {
        choiceIndex: 1,
        reason: 'Final letter is D instead of B.',
      },
      {
        choiceIndex: 3,
        reason: 'Middle digits are flipped: 179 instead of 719.',
      },
    ],
    memoryRule: 'Break long codes into small 2–3 digit chunks and compare backward from the end too.',
  },

  {
    id: 'cle-5',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Filing Systems',
    relatedLessonId: '23.1',
    prompt: 'An office arranges incoming official memoranda strictly by date received, from earliest to most recent. Which filing system is this?',
    choices: ['Geographic filing', 'Chronological filing', 'Subject filing', 'Alphabetical filing'],
    correctIndex: 1,
    explanationTitle: '“Chrono” Means TIME (Dates & Order)',
    plainIntro:
      'Think of the word “chronology” or a watch brand named “chronograph.” Whenever documents are filed by date (day, month, year), that is always chronological filing.',
    visualDiagram: `4 Main Filing Systems in Plain English:
  • Alphabetical  →  A to Z by name
  • Chronological →  By DATE / TIME (oldest ↔ newest)
  • Geographic    →  By PLACE (region, city, barangay)
  • Subject       →  By TOPIC (budget, leave, training)`,
    diagramCaption: 'Link “chrono” = clock/calendar date.',
    steps: [
      {
        label: 'Step 1: Spot the clue words “by date received”',
        detail:
          'The key organizing rule is DATE (time order: earliest to most recent).',
      },
      {
        label: 'Step 2: Match DATE to chronological',
        detail:
          'Chronological filing arranges papers strictly by date/time.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Geographic filing groups files by location (province, city, branch office).',
      },
      {
        choiceIndex: 2,
        reason: 'Subject filing groups files by topic or category (e.g., “Payroll,” “Travel”).',
      },
      {
        choiceIndex: 3,
        reason: 'Alphabetical filing sorts files from A to Z by name or title.',
      },
    ],
    memoryRule: 'Chrono = Date/Time · Geo = Place · Subject = Topic · Alpha = A–Z.',
  },

  {
    id: 'cle-6',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Company & Title Indexing',
    relatedLessonId: '22.3',
    prompt: 'Under standard business filing rules, under which letter should “The Manila Bakery” be indexed?',
    choices: ['T', 'M', 'B', 'N'],
    correctIndex: 1,
    explanationTitle: 'Move “The,” “A,” and “An” to the End',
    plainIntro:
      'If every company starting with “The” were filed under T, the T drawer would explode while other drawers stay empty! Standard filing moves leading articles (“The,” “A,” “An”) to the very end inside parentheses.',
    visualDiagram: `Original title:   “The Manila Bakery”
Move “The” back:  “Manila Bakery, (The)”
                   ▲
                   └── File under letter M!`,
    diagramCaption: 'Ignore leading “The / A / An” when choosing the filing letter.',
    steps: [
      {
        label: 'Step 1: Spot the leading article “The”',
        detail:
          'When “The,” “A,” or “An” appears as the very FIRST word of a company name, ignore it for alphabetical indexing.',
      },
      {
        label: 'Step 2: Identify the new first word',
        detail:
          '“Manila Bakery, (The)” starts with the letter M, so it goes inside the M drawer.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Classic trap! Leading “The” is moved to the back, so it is NEVER filed under T.',
      },
      {
        choiceIndex: 2,
        reason: '“Bakery” is the second key word, not the first word of the business name.',
      },
      {
        choiceIndex: 3,
        reason: 'No key word in the name starts with N.',
      },
    ],
    memoryRule: 'Business titles: ignore leading “The,” “A,” and “An” when filing.',
  },

  // ===================== GENERAL INFORMATION (6 — Both) =====================
  {
    id: 'gen-1',
    subject: 'geninfo',
    level: 'both',
    topic: 'R.A. 6713 (Duties)',
    relatedLessonId: '26.2',
    prompt: 'Under R.A. 6713, public officials and employees must act on letters and requests received from the public within how many days from receipt?',
    choices: ['10 calendar days', '15 calendar days', '15 working days', '30 working days'],
    correctIndex: 2,
    explanationTitle: 'The Famous 15-Working-Day Rule',
    plainIntro:
      'Section 5(a) of Republic Act 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees) sets a strict clock so citizens are never ignored. Notice the trap between “calendar days” and “working days.”',
    visualDiagram: `Week 1:  Mon Tue Wed Thu Fri  [Sat Sun off]  =  5 working days
Week 2:  Mon Tue Wed Thu Fri  [Sat Sun off]  = 10 working days
Week 3:  Mon Tue Wed Thu Fri  [Sat Sun off]  = 15 working days  ◄── DEADLINE!`,
    diagramCaption: 'Always skip Saturdays, Sundays, and holidays — R.A. 6713 counts WORKING days.',
    steps: [
      {
        label: 'Step 1: Recall the exact number (15)',
        detail:
          'Public officials must respond within 15 days from receipt of the letter, telegram, or communication.',
      },
      {
        label: 'Step 2: Recall the exact day type (WORKING days)',
        detail:
          'Government offices operate on working days (Monday–Friday, excluding holidays). So the correct legal wording is “15 working days.”',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Wrong number (10 instead of 15) and wrong day type (calendar instead of working).',
      },
      {
        choiceIndex: 1,
        reason: 'The #1 trap! “15 calendar days” counts weekends and holidays, which R.A. 6713 does not.',
      },
      {
        choiceIndex: 3,
        reason: '30 working days is far too long (about 6 full weeks).',
      },
    ],
    memoryRule: 'R.A. 6713 reply rule = 15 WORKING days (skip weekends and holidays).',
  },

  {
    id: 'gen-2',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution (Commissions)',
    relatedLessonId: '25.5',
    prompt: 'Which independent Constitutional Commission has the power to examine and audit all accounts involving government funds and property?',
    choices: ['CSC', 'COMELEC', 'COA', 'Sandiganbayan'],
    correctIndex: 2,
    explanationTitle: 'Match Each of the 3 Constitutional Commissions',
    plainIntro:
      'The 1987 Philippine Constitution created exactly three independent Constitutional Commissions. Each has one simple, clear everyday job.',
    visualDiagram: `3 Independent Constitutional Commissions:
  • CSC     = Civil Service Commission  (government workers & exams)
  • COMELEC = Commission on Elections   (voting & elections)
  • COA     = Commission on Audit       (audits government MONEY!) ◄──`,
    diagramCaption: 'Look at the final letter A in COA = Audit.',
    steps: [
      {
        label: 'Step 1: Spot the keyword “examine and audit”',
        detail:
          'The question asks which body checks how government money and property are spent.',
      },
      {
        label: 'Step 2: Match directly to COA',
        detail:
          'COA stands for Commission on Audit — the watchdog over government funds.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'CSC handles the civil service workforce (hiring, merit, exams, discipline).',
      },
      {
        choiceIndex: 1,
        reason: 'COMELEC administers national and local elections.',
      },
      {
        choiceIndex: 3,
        reason: 'The Sandiganbayan is a special anti-graft court, not a Constitutional Commission.',
      },
    ],
    memoryRule: 'CSC = staff · COMELEC = elections · COA = audits money.',
  },

  {
    id: 'gen-3',
    subject: 'geninfo',
    level: 'both',
    topic: 'R.A. 6713 (SALN)',
    relatedLessonId: '26.4',
    prompt: 'Under R.A. 6713, public officials and employees must file their annual Statement of Assets, Liabilities, and Net Worth (SALN) on or before what date every year?',
    choices: ['March 31', 'April 30', 'June 30', 'December 31'],
    correctIndex: 1,
    explanationTitle: 'Remember the Annual SALN Calendar Date',
    plainIntro:
      'The SALN is a simple yearly list showing what a public official owns (assets), owes (liabilities), and the difference (net worth). Remember the three key SALN timelines.',
    visualDiagram: `3 SALN Filing Deadlines (R.A. 6713):
  • Entering government service  →  within 30 days after assuming office
  • Every single year            →  on or before APRIL 30  ◄──
  • Leaving government service   →  within 30 days after separation`,
    diagramCaption: 'Think: Tax season ends mid-April; annual SALN is due at the end of APRIL (April 30).',
    steps: [
      {
        label: 'Step 1: Separate “yearly” from “30 days” rules',
        detail:
          'When joining or leaving office, the deadline is 30 days. For the REGULAR yearly report, there is one fixed calendar date.',
      },
      {
        label: 'Step 2: Recall April 30',
        detail:
          'R.A. 6713 requires annual SALNs to be filed on or before April 30 of every year.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'March 31 is one month too early.',
      },
      {
        choiceIndex: 2,
        reason: 'June 30 is the end of the first half of the year (and Presidential inauguration date), not the SALN deadline.',
      },
      {
        choiceIndex: 3,
        reason: 'December 31 is the cutoff date of what you report (your year-end balance), NOT the filing deadline.',
      },
    ],
    memoryRule: 'Annual SALN = on or before April 30 (30 days when entering or leaving office).',
  },

  {
    id: 'gen-4',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution (3 Branches)',
    relatedLessonId: '25.4',
    prompt: 'Which branch of the Philippine government has the constitutional power to make, amend, and repeal laws?',
    choices: ['Executive Branch', 'Legislative Branch', 'Judicial Branch', 'Constitutional Commissions'],
    correctIndex: 1,
    explanationTitle: 'Make, Enforce, or Judge — Keep the 3 Branches Simple',
    plainIntro:
      'Think of a school or household with three separate jobs so no single person gets too much power. One group WRITES the rules, one person ENFORCES them, and one group JUDGES disputes.',
    visualDiagram: `3 Branches of Government:
  • LEGISLATIVE (Congress: Senate + House)  →  MAKES the laws!  ◄──
  • EXECUTIVE   (President & Cabinet)       →  ENFORCES the laws
  • JUDICIAL    (Supreme Court & Courts)    →  INTERPRETS the laws`,
    diagramCaption: 'Link “Legislative” with “Legislation” (written laws).',
    steps: [
      {
        label: 'Step 1: Spot the verb “make, amend, and repeal laws”',
        detail:
          'That describes writing, updating, and removing laws.',
      },
      {
        label: 'Step 2: Match directly to Legislative (Congress)',
        detail:
          'The Legislative Branch — made up of the Senate and the House of Representatives — creates laws.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'The Executive Branch (headed by the President) carries out and enforces existing laws.',
      },
      {
        choiceIndex: 2,
        reason: 'The Judicial Branch (Supreme Court and lower courts) interprets laws and settles disputes.',
      },
      {
        choiceIndex: 3,
        reason: 'Constitutional Commissions perform specialized oversight (staff, elections, audit) — they do not pass national laws.',
      },
    ],
    memoryRule: 'Legislative makes · Executive enforces · Judicial interprets.',
  },

  {
    id: 'gen-5',
    subject: 'geninfo',
    level: 'both',
    topic: 'Environmental Laws',
    relatedLessonId: '28.1',
    prompt: 'Which Philippine law is known as the Ecological Solid Waste Management Act of 2000?',
    choices: ['R.A. 6713', 'R.A. 8749', 'R.A. 9003', 'R.A. 9275'],
    correctIndex: 2,
    explanationTitle: 'Match the 3 Big Environmental R.A. Numbers',
    plainIntro:
      'General Information loves putting four Republic Act numbers side by side. Keep the three main environmental laws in one clean list so you never mix them up.',
    visualDiagram: `Must-Know Republic Act Numbers:
  • R.A. 6713  →  Code of Conduct for Public Officials (Ethics / SALN)
  • R.A. 8749  →  Philippine Clean AIR Act
  • R.A. 9003  →  Ecological SOLID WASTE Management (3Rs, segregation!) ◄──
  • R.A. 9275  →  Philippine Clean WATER Act`,
    diagramCaption: 'Notice the timeline: Air (8749) → Waste (9003) → Water (9275).',
    steps: [
      {
        label: 'Step 1: Recall the three environmental R.A. numbers in order',
        detail:
          '8749 = Air (1999). 9003 = Solid Waste (2000). 9275 = Water (2004).',
      },
      {
        label: 'Step 2: Match “Ecological Solid Waste Management Act of 2000”',
        detail:
          'That is R.A. 9003 (which covers waste segregation at source, recycling, and the 3Rs).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'R.A. 6713 is the Code of Conduct and Ethical Standards for Public Officials and Employees.',
      },
      {
        choiceIndex: 1,
        reason: 'R.A. 8749 is the Philippine Clean Air Act.',
      },
      {
        choiceIndex: 3,
        reason: 'R.A. 9275 is the Philippine Clean Water Act.',
      },
    ],
    memoryRule: '8749 = Air · 9003 = Solid Waste · 9275 = Water.',
  },

  {
    id: 'gen-6',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution (Suffrage)',
    relatedLessonId: '25.3',
    prompt: 'Under Article V of the 1987 Philippine Constitution, what is the minimum age required for a Filipino citizen to vote?',
    choices: ['16 years old', '18 years old', '21 years old', '25 years old'],
    correctIndex: 1,
    explanationTitle: 'Basic Requirements to Vote (Suffrage)',
    plainIntro:
      'Article V (Suffrage) protects every qualified citizen’s right to vote — and specifically states there is NO literacy, property, or other substantive test required.',
    visualDiagram: `To vote in Philippine elections (Article V):
  1. Citizen of the Philippines (not disqualified by law)
  2. At least 18 YEARS OLD  ◄──
  3. Resided in the Philippines for at least 1 year
     (and in the place of voting for at least 6 months before election)`,
    diagramCaption: 'No literacy test and no property requirement can block a qualified citizen from voting.',
    steps: [
      {
        label: 'Step 1: Recall Article V (Suffrage) age rule',
        detail:
          'A Filipino citizen must be at least 18 years of age on election day to vote.',
      },
      {
        label: 'Step 2: Double-check residency numbers for bonus exam prep',
        detail:
          '1 year in the Philippines + at least 6 months in the city/municipality where you plan to vote.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '16 is too young for regular national/local elections (SK voting starts at 15, which is a separate youth election rule).',
      },
      {
        choiceIndex: 2,
        reason: '21 was the older historical age limit in earlier laws — lowered to 18 in modern Philippine Constitutions.',
      },
      {
        choiceIndex: 3,
        reason: '25 is the minimum age to run for the House of Representatives, not to vote.',
      },
    ],
    memoryRule: 'Suffrage (voting): Filipino · 18+ years old · 1 yr PH / 6 mos local · NO literacy or property test.',
  },
];
