import { FullLecture } from '../types';

export const EXTRA_LECTURES_7: Record<string, FullLecture> = {
  '7.1': {
    id: '7.1',
    code: '7.1',
    title: 'Turning English Sentences into Simple Math',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Word problems only feel scary until you translate each English word straight into a math symbol. Keep this tiny dictionary in your head and read one phrase at a time.',
    sections: [
      {
        heading: '1. The English-to-Math Mini Dictionary',
        paragraphs: [
          'Replace words directly above the sentence with symbols before computing anything:',
        ],
        diagramLabel: 'Word → Symbol Cheat Map',
        diagram: `is · was · equals · gives · makes    ──►   =
of · times · product · twice (2×)    ──►   ×
more than · sum · increased by · add ──►   +
less than · difference · decreased   ──►   −
per · ratio · quotient · divided by  ──►   ÷
"a number" · "what number"           ──►   x`,
      },
      {
        heading: '2. Full Walkthrough Example',
        paragraphs: [
          'Translate slowly left to right, then undo operations in reverse order:',
        ],
        diagramLabel: '“Twice a number increased by 7 is 25. Find the number.”',
        diagram: `Translate:
  "Twice a number"   →  2x
  "increased by 7"   →  + 7
  "is 25"            →  = 25

Equation:   2x + 7 = 25
Step 1 (−7 both sides):  2x = 18
Step 2 (÷2 both sides):   x = 9

CHECK:  2(9) + 7 = 18 + 7 = 25 ✓`,
        tone: 'tip',
      },
      {
        heading: '3. The #1 Word Trap: “5 Less Than x” Flips Order!',
        paragraphs: [
          'English writes “less than” backward! “5 less than 12” is NOT 5 − 12 = −7; it means start with 12 and take away 5 (12 − 5 = 7). So “5 less than a number” is ALWAYS x − 5, never 5 − x.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 7.1',
      lines: [
        'is / equals = (=)  ·  of = (×)  ·  per = (÷)  ·  a number = x',
        '“5 less than x” flips order → x − 5 (NEVER 5 − x!)',
        'Always plug your final number back into the original sentence to check',
      ],
    },
    practiceSubject: 'numerical',
  },

  '7.2': {
    id: '7.2',
    code: '7.2',
    title: 'Successive Discounts, Markup, Profit & Loss',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'A 20% discount followed by an extra 10% discount is NOT 30% off! Always take the second discount from the NEW lowered price — never add percentages together.',
    sections: [
      {
        heading: '1. Successive (Stacked) Discounts = Two Separate Steps',
        paragraphs: [
          'Problem: A backpack costs ₱1,000. It is marked down by 20%, and at checkout an extra 10% discount is applied to the sale price. How much do you pay?',
        ],
        diagramLabel: 'Step-by-Step (NEVER Add 20% + 10%!)',
        diagram: `WRONG TRAP:  20% + 10% = 30% off → ₱1,000 − ₱300 = ₱700 ✗

RIGHT WAY (2 separate steps):
  Start price:                         ₱1,000
  Step 1 (−20% of ₱1,000 = −₱200):     ₱1,000 − ₱200 = ₱800
  Step 2 (−10% of ₱800   = −₱80):      ₱800   − ₱80  = ₱720 ✓

Total real discount = ₱1,000 − ₱720 = ₱280  (28% off, NOT 30%!)`,
      },
      {
        heading: '2. Markup, Profit & Loss (Always Based on COST)',
        paragraphs: [
          'Profit = Selling Price − Cost. Loss = Cost − Selling Price. When asked for Profit % or Loss %, divide by the original COST (buying price):',
        ],
        diagramLabel: 'Worked Profit & Loss Examples',
        diagram: `PROFIT:  Bought for ₱400, sold for ₱500.
  Profit   = 500 − 400 = ₱100
  Profit % = (100 ÷ 400) × 100% = 1/4 = 25% profit ✓

LOSS:    Bought for ₱500, sold for ₱425.
  Loss     = 500 − 425 = ₱75
  Loss %   = (75 ÷ 500) × 100% = 15% loss ✓`,
        tone: 'tip',
      },
      {
        heading: '3. Bonus Check: Does Discount Order Matter?',
        paragraphs: [
          'Funny math fact: 20% off then 10% off gives the exact same price as 10% off then 20% off (₱1,000 → ₱900 → ₱900 − ₱90 = ₱810? Wait — 20% of ₱900 = ₱180 → ₱900 − ₱180 = ₱720!). Both give ₱720!',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 7.2',
      lines: [
        'Successive discounts: apply one at a time on the NEW price (20% then 10% = 28% off)',
        'Profit = Sell − Cost  ·  Loss = Cost − Sell',
        'Profit % / Loss % = (Profit or Loss ÷ COST) × 100%',
      ],
    },
    practiceSubject: 'numerical',
  },

  '7.3': {
    id: '7.3',
    code: '7.3',
    title: 'Simple Interest (Principal × Rate × Time)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'One clean formula solves every simple interest question: I = P × R × T. Just watch the #1 exam trap: Time (T) must ALWAYS be written in YEARS!',
    sections: [
      {
        heading: '1. Know the 4 Letters in Plain English',
        paragraphs: [
          'Think of borrowing or saving money in a bank:',
        ],
        diagramLabel: 'I = P × R × T',
        diagram: `P = Principal (starting money borrowed or saved)
R = Rate (yearly % written as a decimal: 6% = 0.06, 5% = 0.05)
T = Time (MUST be in YEARS!)
I = Interest (extra money earned or paid)

Total Maturity Amount  =  P + I   (Principal + Interest)`,
      },
      {
        heading: '2. Two Worked Examples (Years vs. Months)',
        paragraphs: [
          'Notice how converting months into fractions of a year (÷ 12) keeps the math super clean without a calculator:',
        ],
        diagramLabel: 'Easy Month Conversions: ÷ 12',
        diagram: `3 mos = 3/12 = 1/4 = 0.25 yr   ·   6 mos = 6/12 = 1/2 = 0.5 yr
9 mos = 9/12 = 3/4 = 0.75 yr   ·   18 mos = 18/12 = 1.5 yrs

EXAMPLE A (Years):
  P = ₱10,000,  R = 6% (0.06),  T = 2 yrs
  I = 10,000 × 0.06 × 2  =  600 × 2  =  ₱1,200
  Total amount = ₱10,000 + ₱1,200    =  ₱11,200 ✓

EXAMPLE B (Months trap!):
  P = ₱8,000,  R = 5% (0.05),  T = 6 months (0.5 yr!)
  I = 8,000 × 0.05 × 0.5  =  400 × 0.5  =  ₱200 ✓`,
      },
      {
        heading: '3. Read the Last Words: “Interest” vs. “Total Amount”!',
        paragraphs: [
          'Do not shade ₱1,200 (the interest) if the question asked “What is the TOTAL amount to be repaid?” Always check whether you need I alone or P + I.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 7.3',
      lines: [
        'I = P × R × T  (Total = P + I)',
        'ALWAYS convert months to YEARS first (6 months = 0.5 yr · 3 months = 0.25 yr)',
        'Check if the question asks for Interest (I) or Total Amount (P + I)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '7.5': {
    id: '7.5',
    code: '7.5',
    title: 'Speed, Distance & Time (The Magic Triangle)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Never memorize three separate formulas. Put D on top of S and T inside one tiny triangle — cover the letter you want to find and the triangle gives you the formula.',
    sections: [
      {
        heading: '1. The Magic D–S–T Triangle',
        paragraphs: [
          'Cover the letter you are solving for with your thumb:',
        ],
        diagramLabel: 'Cover What You Want to Find!',
        diagram: `         /\\
        / D\\         Cover D →  Distance = Speed × Time
       /────\\        Cover S →  Speed    = Distance ÷ Time
      / S | T\\       Cover T →  Time     = Distance ÷ Speed
     /________\\`,
      },
      {
        heading: '2. Three Quick Examples (Including the Minutes Trap!)',
        paragraphs: [
          'Always match your time unit to your speed unit! If speed is in km/h (kilometers per HOUR), time MUST be in hours — divide minutes by 60:',
        ],
        diagramLabel: 'Check Units Before Multiplying',
        diagram: `EXAMPLE A (Find Distance):
  60 km/h for 2.5 hours  →  D = 60 × 2.5  =  150 km ✓

EXAMPLE B (Find Time):
  180 km at 45 km/h      →  T = 180 ÷ 45  =  4 hours ✓

EXAMPLE C (Minutes Trap!):
  80 km/h for 30 minutes
  WRONG:  80 × 30 = 2,400 km ✗
  RIGHT:  30 mins = 30/60 = 0.5 hour
          D = 80 × 0.5 = 40 km ✓`,
        tone: 'tip',
      },
      {
        heading: '3. Moving Toward Each Other vs. Same Direction',
        paragraphs: [
          'When two vehicles start apart and drive TOWARD each other, ADD their speeds (closing fast!). When one chases the other in the SAME direction, SUBTRACT their speeds.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 7.5',
      lines: [
        'D = S × T  ·  S = D ÷ T  ·  T = D ÷ S',
        'Convert minutes to hours before multiplying by km/h (30 min = 0.5 hr)',
        'Moving toward each other = ADD speeds · Same direction = SUBTRACT speeds',
      ],
    },
    practiceSubject: 'numerical',
  },

  '7.6': {
    id: '7.6',
    code: '7.6',
    title: 'Age Problems (Past, Present & Future Tables)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Every age problem gets solved cleanly when you put Past, Present, and Future in a tiny 2-row table — remembering that everyone ages by the EXACT same number of years.',
    sections: [
      {
        heading: '1. The Constant-Gap Rule',
        paragraphs: [
          'If Ana is 6 years older than Ben today, she was 6 years older 5 years ago, and she will still be 6 years older 20 years from now! That gap NEVER changes.',
        ],
        diagramLabel: 'How Time Shifts Every Row Together',
        diagram: `  “5 years ago”     →  subtract 5 from EVERY person’s present age
  “Today / Now”     →  present age (x)
  “In 6 years”      →  add 6 to EVERY person’s present age`,
      },
      {
        heading: '2. Full Walkthrough Example',
        paragraphs: [
          'Problem: “Maria is 3 times as old as Ben. In 6 years, Maria will be twice as old as Ben. How old is Ben NOW?”',
        ],
        diagramLabel: 'Build the 2-Column Table Slowly',
        diagram: `┌─────────┬────────────┬──────────────┐
│ Person  │  NOW       │  IN 6 YEARS  │
├─────────┼────────────┼──────────────┤
│ Ben     │  x         │  x + 6       │
│ Maria   │  3x        │  3x + 6      │
└─────────┴────────────┴──────────────┘

Write the future clue as math:
  "Maria will be twice as old as Ben"
  3x + 6  =  2(x + 6)
  3x + 6  =  2x + 12     (multiply 2 times BOTH x and 6!)
  3x − 2x =  12 − 6
        x =  6

Ben is 6 years old now! (Maria is 3 × 6 = 18 years old now.)

CHECK IN 6 YEARS:
  Ben = 6 + 6 = 12   ·   Maria = 18 + 6 = 24
  Is 24 twice 12?  YES! ✓`,
      },
      {
        heading: '3. Watch the Final Question: “NOW” vs. “IN 6 YEARS”!',
        paragraphs: [
          'Exam writers love asking for Maria’s age (18) or Ben’s age IN 6 YEARS (12) when x = 6 is sitting right there as Choice A. Re-read the last sentence before shading.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 7.6',
      lines: [
        'Draw a tiny table: NOW column vs. FUTURE/PAST column',
        'Add/subtract the same number of years for BOTH people',
        'Distribute properly: 2(x + 6) = 2x + 12 (never 2x + 6!)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '8.1': {
    id: '8.1',
    code: '8.1',
    title: 'Finding the Missing Number (x) Step by Step',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Think of an equation like a balanced weighing scale. Whatever you do to the left side, do the EXACT same move to the right side until x stands alone.',
    sections: [
      {
        heading: '1. Undo Addition/Subtraction FIRST, Then Multiply/Divide',
        paragraphs: [
          'To unwrap x calmly without memorizing sign-flipping rules, undo operations in reverse order:',
        ],
        diagramLabel: '3 Clean Worked Examples',
        diagram: `EXAMPLE A — Two-Step Equation:   3x − 5 = 16
  Step 1 (+5 both sides):   3x = 21
  Step 2 (÷3 both sides):    x = 7
  Check: 3(7) − 5 = 21 − 5 = 16 ✓

EXAMPLE B — x on Both Sides:   5x + 2 = 3x + 14
  Step 1 (−3x both sides):  2x + 2 = 14
  Step 2 (−2 both sides):   2x = 12
  Step 3 (÷2 both sides):    x = 6
  Check: Left = 5(6)+2 = 32  ·  Right = 3(6)+14 = 32 ✓

EXAMPLE C — With a Fraction:   x/4 + 3 = 8
  Step 1 (−3 both sides):   x/4 = 5
  Step 2 (×4 both sides):     x = 20
  Check: 20/4 + 3 = 5 + 3 = 8 ✓`,
      },
      {
        heading: '2. Back-Solving Shortcut on Multiple Choice!',
        paragraphs: [
          'If an algebra item looks messy during the exam, just plug Choices A, B, C, and D right into the equation! Often checking Choice B or C proves the exact answer faster than solving for x.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Negative Signs!',
        paragraphs: [
          'If you ever get −x = 9, you are NOT done — divide/multiply both sides by −1 to get x = −9.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 8.1',
      lines: [
        'Balance rule: do the exact same move to BOTH sides',
        'Undo + / − first, then × / ÷',
        'Plug your answer (or the choices!) straight back in to verify',
      ],
    },
    practiceSubject: 'numerical',
  },

  '8.2': {
    id: '8.2',
    code: '8.2',
    title: 'Mean (Average), Median (Middle) & Mode (Most Common)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'Keep these 3 M-words apart effortlessly: Mean = share equally (average), Median = dead middle after sorting, Mode = appears the MOST times.',
    sections: [
      {
        heading: '1. All 3 on One Small Data Set',
        paragraphs: [
          'Start with the unsorted numbers: 10, 4, 8, 4, 14. ALWAYS sort them smallest to largest FIRST before finding the median:',
        ],
        diagramLabel: 'Sorted:  4,  4,  8,  10,  14',
        diagram: `1. MEAN (average):
   (4 + 4 + 8 + 10 + 14) ÷ 5  =  40 ÷ 5  =  8

2. MEDIAN (exact middle after sorting!):
   4,  4,  [ 8 ],  10,  14   ──►  8
   (If EVEN count, e.g. 2, 5, 7, 10: average the 2 middle numbers → (5+7)÷2 = 6!)

3. MODE (MOst frequent):
   4 appears TWICE; others appear once  ──►  4`,
      },
      {
        heading: '2. The Classic CSC “Missing Test Score” Average Problem',
        paragraphs: [
          'Problem: “Ana’s average across 4 quizzes is 80. Her first 3 scores are 75, 82, and 78. What was her 4th quiz score?”',
        ],
        diagramLabel: 'Use Total = Average × Count',
        diagram: `Step 1: Total needed for 4 quizzes  =  80 × 4  =  320
Step 2: Sum of first 3 quizzes      =  75 + 82 + 78  =  235
Step 3: Missing 4th score           =  320 − 235  =  85 ✓

CHECK:  (75 + 82 + 78 + 85) ÷ 4  =  320 ÷ 4  =  80 ✓`,
        tone: 'tip',
      },
      {
        heading: '3. Don’t Forget to Sort for Median!',
        paragraphs: [
          'Taking the middle number of an unsorted list (like grabbing “8” from 10, 4, 8, 14, 4 by luck or “14” wrongly) is the #1 median trap. Always rewrite smallest → largest first!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 8.2',
      lines: [
        'Mean = Total ÷ Count (Total = Average × Count for missing-score items)',
        'Median = Middle value AFTER sorting smallest → largest',
        'Mode = MOst repeated value (can have none or more than one)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '8.3': {
    id: '8.3',
    code: '8.3',
    title: 'Basic Perimeter & Area Shapes',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'Think of Perimeter as a fence around the yard (add all outer edges) and Area as floor tiles covering the inside (measured in square units like m²).',
    sections: [
      {
        heading: '1. The 4 Shapes You Need for the CSC Exam',
        paragraphs: [
          'Review every formula with one quick worked number next to it:',
        ],
        diagramLabel: 'Perimeter (Outside)  vs.  Area (Inside)',
        diagram: `RECTANGLE (length 8 m, width 5 m):
  Perimeter = 2(L + W) = 2(8 + 5) = 26 m
  Area      = L × W    = 8 × 5    = 40 m²

SQUARE (side 6 m):
  Perimeter = 4s       = 4 × 6    = 24 m
  Area      = s²       = 6 × 6    = 36 m²

TRIANGLE (base 10 m, height 6 m):
  Area      = ½ × b × h = ½ × 10 × 6 = 30 m²
  (Perimeter = add all 3 outer sides!)

CIRCLE (radius 7 m, π ≈ 22/7 or 3.14):
  Circumference = 2πr = 2 × (22/7) × 7     = 44 m
  Area          = πr² = (22/7) × 7 × 7     = 154 m²`,
      },
      {
        heading: '2. Radius vs. Diameter Trap!',
        paragraphs: [
          'If a circle problem gives DIAMETER (14 m all the way across), cut it in half FIRST to get RADIUS (7 m) before plugging into πr²!',
        ],
        tone: 'trap',
      },
      {
        heading: '3. Quick Real-Life Check: Fence vs. Paint/Tiles',
        paragraphs: [
          'Words like “fence,” “border,” “frame,” or “around” = PERIMETER. Words like “cover,” “paint,” “carpet,” “tiles,” or “inside” = AREA (don’t forget the ½ in triangles!).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 8.3',
      lines: [
        'Perimeter = fence around (add all edges)  ·  Area = tiles inside (square units)',
        'Rectangle: A = L × W  ·  Triangle: A = ½ × b × h  ·  Circle: A = πr², C = 2πr',
        'Given diameter? Cut in HALF to get radius first!',
      ],
    },
    practiceSubject: 'numerical',
  },
};
