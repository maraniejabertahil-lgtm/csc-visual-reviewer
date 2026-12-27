import { Question } from '../types';

export const QUESTIONS_PART_1: Question[] = [
  // ===================== NUMERICAL ABILITY (6) =====================
  {
    id: 'num-1',
    subject: 'numerical',
    level: 'both',
    topic: 'Percentages & Discounts',
    relatedLessonId: '4.1',
    prompt: 'A jacket priced at ₱800 is offered at a 15% discount. What is the sale price of the jacket?',
    choices: ['₱640', '₱680', '₱720', '₱760'],
    correctIndex: 1,
    explanationTitle: 'Finding the Sale Price Without a Calculator',
    plainIntro:
      'Think of this like real shopping. The jacket normally costs ₱800, and the store agrees to REMOVE 15% of that price. Since you do not have a calculator during the Civil Service Exam, do not try to multiply 800 × 0.15 the hard way. Break 15% into two super easy pieces you can do in your head: 10% + 5%.',
    visualDiagram: `Original Price = ₱800  (100% — the full price tag)

┌────────────────────────────────────────────────┐
│                 ₱800 (100%)                    │
└────────────────────────────────────────────────┘
Cut off 15% discount:
  • 10% of 800 (move dot 1 left) =  ₱80
  •  5% of 800 (half of 10%)     =  ₱40
  • Total removed (10% + 5%)     = ₱120

What you ACTUALLY pay at the counter:
  ₱800  −  ₱120  =  ₱680`,
    diagramCaption: 'Never multiply straight by 15% — build it from 10% + 5%.',
    steps: [
      {
        label: 'Step 1: Find 10% of ₱800',
        detail:
          'Imagine a decimal dot at the end of 800 (800.0). To take 10% of ANY number, simply move that dot one step to the left. 800.0 becomes 80.0. So 10% of ₱800 is ₱80.',
      },
      {
        label: 'Step 2: Find 5% of ₱800',
        detail:
          'Since 5 is exactly half of 10, just cut your 10% answer in half. Half of ₱80 is ₱40. So 5% of ₱800 is ₱40.',
      },
      {
        label: 'Step 3: Add the two pieces to get 15%',
        detail:
          '10% + 5% = 15%. So add ₱80 + ₱40 = ₱120. IMPORTANT: ₱120 is only the DISCOUNT (the amount removed), NOT the final price you pay.',
      },
      {
        label: 'Step 4: Subtract the discount from the original price',
        detail:
          'Take the full ₱800 price tag and subtract the ₱120 discount: ₱800 − ₱120 = ₱680. Check backwards: 680 + 120 = 800. Correct!',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '₱640 removes ₱160, which is a 20% discount (two 10%s), not 15%.',
      },
      {
        choiceIndex: 2,
        reason: '₱720 removes only ₱80, which is a 10% discount. Whoever picked this forgot to subtract the extra 5% (₱40).',
      },
      {
        choiceIndex: 3,
        reason: '₱760 removes only ₱40, which is a 5% discount. Whoever picked this forgot to subtract the 10% (₱80).',
      },
    ],
    memoryRule: 'Build 15% from 10% (dot left 1) + 5% (half of 10%), then SUBTRACT from the original price.',
  },

  {
    id: 'num-2',
    subject: 'numerical',
    level: 'both',
    topic: 'Work Rate (Working Together)',
    relatedLessonId: '7.4',
    prompt: 'Ana can finish typing a report in 4 hours working alone. Ben can finish the same report in 6 hours working alone. If they work together at the same rates, how long will it take them to finish the report?',
    choices: ['2 hours', '2 hours and 24 minutes', '3 hours', '5 hours'],
    correctIndex: 1,
    explanationTitle: 'Solving Work Problems With Zero Fractions',
    plainIntro:
      'Most people panic when a teacher writes 1/4 + 1/6 = 1/x. Forget that! Imagine the report is made of real printed pages. Because we can pick any easy number of pages that BOTH 4 and 6 divide into cleanly without remainders, let’s pick 12 pages. Now the problem becomes simple everyday counting.',
    visualDiagram: `Pretend the whole report = 12 easy pages

Hour 1: Ana types 3 pages  +  Ben types 2 pages  =  5 pages done
Hour 2: Ana types 3 pages  +  Ben types 2 pages  = 10 pages done
Leftover: 12 − 10 = 2 pages still left!

Together they type 5 pages every 60 minutes.
  60 mins ÷ 5 pages = 12 minutes per page!
  So 2 leftover pages × 12 minutes = 24 minutes!

TOTAL TIME = 2 hours and 24 minutes`,
    diagramCaption: 'Watch how 2 leftover pages turn into 24 exact minutes — no weird decimals needed!',
    steps: [
      {
        label: 'Step 1: Pick an easy total job size',
        detail:
          'We need a number that divides cleanly by 4 AND by 6. List multiples of 6: 6 (4 doesn’t divide cleanly), 12 (4 × 3 = 12 — YES!). So let’s pretend the report is 12 pages long.',
      },
      {
        label: 'Step 2: Find each person’s speed in 1 hour',
        detail:
          'Ana finishes 12 pages in 4 hours, so in 1 hour she does 12 ÷ 4 = 3 pages. Ben finishes 12 pages in 6 hours, so in 1 hour he does 12 ÷ 6 = 2 pages.',
      },
      {
        label: 'Step 3: Combine their speeds together',
        detail:
          'When both work side by side, in 1 single hour they finish 3 pages (Ana) + 2 pages (Ben) = 5 pages per hour.',
      },
      {
        label: 'Step 4: Find total hours and convert the leftover into minutes',
        detail:
          'Total job (12 pages) ÷ combined speed (5 pages/hr) = 2 full hours (10 pages done) with 2 pages left over (2/5 of an hour). Since 1 hour is 60 minutes, 1/5 of an hour is 60 ÷ 5 = 12 minutes. Two fifths = 12 × 2 = 24 minutes. Final answer: 2 hours and 24 minutes.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '2 hours would require them to type 6 pages per hour (like having TWO Anas). Ben is slower than Ana, so together they take slightly longer than 2 hours.',
      },
      {
        choiceIndex: 2,
        reason: '3 hours would happen only if both workers were as slow as Ben (2 + 2 = 4 pages/hr). Ana is faster, so they finish well before 3 hours.',
      },
      {
        choiceIndex: 3,
        reason: 'Classic exam trap! 5 hours is just the average of 4 and 6. Working together MUST always be faster than the fastest person alone (4 hours).',
      },
    ],
    memoryRule: 'Pick an easy total job (pages/pizzas), add their 1-hour speeds, and remember 0.4 hr (2/5) = 24 mins.',
  },

  {
    id: 'num-3',
    subject: 'numerical',
    level: 'both',
    topic: 'Successive Discounts',
    relatedLessonId: '4.1',
    prompt: 'A backpack originally costs ₱1,000. It is marked down by 20%, and at checkout an additional 10% discount is applied to the discounted price. How much does the buyer pay?',
    choices: ['₱700', '₱720', '₱750', '₱800'],
    correctIndex: 1,
    explanationTitle: 'Why Two Discounts NEVER Simply Add Together',
    plainIntro:
      'This is one of the most famous traps in the Civil Service Exam. Your brain wants to say: “20% + 10% = 30% off, so ₱1,000 minus ₱300 = ₱700.” WRONG! The second discount (10%) does NOT apply to ₱1,000 anymore — it only applies to the SMALLER price left after the first discount.',
    visualDiagram: `Start: ₱1,000
   │
   ▼  First discount: 20% off ₱1,000 (= ₱200 off)
New tag: ₱800
   │
   ▼  Second discount: 10% off ₱800 (= ₱80 off — NOT ₱100!)
Final price paid: ₱720`,
    diagramCaption: 'Always treat two discounts in a row as TWO separate checkout steps.',
    steps: [
      {
        label: 'Step 1: Apply the FIRST discount (20% of ₱1,000)',
        detail:
          'Find 10% of ₱1,000 by moving the dot one step left: ₱100. Since 20% is two 10%s, double it: ₱100 × 2 = ₱200 off. Subtract from ₱1,000: ₱1,000 − ₱200 = ₱800.',
      },
      {
        label: 'Step 2: Forget ₱1,000 — start fresh with ₱800',
        detail:
          'The problem says the extra 10% applies to the “discounted price.” The discounted price right now is ₱800, not ₱1,000.',
      },
      {
        label: 'Step 3: Apply the SECOND discount (10% of ₱800)',
        detail:
          'Move the decimal dot of 800 one step left: ₱80 off.',
      },
      {
        label: 'Step 4: Subtract to find the final price',
        detail:
          '₱800 − ₱80 = ₱720. Notice the buyer really got ₱280 off total (28% total discount, NOT 30%!).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '₱700 is the #1 trap! It wrongly adds 20% + 10% = 30% off ₱1,000.',
      },
      {
        choiceIndex: 2,
        reason: '₱750 takes 25% off ₱1,000 (₱250 off), which does not match either discount step.',
      },
      {
        choiceIndex: 3,
        reason: '₱800 stops after the first 20% discount and completely forgets to take off the extra 10%.',
      },
    ],
    memoryRule: 'Two discounts in a row = two separate steps (always recalculate on the NEW lower price).',
  },

  {
    id: 'num-4',
    subject: 'numerical',
    level: 'both',
    topic: 'Percent Increase',
    relatedLessonId: '4.4',
    prompt: 'The price of a sack of corn rose from ₱200 last month to ₱250 this month. What is the percent increase in price?',
    choices: ['15%', '20%', '25%', '50%'],
    correctIndex: 2,
    explanationTitle: 'The Old Price Rule for Percent Increase',
    plainIntro:
      'Whenever a question asks for “percent increase” or “percent decrease,” you only need to know two simple numbers: (1) how much did the price CHANGE, and (2) what was the OLD (starting) price. People get this wrong only when they accidentally divide by the NEW price instead of the OLD price.',
    visualDiagram: `OLD (starting) price  =  ₱200  ◄── ALWAYS divide by this!
NEW price             =  ₱250
Change (jump up)      =  ₱250 − ₱200 = ₱50

Compare the jump (₱50) to the OLD price (₱200):
  ₱50  ÷  ₱200  =  1/4  =  0.25  =  25% increase`,
    diagramCaption: 'Formula in plain words: (How much it changed) ÷ (Where it STARTED).',
    steps: [
      {
        label: 'Step 1: Find how many pesos it jumped',
        detail:
          'Subtract the smaller starting price from the new price: ₱250 − ₱200 = ₱50 increase.',
      },
      {
        label: 'Step 2: Pick the correct bottom number (the OLD price)',
        detail:
          'Read carefully: it rose FROM ₱200 TO ₱250. So ₱200 is where the price STARTED (the old price). Always put the starting price at the bottom of your fraction.',
      },
      {
        label: 'Step 3: Simplify the fraction without a calculator',
        detail:
          '50 / 200. Cross out one zero on top and bottom: 5 / 20. Both divide by 5: 1 / 4.',
      },
      {
        label: 'Step 4: Turn 1/4 into a percent',
        detail:
          'Think of money: one quarter of ₱100 is 25. So 1/4 = 25%. The price increased by 25%.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '15% of ₱200 is only ₱30 (which would give ₱230, not ₱250).',
      },
      {
        choiceIndex: 1,
        reason: 'Classic trap! 20% comes from wrongly dividing ₱50 by the NEW price (₱250) instead of the OLD price (₱200).',
      },
      {
        choiceIndex: 3,
        reason: 'This confuses the peso increase (₱50) with the percent (50%). A 50% jump from ₱200 would add ₱100, reaching ₱300.',
      },
    ],
    memoryRule: 'Percent change = (Difference) ÷ (OLD starting price). Never divide by the new price!',
  },

  {
    id: 'num-5',
    subject: 'numerical',
    level: 'both',
    topic: 'Ratios & Sharing Fairly',
    relatedLessonId: '5.1',
    prompt: 'In a training room of 40 participants, the ratio of male to female participants is 3:5. How many female participants are in the room?',
    choices: ['15', '20', '25', '30'],
    correctIndex: 2,
    explanationTitle: 'Turning a Ratio Into Equal Groups',
    plainIntro:
      'A ratio like 3:5 simply tells you how many equal-sized groups (or “bundles”) to slice the total into. For every 3 men, there are 5 women — so together, one complete round uses 3 + 5 = 8 people. Just figure out how many people belong in ONE single share.',
    visualDiagram: `Total = 40 participants
Male (3 parts)  :  [ 5 ] [ 5 ] [ 5 ]        = 15 men
Female (5 parts):  [ 5 ] [ 5 ] [ 5 ] [ 5 ] [ 5 ] = 25 women

Check total parts: 3 + 5 = 8 boxes
Each box holds:    40 ÷ 8 = 5 people
Check total:       15 + 25 = 40 people!`,
    diagramCaption: 'Every single box inside a ratio holds the EXACT same number of people.',
    steps: [
      {
        label: 'Step 1: Add the ratio numbers to get total parts',
        detail:
          'Male = 3 parts. Female = 5 parts. Total parts = 3 + 5 = 8 equal boxes.',
      },
      {
        label: 'Step 2: Find the value of ONE box',
        detail:
          'Divide the total participants (40) by the total boxes (8): 40 ÷ 8 = 5 people inside every single box.',
      },
      {
        label: 'Step 3: Check WHICH group the question asks for',
        detail:
          'The wording says “male to female is 3:5” — order matters! First number (3) = male. Second number (5) = female. The question asks for FEMALE, which is 5 boxes.',
      },
      {
        label: 'Step 4: Multiply and double-check',
        detail:
          'Female = 5 boxes × 5 people = 25 women. Male = 3 × 5 = 15 men. Check: 25 + 15 = 40 total. Exact match!',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '15 is the number of MALE participants (3 × 5). Always re-read whether the question asks for male or female!',
      },
      {
        choiceIndex: 1,
        reason: '20 splits the room evenly in half (1:1 ratio), ignoring the given 3:5 ratio.',
      },
      {
        choiceIndex: 3,
        reason: '30 would make male = 10, which gives a 1:3 ratio instead of 3:5.',
      },
    ],
    memoryRule: 'Total ÷ (sum of ratio numbers) = value of 1 part. Then multiply by the group asked.',
  },

  {
    id: 'num-6',
    subject: 'numerical',
    level: 'both',
    topic: 'Number Series & Patterns',
    relatedLessonId: '6.1',
    prompt: 'What number comes next in the sequence?   5,  9,  17,  33,  ___',
    choices: ['49', '65', '66', '70'],
    correctIndex: 1,
    explanationTitle: 'Look at the JUMPS Between Numbers First',
    plainIntro:
      'When you see a number pattern that grows faster and faster, immediately write down the JUMP (difference) between each pair of neighbors. Nine times out of ten, the hidden rule reveals itself right underneath the numbers.',
    visualDiagram: `Sequence:    5       9      17      33     [65]
              ╲     ╱ ╲     ╱ ╲     ╱ ╲     ╱
Jumps:          +4      +8     +16     +32
                 └──×2──┘ └──×2──┘ └──×2──┘`,
    diagramCaption: 'Each jump DOUBLES the jump before it: 4 → 8 → 16 → 32.',
    steps: [
      {
        label: 'Step 1: Subtract each number from the next one',
        detail:
          '9 − 5 = +4. Next: 17 − 9 = +8. Next: 33 − 17 = +16.',
      },
      {
        label: 'Step 2: Spot the pattern inside the jumps',
        detail:
          'Look at +4, +8, +16. Each jump is DOUBLE (×2) the previous jump: 4 × 2 = 8, and 8 × 2 = 16.',
      },
      {
        label: 'Step 3: Predict the next jump',
        detail:
          'Double 16: 16 × 2 = +32.',
      },
      {
        label: 'Step 4: Add that jump to the last number',
        detail:
          '33 + 32 = 65. (Bonus alternate pattern that gives the exact same answer: “double and subtract 1” → 33 × 2 − 1 = 65!)',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '49 adds +16 a second time instead of doubling the jump to +32.',
      },
      {
        choiceIndex: 2,
        reason: '66 simply doubles 33 (33 × 2 = 66), forgetting the pattern is ×2 − 1 (or jumping by +32, not +33).',
      },
      {
        choiceIndex: 3,
        reason: '70 adds +37, which does not fit the doubling jump rule.',
      },
    ],
    memoryRule: 'Stuck on a number series? Write the jump (+ or −) underneath every pair first.',
  },

  // ===================== VERBAL — ENGLISH (6) =====================
  {
    id: 'eng-1',
    subject: 'english',
    level: 'both',
    topic: 'Subject–Verb Agreement (Neighbor Rule)',
    relatedLessonId: '10.3',
    prompt: 'Neither the supervisors nor the clerk ___ notified about the sudden change in schedule yesterday.',
    choices: ['were', 'was', 'are', 'have been'],
    correctIndex: 1,
    explanationTitle: 'Match Only the Subject Closest to the Blank',
    plainIntro:
      'Sentence traps with “neither… nor” are designed to fool your ear. Notice how “supervisors” (plural) sits earlier in the sentence — if you read fast, your brain yells “WERE!” Ignore that trick! With “neither… nor,” the verb copies ONLY its closest neighbor right before the blank.',
    visualDiagram: `Neither [the supervisors] nor  THE CLERK  ___ notified yesterday.
          (COVER THIS UP!)      (1 person!)
                                     │
                                     ▼
                         1 person + past tense = WAS`,
    diagramCaption: 'Physically cover everything before “nor” — only the closest noun decides the verb.',
    steps: [
      {
        label: 'Step 1: Spot the clue word “yesterday”',
        detail:
          '“Yesterday” tells us the action already happened in the PAST. Immediately cross out present-tense choices like “are” and “have been.”',
      },
      {
        label: 'Step 2: Apply the Neighbor Rule for “neither… nor”',
        detail:
          'Cover up “Neither the supervisors nor.” Look only at what sits right next to the blank: “the clerk.”',
      },
      {
        label: 'Step 3: Count the neighbor',
        detail:
          '“The clerk” is singular (only ONE person). Singular + past tense = “was.”',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '“were” matches “the supervisors” (plural), which is too far from the blank and ignored by the Neighbor Rule.',
      },
      {
        choiceIndex: 2,
        reason: '“are” is BOTH plural (wrong for “clerk”) and present tense (wrong for “yesterday”).',
      },
      {
        choiceIndex: 3,
        reason: '“have been” is plural and does not match the finished past-time word “yesterday.”',
      },
    ],
    memoryRule: 'With either… or and neither… nor, the verb ALWAYS matches its closest neighbor.',
  },

  {
    id: 'eng-2',
    subject: 'english',
    level: 'both',
    topic: 'Tricky Singular Words',
    relatedLessonId: '10.4',
    prompt: 'Each of the applicants ___ required to submit two valid IDs before entering the testing room.',
    choices: ['is', 'are', 'were', 'have been'],
    correctIndex: 0,
    explanationTitle: '“Each” Means ONE Person at a Time',
    plainIntro:
      'Look at the plural word “applicants” sitting right next to the blank. That word is a decoy! Notice it sits inside “of the applicants” — just extra detail explaining the group. The TRUE subject doing the action is the very first word: EACH.',
    visualDiagram: `EACH   [of the applicants]   ___   required to submit two IDs.
  ▲      (extra detail —
  │       cross it out!)
Means: EVERY SINGLE ONE (1!)  ──►  IS`,
    diagramCaption: 'Cross out “of the ___” phrases to expose the real subject hiding in front.',
    steps: [
      {
        label: 'Step 1: Cross out the “of the ___” phrase',
        detail:
          'Remove “of the applicants” mentally. What is left? “Each ___ required to submit two valid IDs.”',
      },
      {
        label: 'Step 2: Understand what “each” means',
        detail:
          'In plain English, “each” means “each ONE person individually.” That is always SINGULAR (1 person).',
      },
      {
        label: 'Step 3: Pick the singular verb matching a current rule',
        detail:
          'This sentence states a general rule happening now, so we need singular present tense: “is.”',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: '“are” is plural — it gets tricked by the nearby decoy word “applicants.”',
      },
      {
        choiceIndex: 2,
        reason: '“were” is plural (and past tense). “Each” always stays singular.',
      },
      {
        choiceIndex: 3,
        reason: '“have been” is plural. You would say “Each HAS been,” never “Each HAVE been.”',
      },
    ],
    memoryRule: 'Each, every, everyone, everybody, someone, nobody = ALWAYS singular!',
  },

  {
    id: 'eng-3',
    subject: 'english',
    level: 'both',
    topic: 'Confused Words (Affect vs. Effect)',
    relatedLessonId: '11.4',
    prompt: 'The heavy morning rain had a serious ___ on commuter travel across the city.',
    choices: ['affect', 'effect', 'effective', 'affected'],
    correctIndex: 1,
    explanationTitle: 'Action vs. Result: The Easiest Test',
    plainIntro:
      'People mix up “affect” and “effect” constantly because they sound almost identical. Forget complex grammar labels and remember one simple question: is the blank an ACTION word (doing something), or is it a RESULT word (a thing you can have)?',
    visualDiagram: `A  =  AFFECT  =  ACTION (verb: to change something)
      Example: Rain will AFFECT traffic.

E  =  EFFECT  =  END RESULT (noun: a thing you can point to)
      Example: Rain had a serious EFFECT on traffic.
                              ▲
             (“a” + describing word “serious” = needs a NOUN!)`,
    diagramCaption: 'Spot “a / an / the” before the blank — that almost always points to a noun (EFFECT).',
    steps: [
      {
        label: 'Step 1: Look at the words right before the blank',
        detail:
          'Read: “had a serious ___.” Anytime you see “a,” “an,” or “the” followed by a describing word like “serious,” the blank MUST be a thing/noun.',
      },
      {
        label: 'Step 2: Swap in a simpler everyday word to test',
        detail:
          'Try putting “RESULT” in the blank: “had a serious RESULT on commuter travel.” That sounds 100% natural!',
      },
      {
        label: 'Step 3: Match “result” to EFFECT',
        detail:
          'EFFECT starts with E — just like END result. AFFECT starts with A — just like ACTION. So “effect” is the right answer.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '“affect” is normally a verb (action). You cannot say “had a serious change-action” in standard noun form here.',
      },
      {
        choiceIndex: 2,
        reason: '“effective” is an adjective (describing word), like “effective plan.” Putting two describing words with no noun breaks the sentence.',
      },
      {
        choiceIndex: 3,
        reason: '“affected” is a past-tense verb/adjective, not the noun meaning “end result.”',
      },
    ],
    memoryRule: 'A = Affect (Action/verb). E = Effect (End result/noun).',
  },

  {
    id: 'eng-4',
    subject: 'english',
    level: 'both',
    topic: 'Subject–Verb Agreement (Extra Phrases)',
    relatedLessonId: '10.2',
    prompt: 'The regional director, along with her three assistants, ___ attending the budget briefing tomorrow.',
    choices: ['is', 'are', 'were', 'have been'],
    correctIndex: 0,
    explanationTitle: 'Ignore Crowd Words Stuck Between Commas',
    plainIntro:
      'Think of phrases like “along with her three assistants” as polite side-notes wrapped inside commas. Even though four people are in the room, grammar does NOT count people trapped inside “along with,” “together with,” or “as well as.” Look ONLY at the single boss standing in front of the comma.',
    visualDiagram: `THE REGIONAL DIRECTOR,  [along with her three assistants,]  ___  attending tomorrow.
       (1 person!)           (side-note — ignore!)
           │
           ▼
   1 person + future plan (“tomorrow”) = IS`,
    diagramCaption: 'Only the word “AND” adds subjects together — “along with” does NOT.',
    steps: [
      {
        label: 'Step 1: Delete everything between the two commas',
        detail:
          'Cross out “along with her three assistants.” Now read what remains: “The regional director ___ attending the budget briefing tomorrow.”',
      },
      {
        label: 'Step 2: Count the true subject',
        detail:
          '“The regional director” is just ONE person (singular).',
      },
      {
        label: 'Step 3: Match the time clue “tomorrow”',
        detail:
          '“Tomorrow” points to an upcoming scheduled event, which pairs naturally with “is attending” (singular present continuous used for future plans).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: '“are” wrongly counts the assistants inside the comma phrase. That would only be right if the sentence said “The director AND her three assistants.”',
      },
      {
        choiceIndex: 2,
        reason: '“were” is both plural and past tense — wrong for a single director and “tomorrow.”',
      },
      {
        choiceIndex: 3,
        reason: '“have been” is plural and past/ongoing, which clashes with “tomorrow.”',
      },
    ],
    memoryRule: 'Ignore “along with / together with / as well as” — only “AND” makes a subject plural.',
  },

  {
    id: 'eng-5',
    subject: 'english',
    level: 'both',
    topic: 'Vocabulary (Context Clues)',
    relatedLessonId: '12.1',
    prompt: 'Despite the scarcity of clean drinking water after the typhoon, local volunteers ensured that every evacuated family received enough to drink.',
    choices: ['purity', 'delivery', 'shortage', 'increase'],
    correctIndex: 2,
    explanationTitle: 'Use Opposite Clue Words Like “Despite”',
    plainIntro:
      'You never need to memorize a giant dictionary for the CSC exam. Watch the very first word of the sentence: “DESPITE.” That word signals a SURPRISE or OPPOSITE situation — so the second half of the sentence secretly hands you the exact meaning of the hard word.',
    visualDiagram: `DESPITE  [scarcity of water]  ──►  OPPOSITE  ──►  [every family got ENOUGH]
                                                        │
               If “every family got ENOUGH” is the surprise,
               then the problem BEFORE it was NOT ENOUGH (= SHORTAGE)!`,
    diagramCaption: 'Words like “despite,” “although,” and “however” flip the meaning to the opposite side.',
    steps: [
      {
        label: 'Step 1: Circle the signal word “Despite”',
        detail:
          '“Despite” tells us: “Even though Problem X happened, good result Y still happened.”',
      },
      {
        label: 'Step 2: Read the good result Y',
        detail:
          '“Local volunteers ensured that every evacuated family received ENOUGH to drink.”',
      },
      {
        label: 'Step 3: Flip Y to its opposite to discover X',
        detail:
          'The opposite of having “enough” water is having “not enough” water — a SHORTAGE. Also, in real life, clean water is hard to find right after a typhoon.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '“purity” means cleanliness, which would NOT make getting enough drinking water a surprise.',
      },
      {
        choiceIndex: 1,
        reason: '“delivery” is the act of bringing water, not the problem of lacking water.',
      },
      {
        choiceIndex: 3,
        reason: '“increase” means MORE water — the exact opposite of a post-typhoon water problem.',
      },
    ],
    memoryRule: 'Look for contrast clues (despite, although, but, however) to unlock unfamiliar words.',
  },

  {
    id: 'eng-6',
    subject: 'english',
    level: 'both',
    topic: 'Pronouns (I vs. Me)',
    relatedLessonId: '11.2',
    prompt: 'Between you and ___, this study schedule is much easier to follow every evening.',
    choices: ['I', 'me', 'myself', 'mine'],
    correctIndex: 1,
    explanationTitle: 'The Drop-the-Other-Person Trick',
    plainIntro:
      'Many people say “between you and I” because they think “I” sounds more polite and formal! In correct English grammar, “between you and I” is actually WRONG. Here is a 2-second test that works every time.',
    visualDiagram: `Rule: Prepositions (between, to, for, with, from) take OBJECT pronouns:
      me · him · her · us · them   (NOT I · he · she · we · they!)

Test with “we” vs. “us”:
  Would you say “between WE”?  ──►  NO! Sounds weird.
  Would you say “between US”?  ──►  YES! (and “me” is inside “us”!)`,
    diagramCaption: 'Swap “you and ___” with “us” vs. “we” — the answer jumps right out.',
    steps: [
      {
        label: 'Step 1: Spot the position word “Between”',
        detail:
          '“Between” is a preposition (just like “to,” “for,” “with,” “from”). You can only put a receiving pronoun after it (me, him, her, us, them).',
      },
      {
        label: 'Step 2: Use the “us vs. we” swap test',
        detail:
          'Replace both people (“you and ___”) with one word: “Between US, this schedule is easier” sounds right, while “Between WE” sounds broken. Because “us” is the object form, you must pick the object form “me.”',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Famous hyper-correction trap! “I” is a subject pronoun (used for doing an action, like “I read”). It never belongs after “between.”',
      },
      {
        choiceIndex: 2,
        reason: '“myself” is only used when the person already appeared earlier as the subject (ex: “I hurt myself”).',
      },
      {
        choiceIndex: 3,
        reason: '“mine” shows ownership (ex: “that book is mine”), which makes no sense after “between you and.”',
      },
    ],
    memoryRule: 'Always say “between you and ME” (just like “between US”).',
  },

  // ===================== VERBAL — FILIPINO (6) =====================
  {
    id: 'fil-1',
    subject: 'filipino',
    level: 'both',
    topic: 'Wastong Gamit (Nang vs. Ng)',
    relatedLessonId: '15.1',
    prompt: 'Nag-aral siya ___ mabuti upang makapasa sa pagsusulit.',
    choices: ['ng', 'nang', 'na', 'kung'],
    correctIndex: 1,
    explanationTitle: 'Pagkakaiba ng NANG at NG sa Simpleng Tanong',
    plainIntro:
      'Huwag manghula sa tunog dahil pareho ang bigkas ng “nang” at “ng”! Gamitin ang simpleng tanong test: alamin kung sumasagot ba ang blangko sa tanong na “PAANO?” o “ANO?”.',
    visualDiagram: `Tanungin ang pangungusap:
  “PAANO siya nag-aral?”  ──►  Sagot: “mabuti”  ──►  Gamitin ang NANG!

Paalala:
  NANG (4 titik) = sumasagot sa “paano / gaano / kailan” o pamalit sa “noong / upang”
  NG   (2 titik) = sumasagot sa “ano / nino” at sinusundan ng pangngalan (bagay/tao)`,
    diagramCaption: 'Kapag naglalarawan ng paraan ng kilos (“paano?”), laging NANG ang tama.',
    steps: [
      {
        label: 'Hakbang 1: Tingnan ang salita bago at pagkatapos ng blangko',
        detail:
          'Bago: “nag-aral” (pandiwa / kilos). Pagkatapos: “mabuti” (pang-abay na nagsasabi kung PAANO ginawa ang pag-aaral).',
      },
      {
        label: 'Hakbang 2: Itanong ang “Paano?”',
        detail:
          'Paano siya nag-aral? Mabuti! Kapag sumasagot sa tanong na “paano?”, ang tamang salita sa wikang Filipino ay NANG (hindi ng).',
      },
      {
        label: 'Hakbang 3: Basahin nang buo upang makumpirma',
        detail:
          '“Nag-aral siya nang mabuti upang makapasa sa pagsusulit.” Malinaw at wasto!',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Ginagamit ang “ng” bago ang pangngalan (halimbawa: nag-aral ng matematika, uminom ng tubig) — hindi bago ang salitang “mabuti.”',
      },
      {
        choiceIndex: 2,
        reason: 'Mali ang gamit ng “na” rito dahil hindi nito ipinapakita ang ugnayan ng kilos at paraan.',
      },
      {
        choiceIndex: 3,
        reason: 'Ang “kung” ay nangangahulugang kondisyon (“if”), kaya nasisira ang diwa ng pangungusap.',
      },
    ],
    memoryRule: 'Sumasagot sa “paano?” = NANG. Sumasagot sa “ano/nino?” + bagay = NG.',
  },

  {
    id: 'fil-2',
    subject: 'filipino',
    level: 'both',
    topic: 'Din vs. Rin',
    relatedLessonId: '15.1',
    prompt: 'Sasama ___ ako sa pagpupulong bukas ng umaga.',
    choices: ['din', 'rin', 'daw', 'dito'],
    correctIndex: 1,
    explanationTitle: 'Tingnan ang HULING Titik ng Salita Bago ang Blangko',
    plainIntro:
      'Maraming nalilito at tumitingin sa salitang SUMUSUNOD sa blangko. Maling ugali iyon! Sa tuntunin ng din/rin, daw/raw, at dito/rito, laging ang HULING titik ng salitang NASA UNAHAN ng blangko ang nagpapasya.',
    visualDiagram: `Sasam[ A ]   ___   ako sa pagpupulong.
       ▲
       └── Patinig (vowel: a, e, i, o, u)  ──►  gamitin ang R (RIN!)

Tuntunin:
  Huling titik = a, e, i, o, u, w, y   ──►  RIN / RAW / RITO
  Huling titik = ibang katinig         ──►  DIN / DAW / DITO`,
    diagramCaption: 'Lumingon sa KALIWA (huling titik ng naunang salita), hindi sa kanan!',
    steps: [
      {
        label: 'Hakbang 1: Tukuyin ang salitang nasa unahan ng blangko',
        detail:
          'Ang salita bago ang blangko ay “sasama.”',
      },
      {
        label: 'Hakbang 2: Tingnan ang pinakahuling titik nito',
        detail:
          'Nagtatapos ang “sasama” sa titik na “a” — na isang patinig (vowel).',
      },
      {
        label: 'Hakbang 3: Piliin ang katumbas na titik R',
        detail:
          'Dahil patinig ang hulihan, gamitin ang “rin” (Sasama rin ako). Mas madulas at tama ito sa balarila.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Ginagamit lamang ang “din” kapag nagtatapos sa karaniwang katinig (maliban sa w at y) ang naunang salita, gaya ng “pupunta? hindi — sasakay? hindi — aalis din ako.”',
      },
      {
        choiceIndex: 2,
        reason: 'Ang “daw” ay para sa sabi-sabi o sinabi ng iba, at katinig din dapat ang nasa unahan nito.',
      },
      {
        choiceIndex: 3,
        reason: 'Ang “dito” ay tumutukoy sa lugar, hindi akma sa kahulugan ng pangungusap.',
      },
    ],
    memoryRule: 'Nagtatapos sa patinig (a, e, i, o, u) o w/y → RIN / RAW / RITO.',
  },

  {
    id: 'fil-3',
    subject: 'filipino',
    level: 'both',
    topic: 'May vs. Mayroon',
    relatedLessonId: '15.3',
    prompt: '___ bang naiwan na payong sa mesa kahapon?',
    choices: ['May', 'Mayroon', 'Meron', 'Nang'],
    correctIndex: 1,
    explanationTitle: 'Tingnan ang Salitang KASUNOD Agad ng Blangko',
    plainIntro:
      'Kabaligtaran ito ng din/rin! Sa pagitan ng MAY at MAYROON, tumingin ka naman sa salitang KASUNOD agad ng blangko (sa KANAN).',
    visualDiagram: `___   [ BA ]ng naiwan na payong...
        ▲
        └── Kataga (“ba” — mula sa ba, na, pa, po, din, ka, siya, ako)
            ──►  Gamitin ang MAYROON!

May     + pangngalan / pandiwa / pang-uri  (hal: MAY bagong bag)
Mayroon + kataga / panghalip / nag-iisa    (hal: MAYROON bang...)`,
    diagramCaption: 'Kapag sinundan ng maikling kataga tulad ng “ba, pa, na, po, ka,” laging MAYROON.',
    steps: [
      {
        label: 'Hakbang 1: Tingnan ang salita pagkatapos ng blangko',
        detail:
          'Ang kasunod agad ng blangko ay “bang” (pinagsamang katagang “ba” + “ng”).',
      },
      {
        label: 'Hakbang 2: Ilapat ang tuntunin ng MAYROON',
        detail:
          'Kapag sinusundan ng panghalip (ako, ka, siya, tayo) o maikling kataga (ba, pa, na, po, din), MAYROON ang wastong gamitin.',
      },
      {
        label: 'Hakbang 3: Iwasan ang impormal na baybay',
        detail:
          'Sa pormal na pagsusulit ng CSC, huwag piliin ang “meron” dahil ito ay salitang kolokyal (impormal) lamang.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Hindi maaaring sundan ng “ba/bang” ang “may” — kailangang pangngalan, pandiwa, o pang-uri ang diretsong kasunod ng “may.”',
      },
      {
        choiceIndex: 2,
        reason: 'Ang “meron” ay impormal na bigkas lamang; sa pormal na pagsusulit, MAYROON ang tamang baybay.',
      },
      {
        choiceIndex: 3,
        reason: 'Hindi tugma ang kahulugan at gamit ng “nang” sa tanong na ito.',
      },
    ],
    memoryRule: 'MAY + pangngalan/pandiwa/pang-uri. MAYROON + kataga (ba, pa, na, po) o panghalip.',
  },

  {
    id: 'fil-4',
    subject: 'filipino',
    level: 'both',
    topic: 'Walisin vs. Walisan',
    relatedLessonId: '15.4',
    prompt: 'Paki-___ ang mga tuyong dahon sa harap ng ating opisina.',
    choices: ['walisin', 'walisan', 'punasin', 'punasan'],
    correctIndex: 0,
    explanationTitle: 'Kalat (Walisin) vs. Lugar (Walisan)',
    plainIntro:
      'Napakadaling tandaan ang pagkakaiba ng -in at -an sa mga pandiwang Filipino. Tanungin lang: ang TINUTUKOY ba ng pangungusap ay ang DUMI na tatanggalin, o ang LUGAR na lilinisin?',
    visualDiagram: `WALISIN  =  ang DUMI / BAGAY na tatanggalin  (mga tuyong dahon!)
WALISAN  =  ang LUGAR / SAHIG na lilinisin   (bakuran, sahig, silid)`,
    diagramCaption: 'Dahon = bagay na aalisin → WALISIN. Bakuran = lugar na lilinisin → WALISAN.',
    steps: [
      {
        label: 'Hakbang 1: Hanapin kung ano ang pinapalinis sa pangungusap',
        detail:
          'Ang sabi ay “ang mga tuyong dahon” — iyan ang mismong kalat o bagay na gusto mong alisin.',
      },
      {
        label: 'Hakbang 2: Itugma sa -IN vs. -AN',
        detail:
          'Gamitin ang WALISIN para sa kalat na aalisin (“walisin ang dahon”). Gamitin lamang ang WALISAN kapag ang mismong lugar ang tinutukoy (“walisan ang bakuran”).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Ang “walisan” ay ginagamit kapag LUGAR ang kasunod (hal: walisan ang harap ng opisina — kung walang “mga tuyong dahon”).',
      },
      {
        choiceIndex: 2,
        reason: 'Hindi pinupunasan ang mga tuyong dahon sa lupa; winawalis ito.',
      },
      {
        choiceIndex: 3,
        reason: 'Ang “punasan” ay ginagamit sa malapad na ibabaw tulad ng mesa o salamin, hindi sa tuyong dahon.',
      },
    ],
    memoryRule: 'Walisin = ang dumi/dahon. Walisan = ang sahig/lugar.',
  },

  {
    id: 'fil-5',
    subject: 'filipino',
    level: 'both',
    topic: 'Pinto vs. Pintuan',
    relatedLessonId: '15.4',
    prompt: 'Isinara ni Mario ang ___ dahil malakas ang hangin sa labas.',
    choices: ['pinto', 'pintuan', 'bintanaan', 'bakuran'],
    correctIndex: 0,
    explanationTitle: 'Ang Isinasara (Pinto) vs. Ang Dinaraanan (Pintuan)',
    plainIntro:
      'Maraming nagkakamali dahil akala nila ay iisa lang ang “pinto” at “pintuan.” Isipin mo ito nang malinaw sa iyong isipan: alin ang tabla o panel na nahahawakan at isinasara, at alin ang bakanteng daanan?',
    visualDiagram: `┌─────────────┐
│  ┌───────┐  │
│  │ PINTO │  │ ◄── Ang tabla/panel na binubuksan at ISINASARA!
│  │      •│  │
│  └───────┘  │
└─────────────┘
    PINTUAN      ◄── Ang butas o daanan na nilalakaran ng tao.`,
    diagramCaption: 'Hindi mo maisasara ang bakanteng hangin — ang PINTO ang isinasara.',
    steps: [
      {
        label: 'Hakbang 1: Pansinin ang pandiwang “Isinara”',
        detail:
          'Alin ba ang nahahawakan at naisasara kapag mahangin? Ang mismong tabla o dahon ng pinto.',
      },
      {
        label: 'Hakbang 2: Piliin ang tamang katawagan',
        detail:
          'PINTO = ang mismong isinasara at binubuksan. PINTUAN = ang espasyo o daanang pinapasukan (hal: “Nakatayo siya sa pintuan”).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Ang “pintuan” ay ang daanan o doorway — hindi ito ang mismong bagay na isinasara.',
      },
      {
        choiceIndex: 2,
        reason: 'Hindi angkop ang salitang “bintanaan” sa karaniwang paggamit; “bintana” ang tamang salita.',
      },
      {
        choiceIndex: 3,
        reason: 'Ang “bakuran” ay ang maluwag na lupa sa paligid ng bahay, hindi isinasara nang ganito dahil sa hangin.',
      },
    ],
    memoryRule: 'Pinto = isinasara. Pintuan = dinaraanan o kinatatayuan.',
  },

  {
    id: 'fil-6',
    subject: 'filipino',
    level: 'both',
    topic: 'Ng vs. Nang (Pangngalan)',
    relatedLessonId: '15.1',
    prompt: 'Uminom ___ malamig na tubig ang bata pagkatapos maglaro.',
    choices: ['ng', 'nang', 'na', 'ni'],
    correctIndex: 0,
    explanationTitle: 'Pagtukoy sa “Ano?” Gamit ang NG',
    plainIntro:
      'Balikan natin ang simpleng tanong test: dito, hindi tinatanong kung PAANO uminom ang bata — tinatanong kung ANO ang ininom niya.',
    visualDiagram: `Tanong: “ANO ang ininom ng bata?”
Sagot:  “malamig na tubig” (isang pangngalan / bagay!)  ──►  Gamitin ang NG!`,
    diagramCaption: 'Kapag sinusundan ng bagay/pangngalan na sumasagot sa “ano?”, laging NG (2 titik).',
    steps: [
      {
        label: 'Hakbang 1: Tanungin ang pandiwang “Uminom”',
        detail:
          'Uminom ng ANO? Ang sagot ay “malamig na tubig.”',
      },
      {
        label: 'Hakbang 2: Kilalanin ang kasunod na bahagi',
        detail:
          'Ang “tubig” ay pangngalan (bagay), kaya NG (2 titik lamang) ang tamang gamitin bilang pananda ng layon ng pandiwa.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Ginagamit lamang ang “nang” kapag sumasagot sa “paano” (hal: uminom nang mabilis), hindi sa pangngalang “tubig.”',
      },
      {
        choiceIndex: 2,
        reason: 'Ang “na” ay pang-angkop; mali itong gamitin sa pagitan ng “uminom” at “malamig na tubig.”',
      },
      {
        choiceIndex: 3,
        reason: 'Ang “ni” ay para lamang sa pangalan ng tao (hal: aklat ni Ana), hindi sa bagay na tulad ng tubig.',
      },
    ],
    memoryRule: 'Sumasagot sa “ano/nino?” at kasunod ay bagay → gamitin ang NG.',
  },
];
