import { BookPart, CheatSheet } from '../types';

export const SUBJECT_LABELS: Record<string, string> = {
  numerical: 'Numerical Ability',
  english: 'Verbal — English',
  filipino: 'Verbal — Filipino',
  analytical: 'Analytical Ability',
  clerical: 'Clerical Ability',
  geninfo: 'General Information',
  general: 'Getting Started',
};

export const BOOK_PARTS: BookPart[] = [
  {
    number: 1,
    title: 'Getting Started',
    subtitle: 'Study Guide',
    levelLabel: 'Prof & Sub-Prof',
    chapters: [
      {
        number: 1,
        title: 'Understanding the Civil Service Exam',
        level: 'both',
        subject: 'general',
        lessons: [
          { id: '1.1', code: '1.1', title: 'Professional vs. Sub-Professional: What’s the Difference?', readMinutes: 4, level: 'both', subject: 'general', isFullLesson: true, isFreeSample: true },
          { id: '1.2', code: '1.2', title: 'Exam Coverage, 80.00% Passing Mark & Time Limits (3h 10m / 2h 40m)', readMinutes: 4, level: 'both', subject: 'general', isFullLesson: true, isFreeSample: true },
          { id: '1.3', code: '1.3', title: 'How to Study Without Stress (30-Day & 14-Day Reading Plans)', readMinutes: 4, level: 'both', subject: 'general', isFullLesson: false, isFreeSample: true },
          { id: '1.4', code: '1.4', title: 'Exam-Day Rules, Shading Tips & Time Management', readMinutes: 3, level: 'both', subject: 'general', isFullLesson: false, isFreeSample: true },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Numerical Ability',
    subtitle: 'Math Without a Calculator',
    levelLabel: 'Prof & Sub-Prof',
    chapters: [
      {
        number: 2,
        title: 'Basic Math Without a Calculator',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '2.1', code: '2.1', title: 'Fast Addition, Subtraction, Multiplication & Division Tricks', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false, isFreeSample: true },
          { id: '2.2', code: '2.2', title: 'Order of Operations (PEMDAS Made Simple)', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '2.3', code: '2.3', title: 'Factors, Multiples, Odd/Even & Prime Numbers', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
      {
        number: 3,
        title: 'Fractions & Decimals',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '3.1', code: '3.1', title: 'Seeing Fractions Like Pizza Slices', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: true },
          { id: '3.2', code: '3.2', title: 'Adding, Subtracting, Multiplying & Dividing Fractions', readMinutes: 6, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '3.3', code: '3.3', title: 'Decimals: Moving the Dot Safely', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '3.4', code: '3.4', title: 'Switching Between Fractions, Decimals & Percents', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
      {
        number: 4,
        title: 'Percentages',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '4.1', code: '4.1', title: 'Percentages Made Easy (No Calculator!)', readMinutes: 6, level: 'both', subject: 'numerical', isFullLesson: true },
          { id: '4.2', code: '4.2', title: 'The 3 No-Calculator Moves (10%, 5%, 1%)', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '4.3', code: '4.3', title: 'Finding Discounts, Tax, Bonus & Test Scores', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '4.4', code: '4.4', title: 'Percent Increase & Decrease (The Old Price Rule)', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
      {
        number: 5,
        title: 'Ratios & Proportions',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '5.1', code: '5.1', title: 'Sharing & Scaling Things Fairly (Ratios)', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '5.2', code: '5.2', title: 'Direct Proportion (More = More)', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '5.3', code: '5.3', title: 'Inverse Proportion (More Workers = Less Time)', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
      {
        number: 6,
        title: 'Number Series & Patterns',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '6.1', code: '6.1', title: 'Adding, Subtracting, Multiplying & Dividing Patterns', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '6.2', code: '6.2', title: 'Alternating & Two-Pattern Sequences', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '6.3', code: '6.3', title: 'Squares, Cubes & Tricky Jump Patterns', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
      {
        number: 7,
        title: 'Everyday Word Problems',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '7.1', code: '7.1', title: 'Turning English Sentences into Simple Math', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '7.2', code: '7.2', title: 'Successive Discounts, Markup, Profit & Loss', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '7.3', code: '7.3', title: 'Simple Interest (Principal × Rate × Time)', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '7.4', code: '7.4', title: 'Work Rate (Working Together — The Pizza Method)', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: true },
          { id: '7.5', code: '7.5', title: 'Speed, Distance & Time (The Magic Triangle)', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '7.6', code: '7.6', title: 'Age Problems (Past, Present & Future Tables)', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
      {
        number: 8,
        title: 'Basic Algebra & Averages',
        level: 'both',
        subject: 'numerical',
        lessons: [
          { id: '8.1', code: '8.1', title: 'Finding the Missing Number (x) Step by Step', readMinutes: 5, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '8.2', code: '8.2', title: 'Mean (Average), Median (Middle) & Mode (Most Common)', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
          { id: '8.3', code: '8.3', title: 'Basic Perimeter & Area Shapes', readMinutes: 4, level: 'both', subject: 'numerical', isFullLesson: false },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Verbal Ability — English',
    subtitle: 'Grammar, Vocabulary & Reading',
    levelLabel: 'Prof & Sub-Prof',
    chapters: [
      {
        number: 9,
        title: 'Building a Correct Sentence',
        level: 'both',
        subject: 'english',
        lessons: [
          { id: '9.1', code: '9.1', title: 'The 8 Parts of Speech in Everyday Words', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false, isFreeSample: true },
          { id: '9.2', code: '9.2', title: 'Finding the True Subject & Verb', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '9.3', code: '9.3', title: 'Sentence Fragments & Run-On Sentences', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
        ],
      },
      {
        number: 10,
        title: 'Subject–Verb Agreement',
        level: 'both',
        subject: 'english',
        lessons: [
          { id: '10.1', code: '10.1', title: 'Singular vs. Plural Basics', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '10.2', code: '10.2', title: 'Ignoring Extra Words (“along with,” “together with,” “of the”)', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '10.3', code: '10.3', title: 'The Neighbor Rule (“either… or,” “neither… nor”)', readMinutes: 5, level: 'both', subject: 'english', isFullLesson: true },
          { id: '10.4', code: '10.4', title: 'Tricky Words (everyone, each, none, news, physics, committee)', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
        ],
      },
      {
        number: 11,
        title: 'Verbs, Pronouns & Common Errors',
        level: 'both',
        subject: 'english',
        lessons: [
          { id: '11.1', code: '11.1', title: 'Past, Present, Future & Perfect Tenses (Timeline)', readMinutes: 5, level: 'both', subject: 'english', isFullLesson: false },
          { id: '11.2', code: '11.2', title: 'Pronouns Matching the Right Person (he/him, their/its, who/whom)', readMinutes: 5, level: 'both', subject: 'english', isFullLesson: false },
          { id: '11.3', code: '11.3', title: 'Adjectives vs. Adverbs (good vs. well)', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '11.4', code: '11.4', title: 'Prepositions (in, on, at) & Confused Words (affect/effect, then/than)', readMinutes: 5, level: 'both', subject: 'english', isFullLesson: false },
          { id: '11.5', code: '11.5', title: 'Parallel Structure & Correct Punctuation', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
        ],
      },
      {
        number: 12,
        title: 'Vocabulary',
        level: 'both',
        subject: 'english',
        lessons: [
          { id: '12.1', code: '12.1', title: 'Guessing Unknown Words Using Context Clues', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '12.2', code: '12.2', title: 'Prefixes, Suffixes & Common Word Roots', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '12.3', code: '12.3', title: 'Synonyms, Antonyms & Double-Meaning Words', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
        ],
      },
      {
        number: 13,
        title: 'Reading Comprehension',
        level: 'both',
        subject: 'english',
        lessons: [
          { id: '13.1', code: '13.1', title: 'Finding the Main Idea & Author’s Purpose', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '13.2', code: '13.2', title: 'Direct Facts vs. Hidden Meanings', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '13.3', code: '13.3', title: 'Handling Long Passages Without Running Out of Time', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
        ],
      },
      {
        number: 14,
        title: 'Paragraph Organization',
        level: 'both',
        subject: 'english',
        lessons: [
          { id: '14.1', code: '14.1', title: 'Spotting the Opening Sentence', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '14.2', code: '14.2', title: 'Follow-the-Clues Words (however, first, therefore, this, they)', readMinutes: 4, level: 'both', subject: 'english', isFullLesson: false },
          { id: '14.3', code: '14.3', title: 'Spotting the Closing Sentence', readMinutes: 3, level: 'both', subject: 'english', isFullLesson: false },
        ],
      },
    ],
  },
  {
    number: 4,
    title: 'Verbal Ability — Filipino',
    subtitle: 'Wastong Gamit at Pag-unawa',
    levelLabel: 'Prof & Sub-Prof',
    chapters: [
      {
        number: 15,
        title: 'Wastong Gamit ng Salita',
        level: 'both',
        subject: 'filipino',
        lessons: [
          { id: '15.1', code: '15.1', title: 'Nang vs. Ng, Din/Rin, Daw/Raw & May vs. Mayroon', readMinutes: 5, level: 'both', subject: 'filipino', isFullLesson: true, isFreeSample: true },
          { id: '15.2', code: '15.2', title: 'Din/Rin, Daw/Raw & Dito/Rito Rules', readMinutes: 3, level: 'both', subject: 'filipino', isFullLesson: false },
          { id: '15.3', code: '15.3', title: 'May vs. Mayroon & Kung vs. Kong', readMinutes: 4, level: 'both', subject: 'filipino', isFullLesson: false },
          { id: '15.4', code: '15.4', title: 'Pinto/Pintuan, Walis/Walisin/Walisan, Subukin/Subukan', readMinutes: 5, level: 'both', subject: 'filipino', isFullLesson: false },
        ],
      },
      {
        number: 16,
        title: 'Wastong Baybay, Bantas at Balarila',
        level: 'both',
        subject: 'filipino',
        lessons: [
          { id: '16.1', code: '16.1', title: 'Tamang Gamit ng Gitling at Bantas', readMinutes: 4, level: 'both', subject: 'filipino', isFullLesson: false },
          { id: '16.2', code: '16.2', title: 'Simuno, Panaguri at Ayos ng Pangungusap', readMinutes: 4, level: 'both', subject: 'filipino', isFullLesson: false },
        ],
      },
      {
        number: 17,
        title: 'Talasalitaan at Pag-unawa',
        level: 'both',
        subject: 'filipino',
        lessons: [
          { id: '17.1', code: '17.1', title: 'Kasingkahulugan, Kasalungat at Idyoma', readMinutes: 4, level: 'both', subject: 'filipino', isFullLesson: false },
          { id: '17.2', code: '17.2', title: 'Pagkuha ng Pangunahing Diwa sa Maikling Talata', readMinutes: 4, level: 'both', subject: 'filipino', isFullLesson: false },
          { id: '17.3', code: '17.3', title: 'Pagsasaayos ng mga Pangungusap sa Tamang Pagkakasunod-sunod', readMinutes: 4, level: 'both', subject: 'filipino', isFullLesson: false },
        ],
      },
    ],
  },
  {
    number: 5,
    title: 'Analytical Ability',
    subtitle: 'Logic, Arguments & Data Charts',
    levelLabel: 'Professional Only',
    chapters: [
      {
        number: 18,
        title: 'Word Analogies',
        level: 'prof',
        subject: 'analytical',
        lessons: [
          { id: '18.1', code: '18.1', title: 'Building the Bridge Sentence', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false, isFreeSample: true },
          { id: '18.2', code: '18.2', title: 'Common Relationship Types (Part–Whole, Tool–Worker, Opposite)', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false },
        ],
      },
      {
        number: 19,
        title: 'Logical Reasoning',
        level: 'prof',
        subject: 'analytical',
        lessons: [
          { id: '19.1', code: '19.1', title: 'Drawing Boxes & Circles (All / Some / No Clues)', readMinutes: 5, level: 'prof', subject: 'analytical', isFullLesson: true },
          { id: '19.2', code: '19.2', title: 'Seating, Ranking & Order Puzzles (Line Drawings)', readMinutes: 5, level: 'prof', subject: 'analytical', isFullLesson: false },
          { id: '19.3', code: '19.3', title: 'Cause & Effect vs. Coincidence', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false },
        ],
      },
      {
        number: 20,
        title: 'Assumptions, Conclusions & Arguments',
        level: 'prof',
        subject: 'analytical',
        lessons: [
          { id: '20.1', code: '20.1', title: 'Fact vs. Opinion', readMinutes: 3, level: 'prof', subject: 'analytical', isFullLesson: false },
          { id: '20.2', code: '20.2', title: 'Hidden Assumptions (What Must Be True Underneath)', readMinutes: 5, level: 'prof', subject: 'analytical', isFullLesson: false },
          { id: '20.3', code: '20.3', title: 'Strong vs. Weak Conclusions', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false },
        ],
      },
      {
        number: 21,
        title: 'Data Interpretation',
        level: 'prof',
        subject: 'analytical',
        lessons: [
          { id: '21.1', code: '21.1', title: 'Reading Tables Without Losing Your Place', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false },
          { id: '21.2', code: '21.2', title: 'Bar Graphs & Line Graphs (Trends Up/Down)', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false },
          { id: '21.3', code: '21.3', title: 'Pie Charts (Linking Slices to Percentages)', readMinutes: 4, level: 'prof', subject: 'analytical', isFullLesson: false },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Clerical Ability',
    subtitle: 'Alphabetizing, Filing & Office Basics',
    levelLabel: 'Sub-Professional Only',
    chapters: [
      {
        number: 22,
        title: 'Alphabetizing Rules',
        level: 'subprof',
        subject: 'clerical',
        lessons: [
          { id: '22.1', code: '22.1', title: 'Standard Letter-by-Letter & Unit-by-Unit Alphabetizing', readMinutes: 5, level: 'subprof', subject: 'clerical', isFullLesson: true, isFreeSample: true },
          { id: '22.2', code: '22.2', title: 'Names with Prefixes, Initials, Jr./Sr., Dr./Atty. & Hyphens', readMinutes: 4, level: 'subprof', subject: 'clerical', isFullLesson: false },
          { id: '22.3', code: '22.3', title: 'Companies, Government Agencies & Numbers in Names', readMinutes: 4, level: 'subprof', subject: 'clerical', isFullLesson: false },
        ],
      },
      {
        number: 23,
        title: 'Filing Systems',
        level: 'subprof',
        subject: 'clerical',
        lessons: [
          { id: '23.1', code: '23.1', title: 'Alphabetical, Numerical, Subject & Geographic Filing', readMinutes: 4, level: 'subprof', subject: 'clerical', isFullLesson: false },
          { id: '23.2', code: '23.2', title: 'Chronological Filing & Cross-Referencing Basics', readMinutes: 4, level: 'subprof', subject: 'clerical', isFullLesson: false },
        ],
      },
      {
        number: 24,
        title: 'Checking, Proofreading & Office Basics',
        level: 'subprof',
        subject: 'clerical',
        lessons: [
          { id: '24.1', code: '24.1', title: 'Fast Eye-Scanning for Errors in Codes, IDs & Addresses', readMinutes: 4, level: 'subprof', subject: 'clerical', isFullLesson: false },
          { id: '24.2', code: '24.2', title: 'Basic Office Correspondence, Records & Mail Handling', readMinutes: 4, level: 'subprof', subject: 'clerical', isFullLesson: false },
        ],
      },
    ],
  },
  {
    number: 7,
    title: 'General Information',
    subtitle: 'Constitution, R.A. 6713 & Laws',
    levelLabel: 'Prof & Sub-Prof',
    chapters: [
      {
        number: 25,
        title: 'The 1987 Philippine Constitution',
        level: 'both',
        subject: 'geninfo',
        lessons: [
          { id: '25.1', code: '25.1', title: 'The Preamble & National Territory (Plain-English Walkthrough)', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false, isFreeSample: true },
          { id: '25.2', code: '25.2', title: 'Bill of Rights (Key Rights Every Citizen Should Know)', readMinutes: 5, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '25.3', code: '25.3', title: 'Philippine Citizenship & Suffrage (Voting)', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '25.4', code: '25.4', title: 'The 3 Branches of Government (Executive, Legislative, Judicial)', readMinutes: 5, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '25.5', code: '25.5', title: 'Constitutional Commissions (CSC, COMELEC, COA)', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '25.6', code: '25.6', title: 'Accountability of Public Officers & Impeachment', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
        ],
      },
      {
        number: 26,
        title: 'R.A. 6713 — Code of Conduct for Public Officials',
        level: 'both',
        subject: 'geninfo',
        lessons: [
          { id: '26.1', code: '26.1', title: 'The 8 Norms of Conduct (Made Easy to Remember)', readMinutes: 5, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '26.2', code: '26.2', title: 'Duties & the 15-Working-Day Reply Rule', readMinutes: 5, level: 'both', subject: 'geninfo', isFullLesson: true },
          { id: '26.3', code: '26.3', title: 'Prohibited Acts, Gifts & Conflict of Interest', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '26.4', code: '26.4', title: 'Filing of SALN (What It Is & Who Must File)', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
        ],
      },
      {
        number: 27,
        title: 'Peace, Human Rights & Good Citizenship',
        level: 'both',
        subject: 'geninfo',
        lessons: [
          { id: '27.1', code: '27.1', title: 'Basic Human Rights (UDHR & Philippine Protections)', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '27.2', code: '27.2', title: 'Peace Concepts & Non-Violent Conflict Resolution', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '27.3', code: '27.3', title: 'Gender Sensitivity & Women/Children Rights Basics', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
        ],
      },
      {
        number: 28,
        title: 'Environmental Management & Protection',
        level: 'both',
        subject: 'geninfo',
        lessons: [
          { id: '28.1', code: '28.1', title: 'Solid Waste Management (R.A. 9003 — Segregation & 3Rs)', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '28.2', code: '28.2', title: 'Clean Air (R.A. 8749) & Clean Water (R.A. 9275) Basics', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
          { id: '28.3', code: '28.3', title: 'Climate Change, Disaster Readiness & Conservation', readMinutes: 4, level: 'both', subject: 'geninfo', isFullLesson: false },
        ],
      },
    ],
  },
];

export const ALL_LESSONS = BOOK_PARTS.flatMap((part) =>
  part.chapters.flatMap((chapter) => chapter.lessons)
);

export const TOTAL_CHAPTERS = BOOK_PARTS.reduce((sum, p) => sum + p.chapters.length, 0);

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'cs-math',
    title: 'Cheat Sheet 1: No-Calculator Math & Formulas',
    subtitle: 'Numerical Ability · Prof & Sub-Prof',
    level: 'both',
    groups: [
      {
        heading: 'Fast Percentage Moves',
        items: [
          '100% = the whole number',
          '50% = cut in half  ·  25% = cut in half twice',
          '10% = move the dot 1 step left',
          '5% = half of 10%  ·  1% = move the dot 2 steps left',
          'Two discounts in a row = two separate steps (never add percentages!)',
          'Percent increase/decrease = always compare to the OLD (starting) price',
        ],
      },
      {
        heading: 'Core Word Problem Shortcuts',
        items: [
          'Work Rate: pick an easy total (pages/slices), find each 1-hour rate, add together',
          'Simple Interest: I = P × R × T  (convert months to years: 6 mos = 0.5 yr)',
          'Distance = Speed × Time  ·  Speed = Distance ÷ Time  ·  Time = Distance ÷ Speed',
          'Mean = total ÷ count  ·  Median = middle value (sort first!)  ·  Mode = most frequent',
        ],
      },
    ],
  },
  {
    id: 'cs-english',
    title: 'Cheat Sheet 2: English Grammar & Usage',
    subtitle: 'Verbal Ability — English · Prof & Sub-Prof',
    level: 'both',
    groups: [
      {
        heading: 'Subject–Verb Agreement Rules',
        items: [
          'Ignore words inside “along with,” “together with,” “as well as,” or “including”',
          '“Neither… nor” / “Either… or” = match the word CLOSEST to the blank',
          'Each, everyone, everybody, someone, nobody, one of the + plural noun = SINGULAR',
          'News, mathematics, physics, economics = SINGULAR',
        ],
      },
      {
        heading: 'Frequently Confused Pairs',
        items: [
          'affect (verb = to change)  vs.  effect (noun = the result)',
          'its (belongs to it)  vs.  it’s (short for “it is”)',
          'then (time / next)  vs.  than (comparing two things)',
          'who (does the action / he)  vs.  whom (receives the action / him)',
        ],
      },
    ],
  },
  {
    id: 'cs-filipino',
    title: 'Cheat Sheet 3: Filipino Wastong Gamit',
    subtitle: 'Verbal Ability — Filipino · Prof & Sub-Prof',
    level: 'both',
    groups: [
      {
        heading: 'Most-Tested Pairs',
        items: [
          'NANG = sumasagot sa “paano/gaano/kailan”, pampalit sa “noong/upang”, o inuulit na pandiwa',
          'NG = sinasagot ang “ano/nino” o kasunod ay pangngalan (ex: uminom ng tubig)',
          'DIN / DAW / DITO = huling titik ng naunang salita ay katinig (maliban sa w at y)',
          'RIN / RAW / RITO = huling titik ng naunang salita ay patinig (a, e, i, o, u) o w, y',
          'MAY = sinusundan ng pangngalan/pandiwa/pang-uri  ·  MAYROON = sinusundan ng panghalip o kataga',
        ],
      },
      {
        heading: 'Action Traps',
        items: [
          'pinto (the door itself)  vs.  pintuan (the doorway / opening)',
          'walisin (sweep the dirt)  vs.  walisan (sweep the floor/place)',
          'subukin (test/try)  vs.  subukan (spy on / check secretly)',
        ],
      },
    ],
  },
  {
    id: 'cs-analytical',
    title: 'Cheat Sheet 4: Analytical Logic & Data Tips',
    subtitle: 'Analytical Ability · Professional Only',
    level: 'prof',
    groups: [
      {
        heading: 'Reading Logic Clues Safely',
        items: [
          'Draw boxes/circles for every “All,” “Some,” and “No” clue—never guess extra facts',
          'Never conclude “ALL” when the clue only says “SOME”',
          'Analogies: write a short bridge sentence (“A ___ is used to ___”) and test every choice',
          'Charts & tables: check units (thousands vs. millions) and column headers first',
        ],
      },
    ],
  },
  {
    id: 'cs-clerical',
    title: 'Cheat Sheet 5: Clerical Alphabetizing Rules',
    subtitle: 'Clerical Ability · Sub-Professional Only',
    level: 'subprof',
    groups: [
      {
        heading: 'Indexing Order Essentials',
        items: [
          'Compare word by word, then letter by letter: “nothing comes before something” (Lee before Lees)',
          'People’s names: Last Name, First Name, Middle Name/Initial',
          'Ignore titles like Dr., Mr., Atty., Prof. unless two names are completely identical',
          'Treat hyphenated surnames as one unit or follow the specific question rule carefully',
          'Ignore leading “The,” “A,” and “An” in company/book titles when filing',
        ],
      },
    ],
  },
  {
    id: 'cs-geninfo',
    title: 'Cheat Sheet 6: 1987 Constitution, R.A. 6713 & Environment',
    subtitle: 'General Information · Prof & Sub-Prof',
    level: 'both',
    groups: [
      {
        heading: 'Government Basics',
        items: [
          '3 Branches: Executive (President enforces), Legislative (Congress makes laws), Judicial (Courts interpret)',
          '3 Constitutional Commissions: CSC (civil service), COMELEC (elections), COA (audits funds)',
          'Suffrage: Filipino citizens at least 18 years old who meet residency rules (no literacy test)',
        ],
      },
      {
        heading: 'Key Laws to Remember',
        items: [
          'R.A. 6713: Code of Conduct & Ethical Standards — reply to public letters within 15 WORKING days',
          'SALN: Statement of Assets, Liabilities, and Net Worth — filed yearly by April 30',
          'R.A. 9003: Ecological Solid Waste Management (segregation at source & 3Rs)',
          'R.A. 8749: Philippine Clean Air Act  ·  R.A. 9275: Philippine Clean Water Act',
        ],
      },
    ],
  },
];
