import { FullLecture } from '../types';

export const EXTRA_LECTURES_1: Record<string, FullLecture> = {
  '1.3': {
    id: '1.3',
    code: '1.3',
    title: 'How to Study Without Stress (30-Day & 14-Day Reading Plans)',
    subjectLabel: 'Getting Started',
    subject: 'general',
    readMinutes: 4,
    level: 'both',
    preview:
      'You do not need 8 hours a day to pass the Civil Service Exam. Consistency beats cramming every single time — here are two realistic study schedules you can finish even with a full-time job.',
    sections: [
      {
        heading: '1. Why Cramming Fails (And Short Daily Sessions Win)',
        paragraphs: [
          'When you try to memorize 50 math formulas the night before the exam, your brain mixes them all up under pressure. Studying just 45 to 60 focused minutes a day lets your memory lock each simple trick in place before moving to the next one.',
          'Always follow the 3-step loop: (1) Read 1–2 plain-English Lectures slowly, (2) Answer 5–10 Practice questions and read every explanation even when you get them right, (3) Take 1 timed Mock Exam each weekend.',
        ],
      },
      {
        heading: '2. Choose Your Schedule: 30-Day vs. 14-Day Plan',
        paragraphs: [
          'Pick whichever calendar matches your real exam date and stick to one small target per week:',
        ],
        diagramLabel: '30-Day Calm Study Plan (45–60 mins/day)',
        diagram: `WEEK 1  → Part 1 (Getting Started) + Part 2 (Math basics, Fractions, Percents)
WEEK 2  → Part 2 (Ratios, Series, Word Problems) + Part 3 (English Grammar & Reading)
WEEK 3  → Part 4 (Filipino) + Part 5 (Analytical) OR Part 6 (Clerical)
WEEK 4  → Part 7 (Constitution, R.A. 6713, Laws) + Daily Mock Exams + Cheat Sheets`,
      },
      {
        heading: '3. Only 14 Days Left?',
        paragraphs: [
          'Do not panic. Focus strictly on the highest-scoring everyday chapters first: Percentages (Ch. 4), Word Problems (Ch. 7), Subject–Verb Agreement (Ch. 10), Filipino Wastong Gamit (Ch. 15), Analytical or Clerical (Ch. 18–24), and R.A. 6713 + 1987 Constitution (Ch. 25–26). Practice 1 timed Mock Exam every two days.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 1.3',
      lines: [
        '45–60 calm minutes daily beats one exhausting 8-hour cram session',
        '3-step loop: Read Lecture → Practice & read every trap → Timed Mock',
        'Spend extra time on your Missed Items list, not topics you already know well',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '1.4': {
    id: '1.4',
    code: '1.4',
    title: 'Exam-Day Rules, Shading Tips & Time Management',
    subjectLabel: 'Getting Started',
    subject: 'general',
    readMinutes: 3,
    level: 'both',
    preview:
      'People lose real passing points every year not because they do not know the answer, but because of messy shading, skipped row numbers, or spending 10 minutes on one tough math problem.',
    sections: [
      {
        heading: '1. The 2-Pass Time Strategy',
        paragraphs: [
          'Never fight a hard question on your first pass. Every item on the CSC exam is worth the exact same 1 point — an easy Filipino question counts just as much as a long word problem.',
        ],
        diagramLabel: 'Two-Pass Exam Method',
        diagram: `PASS 1 (First 70% of time):
  • Answer every EASY & MEDIUM question immediately.
  • If a question looks confusing after 45–60 seconds → pick a temporary guess,
    lightly mark the number on your test booklet (NOT the answer sheet!), move on.

PASS 2 (Final 30% of time):
  • Go back ONLY to your marked items with fresh eyes.
  • NEVER leave any bubble blank — there is NO penalty for wrong guesses!`,
      },
      {
        heading: '2. Shading Safety Habits',
        paragraphs: [
          'Check your question number every 5 items so you never accidentally shift one whole row down. Shade the bubble fully and cleanly inside the border using the approved pen (always check your latest CSC Notice of School Assignment for the required pen type and items to bring).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 1.4',
      lines: [
        'Never leave a bubble blank — every question is worth the same 1 point',
        'Check item numbers every 5 bubbles so you never shift a row',
        'Always follow the official instructions printed on your CSC Notice of School Assignment',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '2.1': {
    id: '2.1',
    code: '2.1',
    title: 'Fast Addition, Subtraction, Multiplication & Division Tricks',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 6,
    level: 'both',
    preview:
      'Since calculators are banned inside the CSC exam room, slow finger-counting eats up precious minutes. Learn four super simple everyday tricks that turn ugly numbers into easy mental math.',
    sections: [
      {
        heading: '1. Fast Addition: Round Up, Then Adjust',
        paragraphs: [
          'Suppose you need to add 47 + 38 without writing tall columns. Instead of carrying digits in your head, bump 38 up to the friendly round number 40 (which adds 2 extra), add cleanly, then take back that extra 2.',
        ],
        diagramLabel: 'Example A: 47 + 38',
        diagram: `Hard way:  7 + 8 = 15 (write 5, carry 1, 4 + 3 + 1 = 8...)

Easy way:
  Step 1: Turn 38 into 40  (+2 extra)
  Step 2: Add 47 + 40 = 87
  Step 3: Take back the 2 extra:  87 − 2  =  85  ✓`,
      },
      {
        heading: '2. Fast Subtraction: Zero-Borrowing Trick',
        paragraphs: [
          'Do you hate borrowing across zeroes like 1,000 − 367? Here is magic that ALWAYS works: subtract 1 from BOTH numbers first! The gap between them never changes, and every single ugly zero disappears immediately.',
        ],
        diagramLabel: 'Example B: 1,000 − 367 (NO BORROWING!)',
        diagram: `Subtract 1 from BOTH numbers:
  1,000 − 1  =  999
    367 − 1  =  366

Now subtract each column easily (zero borrowing!):
    9  9  9
  − 3  6  6
  ─────────
    6  3  3  ✓    (Check: 633 + 367 = 1,000!)`,
      },
      {
        heading: '3. Fast Multiplication by 5 and 25',
        paragraphs: [
          'Multiplying by 5 is secretly the same as multiplying by 10 (just add a zero!) and cutting in half. Multiplying by 25 is secretly dividing by 4 and adding two zeros (since 25 = 100 ÷ 4).',
        ],
        diagramLabel: 'Examples C & D: Multiply by 5 and 25',
        diagram: `TRICK FOR ×5  (Add a 0, then cut in half):
  24 × 5  →  240 ÷ 2  =  120  ✓
  86 × 5  →  860 ÷ 2  =  430  ✓

TRICK FOR ×25 (Divide by 4, then add two zeros “00”):
  32 × 25 →  32 ÷ 4 = 8  →  add “00”  =  800  ✓
  16 × 25 →  16 ÷ 4 = 4  →  add “00”  =  400  ✓`,
      },
      {
        heading: '4. Fast Division by 5',
        paragraphs: [
          'Do the exact opposite of multiplying by 5! To divide ANY number by 5, simply DOUBLE it first, then move the decimal dot 1 step left (or drop the last zero).',
        ],
        diagramLabel: 'Example E: Divide by 5',
        diagram: `450 ÷ 5:
  Step 1: Double 450  →  900
  Step 2: Drop the last zero (dot left 1)  →  90  ✓

130 ÷ 5:
  Step 1: Double 130  →  260
  Step 2: Drop the last zero  →  26  ✓`,
      },
      {
        heading: '5. Quick Try-It-Yourself Check',
        paragraphs: [
          'Test all four tricks right now in your head before leaving this lesson: (1) 56 + 29 → 56 + 30 − 1 = 85. (2) 1,000 − 452 → 999 − 451 = 548. (3) 48 × 5 → 480 ÷ 2 = 240. (4) 350 ÷ 5 → 700 → 70.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 2.1',
      lines: [
        'Add near-10s: bump up to 10/20/30/40, add, then subtract the extra',
        'Subtract from 1,000: subtract 1 from BOTH numbers (999 − ___ = zero borrowing!)',
        '×5 = add 0, cut in half  ·  ×25 = ÷4, add 00  ·  ÷5 = double it, dot left 1',
      ],
    },
    practiceSubject: 'numerical',
  },

  '2.2': {
    id: '2.2',
    code: '2.2',
    title: 'Order of Operations (PEMDAS Made Simple)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'If two people solve “8 + 2 × 5” and get different answers (18 vs. 50), someone broke the traffic rules of math. PEMDAS simply tells you who goes FIRST.',
    sections: [
      {
        heading: '1. The 4-Floor Priority Ladder',
        paragraphs: [
          'Forget memorizing 6 separate steps — Multiplication & Division are EQUAL partners, and Addition & Subtraction are EQUAL partners. When partners appear side by side, always work strictly LEFT TO RIGHT just like reading a sentence.',
        ],
        diagramLabel: 'PEMDAS Traffic Priority',
        diagram: `FLOOR 1:  ( )        Parentheses / Brackets (always solve inside FIRST)
FLOOR 2:  x², √      Exponents / Powers
FLOOR 3:  ×  and  ÷  EQUAL partners → solve strictly LEFT TO RIGHT!
FLOOR 4:  +  and  −  EQUAL partners → solve strictly LEFT TO RIGHT!`,
      },
      {
        heading: '2. Two Classic CSC Traps Solved Slowly',
        paragraphs: [
          'Watch carefully why Trap B fools almost half of test takers:',
        ],
        diagramLabel: 'Trap A: 8 + 2 × 5      vs.      Trap B: 20 ÷ 4 × 5',
        diagram: `TRAP A:   8 + 2 × 5
  ✗ WRONG (left-to-right blindly): 10 × 5 = 50
  ✓ RIGHT (multiply BEFORE add):   8 + (2 × 5) = 8 + 10 = 18

TRAP B:   20 ÷ 4 × 5
  ✗ WRONG (multiply before divide!): 20 ÷ 20 = 1
  ✓ RIGHT (× and ÷ go LEFT TO RIGHT): (20 ÷ 4) × 5 = 5 × 5 = 25`,
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 2.2',
      lines: [
        '1. Parentheses → 2. Exponents → 3. × / ÷ (left to right) → 4. + / − (left to right)',
        'M does NOT always beat D — handle × and ÷ strictly from LEFT to RIGHT',
      ],
    },
    practiceSubject: 'numerical',
  },

  '2.3': {
    id: '2.3',
    code: '2.3',
    title: 'Factors, Multiples, Odd/Even & Prime Numbers',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'These words pop up constantly inside fraction, ratio, and work-rate questions. Keep them crystal clear with everyday grouping pictures.',
    sections: [
      {
        heading: '1. Factors (Small Builders) vs. Multiples (Big Skip-Counts)',
        paragraphs: [
          'Think of FACTORS as the smaller numbers that fit evenly inside 12 with zero leftovers. Think of MULTIPLES as skip-counting upward from 12 (the multiplication table of 12).',
        ],
        diagramLabel: 'Seeing the Difference Using 12',
        diagram: `FACTORS of 12  (numbers that divide INTO 12 cleanly):
  1, 2, 3, 4, 6, 12          (always finite — biggest is 12!)

MULTIPLES of 12 (skip-counting BY 12):
  12, 24, 36, 48, 60, ...    (goes on forever — smallest is 12!)`,
      },
      {
        heading: '2. Prime Numbers (Numbers That Refuse to Split)',
        paragraphs: [
          'A prime number is greater than 1 and can ONLY be divided cleanly by 1 and itself. Memorize just the first ten primes — they cover almost every CSC problem:',
        ],
        bullets: [
          'First 10 prime numbers: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.',
          'Trick question #1: Is 1 a prime number? NO! (1 has only one factor, not two.)',
          'Trick question #2: Is 2 prime? YES — and 2 is the ONLY even prime number in the world!',
        ],
        tone: 'trap',
      },
      {
        heading: '3. Odd & Even Shortcut Rules',
        paragraphs: [
          'Whenever an exam asks “Is the answer odd or even?” — just plug in tiny numbers like 2 (even) and 3 (odd) instead of memorizing rules: Even + Even = Even (2+2=4). Odd + Odd = Even (3+3=6). Even + Odd = Odd (2+3=5).',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 2.3',
      lines: [
        'Factors fit INTO the number (12 → 1,2,3,4,6,12) · Multiples skip-count UP (12,24,36...)',
        '1 is NOT prime · 2 is the ONLY even prime number',
        'Test odd/even rules by plugging in 2 (even) and 3 (odd)',
      ],
    },
    practiceSubject: 'numerical',
  },
};
