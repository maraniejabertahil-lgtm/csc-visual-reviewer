import { FullLecture } from '../types';

export const EXTRA_LECTURES_3: Record<string, FullLecture> = {
  '5.1': {
    id: '5.1',
    code: '5.1',
    title: 'Sharing & Scaling Things Fairly (Ratios)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'A ratio is just a recipe for splitting something into equal boxes. Once you know what ONE box is worth, every share falls into place cleanly.',
    sections: [
      {
        heading: '1. The Box Method for Splitting Any Amount',
        paragraphs: [
          'Suppose Ana and Ben share ₱1,000 in the ratio 2 : 3. Do NOT divide ₱1,000 by 2 or by 3! Instead, draw 2 boxes for Ana and 3 boxes for Ben — that is 5 equal boxes total.',
        ],
        diagramLabel: 'Hand-by-Hand Example: Split ₱1,000 in Ratio 2 : 3',
        diagram: `Ana:  [ box ][ box ]              = 2 parts
Ben:  [ box ][ box ][ box ]       = 3 parts

Step 1: Add ALL parts together
  2 + 3 = 5 equal boxes

Step 2: Find the value of 1 box
  ₱1,000 ÷ 5 = ₱200 per box

Step 3: Multiply back for each person
  Ana (2 boxes) = 2 × ₱200 = ₱400
  Ben (3 boxes) = 3 × ₱200 = ₱600

CHECK:  ₱400 + ₱600 = ₱1,000 ✓   and   400 : 600 (÷200) = 2 : 3 ✓`,
      },
      {
        heading: '2. Working With 3-Way Ratios',
        paragraphs: [
          'The Box Method works the exact same way for 3 or 4 parts. Just add ALL numbers in the ratio first:',
        ],
        diagramLabel: 'Example: Cut a 90 cm Ribbon into 2 : 3 : 4',
        diagram: `Step 1: Total boxes = 2 + 3 + 4 = 9 boxes
Step 2: 1 box       = 90 cm ÷ 9 = 10 cm
Step 3: Pieces      = 2×10 = 20 cm,  3×10 = 30 cm,  4×10 = 40 cm

CHECK:  20 + 30 + 40 = 90 cm ✓`,
      },
      {
        heading: '3. Always Match Units Before Simplifying!',
        paragraphs: [
          'You cannot compare meters directly to kilometers or minutes directly to hours. Convert both numbers to the SAME smaller unit first, then divide both sides by their shared factor:',
        ],
        diagramLabel: 'Example: Simplify 500 meters : 2 kilometers',
        diagram: `WRONG:  500 : 2  →  250 : 1   (mixed units!)

RIGHT:  Convert 2 km into meters first → 2 × 1,000 = 2,000 m
        500 : 2,000   (divide both by 500)  ──►  1 : 4 ✓

Same for 18 : 24  (divide both by 6)  ──►  3 : 4 ✓`,
        tone: 'tip',
      },
      {
        heading: '4. Watch the Exact Word Order!',
        paragraphs: [
          'The ratio of “girls to boys” puts girls FIRST. If there are 12 boys and 8 girls, “girls to boys” is 8 : 12 = 2 : 3 — NOT 3 : 2! Always match the order of the words in the question.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 5.1',
      lines: [
        'Total share problem: Add ALL ratio parts → Divide total → Multiply each part',
        'Always convert to the SAME unit before simplifying a ratio',
        'Order matters: “A to B” puts A first and B second',
      ],
    },
    practiceSubject: 'numerical',
  },

  '5.2': {
    id: '5.2',
    code: '5.2',
    title: 'Direct Proportion (More = More)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'When two things grow together — more notebooks means more pesos, more hours means more pages — solve for ONE unit first, then multiply up. Zero algebra needed.',
    sections: [
      {
        heading: '1. The “Find 1 First” Method (Unit Rate)',
        paragraphs: [
          'Direct proportion means BOTH numbers move in the SAME direction: when one increases, the other increases at the exact same rate. The calmest, mistake-free way to solve it without a calculator is to find the value of ONE item first.',
        ],
        diagramLabel: 'Example: 5 Notebooks Cost ₱175. Cost of 8?',
        diagram: `Step 1: Find the price of 1 notebook (divide)
  ₱175 ÷ 5  =  ₱35 per notebook

Step 2: Multiply by 8 notebooks
  ₱35 × 8   =  (30 × 8) + (5 × 8)
            =  240 + 40
            =  ₱280

(Cross-multiply check:
  5 / 175 = 8 / x  →  5x = 8 × 175 = 1,400  →  x = 1,400 ÷ 5 = ₱280 ✓)`,
      },
      {
        heading: '2. Scaling Shortcuts (Maps & Recipes)',
        paragraphs: [
          'Sometimes you don’t even need to find 1 — if the new number is a clean multiple of the old number, just multiply straight across!',
        ],
        diagramLabel: 'Example: Map Scale 2 cm = 15 km',
        diagram: `Question: Two towns are 6 cm apart on the map. Real distance?

Notice:  6 cm is exactly 3 times bigger than 2 cm  (6 ÷ 2 = 3)
So multiply the distance by 3 too:
         15 km × 3  =  45 km ✓`,
        tone: 'tip',
      },
      {
        heading: '3. Common Trap: Flipping One Side of the Fraction',
        paragraphs: [
          'If you do set up two fractions side by side, keep the SAME unit on top of BOTH fractions and the other unit on the bottom of BOTH: notebooks/pesos = notebooks/pesos. Mixing them up (notebooks/pesos = pesos/notebooks) destroys the answer.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 5.2',
      lines: [
        'Direct proportion: MORE → MORE  (or LESS → LESS)',
        'Safest move: find 1 unit first (÷), then multiply by the target number (×)',
        'When writing fractions, keep matching units lined up across top and bottom',
      ],
    },
    practiceSubject: 'numerical',
  },

  '5.3': {
    id: '5.3',
    code: '5.3',
    title: 'Inverse Proportion (More Workers = Less Time)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'More workers finish a job in FEWER days — not more! That is inverse proportion. Multiply the starting pair to lock in the total job, then divide by the new number.',
    sections: [
      {
        heading: '1. Why Direct Proportion Fails Here',
        paragraphs: [
          'Think about real life: if 6 workers paint a wall in 10 days, and you hire 15 workers, would they take 25 days? Of course NOT — adding more helpers makes the job FASTER, not slower!',
          'Whenever one number goes UP and the other goes DOWN, their product (OLD × OLD) stays constant.',
        ],
        diagramLabel: 'The Golden Inverse Formula',
        diagram: `OLD_A × OLD_B  =  NEW_A × NEW_B

In plain English:
  Step 1: MULTIPLY the first pair to find the Total Job (or Total Distance)
  Step 2: DIVIDE that total by the new number`,
      },
      {
        heading: '2. Two Classic CSC Examples (Step by Step)',
        paragraphs: [
          'Read both examples carefully. Notice the exact same 2-step move solves workers/days AND speed/time:',
        ],
        diagramLabel: 'Workers/Days  &  Speed/Time',
        diagram: `EXAMPLE A (Workers & Days):
  6 workers finish a wall in 10 days. How long for 15 workers?
  Step 1 (Total worker-days):  6 × 10 = 60 worker-days
  Step 2 (Divide by 15):       60 ÷ 15 = 4 days ✓

  (Common-sense check: 4 days is faster than 10 days!
   Wrong direct-proportion trap gave 25 days ✗)

EXAMPLE B (Speed & Travel Time):
  A bus at 60 km/h takes 4 hours. At 80 km/h, how long?
  Step 1 (Total distance):  60 × 4 = 240 km
  Step 2 (Divide by 80):    240 ÷ 80 = 3 hours ✓`,
      },
      {
        heading: '3. Direct vs. Inverse Quick Test',
        paragraphs: [
          'Before computing anything, pause for 2 seconds and ask one real-life sentence:',
        ],
        bullets: [
          'More notebooks → MORE pesos?  That is DIRECT (divide to find 1, then multiply).',
          'More workers → LESS time?      That is INVERSE (multiply the first pair, then divide).',
          'Faster speed → LESS travel time?  That is INVERSE (multiply speed × time, then divide).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 5.3',
      lines: [
        'Inverse proportion: one goes UP, the other goes DOWN',
        'Formula: Total = First × Second, then divide by the new number',
        'Always sanity-check: more workers MUST mean fewer days!',
      ],
    },
    practiceSubject: 'numerical',
  },

  '6.1': {
    id: '6.1',
    code: '6.1',
    title: 'Adding, Subtracting, Multiplying & Dividing Patterns',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'Never stare at a number series hoping the answer pops out. Write the little jump arrows (+, −, ×, ÷) between every neighboring pair and the rule reveals itself.',
    sections: [
      {
        heading: '1. Always Draw the Jump Arrows First',
        paragraphs: [
          'Most number series questions in the CSC exam are solved in 15 seconds the moment you write the difference (or multiplier) between adjacent numbers right underneath the list.',
        ],
        diagramLabel: 'The 4 Basic Pattern Types',
        diagram: `TYPE 1 — CONSTANT ADDITION (+4):
   7,   11,   15,   19,   [23]
     +4    +4    +4    +4

TYPE 2 — CONSTANT SUBTRACTION (−7):
  85,   78,   71,   64,   [57]
     −7    −7    −7    −7

TYPE 3 — MULTIPLICATION (×2):
   3,    6,   12,   24,   [48]
     ×2    ×2    ×2    ×2

TYPE 4 — DIVISION (÷2):
 320,  160,   80,   40,   [20]
     ÷2    ÷2    ÷2    ÷2`,
      },
      {
        heading: '2. Growing Jumps (2nd-Level Difference Trick)',
        paragraphs: [
          'What if the first row of jumps does NOT match? Just draw ONE more row of jumps underneath the jumps! Watch how quickly a “hard” series turns easy:',
        ],
        diagramLabel: 'Example: 3, 5, 9, 15, 23, ___',
        diagram: `Series:       3,    5,    9,   15,   23,  [33]
Row 1 jumps:    +2    +4    +6    +8   +10
Row 2 jumps:       +2    +2    +2    +2

Row 2 is a steady +2!
So the next Row 1 jump is 8 + 2 = +10.
Answer:  23 + 10 = 33 ✓`,
        tone: 'tip',
      },
      {
        heading: '3. Check at Least 3 Jumps Before Trusting Your Rule',
        paragraphs: [
          'Never stop after checking just the first pair (like 3 → 6 could be +3 OR ×2!). Verify your rule on every single gap in the list before computing the blank.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 6.1',
      lines: [
        'Step 1: Write the jump (+, −, ×, ÷) between every neighboring pair',
        'If jumps grow evenly, draw a 2nd row of jumps underneath',
        'Big sudden growth = check ×  ·  Small steady growth = check +',
      ],
    },
    practiceSubject: 'numerical',
  },

  '6.2': {
    id: '6.2',
    code: '6.2',
    title: 'Alternating & Two-Pattern Sequences',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'If a number series zigzags up and down — or has 6 to 8 numbers — it is usually two simple lists braided together. Circle every other number to untangle it instantly.',
    sections: [
      {
        heading: '1. The Skip-One Circle Trick (Two Lists Hiding as One)',
        paragraphs: [
          'Whenever numbers bounce high, low, high, low, stop trying to connect neighbors! Split the sequence into ODD positions (1st, 3rd, 5th, 7th…) and EVEN positions (2nd, 4th, 6th, 8th…).',
        ],
        diagramLabel: 'Example A: 2, 20, 4, 18, 6, 16, ___',
        diagram: `Positions:   1st   2nd   3rd   4th   5th   6th   7th
Numbers:      2,    20,   4,    18,   6,    16,  [ ? ]

ODD lane (1st, 3rd, 5th, 7th):    2  →  4  →  6  →  [8]   (+2 each!)
EVEN lane (2nd, 4th, 6th):       20  → 18  → 16           (−2 each!)

The blank is the 7th slot (ODD), so follow the ODD lane:  8 ✓`,
      },
      {
        heading: '2. Dual-Pair Check & Alternating Math Signs',
        paragraphs: [
          'Not every zigzag is two separate lists — sometimes ONE list simply alternates between two math moves (like ×2, then −2, then ×2, then −2):',
        ],
        diagramLabel: 'Examples B & C',
        diagram: `EXAMPLE B — Alternating Signs:  5, 10, 8, 16, 14, 28, ___
  Jumps:   ×2   −2   ×2   −2   ×2   [−2]
  Next move is −2  ──►  28 − 2 = 26 ✓

EXAMPLE C — Interleaved ×2 Lanes:  1, 3, 2, 6, 4, 12, 8, ___
  Positions: 1st  2nd  3rd  4th  5th  6th  7th  8th
  ODD lane:   1 → 2 → 4 → 8   (×2)
  EVEN lane:  3 → 6 → 12 → [24]  (×2)
  Blank is 8th (EVEN)  ──►  24 ✓`,
        tone: 'tip',
      },
      {
        heading: '3. The #1 Alternating Trap: Picking the Wrong Lane!',
        paragraphs: [
          'In Example A above (2, 20, 4, 18, 6, 16, ___), Choice A is almost always 14 (the next EVEN number) to catch hurried test takers! Always label the blank ODD or EVEN before choosing your answer.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 6.2',
      lines: [
        'Zigzag or long series (6+ numbers) → split into ODD spots and EVEN spots',
        'No clear split? Check alternating two-move jumps (like ×2, −2, ×2, −2)',
        'Always check whether the blank is an ODD or EVEN position before shading!',
      ],
    },
    practiceSubject: 'numerical',
  },

  '6.3': {
    id: '6.3',
    code: '6.3',
    title: 'Squares, Cubes & Tricky Jump Patterns',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'A few special series show up repeatedly in CSC Numerical & Analytical exams: squares ± 1, cubes, Fibonacci (add the last two), and letter-position jumps.',
    sections: [
      {
        heading: '1. Keep Perfect Squares & Cubes Right in Your Head',
        paragraphs: [
          'Recognizing these numbers on sight lets you spot disguised patterns like 2, 5, 10, 17, 26 immediately:',
        ],
        diagramLabel: 'Must-Know Squares & Cubes',
        diagram: `SQUARES (n × n):
  1²=1   2²=4   3²=9    4²=16   5²=25
  6²=36  7²=49  8²=64   9²=81   10²=100
  11²=121  12²=144  13²=169  14²=196  15²=225

CUBES (n × n × n):
  1³=1   2³=8   3³=27   4³=64   5³=125   6³=216`,
      },
      {
        heading: '2. Three Favorite CSC Disguises',
        paragraphs: [
          'Study these three patterns slowly — once you recognize them, they stop looking intimidating forever:',
        ],
        diagramLabel: 'Spot Each Pattern Fast',
        diagram: `1. SQUARES + 1:   2,   5,   10,   17,   26,  [37]
     Formula:    1²+1 2²+1  3²+1  4²+1  5²+1  6²+1
     Jumps:        +3   +5    +7    +9   +11  (odd jumps!)

2. FIBONACCI (add the previous 2 numbers):
   2,   3,   5,   8,   13,   21,  [34]
   2+3=5 · 3+5=8 · 5+8=13 · 8+13=21 · 13+21=34 ✓

3. MULTIPLY & ADD (×2 + 1):
   2,   5,   11,   23,   47,  [95]
   2×2+1=5 · 5×2+1=11 · 11×2+1=23 · 23×2+1=47 · 47×2+1=95 ✓
   (Jump check: +3, +6, +12, +24, +48 → 47 + 48 = 95 ✓)`,
        tone: 'tip',
      },
      {
        heading: '3. Letter Series = Just Disguised Number Series!',
        paragraphs: [
          'Write each letter’s alphabet number (A=1, B=2, …, Z=26) right underneath and solve it like a normal number series:',
        ],
        diagramLabel: 'Example: A, C, F, J, ___',
        diagram: `Letters:    A,    C,    F,    J,   [O]
Positions:  1,    3,    6,   10,   [15]
Jumps:        +2    +3    +4    +5

15th letter of the alphabet = O ✓`,
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 6.3',
      lines: [
        'Odd jumps (+3, +5, +7, +9…) = square pattern (n² or n² ± 1)',
        'Fibonacci = each number is the sum of the 2 numbers before it',
        'Letter series = write A=1, B=2, …, Z=26 underneath and check jumps',
      ],
    },
    practiceSubject: 'numerical',
  },
};
