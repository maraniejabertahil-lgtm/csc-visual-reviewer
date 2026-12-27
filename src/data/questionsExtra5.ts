import { Question } from '../types';

export const QUESTIONS_EXTRA_5: Question[] = [
  // ===================== NUMERICAL: CH 4, 5, 6 & 7 (10) =====================
  {
    id: 'num-17',
    subject: 'numerical',
    level: 'both',
    topic: 'Mental Math (10%, 5%, 1%)',
    relatedLessonId: '4.2',
    prompt: 'Without using a calculator, what is 16% of ₱500?',
    choices: ['₱65', '₱75', '₱80', '₱85'],
    correctIndex: 2,
    explanationTitle: 'Break 16% Into 10% + 5% + 1%',
    plainIntro:
      'You don\'t need long multiplication for odd percentages like 16%. Build it from the three easy chunks you can find in seconds: 10%, 5%, and 1%.',
    visualDiagram: `10% of 500  (move dot 1 left)  =  ₱50
 5% of 500  (half of 10%)      =  ₱25
 1% of 500  (move dot 2 left)  =   ₱5
-------------------------------------
16% of 500  (add all three)    =  ₱80`,
    diagramCaption: 'Any percent like 16%, 14%, or 21% breaks cleanly into 10s, 5s, and 1s.',
    steps: [
      {
        label: 'Find 10% and 5%',
        detail: 'Move the decimal dot one place left to get 10% = ₱50. Cut that in half to get 5% = ₱25.',
      },
      {
        label: 'Find 1% and add everything up',
        detail: 'Move the dot two places left to get 1% = ₱5. Now add ₱50 + ₱25 + ₱5 = ₱80.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '₱65 is 13% of ₱500 (missing 3%, which is ₱15).',
      },
      {
        choiceIndex: 1,
        reason: '₱75 is only 15% of ₱500. Whoever picked this forgot to add the last 1% (₱5).',
      },
      {
        choiceIndex: 3,
        reason: '₱85 is 17% of ₱500 (added an extra ₱5 by mistake).',
      },
    ],
    memoryRule: 'Build tricky percents from 10% (dot left 1), 5% (half of 10%), and 1% (dot left 2).',
  },
  {
    id: 'num-18',
    subject: 'numerical',
    level: 'both',
    topic: 'Finding Test Score Percentages',
    relatedLessonId: '4.3',
    prompt: 'Liza scored 136 out of 170 items on a mock Civil Service exam. What is her percentage score?',
    choices: ['76%', '78%', '80%', '84%'],
    correctIndex: 2,
    explanationTitle: 'Simplify the Fraction Before Turning It Into a Percent',
    plainIntro:
      'Dividing 136 by 170 straight looks scary without a calculator. Check if a clean piece of 170 matches the gap instead: 170 minus 136 is 34, and 34 is exactly twice 17.',
    visualDiagram: `10% of 170 = 17
20% of 170 = 34
170 - 34   = 136  ->  100% - 20% = 80%`,
    diagramCaption: 'Count how many 10% chunks are missing from the total.',
    steps: [
      {
        label: 'Find the missing points',
        detail: '170 - 136 = 34 points missed.',
      },
      {
        label: 'Compare 34 to 10% of 170',
        detail: '10% of 170 is 17. Since 34 = 17 x 2, she missed 20%. Subtract from 100%: 100% - 20% = 80%.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '76% of 170 is 129.2, which is lower than 136.',
      },
      {
        choiceIndex: 1,
        reason: '78% of 170 is 132.6, still short of 136.',
      },
      {
        choiceIndex: 3,
        reason: '84% of 170 is 142.8, which is higher than her actual score of 136.',
      },
    ],
    memoryRule: 'To find a score percent fast, see how many 10% chunks are missing from 100%.',
  },
  {
    id: 'num-19',
    subject: 'numerical',
    level: 'both',
    topic: 'Direct Proportion (More = More)',
    relatedLessonId: '5.2',
    prompt: 'If 5 packs of bond paper cost ₱1,150, how much do 8 packs cost at the same price per pack?',
    choices: ['₱1,610', '₱1,720', '₱1,840', '₱1,920'],
    correctIndex: 2,
    explanationTitle: 'Find the Cost of 1 Pack First, Then Multiply',
    plainIntro:
      'More packs means a higher bill, so this is a direct proportion. The cleanest move without a calculator is finding the price of 1 pack first, then multiplying by 8.',
    visualDiagram: `5 packs  =  ₱1,150
1 pack   =  ₱1,150 / 5  =  ₱230
8 packs  =  ₱230 x 8    =  ₱1,840`,
    diagramCaption: 'Unit rate (price for 1) keeps direct proportion simple and fast.',
    steps: [
      {
        label: 'Divide to get 1 pack',
        detail: '1,150 / 5 = 230 (check: 200 x 5 = 1,000 and 30 x 5 = 150, total 1,150). So 1 pack costs ₱230.',
      },
      {
        label: 'Multiply by 8 packs',
        detail: '230 x 8 = (200 x 8) + (30 x 8) = 1,600 + 240 = ₱1,840.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '₱1,610 is the cost of 7 packs (230 x 7), not 8.',
      },
      {
        choiceIndex: 1,
        reason: '₱1,720 comes from a multiplication slip when adding 1,600 + 240.',
      },
      {
        choiceIndex: 3,
        reason: '₱1,920 is 240 x 8, using ₱240 per pack instead of ₱230.',
      },
    ],
    memoryRule: 'More = more (direct proportion): find 1 unit first, then multiply.',
  },
  {
    id: 'num-20',
    subject: 'numerical',
    level: 'both',
    topic: 'Inverse Proportion (More Workers = Less Time)',
    relatedLessonId: '5.3',
    prompt: 'Four clerks can encode a stack of forms in 12 hours. Working at the same speed, how long will it take 6 clerks to finish the same stack?',
    choices: ['6 hours', '8 hours', '10 hours', '18 hours'],
    correctIndex: 1,
    explanationTitle: 'Total Work Stays Fixed When You Add Helpers',
    plainIntro:
      'More clerks means LESS time, not more. That\'s inverse proportion. Multiply the first group together to get total clerk-hours, then divide by the new number of clerks.',
    visualDiagram: `Total work = 4 clerks x 12 hours = 48 clerk-hours
New time   = 48 clerk-hours / 6 clerks = 8 hours`,
    diagramCaption: 'Never cross-multiply worker/time problems straight across.',
    steps: [
      {
        label: 'Find the total work',
        detail: '4 clerks x 12 hours = 48 clerk-hours of total encoding work.',
      },
      {
        label: 'Divide by the new team size',
        detail: '48 / 6 clerks = 8 hours. Sanity check: 6 is more than 4, so the time must be less than 12 hours.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '6 hours would require 8 clerks (48 / 8 = 6), not 6 clerks.',
      },
      {
        choiceIndex: 2,
        reason: '10 hours is a guess made by subtracting 2 hours instead of dividing 48 by 6.',
      },
      {
        choiceIndex: 3,
        reason: '18 hours treats it like a direct proportion (6/4 x 12), which makes more helpers slower.',
      },
    ],
    memoryRule: 'More helpers = less time: multiply first pair (workers x time), then divide by the new count.',
  },
  {
    id: 'num-21',
    subject: 'numerical',
    level: 'both',
    topic: 'Alternating Number Sequences',
    relatedLessonId: '6.2',
    prompt: 'What number comes next in the sequence: 4, 20, 7, 17, 10, 14, ___ ?',
    choices: ['11', '12', '13', '16'],
    correctIndex: 2,
    explanationTitle: 'Split Jumping Numbers Into Two Separate Tracks',
    plainIntro:
      'When a sequence bounces up and down (small, big, small, big), you\'re almost always looking at two patterns braided together. Read every other number separately.',
    visualDiagram: `Odd spots:   4  -->  7  -->  10  -->  13   (+3 each time)
Even spots:    20 --> 17 --> 14            (-3 each time)`,
    diagramCaption: 'Skip every other number to untangle alternating sequences.',
    steps: [
      {
        label: 'Check which track the blank belongs to',
        detail: 'The blank is the 7th number (an odd position), so it follows 4, 7, 10.',
      },
      {
        label: 'Continue the odd-position pattern',
        detail: '4 + 3 = 7, 7 + 3 = 10, so 10 + 3 = 13.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '11 continues the decreasing even track (14 - 3 = 11), which would be the 8th number, not the 7th.',
      },
      {
        choiceIndex: 1,
        reason: '12 only adds 2 to 10 instead of 3.',
      },
      {
        choiceIndex: 3,
        reason: '16 adds 6 instead of following the +3 jump on the odd track.',
      },
    ],
    memoryRule: 'Numbers bouncing up and down? Split into two lanes: 1st-3rd-5th and 2nd-4th-6th.',
  },
  {
    id: 'num-22',
    subject: 'numerical',
    level: 'both',
    topic: 'Squares & Growing Jump Patterns',
    relatedLessonId: '6.3',
    prompt: 'What number comes next in the sequence: 2, 5, 10, 17, 26, ___ ?',
    choices: ['34', '35', '36', '37'],
    correctIndex: 3,
    explanationTitle: 'Write the Gap Underneath Every Pair',
    plainIntro:
      'Whenever the jumps aren\'t equal, write the difference between neighbors right below the line. Here, the gaps themselves go up by 2 each time (3, 5, 7, 9...).',
    visualDiagram: `Numbers:  2    5   10   17   26   37
Gaps:       +3   +5   +7   +9  +11`,
    diagramCaption: 'Bonus check: these are also squares plus 1 (1²+1, 2²+1, 3²+1, ..., 6²+1 = 37).',
    steps: [
      {
        label: 'Subtract each neighbor pair',
        detail: '5-2 = 3, 10-5 = 5, 17-10 = 7, 26-17 = 9.',
      },
      {
        label: 'Predict the next gap and add it',
        detail: 'The gaps are consecutive odd numbers, so the next gap is +11. Add 26 + 11 = 37.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '34 adds only +8 instead of +11.',
      },
      {
        choiceIndex: 1,
        reason: '35 repeats the previous +9 gap instead of increasing to +11.',
      },
      {
        choiceIndex: 2,
        reason: '36 is 6², forgetting the +1 (or adding +10 instead of +11).',
      },
    ],
    memoryRule: 'Can\'t spot the rule? Write the gaps underneath; the gaps often reveal the pattern.',
  },
  {
    id: 'num-23',
    subject: 'numerical',
    level: 'both',
    topic: 'Translating Sentences to Math',
    relatedLessonId: '7.1',
    prompt: 'Seven less than twice a number is 25. What is the number?',
    choices: ['9', '12', '16', '18'],
    correctIndex: 2,
    explanationTitle: 'Watch the Flip Word: "Less Than" Goes at the Back',
    plainIntro:
      'The phrase "7 less than something" means you START with that something and take 7 away from it. Don\'t write 7 - 2x; write 2x - 7.',
    visualDiagram: `"Seven less than twice a number is 25"
        \\__ - 7   \\___ 2x ___/   = 25

Equation:  2x - 7 = 25
Add 7:     2x     = 32
Divide 2:   x     = 16`,
    diagramCaption: '"Less than" flips the order: write the second thing first, then subtract.',
    steps: [
      {
        label: 'Translate carefully',
        detail: 'Twice a number is 2x. Seven less than that is 2x - 7. "Is 25" means = 25.',
      },
      {
        label: 'Solve backwards',
        detail: 'Add 7 to both sides: 2x = 32. Divide by 2: x = 16. Check: 2(16) - 7 = 32 - 7 = 25.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '9 comes from subtracting 7 from 25 (18 / 2 = 9) instead of adding 7 to undo "- 7".',
      },
      {
        choiceIndex: 1,
        reason: 'Check 12: 2(12) - 7 = 17, not 25.',
      },
      {
        choiceIndex: 3,
        reason: 'Check 18: 2(18) - 7 = 29, which is too high.',
      },
    ],
    memoryRule: '"A less than B" always translates to B - A (put B first).',
  },
  {
    id: 'num-24',
    subject: 'numerical',
    level: 'both',
    topic: 'Simple Interest (I = P x R x T)',
    relatedLessonId: '7.3',
    prompt: 'Ramon borrows ₱10,000 at 6% simple interest per year for 2 years. How much INTEREST will he pay in total?',
    choices: ['₱600', '₱1,200', '₱1,800', '₱11,200'],
    correctIndex: 1,
    explanationTitle: 'Interest Only vs. Total Amount Repaid',
    plainIntro:
      'Simple interest grows the same peso amount every year. Find 1 year of interest first, then multiply by the number of years. Watch the last word of the question: it asks for INTEREST only, not principal plus interest.',
    visualDiagram: `Principal (P) = ₱10,000
Rate (R)      = 6% per year  ->  ₱600 per year
Time (T)      = 2 years      ->  ₱600 x 2 = ₱1,200 interest`,
    diagramCaption: 'Always check whether the prompt asks for INTEREST or TOTAL amount.',
    steps: [
      {
        label: 'Find 1 year of interest',
        detail: '1% of ₱10,000 is ₱100. So 6% of ₱10,000 is 6 x ₱100 = ₱600 per year.',
      },
      {
        label: 'Multiply by 2 years',
        detail: '₱600 x 2 = ₱1,200 total interest.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '₱600 is only 1 year of interest. Forgot to multiply by 2 years.',
      },
      {
        choiceIndex: 2,
        reason: '₱1,800 would be 3 years of interest (600 x 3), not 2 years.',
      },
      {
        choiceIndex: 3,
        reason: '₱11,200 is principal PLUS interest (the total repaid), not just the interest asked for.',
      },
    ],
    memoryRule: 'Simple interest = P x R x T. Read carefully if they want interest only or total repaid.',
  },
  {
    id: 'num-25',
    subject: 'numerical',
    level: 'both',
    topic: 'Speed, Distance & Time',
    relatedLessonId: '7.5',
    prompt: 'A provincial bus travels at a steady speed of 60 km/h for 2 hours and 30 minutes. How far does it travel?',
    choices: ['120 km', '138 km', '150 km', '180 km'],
    correctIndex: 2,
    explanationTitle: 'Convert Minutes Into Fractions of an Hour First',
    plainIntro:
      'Distance = Speed x Time. The classic trap is writing 2 hours 30 minutes as 2.3 hours. Thirty minutes is HALF an hour, so write 2.5 hours.',
    visualDiagram: `Distance = Speed x Time
         = 60 km/h x 2.5 hours
         = (60 x 2) + (60 x 0.5)
         = 120 + 30 = 150 km`,
    diagramCaption: '30 minutes = 0.5 hour (never 0.3 hour).',
    steps: [
      {
        label: 'Convert 2 hours 30 minutes cleanly',
        detail: '30 minutes / 60 minutes = 0.5 hour. So total time is 2.5 hours.',
      },
      {
        label: 'Multiply by speed in pieces',
        detail: 'In 2 hours: 60 x 2 = 120 km. In the extra half-hour: 60 / 2 = 30 km. Total = 150 km.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '120 km covers only the first 2 hours and leaves out the extra 30 minutes.',
      },
      {
        choiceIndex: 1,
        reason: '138 km comes from the decimal trap 60 x 2.3 instead of 60 x 2.5.',
      },
      {
        choiceIndex: 3,
        reason: '180 km would take 3 full hours at 60 km/h.',
      },
    ],
    memoryRule: '30 min = 0.5 hr, 15 min = 0.25 hr, 45 min = 0.75 hr. Then multiply by speed.',
  },
  {
    id: 'num-26',
    subject: 'numerical',
    level: 'both',
    topic: 'Age Problems (Present & Future)',
    relatedLessonId: '7.6',
    prompt: 'Ana is currently 3 times as old as Ben. In 6 years, Ana will be twice as old as Ben. How old is Ben RIGHT NOW?',
    choices: ['4 years old', '6 years old', '8 years old', '12 years old'],
    correctIndex: 1,
    explanationTitle: 'Use a Small Now / +6 Years Table',
    plainIntro:
      'Put both ages into a two-column table so you never forget to add 6 years to BOTH people. You can also test each answer choice directly in the table.',
    visualDiagram: `         NOW     IN 6 YEARS
Ben       b        b + 6
Ana      3b       3b + 6

Rule in 6 years:  3b + 6 = 2(b + 6)
                  3b + 6 = 2b + 12
                       b = 6`,
    diagramCaption: 'Always add the future years to BOTH people, not just one.',
    steps: [
      {
        label: 'Set up the table',
        detail: 'Let Ben\'s age now be b, so Ana is 3b. In 6 years, Ben is b + 6 and Ana is 3b + 6.',
      },
      {
        label: 'Solve and verify backwards',
        detail: '3b + 6 = 2(b + 6) gives b = 6. Check: Now Ben is 6, Ana is 18 (3 x 6). In 6 years Ben is 12, Ana is 24 (2 x 12). Matches.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'If Ben is 4, Ana is 12. In 6 years they are 10 and 18 (not double).',
      },
      {
        choiceIndex: 2,
        reason: 'If Ben is 8, Ana is 24. In 6 years they are 14 and 30 (not double).',
      },
      {
        choiceIndex: 3,
        reason: '12 is Ben\'s age IN 6 YEARS, not his age right now.',
      },
    ],
    memoryRule: 'Build a Now / Future table and test your final numbers inside the story.',
  },
];
