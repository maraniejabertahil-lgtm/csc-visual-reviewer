import { Question } from '../types';

export const QUESTIONS_EXTRA_2: Question[] = [
  // ===================== ENGLISH: CH 9, CH 13 & CH 14 (9) =====================
  {
    id: 'eng-7',
    subject: 'english',
    level: 'both',
    topic: 'Parts of Speech (Adverb)',
    relatedLessonId: '9.1',
    prompt: 'What part of speech is the word "quickly" in the sentence: "The clerk sorted the folders quickly before noon."?',
    choices: ['Adjective', 'Adverb', 'Verb', 'Preposition'],
    correctIndex: 1,
    explanationTitle: 'Words Ending in -ly That Describe Actions',
    plainIntro:
      'Ask what the word is pointing to. Here, "quickly" doesn\'t describe the clerk or the folders. It tells us how the clerk sorted them, and "sorted" is a verb.',
    visualDiagram: `"The clerk sorted the folders quickly before noon."
            ^^^^^^            ^^^^^^^
            (verb)            (how? -> adverb)`,
    diagramCaption: 'If a word tells how, when, or where an action happens, it\'s an adverb.',
    steps: [
      {
        label: 'Find the action word (verb)',
        detail: 'The action in the sentence is "sorted".',
      },
      {
        label: 'Check what "quickly" answers',
        detail: 'Ask "Sorted how?" The answer is "quickly". Describing a verb makes it an adverb.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'An adjective describes a noun or pronoun (like "heavy folders"), not an action.',
      },
      {
        choiceIndex: 2,
        reason: 'The verb is "sorted". "Quickly" doesn\'t show an action by itself.',
      },
      {
        choiceIndex: 3,
        reason: 'Prepositions show place or time links, like "before" in "before noon".',
      },
    ],
    memoryRule: 'Adjectives describe things (nouns). Adverbs describe actions (verbs).',
  },
  {
    id: 'eng-8',
    subject: 'english',
    level: 'both',
    topic: 'Finding the True Subject',
    relatedLessonId: '9.2',
    prompt: 'What is the true subject of this sentence: "Behind the tall wooden shelves at the back of the office sit two dusty boxes of old receipts."?',
    choices: ['shelves', 'office', 'boxes', 'receipts'],
    correctIndex: 2,
    explanationTitle: 'Flip Inverted Sentences Back to Normal Order',
    plainIntro:
      'When a sentence starts with a place phrase like "Behind the tall wooden shelves", the real subject hides after the verb. Flip it around in your head to see what\'s actually doing the sitting.',
    visualDiagram: `Original: [Behind the tall wooden shelves at the back of the office] sit TWO DUSTY BOXES [of old receipts].
Flipped:  TWO DUSTY BOXES sit behind the tall wooden shelves.
          ^^^^^^^^^^^^^^^
          true subject`,
    diagramCaption: 'Cut out phrases starting with "behind", "at", or "of" to spot the real subject.',
    steps: [
      {
        label: 'Find the verb first',
        detail: 'The action word is "sit".',
      },
      {
        label: 'Ask who or what sits',
        detail: 'Shelves aren\'t sitting, and the office isn\'t sitting. "Two dusty boxes" sit there.',
      },
      {
        label: 'Ignore the "of" phrase',
        detail: '"of old receipts" only tells what\'s inside the boxes, so "receipts" isn\'t the subject.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '"shelves" sits inside the opening location phrase ("Behind the tall wooden shelves").',
      },
      {
        choiceIndex: 1,
        reason: '"office" is part of the place phrase ("of the office"), not the thing doing the verb.',
      },
      {
        choiceIndex: 3,
        reason: '"receipts" follows "of", so it only describes what\'s inside the boxes.',
      },
    ],
    memoryRule: 'The true subject never hides inside a prepositional phrase (after in, on, at, behind, or of).',
  },
  {
    id: 'eng-9',
    subject: 'english',
    level: 'both',
    topic: 'Fragments & Run-On Sentences',
    relatedLessonId: '9.3',
    prompt: 'Which of the following is a complete, correctly punctuated sentence?',
    choices: [
      'Because the hallway was flooded after the heavy rain.',
      'The hallway was flooded after the heavy rain, the guards put up signs.',
      'The hallway was flooded after the heavy rain the guards put up signs.',
      'Because the hallway was flooded after the heavy rain, the guards put up signs.',
    ],
    correctIndex: 3,
    explanationTitle: 'Spotting Fragments, Comma Splices, and Run-Ons',
    plainIntro:
      'A complete sentence needs a full thought that can stand alone. A word like "because" turns a clause into a half-thought, so it must connect to a main clause with a comma.',
    visualDiagram: `Fragment:     [Because the hallway was flooded...] (leaves you waiting)
Comma splice: [Full idea 1], [Full idea 2].        (comma alone is too weak)
Run-on:       [Full idea 1] [Full idea 2].         (no break at all)
Complete:     [Because + idea 1], [Full idea 2].   (clear & complete)`,
    diagramCaption: 'Two full sentences can\'t be glued together with just a comma or nothing.',
    steps: [
      {
        label: 'Test if it leaves you hanging',
        detail: 'Choice A starts with "Because" and stops early, so you\'re left asking "so what happened?"',
      },
      {
        label: 'Check for two full thoughts smashed together',
        detail: 'Both B and C cram two complete sentences into one without a period, semicolon, or linking word like "so".',
      },
      {
        label: 'Confirm Choice D connects cleanly',
        detail: 'The "Because" part gives the reason, a comma separates it, and "the guards put up signs" finishes the thought.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'This is a sentence fragment because "Because" makes it depend on a second clause that\'s missing.',
      },
      {
        choiceIndex: 1,
        reason: 'This is a comma splice. A plain comma isn\'t strong enough to join two complete sentences.',
      },
      {
        choiceIndex: 2,
        reason: 'This is a run-on sentence with two full thoughts pushed together and no punctuation between them.',
      },
    ],
    memoryRule: 'Starting with "because", "although", or "when" means you need a comma and a full main clause after it.',
  },
  {
    id: 'eng-10',
    subject: 'english',
    level: 'both',
    topic: 'Reading Comprehension (Main Idea)',
    relatedLessonId: '13.1',
    passage:
      'Last year, the municipal library kept the same budget and bought no extra review books. Instead, it extended Saturday hours from 12 noon to 6 p.m. Within three months, weekend borrowing doubled, mostly from working students and Civil Service applicants who couldn\'t visit on weekdays.',
    prompt: 'What is the main idea of the passage?',
    choices: [
      'The library spent most of its budget on new Civil Service books.',
      'Longer Saturday hours helped more residents actually use the library.',
      'Working students stopped studying at home during the week.',
      'The library plans to stay open overnight on weekends.',
    ],
    correctIndex: 1,
    explanationTitle: 'Main Idea Covers the Whole Short Passage',
    plainIntro:
      'To find the main idea, ask what point every sentence works together to support. Here, the passage didn\'t add books or change budgets. It changed hours, and borrowing jumped.',
    visualDiagram: `Same budget + no new books
        +
Extended Saturday hours (12 PM -> 6 PM)
        =
Weekend borrowing DOUBLED`,
    diagramCaption: 'Focus on the cause-and-effect point that ties the whole paragraph together.',
    steps: [
      {
        label: 'Spot what actually changed',
        detail: 'The only change was staying open until 6 p.m. on Saturdays.',
      },
      {
        label: 'Match the result',
        detail: 'More working students and applicants borrowed books because the new schedule fit theirs.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'The first sentence says the library bought "no extra review books".',
      },
      {
        choiceIndex: 2,
        reason: 'It only says they couldn\'t visit on weekdays, not that they stopped studying at home.',
      },
      {
        choiceIndex: 3,
        reason: 'Overnight hours aren\'t mentioned anywhere in the text.',
      },
    ],
    memoryRule: 'A true main idea fits every sentence without adding outside guesses.',
  },
  {
    id: 'eng-11',
    subject: 'english',
    level: 'both',
    topic: 'Reading Comprehension (Inference)',
    relatedLessonId: '13.2',
    passage:
      'On Monday, Barangay San Roque replaced its old paper logbook with printed queue stubs at the health center. By Friday, nurses noticed fewer patients walking up to the desk to ask when they would be called. One nurse said she finally finished morning checkups before lunch for the first time in months.',
    prompt: 'What can be reasonably inferred from the passage?',
    choices: [
      'The queue stubs helped the waiting area run with fewer interruptions.',
      'The health center hired two extra nurses on Wednesday.',
      'Fewer sick residents visited the barangay health center by Friday.',
      'The barangay installed digital TV screens in the lobby.',
    ],
    correctIndex: 0,
    explanationTitle: 'Connecting Clues Without Making Big Leaps',
    plainIntro:
      'An inference is a fair conclusion backed by clues in the text. The passage doesn\'t directly say "interruptions dropped", but fewer patients asking at the desk and checkups ending on time point right to it.',
    visualDiagram: `Clue 1: Switched to printed queue stubs
Clue 2: Fewer people walked up to ask their turn
Clue 3: Checkups finished before lunch (first time in months)
  -> Fair inference: Less confusion & fewer interruptions`,
    diagramCaption: 'Stay close to the text. Good inferences connect two or more stated clues.',
    steps: [
      {
        label: 'List the three facts directly stated',
        detail: 'Queue stubs started Monday, fewer patients asked when they\'d be called, and morning checkups wrapped up earlier.',
      },
      {
        label: 'Pick the choice those facts support',
        detail: 'Only Choice A connects those clues cleanly without inventing extra people or gadgets.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Hiring extra nurses isn\'t hinted at. The text credits the new queue stubs.',
      },
      {
        choiceIndex: 2,
        reason: 'Fewer patients asked at the desk, which doesn\'t mean fewer patients came in.',
      },
      {
        choiceIndex: 3,
        reason: 'The passage says "printed queue stubs", not digital screens.',
      },
    ],
    memoryRule: 'If you have to invent a new fact to make a choice true, it isn\'t the right inference.',
  },
  {
    id: 'eng-12',
    subject: 'english',
    level: 'both',
    topic: 'Reading Comprehension (Time Pacing)',
    relatedLessonId: '13.3',
    prompt: 'You have 10 minutes left and two long reading passages remain. What is the smartest way to finish accurately?',
    choices: [
      'Read the questions first, then scan the passage for the exact lines they ask about.',
      'Read both passages slowly twice before peeking at any question.',
      'Shade letter C on every remaining item without reading the text.',
      'Memorize every date and name in the first paragraph before checking the items.',
    ],
    correctIndex: 0,
    explanationTitle: 'Questions First Saves Minutes on Long Passages',
    plainIntro:
      'When the clock is tight, reading a whole page line by line twice eats up the minutes you need to answer. Looking at the questions first tells your eyes what to hunt for.',
    visualDiagram: `Slow way:  Read whole passage x2 -> run out of time
Fast way:  Read question keywords -> scan matching lines -> answer`,
    diagramCaption: 'Target the question keywords first so you don\'t waste time on unused paragraphs.',
    steps: [
      {
        label: 'Check what each question actually asks',
        detail: 'Names, numbers, and quoted words are easy to spot quickly once you know to look for them.',
      },
      {
        label: 'Save main-idea items for last in that passage',
        detail: 'After answering 2 or 3 detail questions, you\'ll already know the main idea without rereading everything.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'Reading slowly twice leaves almost no time to compare the four answer choices.',
      },
      {
        choiceIndex: 2,
        reason: 'Blind guessing throws away easy points you could still grab by scanning keywords.',
      },
      {
        choiceIndex: 3,
        reason: 'Most dates in a long passage aren\'t even asked in the questions.',
      },
    ],
    memoryRule: 'Short on time? Questions first, scan second, answer detail items before main idea.',
  },
  {
    id: 'eng-13',
    subject: 'english',
    level: 'both',
    topic: 'Paragraph Organization (Opening Line)',
    relatedLessonId: '14.1',
    passage:
      '(1) After the fee is paid at the treasury window, keep the official receipt.\n(2) Bring that receipt back to the records desk to claim your printed permit.\n(3) Renewing a small business permit starts with preparing your old permit and barangay clearance.\n(4) These two papers are checked first before the clerk computes your fee.',
    prompt: 'Which sentence should come FIRST to start the paragraph?',
    choices: ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
    correctIndex: 2,
    explanationTitle: 'The Opening Sentence Stands Alone Without Back-References',
    plainIntro:
      'An opening sentence introduces the topic directly and doesn\'t rely on words like "that receipt" or "these two papers" that point back to something earlier.',
    visualDiagram: `3 (starts topic: old permit + barangay clearance)
  -> 4 ("These two papers...")
  -> 1 ("After the fee is paid...")
  -> 2 ("Bring that receipt...")`,
    diagramCaption: 'Eliminate any sentence pointing back to something not introduced yet.',
    steps: [
      {
        label: 'Spot sentences that point backward',
        detail: 'Sentence 1 mentions "the fee", Sentence 2 says "that receipt", and Sentence 4 says "These two papers". None of them explain what those are yet.',
      },
      {
        label: 'Check Sentence 3',
        detail: 'Sentence 3 names the topic clearly ("Renewing a small business permit") and introduces the two papers needed.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '"the fee" hasn\'t been mentioned or computed yet, so Sentence 1 can\'t go first.',
      },
      {
        choiceIndex: 1,
        reason: '"that receipt" points back to the official receipt from Sentence 1.',
      },
      {
        choiceIndex: 3,
        reason: '"These two papers" points back to the old permit and barangay clearance in Sentence 3.',
      },
    ],
    memoryRule: 'A true opening line names the topic and never points back with "this", "that", or "these".',
  },
  {
    id: 'eng-14',
    subject: 'english',
    level: 'both',
    topic: 'Paragraph Organization (Clue Words)',
    relatedLessonId: '14.2',
    passage:
      'P. However, the first two pickups were too late for staff who opened the counters at 7:30 a.m.\nQ. Many employees used to drive to the municipal hall alone, clogging the parking lot.\nR. As a result, the admin team moved the morning departure 30 minutes earlier.\nS. To ease the congestion, the office launched a free shuttle route last June.',
    prompt: 'What is the best order for the four sentences?',
    choices: ['Q - P - S - R', 'S - Q - P - R', 'Q - S - P - R', 'P - Q - S - R'],
    correctIndex: 2,
    explanationTitle: 'Follow Link Words Like Chains Between Sentences',
    plainIntro:
      'Treat each transition word like a puzzle tab that locks onto the sentence right before it. Match "congestion", "However", and "As a result" in order and the paragraph snaps together.',
    visualDiagram: `Q: "clogging the parking lot"
    -> S: "To ease the congestion..." (free shuttle route)
        -> P: "However, the first two pickups were too late..."
            -> R: "As a result... moved departure 30 minutes earlier"`,
    diagramCaption: 'Pair noun links (parking lot -> congestion) before locking the contrast and result.',
    steps: [
      {
        label: 'Start with the problem that needs no prior line',
        detail: 'Q sets up the scene ("clogging the parking lot").',
      },
      {
        label: 'Link each clue word to its partner',
        detail: 'S echoes the problem ("the congestion"). P contrasts with the new shuttle ("However, the first two pickups"). R gives the fix ("As a result... 30 minutes earlier").',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Putting P before S mentions "the first two pickups" before the shuttle is even introduced.',
      },
      {
        choiceIndex: 1,
        reason: 'S refers to "the congestion", so Q (the clogging problem) has to come before it.',
      },
      {
        choiceIndex: 3,
        reason: 'A paragraph doesn\'t start with "However" because there\'s no earlier idea to contrast against.',
      },
    ],
    memoryRule: 'Match repeated ideas first, then check transition words: problem -> fix -> issue -> result.',
  },
  {
    id: 'eng-15',
    subject: 'english',
    level: 'both',
    topic: 'Paragraph Organization (Closing Line)',
    relatedLessonId: '14.3',
    passage:
      'Every May, our records room moves older folders from cardboard boxes into labeled plastic bins. We also place the bins on raised metal racks at least a foot off the floor. That way, damp concrete and surprise leaks don\'t ruin important files.',
    prompt: 'Which sentence best CLOSES this paragraph?',
    choices: [
      'In addition, the office recently repainted the front lobby light green.',
      'Cardboard boxes come in many sizes at local supply stores.',
      'Taking one afternoon for this routine each year prevents costly record loss during typhoon season.',
      'First, buy a permanent marker and a pack of blank stickers.',
    ],
    correctIndex: 2,
    explanationTitle: 'A Good Closing Sentence Wraps Up the Same Idea',
    plainIntro:
      'A closing line brings the paragraph to a clean stop by summing up the payoff or takeaway. It shouldn\'t jump to a brand-new topic or rewind back to step one.',
    visualDiagram: `Opening + Details: Move to plastic bins -> raise off floor -> block leaks
Best closer:       Summarizes the payoff ("prevents costly record loss")`,
    diagramCaption: 'Look for the sentence that concludes the paragraph without introducing random new facts.',
    steps: [
      {
        label: 'Check the paragraph\'s core point',
        detail: 'Every sentence is about protecting older records from moisture and leaks.',
      },
      {
        label: 'Test each option as the final line',
        detail: 'Choice C ties the May routine directly to preventing record loss during typhoon season.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Repainting the front lobby is a totally different topic unrelated to protecting records.',
      },
      {
        choiceIndex: 1,
        reason: 'Talking about cardboard box sizes adds a minor side detail instead of wrapping up the point.',
      },
      {
        choiceIndex: 3,
        reason: '"First..." rewinds back to an opening step instead of concluding the paragraph.',
      },
    ],
    memoryRule: 'A closing line gives the takeaway of what you already read, never a new tangent or "First...".',
  },
];
