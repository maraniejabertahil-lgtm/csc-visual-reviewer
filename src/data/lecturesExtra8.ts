import { FullLecture } from '../types';

export const EXTRA_LECTURES_8: Record<string, FullLecture> = {
  '9.1': {
    id: '9.1',
    code: '9.1',
    title: 'The 8 Parts of Speech in Everyday Words',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Forget memorizing textbook definitions. Every English word simply plays one of 8 everyday jobs inside a sentence.',
    sections: [
      {
        heading: '1. All 8 Jobs in One Glance',
        paragraphs: [
          'Read each job with its everyday example — one word can even change jobs depending on how it is used:',
        ],
        diagramLabel: 'The 8 Parts of Speech',
        diagram: `1. NOUN         (names a person/place/thing/idea)  clerk, Cebu, honesty
2. PRONOUN      (replaces a noun)                  she, they, it, who
3. VERB         (action or state of being)         write, run, is, were
4. ADJECTIVE    (describes a NOUN/pronoun)         neat form, fast car
5. ADVERB       (describes VERB/adj/adverb)        types quickly, very neat
6. PREPOSITION  (shows time/place relationship)    in, on, at, under, to
7. CONJUNCTION  (joins words or clauses)           and, but, or, because
8. INTERJECTION (short sudden feeling)             Oh!, Wow!, Ouch!`,
      },
      {
        heading: '2. Quick Trick: Check the Word’s JOB, Not Its Spelling',
        paragraphs: [
          'Notice how the exact same word “FAST” changes jobs in two sentences:',
        ],
        bullets: [
          '“She drives a FAST car.” (describes the noun “car” → ADJECTIVE)',
          '“She drives FAST.” (describes the verb “drives” → ADVERB)',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Trap: Not Every “-ly” Word Is an Adverb!',
        paragraphs: [
          'Words like “friendly,” “lovely,” and “daily” (as in “daily report”) end in “-ly” yet describe nouns — so they are ADJECTIVES!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 9.1',
      lines: [
        'Noun = name · Pronoun = stand-in · Verb = action/be',
        'Adjective describes a NOUN · Adverb describes a VERB/adj/adverb',
        'Always check what job the word does in THAT exact sentence',
      ],
    },
    practiceSubject: 'english',
  },

  '9.2': {
    id: '9.2',
    code: '9.2',
    title: 'Finding the True Subject & Verb',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Every grammar error becomes easy to spot once you find the sentence’s skeleton: WHO (subject) + DID WHAT (verb).',
    sections: [
      {
        heading: '1. The 2-Question Skeleton Test',
        paragraphs: [
          'Step 1: Find the VERB (the action word, or am/is/are/was/were). Step 2: Ask “WHO or WHAT does that verb?” — the answer is your TRUE subject!',
        ],
        diagramLabel: 'Find the Verb FIRST, Then Ask WHO?',
        diagram: `Sentence:  "On the top shelf sit three dusty binders."
  Step 1 (Verb):       sit
  Step 2 (WHO sits?):  "three dusty binders"  (plural!)
  (NOT "shelf" — "On the top shelf" is just a place clue!)

Sentence:  "There ARE four applicants waiting outside."
  Step 1 (Verb):       are
  Step 2 (WHO waits?): "four applicants" (plural → ARE!)`,
      },
      {
        heading: '2. Watch Out for “There is / There are” & Questions',
        paragraphs: [
          'In sentences starting with “There” or “Here,” the true subject hides AFTER the verb! Flip questions into plain statements to find the subject cleanly:',
        ],
        bullets: [
          '“Here IS your receipt.” (subject = receipt, singular → IS)',
          '“Where ARE the signed copies?” → Flip: “The signed copies ARE where?” (copies = plural → ARE)',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Trap: Picking the First Noun You See',
        paragraphs: [
          'The first noun is NOT always the subject! Cross out opening place/time phrases (“At the corner of the street…”) before hunting for the subject.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 9.2',
      lines: [
        'Find the verb first, then ask “WHO or WHAT + verb?”',
        'With “There / Here,” the true subject sits AFTER the verb',
        'Ignore opening phrases starting with in / on / at / under / near',
      ],
    },
    practiceSubject: 'english',
  },

  '9.3': {
    id: '9.3',
    code: '9.3',
    title: 'Sentence Fragments & Run-On Sentences',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'A complete sentence needs 3 things: a subject, a verb, and a COMPLETE thought. Missing one makes a fragment; gluing two together wrongly makes a run-on.',
    sections: [
      {
        heading: '1. Fragment vs. Complete Sentence vs. Run-On',
        paragraphs: [
          'Read these 3 side by side and feel the difference immediately:',
        ],
        diagramLabel: 'Spot All 3 Sentence Shapes',
        diagram: `FRAGMENT (incomplete — leaves you hanging!):
  ✗ "Because she submitted the report late."   (So what happened?!)
  ✗ "Running down the hallway quickly."        (Who?! Missing subject!)

COMPLETE SENTENCE (subject + verb + full idea):
  ✓ "She missed the deadline because she submitted the report late."

RUN-ON / COMMA SPLICE (two full sentences jammed together!):
  ✗ "He finished early, he went home."         (comma alone is too weak!)`,
      },
      {
        heading: '2. Three Legal Ways to Fix a Run-On Sentence',
        paragraphs: [
          'Never join two complete sentences with just a comma. Pick one of these 3 clean fixes:',
        ],
        bullets: [
          'Period (.): “He finished early. He went home.”',
          'Semicolon (;): “He finished early; he went home.”',
          'Comma + FANBOYS (for, and, nor, but, or, yet, so): “He finished early, so he went home.”',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for Starter Words That Create Fragments',
        paragraphs: [
          'Words like “because,” “although,” “when,” “if,” “since,” and “while” turn a complete thought into a dependent clause — it MUST be attached to a main sentence!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 9.3',
      lines: [
        'Complete sentence = Subject + Verb + Complete Thought',
        'A comma alone CANNOT join two full sentences (comma splice!)',
        'Fix run-ons with: period (.) · semicolon (;) · comma + FANBOYS',
      ],
    },
    practiceSubject: 'english',
  },

  '10.1': {
    id: '10.1',
    code: '10.1',
    title: 'Singular vs. Plural Basics',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Remember the funny mirror rule of English present tense: nouns ADD “-s” to become plural, while verbs DROP “-s” to become plural!',
    sections: [
      {
        heading: '1. The One-S Seesaw Rule',
        paragraphs: [
          'In simple present tense, almost every normal pair has ONE letter “-s” — either on the noun OR on the verb, rarely on both:',
        ],
        diagramLabel: 'The Seesaw (Only ONE “-s” Needed!)',
        diagram: `SINGULAR (1):   The clerk   WORKS   every day.   (-s on VERB)
PLURAL   (2+):  The clerks  WORK    every day.   (-s on NOUN)

Helper verbs (singular vs. plural):
  SINGULAR:  is · was · has · does · goes
  PLURAL:    are · were · have · do · go`,
      },
      {
        heading: '2. Tricky Irregular Plurals',
        paragraphs: [
          'Some nouns change spelling instead of adding “-s” — do NOT assume a word without “-s” is singular:',
        ],
        bullets: [
          'child → children · person → people · man → men · woman → women',
          'foot → feet · tooth → teeth · mouse → mice · criterion → criteria',
          'datum → data (often plural in formal writing) · phenomenon → phenomena',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “I” and “You”!',
        paragraphs: [
          'Even though “I” and “you” mean one person, in present tense they act like plural verbs: “I work,” “You work,” “You are,” “I have” (never “I works” or “You is”!).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 10.1',
      lines: [
        'Seesaw rule: clerk WORKS (singular) · clerks WORK (plural)',
        'Irregular plurals: children, people, men, women, criteria, phenomena',
        'I and You take base verbs (work, have, do) — never add “-s”',
      ],
    },
    practiceSubject: 'english',
  },

  '11.1': {
    id: '11.1',
    code: '11.1',
    title: 'Past, Present, Future & Perfect Tenses (Timeline)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 5,
    level: 'both',
    preview:
      'Stop picking verb tenses by sound. Look at the TIME CLUE WORD in the sentence and place the action on one simple left-to-right timeline.',
    sections: [
      {
        heading: '1. The Left-to-Right Tense Timeline',
        paragraphs: [
          'Every English verb tense simply marks WHERE an action sits on a timeline:',
        ],
        diagramLabel: 'PAST ◄────────── NOW ──────────► FUTURE',
        diagram: `PAST PERFECT ("had + past participle"):
  The EARLIER of two past actions!
  "By the time she arrived, the meeting HAD STARTED."
  (1st: started → HAD STARTED  ·  2nd: arrived → simple past)

SIMPLE PAST ("-ed" / irregular):
  Finished action at a definite past time.
  Clues: yesterday, last week, in 2020, two days ago.

PRESENT PERFECT ("has/have + past participle"):
  Started in past & continues NOW, OR exact time not stated.
  Clues: since, for, already, yet, ever, never, so far.
  "She HAS WORKED here since 2021."

SIMPLE PRESENT: habits / general facts (every day, always, usually).
SIMPLE FUTURE: "will + base verb" (tomorrow, next month, soon).`,
      },
      {
        heading: '2. Classic CSC Time-Clue Pairs',
        paragraphs: [
          'Use these quick triggers to lock the right tense immediately:',
        ],
        bullets: [
          '“yesterday / last week / ago” → ALWAYS Simple Past (“went,” NOT “has gone”).',
          '“since 2022 / for 3 years” → Present Perfect (“has lived / have worked”).',
          '“by the time [past event]” → Past Perfect (“had finished”!).',
          '“by next Friday” → Future Perfect (“will have finished”).',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Irregular Past-Participle Traps',
        paragraphs: [
          'After has/have/had, NEVER use the simple past! Watch these common errors: has GONE (not has went) · has WRITTEN (not has wrote) · has TAKEN (not has took) · has BROKEN (not has broke) · has SEEN (not has saw).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 11.1',
      lines: [
        'Finished past time (yesterday, last year) → Simple Past',
        'Since / for / already / yet → has/have + past participle',
        '2 past actions: EARLIER action = HAD + past participle',
        'After has/have/had: gone, written, taken, seen, broken (NEVER went/wrote/saw!)',
      ],
    },
    practiceSubject: 'english',
  },

  '11.3': {
    id: '11.3',
    code: '11.3',
    title: 'Adjectives vs. Adverbs (good vs. well)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'One tiny question separates adjectives from adverbs: “Am I describing a THING (noun), or HOW an action was done (verb)?”',
    sections: [
      {
        heading: '1. Good vs. Well (And Bad vs. Badly)',
        paragraphs: [
          'Look closely at what word the blank is describing:',
        ],
        diagramLabel: 'Noun = Adjective  ·  Action = Adverb',
        diagram: `GOOD (adjective — describes a NOUN or pronoun):
  "She did a GOOD job."          (describes "job")
  "The food tastes GOOD."        (after linking verb "taste/smell/look/feel")

WELL (adverb — describes an ACTION / verb):
  "She performed WELL."          (HOW did she perform?)
  "He speaks English WELL."      (HOW does he speak?)
  (Exception: "well" also means "in good health" → "I feel well.")

BAD vs. BADLY:
  "I feel BAD about the mistake." (feeling/linking verb → adjective!)
  "She sang BADLY."               (describes action "sang" → adverb!)`,
      },
      {
        heading: '2. Comparing 2 Things vs. 3+ Things',
        paragraphs: [
          'Check the count before choosing -er/-est or more/most:',
        ],
        bullets: [
          '2 items → use COMPARATIVE (-er / more): “taller,” “more careful.”',
          '3 or more items → use SUPERLATIVE (-est / most): “tallest,” “most careful.”',
          'NEVER double up! Cross out “more better,” “most tallest,” and “more easier” instantly.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch “Fewer” vs. “Less”',
        paragraphs: [
          'Use FEWER for things you can count individually (“fewer mistakes,” “fewer forms”). Use LESS for uncountable amounts (“less water,” “less time,” “less sugar”).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 11.3',
      lines: [
        'good / bad = describe nouns or follow look/feel/taste/smell',
        'well / badly = describe HOW an action is done',
        '2 things = -er/more · 3+ things = -est/most (never “more better”!)',
      ],
    },
    practiceSubject: 'english',
  },

  '11.5': {
    id: '11.5',
    code: '11.5',
    title: 'Parallel Structure & Correct Punctuation',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Items in a list must wear the exact same grammar outfit — all “-ing,” all nouns, or all “to + verb.” Fixing uneven lists is one of the fastest error-spotting wins.',
    sections: [
      {
        heading: '1. Parallel Structure (Matching Grammar Outfits)',
        paragraphs: [
          'Whenever you see “and,” “or,” or a list of 3 items, make sure every item uses the EXACT same form:',
        ],
        diagramLabel: 'Spot the Odd One Out!',
        diagram: `✗ WRONG:  "Her duties are typing memos, filing records, and to answer calls."
           (-ing)         (-ing)            (to + verb — MISMATCH!)

✓ RIGHT:  "Her duties are typing memos, filing records, and answering calls."
           (-ing)         (-ing)            (-ing — ALL MATCH!)

Also watch paired connectors (both…and, not only…but also, either…or):
  ✓ "He is NOT ONLY smart BUT ALSO hardworking."  (adj + adj!)`,
      },
      {
        heading: '2. High-Frequency Punctuation Rules',
        paragraphs: [
          'Focus on these 4 marks that appear most often on CSC items:',
        ],
        bullets: [
          'Apostrophe (’): shows ownership (“the clerk’s desk”) or contraction (“it’s = it is”). NEVER use it just to make normal plurals (“1990s,” NOT “1990’s”).',
          'Its vs. It’s: “The office closed ITS door” (ownership — no apostrophe!) vs. “IT’S raining” (it is).',
          'Semicolon (;): joins two closely related complete sentences without “and/but.”',
          'Colon (:): introduces a list or explanation ONLY after a complete sentence.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch “Its’” — That Word Does NOT Exist!',
        paragraphs: [
          'If you ever see “its’” (apostrophe after the s) inside Choices A–D, cross it out instantly — it is never correct English.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 11.5',
      lines: [
        'Lists must match form: all -ing, all “to + verb,” or all nouns',
        'its = belongs to it · it’s = it is · “its’” never exists!',
        'Semicolon joins 2 full sentences · Colon follows a full sentence before a list',
      ],
    },
    practiceSubject: 'english',
  },

  '12.2': {
    id: '12.2',
    code: '12.2',
    title: 'Prefixes, Suffixes & Common Word Roots',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Big intimidating English words are usually just Lego bricks snapped together. Split the prefix (front) + root (middle) + suffix (end) to decode words you have never seen before.',
    sections: [
      {
        heading: '1. Decode Big Words Like Lego Bricks',
        paragraphs: [
          'Watch how slicing a scary word unlocks its meaning immediately:',
        ],
        diagramLabel: 'Common Prefixes (Front Bricks)',
        diagram: `un- · in- · im- · il- · ir- · dis- · non-   =  NOT / opposite
re-     =  again (rewrite, rebuild)
pre-    =  before (preview, prevent)
post-   =  after (postpone, postwar)
mis-    =  wrongly (misplace, misunderstand)
sub-    =  under (submarine, subtotal)
bene-   =  good (benefit, benevolent)
mal-    =  bad (malpractice, malfunction)
anti-   =  against (antibiotic, antisocial)
auto-   =  self (autobiography, automatic)`,
      },
      {
        heading: '2. High-Value Word Roots (Middle Bricks)',
        paragraphs: [
          'Memorize these 8 roots — each one helps decode 10+ English vocabulary words:',
        ],
        bullets: [
          'bene / bon = good (benevolent)  ·  mal = bad (malicious)',
          'chron = time (chronological)  ·  cred = believe (credible, incredible)',
          'dict = speak/say (predict, contradict)  ·  scrib/script = write (manuscript)',
          'vis/vid = see (visible, evidence)  ·  voc = voice/call (vocal, advocate)',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for False Negatives (“Inflammable” = Flammable!)',
        paragraphs: [
          'A classic exam trap: “INFLAMMABLE” does NOT mean fireproof — it means EASILY catches fire (same as “flammable”)! Use context clues together with prefixes so you never get fooled.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 12.2',
      lines: [
        'Prefixes: un-/in-/dis- = NOT · pre- = before · post- = after · mis- = wrong',
        'Roots: bene = good · mal = bad · chron = time · cred = believe · dict = speak',
        'Suffix tells part of speech: -tion/-ment (noun) · -ous/-ful (adj) · -ly (often adv)',
      ],
    },
    practiceSubject: 'english',
  },

  '12.3': {
    id: '12.3',
    code: '12.3',
    title: 'Synonyms, Antonyms & Double-Meaning Words',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Half the errors on vocabulary items happen NOT because you didn’t know the word — but because you picked a synonym when the question asked for an ANTONYM!',
    sections: [
      {
        heading: '1. Circle “SAME” or “OPPOSITE” Before Looking at Choices',
        paragraphs: [
          'Never rush into Choices A–D until you check the direction of the question:',
        ],
        diagramLabel: 'Synonyms vs. Antonyms',
        diagram: `SYNONYM (S = SAME):       brief ↔ concise   ·   candid ↔ honest
ANTONYM (A = AGAINST):    scarce ↔ abundant ·   transparent ↔ secretive

Exam habit:
  If the question asks for OPPOSITE / ANTONYM, write a big "≠" next to it!
  Notice exam writers ALWAYS plant the synonym right there as Choice A!`,
      },
      {
        heading: '2. Handling Double-Meaning Words (Homonyms)',
        paragraphs: [
          'Common words like “bank,” “spring,” “fine,” “court,” “current,” and “object” have two completely different meanings. Read the FULL sentence to see which meaning fits:',
        ],
        bullets: [
          '“The river BANK flooded” (land beside water) vs. “deposited money at the BANK.”',
          '“He received a FINE for parking” (penalty) vs. “FINE handwriting” (delicate/good).',
          '“She will OBJECT to the plan” (verb: disagree) vs. “a heavy OBJECT” (noun: thing).',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Elimination When You Are Stuck',
        paragraphs: [
          'If two choices mean almost the exact same thing (like “tiny” and “small”), usually NEITHER one is the answer! Also match the exact part of speech (noun → noun, verb → verb).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 12.3',
      lines: [
        'Synonym = SAME meaning  ·  Antonym = OPPOSITE meaning (write ≠!)',
        'If 2 choices are near-synonyms of each other, cross both out',
        'For double-meaning words, trust the surrounding sentence context',
      ],
    },
    practiceSubject: 'english',
  },

  '13.1': {
    id: '13.1',
    code: '13.1',
    title: 'Finding the Main Idea & Author’s Purpose',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Think of the Main Idea like an umbrella that covers EVERY sentence in the paragraph — not just one tiny detail sitting inside it.',
    sections: [
      {
        heading: '1. The Umbrella Test for Main Idea',
        paragraphs: [
          'When picking the best Main Idea, eliminate choices that are EITHER too narrow (covers just 1 example) OR too broad (adds huge claims the passage never mentioned).',
        ],
        diagramLabel: 'Where Main Ideas Usually Hide',
        diagram: `        [  MAIN IDEA  ]   ◄── Umbrella covering ALL sentences!
       /       |       \\
  Detail 1  Detail 2  Detail 3

Most common hiding spots:
  • FIRST sentence (classic topic sentence)
  • LAST sentence (wraps up the point after giving examples)
  • Right AFTER a pivot word ("However," "But," "Therefore,")`,
      },
      {
        heading: '2. Author’s Purpose — The PIE Rule',
        paragraphs: [
          'Almost every reading passage tries to do ONE of these three things:',
        ],
        bullets: [
          'P — PERSUADE: wants you to agree, act, or change your mind (uses “should,” “must,” strong opinions).',
          'I — INFORM: teaches facts, rules, steps, or news neutrally (dates, numbers, explanations).',
          'E — ENTERTAIN: tells a story, humor, or personal experience for enjoyment.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “Copy-Paste Detail” Traps',
        paragraphs: [
          'Exam writers often copy a TRUE sentence straight from the middle of the paragraph as Choice B — it is TRUE, yet it is only a supporting DETAIL, not the main idea of the whole passage!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 13.1',
      lines: [
        'Main Idea = umbrella covering the whole paragraph (not too narrow or too wide)',
        'Check first sentence, last sentence, and sentences after “However / Therefore”',
        'Purpose = PIE: Persuade · Inform · Entertain',
      ],
    },
    practiceSubject: 'english',
  },
};
