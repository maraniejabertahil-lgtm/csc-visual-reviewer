import { Question } from '../types';

export const QUESTIONS_EXTRA_7: Question[] = [
  // ===================== ANALYTICAL (PROF): CH 19.3, 20 & 21 (5) =====================
  {
    id: 'ana-7',
    subject: 'analytical',
    level: 'prof',
    topic: 'Cause & Effect vs. Coincidence',
    relatedLessonId: '19.3',
    prompt: 'Every summer, both ice cream sales and electric fan sales rise sharply in the city. Which statement explains this best?',
    choices: [
      'Buying more ice cream causes households to buy more electric fans.',
      'Electric fans directly increase the demand for ice cream.',
      'Both increases are likely caused by a third factor: hotter summer weather.',
      'One store accidentally switched the price tags on ice cream and fans.',
    ],
    correctIndex: 2,
    explanationTitle: 'Two Things Rising Together Doesn\'t Mean One Caused the Other',
    plainIntro:
      'Just because two numbers climb during the same months doesn\'t mean one drives the other. Always check for a shared outside cause sitting behind both trends.',
    visualDiagram: `         Hotter summer weather (shared cause)
              /                    \\
   Ice cream sales UP      Electric fan sales UP`,
    diagramCaption: 'Two effects of the same cause often look like cause-and-effect until you step back.',
    steps: [
      {
        label: 'Test if A really causes B',
        detail: 'Eating ice cream doesn\'t make someone need a fan, and buying a fan doesn\'t force someone to buy ice cream.',
      },
      {
        label: 'Spot the hidden common cause',
        detail: 'Hot weather pushes people to buy both cooling items at the same time.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Ice cream and fan sales move together, but one doesn\'t trigger the other.',
      },
      {
        choiceIndex: 1,
        reason: 'Reversing the order still mistakes correlation for direct causation.',
      },
      {
        choiceIndex: 3,
        reason: 'A price-tag mix-up wouldn\'t explain a steady citywide pattern every summer.',
      },
    ],
    memoryRule: 'Moved together != caused each other. Always look for a third shared cause first.',
  },
  {
    id: 'ana-8',
    subject: 'analytical',
    level: 'prof',
    topic: 'Hidden Assumptions',
    relatedLessonId: '20.2',
    prompt: 'Statement: "To cut down on morning tardiness, the office will give a monthly coffee voucher to every employee who clocks in before 8:00 a.m."\nWhich hidden assumption does this plan rely on?',
    choices: [
      'Every employee in the office prefers tea over coffee.',
      'A monthly coffee voucher is appealing enough to motivate some employees to arrive earlier.',
      'No employee has ever arrived before 8:00 a.m. in the past.',
      'The office plans to shut down its cafeteria next quarter.',
    ],
    correctIndex: 1,
    explanationTitle: 'Use the Break-It Test to Find Hidden Assumptions',
    plainIntro:
      'A hidden assumption is the unstated piece that holds an argument together. Flip each choice to its opposite and ask: if this were false, would the plan fall apart?',
    visualDiagram: `Plan: Coffee voucher -> less tardiness
Break-it test: "What if the voucher does NOT motivate anyone?"
  -> Then tardiness won't drop! So Choice B MUST be assumed.`,
    diagramCaption: 'If negating a choice destroys the argument, that choice is the hidden assumption.',
    steps: [
      {
        label: 'Test what the plan needs to work',
        detail: 'Giving a reward only changes behavior if people actually care enough about the reward to adjust their morning routine.',
      },
      {
        label: 'Check the extreme choices',
        detail: 'Words like "No employee has ever" are way too extreme to be required.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'If everyone preferred tea, a coffee voucher wouldn\'t even work.',
      },
      {
        choiceIndex: 2,
        reason: 'The plan doesn\'t require zero early arrivals in the past; it just aims to reduce tardiness.',
      },
      {
        choiceIndex: 3,
        reason: 'Closing the cafeteria isn\'t mentioned or needed for the reward idea to make sense.',
      },
    ],
    memoryRule: 'Flip the choice to "NOT true": if the argument collapses, you found the assumption.',
  },
  {
    id: 'ana-9',
    subject: 'analytical',
    level: 'prof',
    topic: 'Logical Conclusions',
    relatedLessonId: '20.3',
    prompt: 'All approved travel requests carry the director\'s signature. Ms. Reyes\'s travel request does NOT carry the director\'s signature. What MUST be true?',
    choices: [
      'Ms. Reyes forgot to submit her travel request on time.',
      'Ms. Reyes\'s travel request has not been approved.',
      'The director plans to reject all future travel requests.',
      'Ms. Reyes is no longer employed at the office.',
    ],
    correctIndex: 1,
    explanationTitle: 'Stick Only to What the Two Sentences Guarantee',
    plainIntro:
      'Think of it like a checklist: Approved -> MUST have signature. Since the signature is missing, approval hasn\'t happened. Don\'t guess why the signature is missing.',
    visualDiagram: `Rule:  Approved   ==>  Has Director's Signature
Fact:  NO Signature
Must:  NOT Approved`,
    diagramCaption: 'If the required mark is missing, the label can\'t apply.',
    steps: [
      {
        label: 'Draw the arrow rule',
        detail: 'If approved, then signed.',
      },
      {
        label: 'Follow the rule backwards when the result is missing',
        detail: 'No signature means it can\'t be approved (maybe it\'s still pending, or maybe it was denied, either way it isn\'t approved).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'She might have submitted it early and it\'s simply still sitting on the desk waiting to be signed.',
      },
      {
        choiceIndex: 2,
        reason: 'One unsigned form says nothing about future requests from everyone else.',
      },
      {
        choiceIndex: 3,
        reason: 'Her employment status isn\'t mentioned anywhere in the facts.',
      },
    ],
    memoryRule: 'If A requires B, then NO B guarantees NO A. Don\'t invent extra reasons.',
  },
  {
    id: 'ana-10',
    subject: 'analytical',
    level: 'prof',
    topic: 'Reading Bar Graphs & Trends',
    relatedLessonId: '21.2',
    prompt: 'Look at the quarterly walk-in requests handled by a local office below. Which quarter had the LARGEST INCREASE compared to the quarter right before it?\n\nQ1: 120   |   Q2: 150   |   Q3: 135   |   Q4: 180',
    choices: ['Q1', 'Q2', 'Q3', 'Q4'],
    correctIndex: 3,
    explanationTitle: 'Compare the Jump Between Neighbors, Not Just the Total Height',
    plainIntro:
      'Subtract each quarter from the one right before it. Even though Q3 dipped slightly, the jump from Q3 (135) up to Q4 (180) is bigger than Q1 to Q2.',
    visualDiagram: `Q1:  120  ████████████
Q2:  150  ███████████████       (+30 from Q1)
Q3:  135  █████████████         (-15 from Q2)
Q4:  180  ██████████████████    (+45 from Q3)  <-- largest jump`,
    diagramCaption: 'Always subtract the previous bar before choosing the biggest increase.',
    steps: [
      {
        label: 'Compute every quarter-to-quarter change',
        detail: 'Q1 has no prior quarter shown. Q2 - Q1 = 150 - 120 = +30. Q3 - Q2 = 135 - 150 = -15. Q4 - Q3 = 180 - 135 = +45.',
      },
      {
        label: 'Pick the largest positive jump',
        detail: '+45 beats +30, so Q4 is the answer.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'There is no earlier quarter shown before Q1 to measure an increase from.',
      },
      {
        choiceIndex: 1,
        reason: 'Q2 grew by +30, which is smaller than Q4\'s +45 jump.',
      },
      {
        choiceIndex: 2,
        reason: 'Q3 actually went DOWN by 15 requests, not up.',
      },
    ],
    memoryRule: 'Largest increase = biggest positive gap from the previous bar.',
  },
  {
    id: 'ana-11',
    subject: 'analytical',
    level: 'prof',
    topic: 'Pie Charts (Comparing Slices)',
    relatedLessonId: '21.3',
    prompt: 'A barangay allocates a ₱200,000 office budget across four slices: Training (40%), Supplies (25%), Maintenance (20%), and Utilities (15%). How much MORE money goes to Training than to Utilities?',
    choices: ['₱25,000', '₱30,000', '₱50,000', '₱80,000'],
    correctIndex: 2,
    explanationTitle: 'Subtract the Percentages First to Save Half the Math',
    plainIntro:
      'Instead of calculating 40% of ₱200,000 and 15% of ₱200,000 separately, subtract the percentages FIRST: 40% - 15% = 25%. Then take 25% (one quarter) of ₱200,000 in one step.',
    visualDiagram: `Training:   40%
Utilities:  15%
Difference: 40% - 15% = 25%  (1/4 of the whole pie)

1/4 of ₱200,000 = ₱50,000`,
    diagramCaption: 'Two slices from the same pie? Subtract the % first, then multiply once.',
    steps: [
      {
        label: 'Find the percentage gap',
        detail: '40% - 15% = 25%.',
      },
      {
        label: 'Turn 25% into a quarter',
        detail: '25% is 1/4. Divide ₱200,000 by 4 = ₱50,000. Check: Training is ₱80,000, Utilities is ₱30,000, gap is ₱50,000.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '₱25,000 treats the 25% gap as if the total budget were ₱100,000 instead of ₱200,000.',
      },
      {
        choiceIndex: 1,
        reason: '₱30,000 is the Utilities slice itself (15%), not the difference.',
      },
      {
        choiceIndex: 3,
        reason: '₱80,000 is the Training slice itself (40%), without subtracting Utilities.',
      },
    ],
    memoryRule: 'Comparing two pie slices? Subtract % first, then convert to pesos once.',
  },

  // ===================== CLERICAL (SUB-PROF): CH 23.2 & 24.2 (2) =====================
  {
    id: 'cle-7',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Chronological Filing',
    relatedLessonId: '23.2',
    prompt: 'In chronological filing (oldest to newest), what is the correct order for these four memos: March 12, 2026 · January 5, 2026 · March 3, 2026 · December 28, 2025?',
    choices: [
      'Jan 5, 2026 -> Mar 3, 2026 -> Mar 12, 2026 -> Dec 28, 2025',
      'Dec 28, 2025 -> Jan 5, 2026 -> Mar 3, 2026 -> Mar 12, 2026',
      'Dec 28, 2025 -> Mar 3, 2026 -> Mar 12, 2026 -> Jan 5, 2026',
      'Mar 12, 2026 -> Mar 3, 2026 -> Jan 5, 2026 -> Dec 28, 2025',
    ],
    correctIndex: 1,
    explanationTitle: 'Check Year First, Then Month, Then Day',
    plainIntro:
      'People often rush and group "March" and "December" by month name alone. Always lock in the YEAR first before looking at the month or day.',
    visualDiagram: `1. 2025-12-28  (earliest year!)
2. 2026-01-05  (earlier month in 2026)
3. 2026-03-03  (earlier day in March)
4. 2026-03-12  (latest date)`,
    diagramCaption: 'Write dates as YYYY-MM-DD in your head to sort them without mistakes.',
    steps: [
      {
        label: 'Sort by year first',
        detail: '2025 comes before all 2026 memos, so December 28, 2025 goes first.',
      },
      {
        label: 'Sort the 2026 memos by month and day',
        detail: 'January comes before March, and March 3 comes before March 12.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Puts December 28, 2025 last, ignoring that 2025 is an earlier year than 2026.',
      },
      {
        choiceIndex: 2,
        reason: 'Places March before January inside the year 2026.',
      },
      {
        choiceIndex: 3,
        reason: 'This is reversed (newest to oldest) instead of oldest to newest.',
      },
    ],
    memoryRule: 'Chronological order = Year -> Month -> Day. Always check the year first.',
  },
  {
    id: 'cle-8',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Incoming Mail & Records Handling',
    relatedLessonId: '24.2',
    prompt: 'When a government office receives an urgent official letter from a citizen or agency, what should the records clerk do FIRST?',
    choices: [
      'Throw away the envelope immediately and keep the letter loose in a drawer.',
      'Date-stamp and log the letter immediately upon receipt before routing it to the proper officer.',
      'Hold it until Friday afternoon to stamp all weekly mail at one time.',
      'Draft and sign the final reply on behalf of the department head.',
    ],
    correctIndex: 1,
    explanationTitle: 'Proof of Receipt Starts the Official Response Clock',
    plainIntro:
      'Government offices are graded on deadlines like the 15-working-day reply rule. That clock starts the day the letter arrives, so logging and date-stamping it right away protects both the citizen and the office.',
    visualDiagram: `Mail arrives -> 1. Date-stamp & log immediately
             -> 2. Keep envelope if postmark matters
             -> 3. Route quickly to the proper officer`,
    diagramCaption: 'Record first, route second. Never delay logging official mail.',
    steps: [
      {
        label: 'Establish official proof of receipt',
        detail: 'Date-stamping and entering it in the logbook shows the exact date and who received it.',
      },
      {
        label: 'Route to the authorized officer',
        detail: 'Records clerks don\'t delay urgent mail or sign official decisions meant for the department head.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Envelopes often hold the official postmark or sender details needed for records, and loose sheets get lost.',
      },
      {
        choiceIndex: 2,
        reason: 'Waiting until Friday hides the real receipt date and wastes response days on an urgent letter.',
      },
      {
        choiceIndex: 3,
        reason: 'Signing on behalf of the department head without authority violates office protocol.',
      },
    ],
    memoryRule: 'Incoming official mail: date-stamp and log FIRST, then route promptly.',
  },
];
