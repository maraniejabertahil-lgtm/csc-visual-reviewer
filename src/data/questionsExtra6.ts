import { Question } from '../types';

export const QUESTIONS_EXTRA_6: Question[] = [
  // ===================== ENGLISH: CH 10.1, 11 & 12 (6) =====================
  {
    id: 'eng-16',
    subject: 'english',
    level: 'both',
    topic: 'Singular vs. Plural Subject',
    relatedLessonId: '10.1',
    prompt: 'Choose the correct verb: "The list of required IDs and clearances ___ posted beside the front window."',
    choices: ['are', 'were', 'is', 'have been'],
    correctIndex: 2,
    explanationTitle: 'Match the Verb to the Main Noun, Not the Nearest Plural Word',
    plainIntro:
      'Words inside an "of..." phrase are just details explaining what the list holds. The real subject is "The list", and there is only one list.',
    visualDiagram: `THE LIST  [of required IDs and clearances]  ___ posted.
 (singular)     (ignore for verb match)     -> IS`,
    diagramCaption: 'Cover the "of" phrase with your thumb to hear the right verb right away.',
    steps: [
      {
        label: 'Cut out the "of" phrase',
        detail: 'Read it without the middle words: "The list ___ posted beside the front window."',
      },
      {
        label: 'Pick the singular verb',
        detail: 'One list -> "is". Choices "are", "were", and "have been" are all plural.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '"are" is plural and mistakenly matches "IDs and clearances" instead of "list".',
      },
      {
        choiceIndex: 1,
        reason: '"were" is plural past tense, which doesn\'t match the singular subject "list".',
      },
      {
        choiceIndex: 3,
        reason: '"have been" is plural; the singular form would be "has been".',
      },
    ],
    memoryRule: 'Ignore words after "of" when deciding between singular and plural verbs.',
  },
  {
    id: 'eng-17',
    subject: 'english',
    level: 'both',
    topic: 'Verb Tenses (Past Perfect)',
    relatedLessonId: '11.1',
    prompt: 'Choose the correct verb tense: "By the time the supervisor arrived at 8 a.m., the clerks ___ the morning files."',
    choices: ['sort', 'have sorted', 'had sorted', 'will sort'],
    correctIndex: 2,
    explanationTitle: 'Two Past Events: The Earlier One Uses "Had"',
    plainIntro:
      'When a sentence compares two finished moments in the past, use "had + past participle" for the action that finished FIRST.',
    visualDiagram: `Earlier past:   clerks finished sorting  ->  HAD SORTED
Later past:     supervisor arrived (8 a.m.)`,
    diagramCaption: 'Two past actions on one timeline? Put "had" on the older one.',
    steps: [
      {
        label: 'Find the tense anchor',
        detail: '"arrived" is simple past, so the whole sentence sits in the past.',
      },
      {
        label: 'Spot which action happened first',
        detail: 'Sorting finished BEFORE the supervisor arrived, so use past perfect: "had sorted".',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '"sort" is present tense and doesn\'t match "arrived".',
      },
      {
        choiceIndex: 1,
        reason: '"have sorted" connects to NOW (present perfect), not to a past event like "arrived".',
      },
      {
        choiceIndex: 3,
        reason: '"will sort" is future tense, which clashes with "By the time the supervisor arrived".',
      },
    ],
    memoryRule: 'Earlier of two past actions = HAD + past participle ("had sorted").',
  },
  {
    id: 'eng-18',
    subject: 'english',
    level: 'both',
    topic: 'Adjectives vs. Adverbs (Good vs. Well)',
    relatedLessonId: '11.3',
    prompt: 'Choose the correct word: "Even after a long afternoon of interviews, Marco spoke ___ in front of the panel."',
    choices: ['good', 'well', 'clear', 'calm'],
    correctIndex: 1,
    explanationTitle: 'Use "Well" to Describe an Action Verb',
    plainIntro:
      'In casual speech people often say "spoke good", but formal grammar tests check whether you know "good" describes a noun while "well" describes a verb.',
    visualDiagram: `Good  -> describes a NOUN    ("a good speaker", "a good answer")
Well  -> describes a VERB    ("spoke well", "wrote well")`,
    diagramCaption: 'Ask: am I describing a thing or HOW someone did an action?',
    steps: [
      {
        label: 'Check what the blank modifies',
        detail: 'The blank describes HOW Marco "spoke". "Spoke" is an action verb.',
      },
      {
        label: 'Pick the adverb form',
        detail: 'Only "well" is an adverb here. "Good", "clear", and "calm" are adjectives.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '"good" is an adjective; it describes nouns like "speech", not the verb "spoke".',
      },
      {
        choiceIndex: 2,
        reason: '"clear" is an adjective. The adverb form needed after "spoke" is "clearly".',
      },
      {
        choiceIndex: 3,
        reason: '"calm" is an adjective. The adverb form needed after "spoke" is "calmly".',
      },
    ],
    memoryRule: 'Good describes a thing (noun). Well describes how you do something (verb).',
  },
  {
    id: 'eng-19',
    subject: 'english',
    level: 'both',
    topic: 'Parallel Structure',
    relatedLessonId: '11.5',
    prompt: 'Which sentence uses CORRECT parallel structure?',
    choices: [
      'The clerk enjoys typing memos, filing receipts, and to answer calls.',
      'The clerk enjoys typing memos, filing receipts, and answering calls.',
      'The clerk enjoys to type memos, filing receipts, and answering calls.',
      'The clerk enjoys typing memos, to file receipts, and answers calls.',
    ],
    correctIndex: 1,
    explanationTitle: 'Items in a List Must Wear the Same Grammar Pattern',
    plainIntro:
      'Think of a list like matching uniforms. If item 1 uses -ing and item 2 uses -ing, item 3 has to use -ing too.',
    visualDiagram: `typing memos   (-ing)
filing receipts (-ing)
answering calls (-ing)  -> ALL MATCH`,
    diagramCaption: 'Never mix -ing verbs, "to + verb", and plain verbs in the same list.',
    steps: [
      {
        label: 'Scan the verb form of each item in the list',
        detail: 'Look at the three actions after "enjoys".',
      },
      {
        label: 'Pick the sentence where all three match',
        detail: 'Only Choice B keeps all three in the -ing form: typing, filing, and answering.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Breaks pattern on the last item: "typing", "filing", and "to answer" don\'t match.',
      },
      {
        choiceIndex: 2,
        reason: 'Starts with "to type" and then switches to -ing forms ("filing", "answering").',
      },
      {
        choiceIndex: 3,
        reason: 'Uses three different forms in one list: "typing", "to file", and "answers".',
      },
    ],
    memoryRule: 'Lists need matching endings: all -ing, all "to + verb", or all plain verbs.',
  },
  {
    id: 'eng-20',
    subject: 'english',
    level: 'both',
    topic: 'Prefixes & Word Roots',
    relatedLessonId: '12.2',
    prompt: 'The root "bene-" means "good" or "well". Based on that root, what does the word "beneficial" most closely mean?',
    choices: [
      'Harmful or risky',
      'Helpful or producing good results',
      'Hard to read or understand',
      'Happening twice a year',
    ],
    correctIndex: 1,
    explanationTitle: 'Use Familiar Cousin Words to Crack Unknown Vocabulary',
    plainIntro:
      'Even if you blank on a test word, link its root to words you already know: "benefit", "benefactor", and "benevolent" all start with "bene-" and carry a positive meaning.',
    visualDiagram: `bene- (good / well)
  -> benefit    (something good you gain)
  -> benevolent (kind, wanting good for others)
  -> beneficial (helpful, bringing good results)`,
    diagramCaption: 'One root helps you figure out a whole family of test words.',
    steps: [
      {
        label: 'Check the meaning of the root',
        detail: '"bene-" means good or well.',
      },
      {
        label: 'Match the positive choice',
        detail: 'Only "helpful or producing good results" matches a "good" root.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Harmful or risky would match a negative root like "mal-" (malpractice, malfunction).',
      },
      {
        choiceIndex: 2,
        reason: 'Hard to read or understand relates to words like "obscure" or "illegible", not "bene-".',
      },
      {
        choiceIndex: 3,
        reason: 'Twice a year is "biannual" or "semiannual" ("bi-" / "semi-"), not "bene-".',
      },
    ],
    memoryRule: '"bene-" = good/helpful. "mal-" = bad/harmful.',
  },
  {
    id: 'eng-21',
    subject: 'english',
    level: 'both',
    topic: 'Antonyms (Opposite Meaning)',
    relatedLessonId: '12.3',
    prompt: 'Choose the word that is MOST OPPOSITE in meaning to "scarce" in the sentence: "During the dry months, clean water becomes scarce in the upland barangay."',
    choices: ['limited', 'abundant', 'fragile', 'distant'],
    correctIndex: 1,
    explanationTitle: 'Check Whether the Question Asks for SAME or OPPOSITE',
    plainIntro:
      'First figure out what "scarce" means in the sentence: during dry months, clean water is hard to find and in short supply. Since the prompt asks for the OPPOSITE, look for "plenty".',
    visualDiagram: `scarce  = in short supply / hard to find
opposite = abundant (plentiful / more than enough)`,
    diagramCaption: 'Always double-check if the item says SYNONYM (same) or ANTONYM (opposite).',
    steps: [
      {
        label: 'Define "scarce" from context',
        detail: 'Dry months mean little rain, so clean water is low in supply.',
      },
      {
        label: 'Flip it to the opposite',
        detail: 'The opposite of low supply is "abundant" (plentiful).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '"limited" is a synonym (same meaning) of "scarce", which is the classic opposite-question trap.',
      },
      {
        choiceIndex: 2,
        reason: '"fragile" means easily broken, which isn\'t the opposite of scarce.',
      },
      {
        choiceIndex: 3,
        reason: '"distant" talks about faraway location, not quantity or supply.',
      },
    ],
    memoryRule: 'Circle "OPPOSITE" before picking; the synonym trap is almost always Choice A.',
  },
];
