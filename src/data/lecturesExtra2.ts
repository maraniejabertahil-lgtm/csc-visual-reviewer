import { FullLecture } from '../types';

export const EXTRA_LECTURES_2: Record<string, FullLecture> = {
  '3.2': {
    id: '3.2',
    code: '3.2',
    title: 'Adding, Subtracting, Multiplying & Dividing Fractions',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 6,
    level: 'both',
    preview:
      'Fractions only look hard when you mix up the 4 rules. Keep each move separate: match the bottom for + and −, go straight across for ×, and Flip the second fraction for ÷.',
    sections: [
      {
        heading: '1. Adding & Subtracting When Bottom Numbers Match',
        paragraphs: [
          'If two fractions already have the SAME bottom number, the pizza slices are already the exact same size. Just add or subtract the TOP numbers, and leave the bottom number alone.',
          'Always check at the very end if both top and bottom can be divided by the same small number (reducing to lowest terms).',
        ],
        diagramLabel: 'Same Bottom = Keep the Bottom!',
        diagram: `ADDITION:
  2/8  +  3/8  =  (2 + 3) / 8  =  5/8   (already lowest terms)

SUBTRACTION:
  7/10 −  3/10 =  (7 − 3) / 10 =  4/10
  Reduce (divide top & bottom by 2):
  4 ÷ 2 = 2,   10 ÷ 2 = 5      ──►  2/5

WRONG:  2/8 + 3/8 ≠ 5/16  (never add the bottom numbers!)`,
      },
      {
        heading: '2. Adding & Subtracting When Bottom Numbers Are Different',
        paragraphs: [
          'You cannot directly add thirds (1/3) and quarters (1/4) because the slices are different sizes. First make both bottom numbers match by finding the smallest number both divide into (LCD), OR use the fast Butterfly (cross-multiply) move.',
        ],
        diagramLabel: 'Hand-by-Hand Example: 1/3 + 1/4',
        diagram: `METHOD A — LCD (Make Slices Match)
  Multiples of 3:  3, 6, 9, [12], 15
  Multiples of 4:  4, 8, [12], 16     ──►  LCD is 12

  Change 1/3:  (1 × 4) / (3 × 4) = 4/12
  Change 1/4:  (1 × 3) / (4 × 3) = 3/12
  Now add:     4/12 + 3/12       = 7/12

METHOD B — Subtraction Example: 5/6 − 1/4
  LCD of 6 and 4 is 12:
  5/6 = (5 × 2) / (6 × 2) = 10/12
  1/4 = (1 × 3) / (4 × 3) =  3/12
  Subtract: 10/12 − 3/12  =  7/12

  (Butterfly check for 5/6 − 1/4:
   top = 5×4 − 1×6 = 20 − 6 = 14
   bot = 6×4 = 24  ──►  14/24 ÷ 2 = 7/12)`,
      },
      {
        heading: '3. Multiplying Fractions (Cancel Small First!)',
        paragraphs: [
          'Multiplying fractions is actually the easiest rule: multiply TOP × TOP and BOTTOM × BOTTOM. You do NOT need matching bottom numbers.',
          'To keep numbers tiny with no calculator, cross-cancel BEFORE multiplying: if any top number and any bottom number share a factor, divide both right away.',
        ],
        diagramLabel: 'Example: (3/4) × (8/9)',
        diagram: `SLOW WAY (multiply first, reduce later):
  (3 × 8) / (4 × 9)  =  24/36
  Divide top & bottom by 12  ──►  2/3

FAST SAFE WAY (cancel BEFORE multiplying):
  Look at 3 (top) and 9 (bottom): divide both by 3 → 1 and 3
  Look at 8 (top) and 4 (bottom): divide both by 4 → 2 and 1

  (1 / 1) × (2 / 3)  =  2/3`,
        tone: 'tip',
      },
      {
        heading: '4. Dividing Fractions (Keep, Change, Flip!)',
        paragraphs: [
          'Never try to divide straight across. Follow the 3-word rule: KEEP the first fraction, CHANGE ÷ to ×, and FLIP the second fraction upside down. Then multiply normally.',
          'If you see a mixed number like 2 1/3 inside a × or ÷ problem, change it to an improper fraction first: multiply whole × bottom, then add top → (2 × 3 + 1) / 3 = 7/3.',
        ],
        diagramLabel: 'Example: (2/3) ÷ (4/5)',
        diagram: `Step 1 (KEEP):    2/3
Step 2 (CHANGE):  ÷   ──►   ×
Step 3 (FLIP):    4/5 ──►   5/4

Now multiply:
  (2/3) × (5/4) = (2 × 5) / (3 × 4) = 10/12
  Reduce (÷ 2):   5/6

REAL-LIFE CHECK — How many 1/4 cups fit inside 3/2 cups?
  (3/2) ÷ (1/4)  =  (3/2) × (4/1)  =  12/2  =  6 quarter-cups`,
      },
      {
        heading: '5. The 3 Fraction Mistakes to Watch For',
        paragraphs: [
          'Before shading your choice, scan quickly for these three classic exam traps:',
        ],
        bullets: [
          'Trap 1 — Adding straight across: 1/3 + 1/4 is NOT 2/7. Always match the bottom first.',
          'Trap 2 — Flipping the FIRST fraction when dividing: ONLY flip the fraction right AFTER the ÷ sign.',
          'Trap 3 — Stopping before reducing: if you got 10/12 and do not see it in A–D, divide top and bottom to get 5/6.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 3.2',
      lines: [
        '+ and − : match the bottom first, NEVER add/subtract bottom numbers',
        '× : cancel top with bottom if possible, then top × top over bottom × bottom',
        '÷ : KEEP first · CHANGE ÷ to × · FLIP second fraction',
        'Always reduce your final fraction to lowest terms',
      ],
    },
    practiceSubject: 'numerical',
  },

  '3.3': {
    id: '3.3',
    code: '3.3',
    title: 'Decimals: Moving the Dot Safely',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'Most decimal mistakes happen from one careless slip of the dot. Learn one clean rule each for +, −, ×, and ÷ — and you will never misplace a decimal again.',
    sections: [
      {
        heading: '1. Adding & Subtracting: Line Up the Dots Like Buttons',
        paragraphs: [
          'For addition and subtraction, treat the decimal dot like buttons on a shirt — stack them straight down in one vertical column. Fill any empty space at the right with a 0 so every number lines up evenly.',
          'If a whole number has no visible dot (like 20), its dot always hides at the very right: 20 = 20.00.',
        ],
        diagramLabel: 'Stack the Dots Straight Down',
        diagram: `ADDITION: 12.5 + 3.45         SUBTRACTION: 20 − 4.75
   12.50  (added a 0!)           20.00  (dot hides on right!)
 +  3.45                       −  4.75
 -------                       -------
   15.95                         15.25

Quick mental check for 20.00 − 4.75:
  20.00 − 4.00 = 16.00  ──►  16.00 − 0.75 = 15.25`,
      },
      {
        heading: '2. Multiplying: Ignore the Dots First, Count Later',
        paragraphs: [
          'Do NOT line up the dots when multiplying. Instead, pretend both numbers are plain whole numbers and multiply normally. At the very end, count ALL digits sitting to the right of the dots in BOTH starting numbers, and slide your answer’s dot that many steps LEFT.',
        ],
        diagramLabel: 'Hand-by-Hand Example: 0.25 × 1.2',
        diagram: `Step 1: Ignore dots and multiply whole numbers
  25 × 12  =  (25 × 10) + (25 × 2)  =  250 + 50  =  300

Step 2: Count digits AFTER the dot in both numbers
  0.25  ──►  2 digits (.25)
  1.2   ──►  1 digit  (.2)
  Total ──►  2 + 1 = 3 digits to the right

Step 3: Move the dot 3 steps LEFT from 300.
  300.  →  30.0  →  3.00  →  0.300  =  0.3

Sanity check: 0.25 is a quarter. One quarter of 1.2 is 0.3!`,
      },
      {
        heading: '3. Dividing: Make the Outside Number Whole First',
        paragraphs: [
          'You cannot comfortably divide by a decimal like 0.04 in your head. Slide the dot of the divisor (the number you divide BY) to the right until it becomes a clean whole number. Then slide the dot of the other number the EXACT same number of steps right (add zeros if you run out of digits).',
        ],
        diagramLabel: 'Hand-by-Hand Example: 3.6 ÷ 0.04',
        diagram: `Step 1: Look at the divisor (0.04)
  Move dot 2 steps RIGHT:  0.04  ──►  4

Step 2: Move 3.6 the EXACT same 2 steps RIGHT
  3.6  →  36.  →  360   (added 1 zero!)

Step 3: Divide clean whole numbers
  360 ÷ 4  =  90

Quick check (multiply back):  90 × 0.04 = 3.60 = 3.6 ✓`,
        tone: 'tip',
      },
      {
        heading: '4. Fast ×10 / ÷10 Rule & Comparing Decimals Trap',
        paragraphs: [
          'Remember MR / DL: Multiply = Right, Divide = Left. Count the zeros in 10, 100, or 1,000 to know how many steps the dot jumps.',
        ],
        bullets: [
          '4.35 × 10 = 43.5  (1 zero → 1 step right)  ·  4.35 × 100 = 435  (2 steps right)',
          '4.35 ÷ 10 = 0.435  (1 zero → 1 step left)  ·  4.35 ÷ 100 = 0.0435  (2 steps left)',
          'Comparing trap: Is 0.25 bigger than 0.5? NO! Pad with zeros so lengths match: 0.25 vs 0.50 → 50 is bigger than 25, so 0.5 > 0.25.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 3.3',
      lines: [
        '+ and − : stack the dots straight down, fill blanks with 0',
        '× : multiply as whole numbers, then count total decimal digits from right',
        '÷ : slide BOTH dots right until the divisor is a whole number',
        'MR / DL: Multiply moves dot Right · Divide moves dot Left',
      ],
    },
    practiceSubject: 'numerical',
  },

  '3.4': {
    id: '3.4',
    code: '3.4',
    title: 'Switching Between Fractions, Decimals & Percents',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Fraction, decimal, and percent are just three outfits for the exact same value (like 1/2, 0.50, and 50%). Switching smoothly saves huge time on every math item.',
    sections: [
      {
        heading: '1. Decimal ↔ Percent (The 2-Step Dot Jump)',
        paragraphs: [
          'Because “percent” literally means “out of 100,” jumping between a decimal and a percent only ever moves the dot 2 steps:',
        ],
        diagramLabel: 'The 2-Step Rule',
        diagram: `DECIMAL  ──(move dot 2 steps RIGHT, add %)──►  PERCENT
  0.75   ──►  75%
  0.06   ──►   6%     (NOT 60%!)
  0.5    ──►  50%     (0.50 → 50%)
  1.25   ──► 125%

PERCENT  ──(drop %, move dot 2 steps LEFT)──►  DECIMAL
  45%    ──►  0.45
   8%    ──►  0.08    (add a leading zero!)
  12.5%  ──►  0.125`,
      },
      {
        heading: '2. Fraction ↔ Decimal ↔ Percent Step by Step',
        paragraphs: [
          'To turn ANY fraction into a decimal, divide TOP ÷ BOTTOM. Once you have the decimal, jump the dot 2 steps right for the percent.',
          'Going the other way: read a decimal’s place value (tenths = /10, hundredths = /100, thousandths = /1000) or put a percent over 100, then reduce.',
        ],
        diagramLabel: 'Worked Conversions (No Shortcuts)',
        diagram: `FRACTION → DECIMAL → PERCENT:  Convert 3/8
  Divide 3 ÷ 8 (add .000 to 3):
    8 into 30 = 3  (3 × 8 = 24, remainder 6)
    8 into 60 = 7  (7 × 8 = 56, remainder 4)
    8 into 40 = 5  (5 × 8 = 40, remainder 0)
  Result: 0.375  ──►  move 2 right  ──►  37.5%

DECIMAL → FRACTION:  Convert 0.35
  Two digits after dot = hundredths → 35/100
  Divide top & bottom by 5          →  7/20

PERCENT → FRACTION:  Convert 24%
  Put over 100                      → 24/100
  Divide top & bottom by 4          →  6/25`,
      },
      {
        heading: '3. The Must-Know CSC Quick-Swap Table',
        paragraphs: [
          'You do NOT have time to run long division for every familiar fraction during the exam. Commit this tiny table to memory — it solves half of all fraction/percent comparisons on sight:',
        ],
        diagramLabel: 'Memorize These Everyday Twins',
        diagram: `1/2  = 0.500 = 50%          1/8 = 0.125 = 12.5%
1/4  = 0.250 = 25%          3/8 = 0.375 = 37.5%
3/4  = 0.750 = 75%          5/8 = 0.625 = 62.5%
1/5  = 0.200 = 20%          7/8 = 0.875 = 87.5%
2/5  = 0.400 = 40%          1/3 ≈ 0.333 = 33.33%
3/5  = 0.600 = 60%          2/3 ≈ 0.667 = 66.67%
4/5  = 0.800 = 80%          1/10 = 0.10 = 10%  ·  1/20 = 0.05 = 5%`,
        tone: 'tip',
      },
      {
        heading: '4. Watch Out for Single-Digit & Tiny Percents!',
        paragraphs: [
          'Exam writers love slipping “6%” or “0.5%” into a question because hurried takers write 0.6 (which is 60%!) or 0.5 (which is 50%!). Always physically draw the two little hops to the left: 6% → 0.06, and 0.5% → 0.005.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 3.4',
      lines: [
        'Decimal → Percent: move dot 2 steps RIGHT  (0.06 = 6%)',
        'Percent → Decimal: move dot 2 steps LEFT   (0.5% = 0.005)',
        'Fraction → Decimal: divide TOP ÷ BOTTOM    (3/8 = 0.375 = 37.5%)',
        'Percent → Fraction: write over 100 and reduce (24% = 6/25)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '4.2': {
    id: '4.2',
    code: '4.2',
    title: 'The 3 No-Calculator Moves (10%, 5%, 1%)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 4,
    level: 'both',
    preview:
      'In Lesson 4.1 you saw the 15% example. Here you will drill messy real-exam percentages like 18%, 23%, and 35% — plus a sneaky swap trick that solves ugly percents in 2 seconds.',
    sections: [
      {
        heading: '1. Your 3 Building Blocks on Any Number',
        paragraphs: [
          'You only need three instant moves to construct ANY whole percentage in the exam — even on awkward numbers like ₱1,240 or ₱65:',
        ],
        diagramLabel: 'Start With ₱1,240 and ₱65',
        diagram: `NUMBER: ₱1,240
  10%  (dot 1 step left)  =  ₱124.00
   5%  (half of 10%)      =  ₱62.00
   1%  (dot 2 steps left) =  ₱12.40

NUMBER: ₱65
  10%  (dot 1 step left)  =  ₱6.50
   5%  (half of 10%)      =  ₱3.25
   1%  (dot 2 steps left) =  ₱0.65`,
      },
      {
        heading: '2. Stacking Pieces Slowly (3 Full Examples)',
        paragraphs: [
          'Watch how breaking the percent into 10%, 5%, and 1% lets you solve without multiplying big decimals. Notice that for percents like 18%, subtracting from 20% is even cleaner!',
        ],
        diagramLabel: 'Build It Piece by Piece',
        diagram: `EXAMPLE A: 18% of ₱1,500
  10% = 150
   5% =  75   (half of 150)
   1% =  15   →  3% = 15 × 3 = 45
  Add: 150 + 75 + 45  =  ₱270
  (Shortcut check: 20% = 300, minus 2% = 30  ──►  300 − 30 = ₱270 ✓)

EXAMPLE B: 23% of ₱600
  10% =  60   →  20% = 60 × 2 = 120
   1% =   6   →   3% =  6 × 3 =  18
  Add: 120 + 18  =  ₱138

EXAMPLE C: 35% of ₱1,200
  10% = 120   →  30% = 120 × 3 = 360
   5% =  60   (half of 120)
  Add: 360 + 60  =  ₱420`,
      },
      {
        heading: '3. The Secret Swap Trick (A% of B = B% of A)',
        paragraphs: [
          'Percentages are reversible! If a question looks ugly in one direction, flip the two numbers and see if the other direction becomes effortless:',
        ],
        bullets: [
          '“What is 16% of 25?” looks annoying. Flip it: “What is 25% of 16?” One quarter of 16 = 4!',
          '“What is 18% of 50?” Flip it: “What is 50% of 18?” Half of 18 = 9!',
          '“What is 44% of 25?” Flip it: “What is 25% of 44?” One quarter of 44 = 11!',
        ],
        tone: 'tip',
      },
      {
        heading: '4. Double-Check Your Dot on 1%!',
        paragraphs: [
          'When finding 1% of a 2-digit number like 50, tired eyes write “5” instead of “0.50.” Always confirm: 1% is ten times SMALLER than 10% (10% of 50 = 5, so 1% of 50 = 0.50).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 4.2',
      lines: [
        '10% = 1 dot left  ·  5% = half of 10%  ·  1% = 2 dots left',
        'For 18% / 19% / 90%: subtract 2% / 1% / 10% instead of adding lots of pieces',
        'Swap trick: 16% of 25 = 25% of 16 = 4',
      ],
    },
    practiceSubject: 'numerical',
  },

  '4.3': {
    id: '4.3',
    code: '4.3',
    title: 'Finding Discounts, Tax, Bonus & Test Scores',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Every money and exam-score problem uses percentages in one of four ways. Learn to spot which one you are solving — especially the sneaky “original price before discount” trap.',
    sections: [
      {
        heading: '1. Discount (Subtract) vs. Tax / Bonus (Add)',
        paragraphs: [
          'First find the peso amount of the percentage using your 10% / 5% / 1% moves. Then decide whether it makes the price SMALLER (discount, markdown) or BIGGER (VAT, sales tax, bonus, markup, salary increase).',
        ],
        diagramLabel: 'Two Everyday Examples Side by Side',
        diagram: `DISCOUNT (SUBTRACT): Bag is ₱1,200 at 25% off
  25% = 1/4 of ₱1,200 = 1,200 ÷ 4 = ₱300  (discount amount)
  Sale Price = ₱1,200 − ₱300      = ₱900
  (One-step check: you pay 75% = 3/4 of ₱1,200 = ₱900 ✓)

TAX / VAT (ADD): Meal is ₱500 + 12% VAT
  10% of 500 = ₱50
   1% of 500 = ₱5   →  2% = ₱10
  12% VAT    = ₱50 + ₱10   = ₱60
  Total Bill = ₱500 + ₱60  = ₱560

BONUS (ADD): Salary is ₱24,000 + 15% bonus
  10% = ₱2,400  ·  5% = ₱1,200  →  15% bonus = ₱3,600
  Total Pay  = ₱24,000 + ₱3,600 = ₱27,600`,
      },
      {
        heading: '2. Finding Your Test Score Percentage',
        paragraphs: [
          'To convert a score into a percent, build the fraction (Correct ÷ Total) and multiply by 100. Simplify first whenever possible so the division stays friendly.',
        ],
        diagramLabel: 'Example: 136 Correct Out of 170 Items',
        diagram: `Score = 136 / 170
Step 1: Check 10% of 170 = 17 items
Step 2: Multiply 17 × 8  = 136 items!
        So 136 is EXACTLY 8 × 10% = 80.00%  (PASS!)

(Or reduce by 17: 136 ÷ 17 = 8,  170 ÷ 17 = 10  →  8/10 = 80%)`,
        tone: 'check',
      },
      {
        heading: '3. The #1 Killer Trap: Finding the ORIGINAL Price Before Discount',
        paragraphs: [
          'Problem: “After a 20% discount, a jacket costs ₱640. What was its ORIGINAL price?”',
          'Never take 20% of ₱640 and add it back! That 20% came off the BIGGER original price, NOT off ₱640. Instead, ask: “What percent of the original price am I holding right now?”',
        ],
        diagramLabel: 'Working Backward the Right Way',
        diagram: `After a 20% discount, you still pay:  100% − 20% = 80%

So ₱640 IS 80% of the original price:
  80%  =  ₱640
  10%  =  ₱640 ÷ 8   =  ₱80     (divide both sides by 8)
 100%  =  ₱80  × 10  =  ₱800    (multiply by 10 to get full price!)

VERIFY FORWARD:
  20% of ₱800  = ₱160
  ₱800 − ₱160  = ₱640 ✓

WRONG TRAP:  ₱640 + (20% of ₱640 = ₱128) = ₱768 ✗`,
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 4.3',
      lines: [
        'Discount → SUBTRACT  ·  Tax / VAT / Bonus / Markup → ADD',
        'Test score % = (Correct ÷ Total) × 100  (check 10% chunks first)',
        'Original price after X% off: discounted price = (100 − X)% of original',
        'Always verify forward after solving an original-price problem!',
      ],
    },
    practiceSubject: 'numerical',
  },

  '4.4': {
    id: '4.4',
    code: '4.4',
    title: 'Percent Increase & Decrease (The Old Price Rule)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Going UP from ₱400 to ₱500 is +25%, but going DOWN from ₱500 to ₱400 is −20% — even though both changed by ₱100! One simple rule explains why every single time.',
    sections: [
      {
        heading: '1. The One Golden Formula: Always Divide by the OLD Value',
        paragraphs: [
          'Every percent increase or percent decrease problem follows the exact same 3 steps. Do not worry about picking the “right” minus order — just take the positive difference (Big − Small), then divide by the STARTING (OLD) value.',
        ],
        diagramLabel: 'The Old Price Formula',
        diagram: `Percent Change  =  ( Difference  ÷  OLD / Starting Value )  ×  100%

Remember:
  • Difference = Big Number − Small Number
  • Denominator = ALWAYS where the number STARTED (OLD), NEVER where it ended!`,
      },
      {
        heading: '2. Why +₱100 and −₱100 Give Different Percentages',
        paragraphs: [
          'Look closely at these two side-by-side problems. Both change by ₱100, yet the percentages are different because the STARTING (OLD) price changed:',
        ],
        diagramLabel: '₱400 → ₱500  vs.  ₱500 → ₱400',
        diagram: `PROBLEM A (INCREASE): Price rose from ₱400 to ₱500.
  Step 1: Difference    = 500 − 400 = ₱100
  Step 2: OLD value     = ₱400  (started here!)
  Step 3: 100 ÷ 400     = 1/4 = 0.25  ──►  25% INCREASE

PROBLEM B (DECREASE): Price dropped from ₱500 to ₱400.
  Step 1: Difference    = 500 − 400 = ₱100
  Step 2: OLD value     = ₱500  (started here!)
  Step 3: 100 ÷ 500     = 1/5 = 0.20  ──►  20% DECREASE`,
      },
      {
        heading: '3. The Double-Change Trap: +10% Then −10% Is NOT 0%!',
        paragraphs: [
          'A favorite Civil Service trick asks: “A ₱1,000 item increases by 10%, and later decreases by 10%. What is the final price?” Most hurried takers guess ₱1,000 (0% change) — and fall straight into the trap.',
          'Plug in the real numbers step by step and you will see why it drops:',
        ],
        diagramLabel: 'Watch the Second 10% Hit a Bigger Number',
        diagram: `Start price:                     ₱1,000
Step 1 (+10% of ₱1,000 = +₱100): ₱1,000 + ₱100 = ₱1,100
Step 2 (−10% of ₱1,100 = −₱110): ₱1,100 − ₱110 =   ₱990

Compare final vs. start:
  ₱990 − ₱1,000 = −₱10  (down ₱10 from ₱1,000)
  −10 ÷ 1,000   = −0.01  ──►  1% DECREASE overall!

(Same with +20% then −20% on ₱100:
 100 → 120 → 120 − 24 = ₱96  ──►  4% DECREASE!)`,
        tone: 'trap',
      },
      {
        heading: '4. Quick Check Before Shading',
        paragraphs: [
          'Re-read the words “from ___ to ___.” Whatever number comes right after the word FROM is your OLD (starting) value — that number ALWAYS goes on the bottom of your fraction.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 4.4',
      lines: [
        '% Change = (Big − Small) ÷ OLD × 100%',
        'The number right after “FROM” is ALWAYS the OLD value (bottom)',
        'Up 10% then down 10% is NOT 0% — it is a 1% decrease (test with ₱100 or ₱1,000!)',
      ],
    },
    practiceSubject: 'numerical',
  },
};
