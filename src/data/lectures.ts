import { FullLecture } from '../types';
import { EXTRA_LECTURES_1 } from './lecturesExtra1';
import { EXTRA_LECTURES_2 } from './lecturesExtra2';
import { EXTRA_LECTURES_3 } from './lecturesExtra3';
import { EXTRA_LECTURES_4 } from './lecturesExtra4';
import { EXTRA_LECTURES_5 } from './lecturesExtra5';
import { EXTRA_LECTURES_6 } from './lecturesExtra6';
import { EXTRA_LECTURES_7 } from './lecturesExtra7';
import { EXTRA_LECTURES_8 } from './lecturesExtra8';
import { EXTRA_LECTURES_9 } from './lecturesExtra9';
import { EXTRA_LECTURES_10 } from './lecturesExtra10';
import { EXTRA_LECTURES_11 } from './lecturesExtra11';

export const FULL_LECTURES: Record<string, FullLecture> = {
  ...EXTRA_LECTURES_1,
  ...EXTRA_LECTURES_2,
  ...EXTRA_LECTURES_3,
  ...EXTRA_LECTURES_4,
  ...EXTRA_LECTURES_5,
  ...EXTRA_LECTURES_6,
  ...EXTRA_LECTURES_7,
  ...EXTRA_LECTURES_8,
  ...EXTRA_LECTURES_9,
  ...EXTRA_LECTURES_10,
  ...EXTRA_LECTURES_11,
  
  '1.1': {
    id: '1.1',
    code: '1.1',
    title: 'Professional vs. Sub-Professional: What’s the Difference?',
    subjectLabel: 'Getting Started',
    subject: 'general',
    readMinutes: 4,
    level: 'both',
    preview:
      'Think of the two Civil Service exams like two different licenses. Both need 80.00% to pass, both test core reading and math, and one key subject separates them.',
    sections: [
      {
        heading: '1. Two Levels, Same Passing Goal',
        paragraphs: [
          'The Philippine Civil Service Exam (Pen-and-Paper Test, or CSE-PPT) comes in two levels: Professional and Sub-Professional. Many beginners worry that one is impossibly harder than the other. In reality, they share most of the same subjects and both require a rating of 80.00% to pass.',
          'The easiest way to understand the difference is to look at what jobs each eligibility unlocks — and which one special subject replaces the other.',
        ],
        diagramLabel: 'Side-by-Side Comparison',
        diagram: `PROFESSIONAL LEVEL (170 items · 3 hrs 10 mins)
├── English (Grammar, Vocabulary, Reading, Paragraph Order)
├── Filipino (Wastong Gamit, Vocabulary, Reading)
├── Numerical Ability (Math WITHOUT a calculator)
├── General Information (1987 Constitution, R.A. 6713, Laws)
└── ANALYTICAL ABILITY  ◄── Logic, Word Analogies, Data Charts

SUB-PROFESSIONAL LEVEL (165 items · 2 hrs 40 mins)
├── English (Grammar, Vocabulary, Reading, Paragraph Order)
├── Filipino (Wastong Gamit, Vocabulary, Reading)
├── Numerical Ability (Math WITHOUT a calculator)
├── General Information (1987 Constitution, R.A. 6713, Laws)
└── CLERICAL ABILITY    ◄── Alphabetizing, Filing, Checking Errors`,
      },
      {
        heading: '2. Which Jobs Can You Apply For?',
        paragraphs: [
          'Professional Eligibility covers BOTH first-level positions (clerical, trades, crafts, custodial) and second-level positions (technical, professional, supervisory, and higher office roles).',
          'Sub-Professional Eligibility covers first-level positions only — such as clerks, administrative aides, records officers, and support staff.',
        ],
        bullets: [
          'If you already know you want wider promotion options later, Professional opens more doors.',
          'If you strongly dislike logic puzzles and data charts but are fast and careful with names, numbers, and filing, Sub-Professional is often easier to score high on.',
          'Always verify the current application rules, fees, and exam dates directly on the official CSC website (csc.gov.ph).',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Mistake to Avoid',
        paragraphs: [
          'Do not assume Sub-Professional has “easy math” while Professional has “college calculus.” Both levels test everyday arithmetic, fractions, decimals, percentages, ratios, number series, and basic word problems — all without a calculator. Your real advantage is mastering the basics until they feel calm and automatic.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 1.1',
      lines: [
        'Professional = 170 items · 3h 10m · includes Analytical Ability (1st & 2nd level jobs)',
        'Sub-Professional = 165 items · 2h 40m · includes Clerical Ability (1st level jobs)',
        'Passing score for BOTH = 80.00%',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '1.2': {
    id: '1.2',
    code: '1.2',
    title: 'Exam Coverage, 80.00% Passing Mark & Time Limits (3h 10m / 2h 40m)',
    subjectLabel: 'Getting Started',
    subject: 'general',
    readMinutes: 4,
    level: 'both',
    preview:
      'Knowing how much time you get per question removes exam-day panic. Let’s break down your exact pacing minute by minute.',
    sections: [
      {
        heading: '1. How Fast Do You Need to Move?',
        paragraphs: [
          'When you hear “170 questions,” it sounds scary. When you split it across the full time limit, you actually have more than one minute for every single question — as long as you never get stuck staring at one hard math item.',
        ],
        diagramLabel: 'Your Exact Time Budget',
        diagram: `PROFESSIONAL:     190 minutes ÷ 170 items ≈ 1 min 7 sec per item
SUB-PROFESSIONAL: 160 minutes ÷ 165 items ≈ 58 sec per item

Smart Rule:
  • Easy word/grammar item  → answer in 25–35 seconds
  • Save those extra seconds for math & reading passages!
  • Hard item taking 90+ sec? Pick your best guess, mark it, move on.`,
      },
      {
        heading: '2. Understanding the 80.00% Target',
        paragraphs: [
          'On the real CSC exam, your score is reported as a percentage (General Rating). To pass, you need at least 80.00%. It is NOT graded on a curve against other takers — you are only competing against the 80.00% line.',
          'Think of it like this: out of every 10 questions, you want at least 8 right. That means you can still miss 2 out of every 10 questions and PASS comfortably.',
        ],
        diagramLabel: 'What 80% Looks Like',
        diagram: `[ ✓ ][ ✓ ][ ✓ ][ ✓ ][ ✓ ][ ✓ ][ ✓ ][ ✓ ][ ✗ ][ ✗ ]  =  80% (PASS!)

Every 10 items: protect the 8 easy points first.
Never waste 5 minutes on 1 nightmare question while missing 4 easy ones.`,
      },
      {
        heading: '3. How to Use This Reviewer Properly',
        paragraphs: [
          'First, read a Lecture slowly so you actually understand the rule in plain English. Second, go to Practice Exam and check every explanation — even when you guessed correctly. Third, take the timed Mock CSC Exams to train your speed and calm under a real ticking clock.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 1.2',
      lines: [
        'Professional: 3 hrs 10 mins (190 mins) for 170 items (~67 sec/item)',
        'Sub-Professional: 2 hrs 40 mins (160 mins) for 165 items (~58 sec/item)',
        '80.00% = roughly 8 correct answers out of every 10 items',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '3.1': {
    id: '3.1',
    code: '3.1',
    title: 'Seeing Fractions Like Pizza Slices',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Fractions look confusing only when you treat them like strange symbols. Picture a real round pizza cut into equal slices and everything becomes obvious.',
    sections: [
      {
        heading: '1. What the Top and Bottom Numbers Actually Mean',
        paragraphs: [
          'Every fraction has two numbers stacked vertically: a top number (numerator) and a bottom number (denominator). Ignore the fancy school names for a moment and remember what they do in real life:',
          'The BOTTOM number tells you how many equal slices make ONE whole pizza. The TOP number tells you how many of those slices you are holding, eating, or counting.',
        ],
        interactiveDiagram: 'fraction-pizza',
      },
      {
        heading: '2. Why Smaller Slices Can Equal the Same Amount',
        paragraphs: [
          'Suppose you buy two identical pizzas. You cut Pizza A into 2 big halves and eat 1 slice (1/2). Your friend cuts Pizza B into 4 smaller quarters and eats 2 slices (2/4). Who ate more? Nobody! You both ate the exact same half of a pizza.',
          'This is why 1/2 = 2/4 = 4/8 = 50%. Whenever you multiply or divide BOTH the top and the bottom by the same number, the real amount NEVER changes — you only changed how small the slices are cut.',
        ],
        diagramLabel: 'Same Amount, Just Cut Differently',
        diagram: `1/2  ──(×2 top & bottom)──►  2/4  ──(×2 top & bottom)──►  4/8
All three equal EXACTLY HALF (0.50 or 50%).`,
      },
      {
        heading: '3. The #1 Fraction Trap on the Exam',
        paragraphs: [
          'Many test takers think 1/8 is bigger than 1/4 because 8 is bigger than 4. Think about pizza! If 8 friends share one pizza, each person gets a tiny sliver (1/8). If only 4 friends share the same pizza, each person gets a much bigger slice (1/4).',
          'So when the TOP number is the same, a BIGGER bottom number means a SMALLER slice.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 3.1',
      lines: [
        'Bottom number = total equal slices in 1 whole pizza',
        'Top number = how many slices you have',
        'Bigger bottom number = smaller slices (so 1/4 > 1/8)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '4.1': {
    id: '4.1',
    code: '4.1',
    title: 'Percentages Made Easy (No Calculator!)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 6,
    level: 'both',
    preview:
      'You are not allowed a calculator during the CSC exam — and you do not need one. Break any percentage into simple 10%, 5%, and 1% building blocks.',
    sections: [
      {
        heading: '1. What “Percent” Really Means',
        paragraphs: [
          'The word “percent” simply means “out of 100.” Think of 100% as the FULL amount (like a full phone battery or a full ₱800 price tag). 50% is half the battery. 25% is a quarter of it.',
          'Instead of multiplying ugly decimals like 0.15 × 800 by hand, you can stack tiny friendly pieces that you already know how to find in your head.',
        ],
        interactiveDiagram: 'percent-bar',
      },
      {
        heading: '2. Step-by-Step: Finding 15% of ₱800 Without a Calculator',
        paragraphs: [
          'Never jump straight to 15%. Build it from 10% + 5%. Watch how slow, clean, and impossible to mess up this is:',
        ],
        diagramLabel: 'Hand-by-Hand Example: 15% of ₱800',
        diagram: `Goal: Find 15% of ₱800

Step 1: Find 10% (move the decimal dot 1 step LEFT)
        800.0  ──►  80.0   =  ₱80

Step 2: Find 5% (just cut 10% in half!)
        ₱80 ÷ 2            =  ₱40

Step 3: Add 10% + 5% to make 15%
        ₱80 + ₱40          =  ₱120

So the 15% discount is ₱120.
Final sale price = ₱800 − ₱120 = ₱680.`,
      },
      {
        heading: '3. How to Handle Harder Percents (Like 12% or 35%)',
        paragraphs: [
          'Every single percentage in the exam can be built from just three moves:',
        ],
        bullets: [
          'To find 12% of 500: take 10% (50) + 1% (5) + 1% (5) = 60.',
          'To find 35% of 200: take 10% (20) × 3 = 60 (that is 30%), plus 5% (10) = 70.',
          'To find 90% of 400: do NOT multiply by 9! Just find 10% (40) and subtract from the full amount: 400 − 40 = 360.',
        ],
        tone: 'tip',
      },
      {
        heading: '4. Read the Final Question Carefully!',
        paragraphs: [
          'The CSC loves setting a classic trap: they ask “What is the SALE PRICE after a 15% discount?” and put the discount amount (₱120) right there as Choice A! Always re-read the last five words of the question before shading.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 4.1',
      lines: [
        '10% = move decimal dot 1 step left',
        '5% = half of 10%',
        '1% = move decimal dot 2 steps left',
        'Sale price = Original − Discount (check what the question asks!)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '7.4': {
    id: '7.4',
    code: '7.4',
    title: 'Work Rate (Working Together — The Pizza Method)',
    subjectLabel: 'Numerical Ability',
    subject: 'numerical',
    readMinutes: 5,
    level: 'both',
    preview:
      'Skip scary fraction equations like 1/A + 1/B = 1/T. Turn every work problem into an easy total number of pages or pizzas, and solve it in 4 calm lines.',
    sections: [
      {
        heading: '1. Why Fractions Scare People (And How to Skip Them)',
        paragraphs: [
          'In school, teachers tell you to write 1/4 + 1/6 = 1/x and hunt for common denominators. Under a ticking exam clock, one tiny mistake destroys the answer.',
          'Here is the plain-English replacement: pretend the job is finishing a fixed number of easy pages (or baking a fixed number of pizzas). Pick a number that BOTH workers’ hours divide into cleanly with zero leftovers.',
        ],
        interactiveDiagram: 'work-rate',
      },
      {
        heading: '2. Full Walkthrough: Ana (4 hrs) + Ben (6 hrs)',
        paragraphs: [
          'Read every line slowly. Notice there are NO fractions anywhere in steps 1, 2, or 3:',
        ],
        diagramLabel: 'The 4-Line Pages Method',
        diagram: `Problem: Ana finishes a report in 4 hrs. Ben takes 6 hrs.
         Working together, how long will they take?

Step 1: Pick an easy total job (LCM of 4 and 6) = 12 pages
Step 2: Ana’s 1-hour speed = 12 ÷ 4 = 3 pages per hour
Step 3: Ben’s 1-hour speed = 12 ÷ 6 = 2 pages per hour
Step 4: Working together   = 3 + 2  = 5 pages per hour

Total time = 12 pages ÷ 5 pages/hr = 2.4 hours
Convert 0.4 hours to minutes:
  0.4 × 60 minutes = 24 minutes  ──►  Answer: 2 hours 24 minutes`,
      },
      {
        heading: '3. Instant Common-Sense Check',
        paragraphs: [
          'Before choosing an answer, ask: “Does this make real-life sense?” Ana alone only needs 4 hours. If Ben helps her, they MUST finish faster than 4 hours! Any choice that is 4 hours, 5 hours (the average!), or 10 hours (the sum!) can be crossed out immediately.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 7.4',
      lines: [
        '1. Pick an easy total job (both times divide cleanly into it)',
        '2. Find each person’s speed in 1 hour',
        '3. Add their speeds together',
        '4. Divide total job by combined speed (must be faster than the fastest worker!)',
      ],
    },
    practiceSubject: 'numerical',
  },

  '10.3': {
    id: '10.3',
    code: '10.3',
    title: 'The Neighbor Rule (“either… or,” “neither… nor”)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 5,
    level: 'both',
    preview:
      'Stop guessing whether “was” or “were” sounds better with neither… nor. Cover the earlier subject and match only the word sitting right next to the blank.',
    sections: [
      {
        heading: '1. Why Your Ear Tricks You on the Exam',
        paragraphs: [
          'English exam writers love putting a plural noun far away and a singular noun close to the blank (or the other way around). When you read it quickly, the loud plural word tricks your ear into picking a plural verb.',
          'You never need to guess by sound. Follow one simple rule: for “either… or” and “neither… nor,” the verb copies ONLY its closest neighbor.',
        ],
        interactiveDiagram: 'neighbor-rule',
      },
      {
        heading: '2. Notice How One Swap Flips the Answer',
        paragraphs: [
          'Look closely at these two sentences. They have the exact same words — only the positions of “supervisors” and “clerk” traded places:',
        ],
        diagramLabel: 'The Cover-Up Test',
        diagram: `Sentence A:  Neither [the supervisors] nor  THE CLERK  ___ present.
           (ignore this!)       (1 person!)
  Closest neighbor = clerk (singular)  ──►  WAS

Sentence B:  Neither [the clerk] nor  THE SUPERVISORS  ___ present.
           (ignore this!)  (more than 1!)
  Closest neighbor = supervisors (plural)  ──►  WERE`,
      },
      {
        heading: '3. Don’t Forget Tense Clues!',
        paragraphs: [
          'Once you know singular vs. plural, always check for a time word like “yesterday,” “last week,” or “every morning.” A singular noun with “yesterday” needs “was” (past), not “is” (present). A plural noun with “every day” needs “go” (present plural), not “goes.”',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 10.3',
      lines: [
        '“either… or” / “neither… nor” = match the subject CLOSEST to the verb',
        'Physically cover everything before “or” / “nor” with your pencil during the exam',
        'Always double-check tense words (yesterday = past, every day = present)',
      ],
    },
    practiceSubject: 'english',
  },

  '15.1': {
    id: '15.1',
    code: '15.1',
    title: 'Nang vs. Ng, Din/Rin, Daw/Raw & May vs. Mayroon',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 5,
    level: 'both',
    preview:
      'These four Filipino word pairs show up over and over again. Stop picking by what “sounds okay” and use one quick test for each pair.',
    sections: [
      {
        heading: '1. Nang vs. Ng (The Question Test)',
        paragraphs: [
          'Even native Filipino speakers mix up “nang” and “ng” when typing fast. In the exam, just ask what question the word answers:',
        ],
        diagramLabel: 'Nang vs. Ng Quick Map',
        diagram: `Use NANG (4 letters — longer word, bigger jobs):
  1. Answers “paano?” (how)        → Tumakbo NANG mabilis.
  2. Answers “gaano?” (how much)   → Naghintay NANG matagal.
  3. Replaces “noong” / “upang”    → NANG dumating siya / aral NANG pumasa.
  4. Between repeated verbs        → Lakad NANG lakad.

Use NG (2 letters — short word, points to a noun):
  1. Answers “ano?” (what)         → Uminom NG tubig.
  2. Answers “nino?” (whose)       → Bahay NG guro.
  3. Tells time/date exactness     → Ika-lima NG hapon.`,
      },
      {
        heading: '2. Din/Rin, Daw/Raw & Dito/Rito (Look at the Letter BEFORE)',
        paragraphs: [
          'Ignore the word that comes AFTER the blank! Look strictly at the VERY LAST letter of the word sitting BEFORE it:',
        ],
        bullets: [
          'Ends in a VOWEL (a, e, i, o, u) or W / Y → use R (RIN, RAW, RITO). Example: “SasamA RIN ako.”',
          'Ends in any other consonant (b, d, g, k, l, m, n, p, s, t…) → use D (DIN, DAW, DITO). Example: “KakailangaN DIN natin.”',
          'Exception to watch for: if the word before ends in “ra, re, ri, ro, ru” or sounds like “raa,” Filipino grammar often keeps “din” to avoid awkward double R sounds.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. May vs. Mayroon (Look at the Word RIGHT AFTER)',
        paragraphs: [
          'This time, look strictly at the word RIGHT AFTER the blank:',
        ],
        bullets: [
          'Use MAY when followed directly by a noun (pangngalan), verb (pandiwa), or adjective (pang-uri): “MAY bagong libro.”',
          'Use MAYROON when followed by a short pronoun/particle like “pa, na, ba, po, din, ka, siya, ako,” or when it stands alone at the end of a sentence: “MAYROON ka bang lapis?” / “Oo, MAYROON.”',
        ],
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 15.1',
      lines: [
        'NANG = paano / gaano / noong / upang / ulit-salita  ·  NG = ano / nino + noun',
        'Before ends in vowel or w/y = RIN / RAW / RITO  ·  Consonant = DIN / DAW / DITO',
        'MAY + noun/verb/adj  ·  MAYROON + pronoun/kataga (ba, na, pa, ka, siya)',
      ],
    },
    practiceSubject: 'filipino',
  },

  '19.1': {
    id: '19.1',
    code: '19.1',
    title: 'Drawing Boxes & Circles (All / Some / No Clues)',
    subjectLabel: 'Analytical Ability',
    subject: 'analytical',
    readMinutes: 5,
    level: 'prof',
    preview:
      'Never try to solve logic statements purely inside your head. Drawing 2-second circles turns tricky Analytical questions into guaranteed points.',
    sections: [
      {
        heading: '1. The Only 3 Circle Patterns You Ever Need',
        paragraphs: [
          'Almost every syllogism (logic statement) question in the Professional exam builds out of just three words: ALL, SOME, and NO. Tap each mode below to see what you are allowed to draw — and what you are NOT allowed to guess.',
        ],
        interactiveDiagram: 'venn-logic',
      },
      {
        heading: '2. Full Walkthrough Example',
        paragraphs: [
          'Clue 1: All permanent employees receive benefits. (Draw a small circle “Permanent” completely inside a big circle “Benefits.”)',
          'Clue 2: Some clerks are permanent employees. (Draw a “Clerks” circle that slightly overlaps into the “Permanent” circle. Put a star ★ inside that overlap.)',
          'Now ask: Where is that ★ sitting? Since ★ is inside Permanent, and ALL of Permanent is inside Benefits, ★ MUST be inside Benefits too! Therefore: “Some clerks receive benefits” is 100% guaranteed.',
        ],
        diagramLabel: 'The Guaranteed Overlap',
        diagram: `┌─────────────────────── BENEFITS ───────────────────────┐
│   ┌────────────── PERMANENT ──────────────┐            │
│   │                                       │            │
│   │            (  ★  Clerks )             │            │
│   └───────────────────────────────────────┘            │
└────────────────────────────────────────────────────────┘
  ★ is inside Clerks, Permanent, AND Benefits!`,
      },
      {
        heading: '3. The #1 Logic Trap: Over-Stretching the Clue',
        paragraphs: [
          'Never turn “SOME” into “ALL,” and never assume the reverse of an “ALL” clue. If all dogs are animals, that does NOT mean all animals are dogs — a cat is also an animal! Draw only what the clues force to be true.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 19.1',
      lines: [
        'ALL A are B  →  A sits completely inside B (reverse is NOT guaranteed)',
        'SOME A are B →  A and B overlap (mark the overlap with ★)',
        'NO A are B   →  A and B stay completely separated',
      ],
    },
    practiceSubject: 'analytical',
  },

  '22.1': {
    id: '22.1',
    code: '22.1',
    title: 'Standard Letter-by-Letter & Unit-by-Unit Alphabetizing',
    subjectLabel: 'Clerical Ability',
    subject: 'clerical',
    readMinutes: 5,
    level: 'subprof',
    preview:
      'Alphabetizing looks easy until four names all start with “Santos, Mari…” Slow your eye down and compare one letter column at a time.',
    sections: [
      {
        heading: '1. Always Rearrange People’s Names First',
        paragraphs: [
          'In standard filing order (indexing), personal names are compared in this strict order: Last Name (Unit 1), First Name (Unit 2), then Middle Name or Middle Initial (Unit 3).',
          'Ignore titles like Dr., Mr., Mrs., Atty., and Prof. during normal sorting — only look at them as a final tie-breaker if two names are 100% identical letter for letter.',
        ],
        diagramLabel: 'The Vertical Column Trick',
        diagram: `Compare letter by letter vertically — stop at the FIRST mismatch:
  Santos,  M-a-r-i-A  C.   ◄── 1st  (5th letter is A!)
  Santos,  M-a-r-i-C  el   ◄── 2nd  (5th letter is C)
  Santos,  M-a-r-i-O  A.   ◄── 3rd  (5th letter is O)
  Santos,  M-a-r-K    D.   ◄── 4th  (4th letter is K, after I)`,
      },
      {
        heading: '2. The Golden Rule: “Nothing Comes Before Something”',
        paragraphs: [
          'If one name ends early and another name has extra letters after it, the SHORTER name always files first:',
        ],
        bullets: [
          '“Lee” comes BEFORE “Lees” (nothing before “s”).',
          '“Cruz, J.” comes BEFORE “Cruz, Jose” (nothing before “ose”).',
          '“San Juan” comes BEFORE “Santos” (unit-by-unit: “San” is shorter than “Santos”).',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “Which Comes FIRST vs. LAST vs. THIRD?”',
        paragraphs: [
          'Many Sub-Professional examinees sort all four names perfectly — then accidentally shade the FIRST name when the question asked which name comes THIRD or LAST! Always circle the keyword (FIRST, SECOND, THIRD, or LAST) before comparing letters.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 22.1',
      lines: [
        'Sort order: Last Name → First Name → Middle Name/Initial',
        '“Nothing comes before something” (Lee before Lees · Cruz, J. before Cruz, Jose)',
        'Ignore leading “The / A / An” in titles, and double-check if asked for FIRST or LAST',
      ],
    },
    practiceSubject: 'clerical',
  },

  '26.2': {
    id: '26.2',
    code: '26.2',
    title: 'Duties & the 15-Working-Day Reply Rule',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 5,
    level: 'both',
    preview:
      'Republic Act 6713 sets the everyday conduct rules for all Philippine public officials and employees. One number in this law shows up constantly: 15 working days.',
    sections: [
      {
        heading: '1. Working Days vs. Calendar Days',
        paragraphs: [
          'Under Section 5 of R.A. 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees), government workers must act promptly on letters, telegrams, or other means of communication received from the public — within 15 working days from receipt.',
          'The favorite CSC exam trap is swapping the words “working days” and “calendar days.” Look at the calendar below to feel the real difference:',
        ],
        interactiveDiagram: 'working-days-calendar',
      },
      {
        heading: '2. Other Key Duties Under Section 5 of R.A. 6713',
        paragraphs: [
          'Besides the 15-working-day reply rule, keep these three plain-English duties ready for General Information questions:',
        ],
        bullets: [
          'Submit Annual Performance Reports: Heads of offices must submit performance reports within 45 working days from the end of the year.',
          'Process Documents Promptly: Official papers and documents must generally be processed within a reasonable time, with no more than three (3) signatories as much as practicable.',
          'Make Public Documents Accessible: Official records must be open to the public for inspection during reasonable working hours (subject to lawful limits).',
        ],
      },
      {
        heading: '3. Quick Check: SALN Filing Date',
        paragraphs: [
          'Do not mix up the 15-working-day reply rule with the SALN (Statement of Assets, Liabilities, and Net Worth). Under R.A. 6713, annual SALNs must be filed on or before April 30 of every year (within 30 days after assuming office, and within 30 days after separation from service).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 26.2',
      lines: [
        'Reply to public letters/requests: 15 WORKING days (skip Sat, Sun & holidays)',
        'Annual performance report: 45 working days from year-end',
        'SALN annual deadline: on or before April 30',
      ],
    },
    practiceSubject: 'geninfo',
  },
};
