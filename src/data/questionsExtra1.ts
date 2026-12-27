import { Question } from '../types';

export const QUESTIONS_EXTRA_1: Question[] = [
  {
    id: 'num-7',
    subject: 'numerical',
    level: 'both',
    topic: 'Mental Subtraction & Rounding',
    relatedLessonId: '2.1',
    prompt:
      'A sari-sari store started the morning with ₱1,000 in cash. The owner paid ₱368 to a supplier and ₱199 for snacks. How much cash is left?',
    choices: ['₱431', '₱433', '₱443', '₱533'],
    correctIndex: 1,
    explanationTitle: 'Round ₱199 to ₱200, then add back ₱1',
    plainIntro:
      'Subtracting near-round numbers gets much faster when you adjust them by 1 instead of borrowing across zeroes.',
    visualDiagram: `Start:              ₱1,000
Pay ₱368:           ₱1,000 - 368
  (999 - 368 + 1) =   ₱632

Pay ₱199:           ₱632 - 200 = ₱432
Add back ₱1:        ₱432 + 1   = ₱433`,
    diagramCaption: 'Use the 999 trick for ₱1,000 and round ₱199 up to ₱200.',
    steps: [
      {
        label: 'Subtract ₱368 from ₱1,000',
        detail: 'Compute 999 - 368 = 631, then add back 1 to get ₱632. No borrowing needed.',
      },
      {
        label: 'Subtract ₱199 using rounding',
        detail: 'Take away ₱200 first (632 - 200 = 432). Since you subtracted ₱1 too much, add ₱1 back: ₱433.',
      },
      {
        label: 'Quick check',
        detail: 'Add them back up: 433 + 199 = 632, and 632 + 368 = 1,000. Exact match.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Subtracting ₱1 instead of adding it back after rounding ₱199 to ₱200 gives ₱431.',
      },
      {
        choiceIndex: 2,
        reason: 'A borrowing slip in the tens place (632 instead of 622 or vice versa) puts you off by ₱10.',
      },
      {
        choiceIndex: 3,
        reason: 'Forgetting to borrow from the hundreds digit when taking 368 from 1,000 leaves ₱100 too much.',
      },
    ],
    memoryRule: 'When subtracting 199, subtract 200 first and add 1 back.',
  },
  {
    id: 'num-8',
    subject: 'numerical',
    level: 'both',
    topic: 'Order of Operations (PEMDAS)',
    relatedLessonId: '2.2',
    prompt: 'Evaluate: 30 - 12 ÷ 3 × 2 + 4',
    choices: ['16', '22', '26', '32'],
    correctIndex: 2,
    explanationTitle: 'Divide and multiply strictly from left to right',
    plainIntro:
      'Many test takers think multiplication always comes before division. It does not. Division and multiplication share the same rank, so work them left to right.',
    visualDiagram: `30 - (12 ÷ 3) × 2 + 4
30 -    4     × 2 + 4
30 -       8      + 4
  22              + 4  =  26`,
    diagramCaption: 'Work ÷ and × left to right first, then - and + left to right.',
    steps: [
      {
        label: 'Division first (it appears left of ×)',
        detail: '12 ÷ 3 = 4. Rewrite the line as 30 - 4 × 2 + 4.',
      },
      {
        label: 'Multiply next',
        detail: '4 × 2 = 8. Now you have 30 - 8 + 4.',
      },
      {
        label: 'Subtract and add left to right',
        detail: '30 - 8 = 22, then 22 + 4 = 26.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Solving strictly left to right (30 - 12 = 18, then ÷ 3 = 6, × 2 = 12, + 4 = 16) breaks PEMDAS.',
      },
      {
        choiceIndex: 1,
        reason: '22 happens if you stop at 30 - 8 and forget to add the + 4 at the end.',
      },
      {
        choiceIndex: 3,
        reason: 'Doing 3 × 2 = 6 before dividing 12 gives 30 - 2 + 4 = 32, which breaks the left-to-right rule.',
      },
    ],
    memoryRule: 'M and D tie (left to right). A and S also tie (left to right).',
  },
  {
    id: 'num-9',
    subject: 'numerical',
    level: 'both',
    topic: 'Least Common Multiple (LCM)',
    relatedLessonId: '2.3',
    prompt:
      'Two barangay bells ring together at 6:00 AM. Bell A rings every 12 minutes, and Bell B rings every 18 minutes. When will they ring together again?',
    choices: ['6:06 AM', '6:30 AM', '6:36 AM', '7:00 AM'],
    correctIndex: 2,
    explanationTitle: 'Find the first shared multiple of 12 and 18',
    plainIntro:
      'Whenever a question asks when two repeating schedules meet again, you need their Least Common Multiple (LCM), not their GCF.',
    visualDiagram: `Multiples of 12:  12,  24, [36],  48
Multiples of 18:  18, [36],  54

First match = 36 minutes -> 6:36 AM`,
    diagramCaption: 'List multiples of the larger number (18) until the smaller number (12) divides it.',
    steps: [
      {
        label: 'List multiples of 18',
        detail: '18, 36, 54...',
      },
      {
        label: 'Test each against 12',
        detail: 'Does 12 divide 18 evenly? No. Does 12 divide 36 evenly? Yes (12 × 3 = 36).',
      },
      {
        label: 'Add to the start time',
        detail: '6:00 AM + 36 minutes = 6:36 AM.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '6 minutes is the GCF of 12 and 18, which is used for splitting groups evenly, not future schedules.',
      },
      {
        choiceIndex: 1,
        reason: 'Adding 12 + 18 = 30 does not work because neither 12 nor 18 divides 30 evenly.',
      },
      {
        choiceIndex: 3,
        reason: '60 is a multiple of 12, not 18 (18 × 3 = 54 and 18 × 4 = 72).',
      },
    ],
    memoryRule: 'Future schedules meeting again = LCM. Splitting items into equal packs = GCF.',
  },
  {
    id: 'num-10',
    subject: 'numerical',
    level: 'both',
    topic: 'Comparing Fractions',
    relatedLessonId: '3.1',
    prompt: 'Which of the following fractions is the largest?',
    choices: ['3/5', '5/8', '2/3', '7/12'],
    correctIndex: 2,
    explanationTitle: 'Compare them quickly using cross-multiplication or decimals',
    plainIntro:
      'You do not need one giant common denominator for all four choices. Pair them two at a time and cross-multiply upward.',
    visualDiagram: `Round 1: 3/5 vs 5/8   -> 24 vs 25  (5/8 wins)
Round 2: 5/8 vs 2/3   -> 15 vs 16  (2/3 wins)
Round 3: 2/3 vs 7/12  -> 24 vs 21  (2/3 wins)

Winner: 2/3 (about 0.667)`,
    diagramCaption: 'Cross-multiply upward to crown the bigger fraction in seconds.',
    steps: [
      {
        label: 'Compare 3/5 and 5/8',
        detail: '3 × 8 = 24 on the left, 5 × 5 = 25 on the right. Keep 5/8.',
      },
      {
        label: 'Compare 5/8 and 2/3',
        detail: '5 × 3 = 15 on the left, 2 × 8 = 16 on the right. Keep 2/3.',
      },
      {
        label: 'Compare 2/3 and 7/12',
        detail: '2 × 12 = 24 on the left, 7 × 3 = 21 on the right. So 2/3 is the biggest.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '3/5 equals 0.60, which is smaller than 5/8 (0.625) and 2/3 (about 0.667).',
      },
      {
        choiceIndex: 1,
        reason: '5/8 equals 0.625. It beats 3/5 and 7/12, yet falls just short of 2/3.',
      },
      {
        choiceIndex: 3,
        reason: '7/12 has the largest denominator, yet each piece is tiny: 7/12 is only about 0.583.',
      },
    ],
    memoryRule: 'A bigger denominator means smaller slices, not a bigger fraction.',
  },
  {
    id: 'num-11',
    subject: 'numerical',
    level: 'both',
    topic: 'Operations on Fractions',
    relatedLessonId: '3.2',
    prompt:
      'Liza bought 3/4 kg of sugar and used 2/5 kg for baking. Then she used 1/2 of what was left for coffee. How much sugar remains?',
    choices: ['7/40 kg', '7/20 kg', '7/10 kg', '1/4 kg'],
    correctIndex: 0,
    explanationTitle: 'Subtract first using LCD 20, then take half',
    plainIntro:
      'Read multi-step fraction questions slowly. The second sentence takes 1/2 of the remainder, not 1/2 of the original bag.',
    visualDiagram: `Step 1: 3/4 - 2/5
      = 15/20 - 8/20
      = 7/20 kg left after baking

Step 2: Keep 1/2 of 7/20
      = 1/2 × 7/20 = 7/40 kg`,
    diagramCaption: 'Multiplying by 1/2 splits the remaining 7/20 kg in half.',
    steps: [
      {
        label: 'Find the remainder after baking',
        detail: 'LCD of 4 and 5 is 20. Convert 3/4 = 15/20 and 2/5 = 8/20. Subtract: 15/20 - 8/20 = 7/20 kg.',
      },
      {
        label: 'Take half of the remainder',
        detail: 'If she uses 1/2 of 7/20 for coffee, 1/2 remains: (1/2) × (7/20) = 7/40 kg.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: '7/20 kg is what remained right after baking, before she used half for coffee.',
      },
      {
        choiceIndex: 2,
        reason: '7/10 kg is double 7/20 kg. Dividing by 2 doubles the denominator, never halves it.',
      },
      {
        choiceIndex: 3,
        reason: '1/4 kg comes from subtracting numerators and denominators loosely instead of using LCD 20.',
      },
    ],
    memoryRule: 'In fraction word problems, "of" means multiply.',
  },
  {
    id: 'num-12',
    subject: 'numerical',
    level: 'both',
    topic: 'Dividing by Decimals',
    relatedLessonId: '3.3',
    prompt: 'Compute: 4.5 ÷ 0.15',
    choices: ['0.3', '3', '30', '300'],
    correctIndex: 2,
    explanationTitle: 'Shift both decimal points right by the same number of places',
    plainIntro:
      'Dividing by a decimal gets error-free once you turn the divisor (0.15) into a whole number first.',
    visualDiagram: `  4.5  ÷  0.15
  ↓ ×100   ↓ ×100
  450  ÷   15   =   30`,
    diagramCaption: 'Add a placeholder zero to 4.5 so both numbers move 2 spots right.',
    steps: [
      {
        label: 'Clear the decimal in 0.15',
        detail: 'Move the decimal point 2 places right: 0.15 becomes 15.',
      },
      {
        label: 'Move the dot in 4.5 the exact same 2 places',
        detail: '4.5 becomes 4.50, then 450.',
      },
      {
        label: 'Divide normally',
        detail: '450 ÷ 15 = 30. Check: 30 × 0.15 = 4.5.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '0.3 happens when you move the decimal left instead of right.',
      },
      {
        choiceIndex: 1,
        reason: '3 comes from computing 45 ÷ 15 and moving 4.5 only one decimal place instead of two.',
      },
      {
        choiceIndex: 3,
        reason: '300 adds an extra zero. Check by multiplying back: 300 × 0.15 = 45, not 4.5.',
      },
    ],
    memoryRule: 'Move both dots right by the same count, then verify by multiplying back.',
  },
  {
    id: 'num-13',
    subject: 'numerical',
    level: 'both',
    topic: 'Fraction to Percent Conversion',
    relatedLessonId: '3.4',
    prompt:
      'A clerk finished 3/8 of her reports before lunch. What percent of her reports is STILL unfinished?',
    choices: ['37.5%', '58%', '60%', '62.5%'],
    correctIndex: 3,
    explanationTitle: 'Flip to the unfinished fraction first: 5/8 = 62.5%',
    plainIntro:
      'Half the people who miss this question know that 3/8 = 37.5%, yet forget to read the word "STILL unfinished" at the end.',
    visualDiagram: `Total reports = 8/8 = 100%
Finished      = 3/8 =  37.5%
Unfinished    = 5/8 =  62.5%  <-- asked!`,
    diagramCaption: 'Every 1/8 slice equals 12.5%, so 5 slices equal 62.5%.',
    steps: [
      {
        label: 'Find the unfinished fraction',
        detail: 'Subtract from 1 whole: 8/8 - 3/8 = 5/8.',
      },
      {
        label: 'Convert 5/8 to a percent',
        detail: 'Since 1/8 = 12.5%, multiply 5 × 12.5% = 62.5%. Or compute 100% - 37.5% = 62.5%.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '37.5% is the finished portion (3/8), not the unfinished portion.',
      },
      {
        choiceIndex: 1,
        reason: '58% simply pushes the digits 5 and 8 together instead of dividing 5 by 8.',
      },
      {
        choiceIndex: 2,
        reason: '60% equals 3/5, not 5/8.',
      },
    ],
    memoryRule: 'Memorize the eighths ladder: 1/8 = 12.5%, 3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%.',
  },
  {
    id: 'num-14',
    subject: 'numerical',
    level: 'both',
    topic: 'Solving Linear Equations',
    relatedLessonId: '8.1',
    prompt: 'If 3x - 7 = 2x + 5, what is the value of 2x?',
    choices: ['2', '10', '12', '24'],
    correctIndex: 3,
    explanationTitle: 'Solve for x first, then answer what was actually asked (2x)',
    plainIntro:
      'Algebra items in the CSC love asking for 2x or x + 3 instead of plain x to catch people who rush.',
    visualDiagram: `3x - 7 = 2x + 5
3x - 2x = 5 + 7
      x = 12

Asked for 2x -> 2 × 12 = 24`,
    diagramCaption: 'Underline the exact target (2x) before picking your answer.',
    steps: [
      {
        label: 'Group x terms on the left',
        detail: 'Subtract 2x from both sides: x - 7 = 5.',
      },
      {
        label: 'Isolate x',
        detail: 'Add 7 to both sides: x = 12.',
      },
      {
        label: 'Compute 2x',
        detail: 'Multiply 2 × 12 = 24.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '2 happens if you subtract 5 from 7 instead of adding 7 to both sides.',
      },
      {
        choiceIndex: 1,
        reason: '10 is a sign-flip error: adding 2x gives 5x, or confusing 12 - 2.',
      },
      {
        choiceIndex: 2,
        reason: '12 is the value of x, yet the prompt specifically asked for 2x.',
      },
    ],
    memoryRule: 'Always re-read the last five words of an algebra question before shading.',
  },
  {
    id: 'num-15',
    subject: 'numerical',
    level: 'both',
    topic: 'Mean vs. Median',
    relatedLessonId: '8.2',
    prompt:
      'Marco scored 70, 78, 80, 82, and 100 on five quizzes. What is the difference between his mean and median score?',
    choices: ['0', '2', '10', '30'],
    correctIndex: 1,
    explanationTitle: 'Average is 82, middle score is 80, gap is 2',
    plainIntro:
      'Remember that one high outlier (100) pulls the mean up without moving the middle value.',
    visualDiagram: `Sorted:  70,  78, [80],  82,  100
                     ^
                  Median = 80

Mean = (70 + 78 + 80 + 82 + 100) ÷ 5
     = 410 ÷ 5 = 82

Difference = 82 - 80 = 2`,
    diagramCaption: 'Sort the list before picking the median, then compare to the average.',
    steps: [
      {
        label: 'Find the mean (average)',
        detail: 'Add all five scores: 70 + 78 + 80 + 82 + 100 = 410. Divide by 5: 410 ÷ 5 = 82.',
      },
      {
        label: 'Find the median (dead middle)',
        detail: 'The scores are already sorted from lowest to highest. The 3rd score is 80.',
      },
      {
        label: 'Subtract',
        detail: '82 - 80 = 2.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Mean and median only tie when a list is balanced evenly. The 100 pulls the mean upward.',
      },
      {
        choiceIndex: 2,
        reason: '10 is not the gap between mean and median here; check the addition of 410 ÷ 5.',
      },
      {
        choiceIndex: 3,
        reason: '30 is the range (100 - 70), not the difference between mean and median.',
      },
    ],
    memoryRule: 'Mean = total ÷ count. Median = middle after sorting. Range = high - low.',
  },
  {
    id: 'num-16',
    subject: 'numerical',
    level: 'both',
    topic: 'Perimeter vs. Area',
    relatedLessonId: '8.3',
    prompt:
      'A rectangular bulletin board is 1.5 m wide and 2.4 m long. A wooden border goes all the way around its edges. How many meters of wood are needed?',
    choices: ['3.6 m', '3.9 m', '7.2 m', '7.8 m'],
    correctIndex: 3,
    explanationTitle: 'Borders and fences always mean Perimeter, not Area',
    plainIntro:
      'Before computing, picture where the material goes. Wood around the outside edge measures length around the shape (Perimeter).',
    visualDiagram: `         2.4 m
  ┌──────────────────┐
  │                  │ 1.5 m
  └──────────────────┘
  Perimeter = 2 × (2.4 + 1.5)
            = 2 × 3.9 = 7.8 m`,
    diagramCaption: 'Add all four sides: 2.4 + 1.5 + 2.4 + 1.5 = 7.8 m.',
    steps: [
      {
        label: 'Identify the formula',
        detail: 'Edges/border means Perimeter = 2 × (Length + Width).',
      },
      {
        label: 'Add length and width',
        detail: '2.4 + 1.5 = 3.9 m (that covers just one length and one width).',
      },
      {
        label: 'Double it for all 4 sides',
        detail: '2 × 3.9 = 7.8 m.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '3.6 m² is the Area (2.4 × 1.5), used for covering the flat surface, not edging it.',
      },
      {
        choiceIndex: 1,
        reason: '3.9 m only covers two sides of the rectangle (one long, one short).',
      },
      {
        choiceIndex: 2,
        reason: '7.2 m comes from doubling the Area (2 × 3.6) instead of doubling (2.4 + 1.5).',
      },
    ],
    memoryRule: 'Border/fence = Perimeter (add edges). Paint/tiles/carpet = Area (L × W).',
  },
];
