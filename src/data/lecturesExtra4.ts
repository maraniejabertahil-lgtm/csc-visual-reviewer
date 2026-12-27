import { FullLecture } from '../types';

export const EXTRA_LECTURES_4: Record<string, FullLecture> = {
  '10.2': {
    id: '10.2',
    code: '10.2',
    title: 'Ignoring Extra Words (“along with,” “together with,” “of the”)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Exam writers love stuffing distracting plural nouns between the real subject and the verb. Cross out those extra phrases first, and the right verb becomes obvious.',
    sections: [
      {
        heading: '1. The Pencil Cross-Out Trick',
        paragraphs: [
          'Phrases starting with “of the,” “in the,” “on the,” “with,” “along with,” “together with,” “as well as,” “including,” or “in addition to” are EXTRA decorations. They are NOT part of the grammatical subject.',
          'Whenever you see one sitting before the blank, draw a light bracket around it and read ONLY the words before it straight into the blank.',
        ],
        diagramLabel: 'Cross Out the Extra Phrase First',
        diagram: `Sentence A:
  The manager [, along with her assistants,]  ___  attending.
  └────┬────┘  └──────── ignore this! ───────┘
  Real subject = "manager" (1 person → singular)  ──►  IS

Sentence B:
  The box [of chocolates]  ___  on the desk.
  └─┬─┘   └── ignore! ──┘
  Real subject = "box" (1 box → singular)  ──►  IS

Sentence C:
  The copies [of the report]  ___  signed yesterday.
  └───┬────┘  └── ignore! ──┘
  Real subject = "copies" (more than 1 → plural)  ──►  WERE`,
      },
      {
        heading: '2. Why “Along With” Is NOT the Same as “And”',
        paragraphs: [
          'This is one of the favorite CSC grammar traps. Only the word “and” combines two people into a plural subject. Phrases like “as well as” and “together with” leave the verb tied ONLY to the first subject.',
        ],
        bullets: [
          '“Ana AND her brothers ARE going.” (“and” = plural → ARE)',
          '“Ana, together with her brothers, IS going.” (“together with” = extra → IS)',
          '“The director, as well as the clerks, HAS arrived.” (subject = director → HAS)',
        ],
        tone: 'trap',
      },
      {
        heading: '3. Quick Exam Check',
        paragraphs: [
          'Before picking your verb, ask: “WHO or WHAT is actually doing the action?” Ignore every noun sitting right after “of,” “with,” or between two commas.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 10.2',
      lines: [
        'Cross out phrases with: of, in, with, along with, together with, as well as, including',
        'Match the verb ONLY to the real subject before the extra phrase',
        '“and” = combines (plural)  ·  “along with / as well as” = ignores extras',
      ],
    },
    practiceSubject: 'english',
  },

  '10.4': {
    id: '10.4',
    code: '10.4',
    title: 'Tricky Words (everyone, each, none, news, physics, committee)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Some words sound plural in everyday speech even when grammar treats them as singular — and vice versa. Memorize these 4 small groups and stop guessing.',
    sections: [
      {
        heading: '1. Group 1 — Always SINGULAR Indefinite Pronouns',
        paragraphs: [
          'Words ending in “-one,” “-body,” or “-thing” always point to ONE individual at a time, so they always take a singular verb (is, was, has, goes).',
        ],
        diagramLabel: 'Always Singular — No Exceptions!',
        diagram: `each · every · everyone · everybody · everything
someone · somebody · something · anyone · anybody · anything
no one · nobody · nothing · either (alone) · neither (alone)

Examples:
  ✓ Everyone in the office  HAS  submitted the form.   (NOT have!)
  ✓ Each of the clerks      IS   assigned a counter.   (NOT are!)
  ✓ Neither of the plans    WORKS well.                (NOT work!)`,
      },
      {
        heading: '2. Group 2 — Ends in “-s” But Means ONE Thing',
        paragraphs: [
          'Do not let a trailing letter “-s” trick your eye! These nouns name ONE subject, topic, or thing — so use a singular verb:',
        ],
        bullets: [
          'news → “The news IS good.”',
          'mathematics, physics, economics, politics, ethics → “Physics IS challenging.”',
          'measles, mumps, billiards, gymnastics → “Measles IS contagious.”',
          'Exceptions (always plural unless you say “a pair of”): scissors, pants, eyeglasses, trousers → “The scissors ARE sharp,” BUT “A pair of scissors IS on the table.”',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Group 3 — Collective Nouns & “None / Some / All / Most”',
        paragraphs: [
          'Collective nouns (committee, team, jury, family, crowd, audience) act as a SINGLE unit most of the time, so they take a singular verb unless the sentence clearly talks about members acting separately:',
        ],
        bullets: [
          'Acting as ONE unit (singular): “The committee HAS reached its decision.”',
          'Acting SEPARATELY (plural): “The committee ARE disagreeing on their opinions.”',
          'For “none, some, most, all, half” → LOOK AT THE NOUN AFTER “OF”: “None of the water IS cold” (water = uncountable → singular) vs. “None of the papers ARE missing” (papers = countable plural → plural).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 10.4',
      lines: [
        'each / every / everyone / nobody / either / neither (alone) = SINGULAR',
        'news, physics, mathematics, economics, politics = SINGULAR',
        'committee / team / jury = SINGULAR when acting as one group',
        'some / all / most / none + OF = match the noun right after “of”',
      ],
    },
    practiceSubject: 'english',
  },

  '11.2': {
    id: '11.2',
    code: '11.2',
    title: 'Pronouns Matching the Right Person (he/him, their/its, who/whom)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 5,
    level: 'both',
    preview:
      'Stop guessing between “I” and “me,” “who” and “whom,” or “his/her” and “their.” Three tiny cover-and-replace tests solve every pronoun question in seconds.',
    sections: [
      {
        heading: '1. Subject vs. Object Pronouns (The Cover-Up Test)',
        paragraphs: [
          'Subject pronouns (I, he, she, we, they) DO the action. Object pronouns (me, him, her, us, them) RECEIVE the action or sit right after a preposition (to, for, with, between, from, by).',
          'When two names are joined by “and,” mentally COVER the other person’s name and read only the pronoun out loud.',
        ],
        diagramLabel: 'Cover the Other Name!',
        diagram: `Test 1:  The manager praised  [Ana and]  ( I / me ).
  Cover "Ana and":  "The manager praised ME."  (NOT "praised I"!)
  ──►  Answer:  me ✓

Test 2:  Between  [you and]  ( I / me ), the rule is simple.
  After a preposition ("between"), ALWAYS use object pronoun!
  ──►  Answer:  me ✓   ("Between you and I" is a classic trap!)

Test 3:  [Ana and]  ( I / me )  filed the report.
  Cover "Ana and":  "I filed the report."  (NOT "me filed"!)
  ──►  Answer:  I ✓`,
      },
      {
        heading: '2. Who vs. Whom (The HE / HIM Test)',
        paragraphs: [
          'Every “who / whom” question turns effortless with one swap: if the sentence fits HE (subject), use WHO. If it fits HIM (object), use WHOM. Notice both hiM and whoM end with the letter M!',
        ],
        diagramLabel: 'HE → WHO  ·  HIM → WHOM',
        diagram: `Example A:  ( Who / Whom )  called the office?
  Test:  "HE called the office."  (fits HE)  ──►  WHO ✓

Example B:  To  ( who / whom )  did you send the letter?
  Rearrange:  "You sent the letter to HIM."  (fits HIM)  ──►  WHOM ✓

Memory hook:  hiM  =  whoM  (both end in M!)`,
        tone: 'tip',
      },
      {
        heading: '3. Matching Singular vs. Plural (Antecedent Agreement)',
        paragraphs: [
          'In formal CSC English grammar, a singular noun or singular indefinite pronoun (each, every, everyone, anybody, neither) MUST pair with a singular pronoun — NOT “their”:',
        ],
        bullets: [
          '✗ Trap: “Every employee must submit THEIR attendance sheet.”',
          '✓ Formal CSC English: “Every employee must submit HIS OR HER attendance sheet.”',
          '✓ Company/committee as ONE group: “The agency released ITS annual report.” (NOT “their”)',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 11.2',
      lines: [
        'Cover the other name to pick I vs. me / he vs. him / she vs. her',
        'After prepositions (between, to, for, with) → ALWAYS object form (me, him, her, us, them)',
        'HE = WHO  ·  HIM = WHOM (both end in M!)',
        'every / each / everyone → his or her (singular)  ·  one agency → its',
      ],
    },
    practiceSubject: 'english',
  },

  '11.4': {
    id: '11.4',
    code: '11.4',
    title: 'Prepositions (in, on, at) & Confused Words (affect/effect, then/than)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 5,
    level: 'both',
    preview:
      'IN, ON, and AT follow a simple BIG-to-SMALL pyramid. Pair that with a quick cheat sheet for the 6 most commonly swapped English word pairs on the CSC exam.',
    sections: [
      {
        heading: '1. The IN / ON / AT Pyramid (BIG → MEDIUM → SMALL)',
        paragraphs: [
          'Both time and place shrink smoothly from IN (widest) down to ON (middle) down to AT (exact pinpoint):',
        ],
        diagramLabel: 'Zoom In From Wide to Exact',
        diagram: `        /  IN  \\        ◄── BIG / GENERAL
       /  2026  \\           Months, Years, Centuries, Seasons
      / May, PH  \\          Countries, Cities, Enclosed Rooms
     /------------\\
    /      ON      \\    ◄── MEDIUM / SPECIFIC
   / Monday, May 12 \\       Days of the week, Exact Dates
  / Rizal Ave, table \\      Streets/Avenues, Flat Surfaces
 /--------------------\\
/          AT          \\ ◄── SMALL / EXACT PINPOINT
  8:00 AM, noon, night       Clock Times, Exact Addresses
  at the gate, at home       Specific Points / Spots`,
      },
      {
        heading: '2. The 6 Most Confused English Word Pairs',
        paragraphs: [
          'Check these 6 word pairs slowly — almost every CSC English exam tests at least one of them:',
        ],
        diagramLabel: 'Side-by-Side Quick Guide',
        diagram: `1. AFFECT (verb = Action) vs. EFFECT (noun = End result)
   "The rain will AFFECT the schedule."  /  "The rain had an EFFECT."

2. THEN (time / next step) vs. THAN (comparison)
   "Read first, THEN answer."  /  "She runs faster THAN Ben."

3. ACCEPT (receive / agree) vs. EXCEPT (leave out)
   "ACCEPT the invitation."  /  "Everyone went EXCEPT Marco."

4. PRINCIPAL (head / main / "your pal") vs. PRINCIPLE (moral rule)
   "The school PRINCIPAL"  /  "A man of honesty and PRINCIPLE."

5. LOOSE (not tight — extra "o" = roomy!) vs. LOSE (misplace / not win)
   "My belt is LOOSE."  /  "Do not LOSE your ID."

6. THEIR (belongs to them) · THERE (place) · THEY’RE (they are)
   "THEY’RE placing THEIR bags over THERE."`,
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “IN the Morning” vs. “AT Night”',
        paragraphs: [
          'Say: “in the morning,” “in the afternoon,” “in the evening,” BUT “at night,” “at noon,” and “at midnight.” Also remember: if you add a day name (“Monday morning”), it becomes ON (“on Monday morning”).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 11.4',
      lines: [
        'IN = big (years/months/cities) · ON = medium (days/dates/streets) · AT = exact (clock times/spots)',
        'Affect = Action (verb) · Effect = End result (noun)',
        'Then = time · Than = compare · Accept = take · Except = exclude',
        'Loose = roomy (2 O’s) · Lose = misplace · Principal = main/pal · Principle = rule',
      ],
    },
    practiceSubject: 'english',
  },

  '12.1': {
    id: '12.1',
    code: '12.1',
    title: 'Guessing Unknown Words Using Context Clues',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'You will always meet at least a few unfamiliar English words on the exam. Do NOT panic — the sentence almost always drops a free clue right next to the word.',
    sections: [
      {
        heading: '1. The 4 Free Clues Hidden Inside Every Sentence',
        paragraphs: [
          'Good readers do not memorize a dictionary. They hunt for signal words right before or after the mystery word:',
        ],
        diagramLabel: '4 Context Clue Signals',
        diagram: `1. DEFINITION / RESTATEMENT  (clue words: "is," "or," commas, dashes)
   "The clerk was FRUGAL, or careful with spending, every month."
   ──►  FRUGAL = careful with money / thrifty.

2. EXAMPLE  (clue words: "such as," "for example," "like," "including")
   "Avoid NOXIOUS fumes such as exhaust smoke and harsh bleach."
   ──►  NOXIOUS = harmful / poisonous.

3. CONTRAST / OPPOSITE  (clue words: "but," "although," "however," "unlike," "yet")
   "ALTHOUGH usually GREGARIOUS, he stayed unusually quiet today."
   ──►  Opposite of "quiet" = friendly / outgoing / talkative!

4. CAUSE & EFFECT / TONE  (clue words: "because," "therefore," "so," "since")
   "BECAUSE the road was TREACHEROUS, drivers slowed down carefully."
   ──►  Causes slow careful driving = dangerous / slippery!`,
      },
      {
        heading: '2. The Blank-Out Replacement Test',
        paragraphs: [
          'When you are unsure between two choices, hide the mystery word with your finger and insert a simple everyday word that keeps the sentence natural. Then pick the choice closest to your simple word.',
        ],
        bullets: [
          'Check positive vs. negative mood first (+ or −). If the sentence sounds negative, cross out all positive choices right away.',
          'Never pick a choice just because it “sounds smart” or repeats part of the spelling of the mystery word.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for Contrast Words!',
        paragraphs: [
          'In the exam, contrast clues (“although,” “unlike,” “despite,” “however”) are the #1 trap: hurried readers grab the word’s exact OPPOSITE instead of flipping it! Always circle “although / but / unlike” before choosing.',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 12.1',
      lines: [
        'or / commas = same meaning  ·  such as / like = examples',
        'but / although / unlike / however = OPPOSITE meaning',
        'Always check tone (+ positive vs. − negative) to cut wrong choices in half',
      ],
    },
    practiceSubject: 'english',
  },

  '15.3': {
    id: '15.3',
    code: '15.3',
    title: 'May vs. Mayroon & Kung vs. Kong',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 4,
    level: 'both',
    preview:
      'Two of the easiest guaranteed points in Filipino Wastong Gamit: check the word right AFTER may/mayroon, and translate kung/kong into English (“if” vs. “my”).',
    sections: [
      {
        heading: '1. May vs. Mayroon (Look at the Word RIGHT AFTER)',
        paragraphs: [
          'Never guess by ear! Only check the single word sitting directly AFTER the blank:',
        ],
        diagramLabel: 'The Word-Right-After Test',
        diagram: `Use MAY when followed directly by:
  • Pangngalan (noun)      → MAY bagong memo sa mesa.
  • Pandiwa (verb)         → MAY pumunta kanina.
  • Pang-uri (adjective)   → MAY magandang balita.
  • "sa" / "mga"           → MAY mga papel na kulang.

Use MAYROON when followed directly by:
  • Maikling kataga/panghalip (pa, na, ba, po, din, rin, ka, siya, ako, tayo)
    → MAYROON ka bang lapis?   ·   MAYROON pa po ba?
  • Kapag nag-iisa sa dulo ng pangungusap (answers a question)
    → "May papel ka ba?" — "Oo, MAYROON."`,
      },
      {
        heading: '2. Kung vs. Kong (The 1-Second English Swap Test)',
        paragraphs: [
          'Just test which English word fits the sentence — never guess by pronunciation because they sound almost identical when spoken fast:',
        ],
        diagramLabel: 'IF = KUNG  ·  MY (ko + ng) = KONG',
        diagram: `KUNG  =  English "IF" (tells a condition / pagpapasubali)
  "Sabihin mo KUNG handa ka na."   (Tell me IF you are ready.)
  "KUNG uulan bukas, magdala ng payong."

KONG  =  "ko + ng" (English "MY" / gawa ko)
  "Ito ang paborito KONG aklat."   (This is MY favorite book.)
  "Nagawa KONG tapusin ang ulat."  (I was able to finish = gawa ko + ng)`,
        tone: 'tip',
      },
      {
        heading: '3. Watch Out for “Mayroong” / “Meron”',
        paragraphs: [
          'In casual texting people type “meron,” but in formal Civil Service Filipino always pick “MAYROON.” Also check carefully: “Mayroong bisita” is acceptable when using the linker “-ng,” but the exam almost always contrasts plain “MAY bisita” (preferred) vs. “MAYROON ka bang bisita.”',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 15.3',
      lines: [
        'MAY + noun / verb / adjective / sa / mga',
        'MAYROON + short particle/pronoun (ba, na, pa, ka, siya, ako) or alone',
        'KUNG = “if” (condition)  ·  KONG = “ko + ng” (“my” / action by me)',
      ],
    },
    practiceSubject: 'filipino',
  },

  '15.4': {
    id: '15.4',
    code: '15.4',
    title: 'Pinto/Pintuan, Walis/Walisin/Walisan, Subukin/Subukan',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 5,
    level: 'both',
    preview:
      'These classic Filipino look-alike word pairs are favorites on EVERY Civil Service exam. Learn the exact object-vs.-place distinction once and never confuse them again.',
    sections: [
      {
        heading: '1. Pinto vs. Pintuan (and Hagdan vs. Hagdanan)',
        paragraphs: [
          'Remember: the shorter word names the PART/OBJECT itself; the longer word with “-AN” names the OPENING, FRAME, or PLACE around it:',
        ],
        diagramLabel: 'Object vs. Opening / Structure',
        diagram: `PINTO    = the door panel itself (wood/glass you open, close, knock on, lock)
           "Isara mo ang PINTO."  ·  "Kumatok siya sa PINTO."

PINTUAN  = the doorway / opening where people stand or pass through
           "Huwag humarang sa PINTUAN."  ·  "Nakatayo siya sa PINTUAN."

Bonus twin — HAGDAN vs. HAGDANAN:
  HAGDAN   = the steps/stairs you climb  ("Umakyat siya sa HAGDAN.")
  HAGDANAN = the staircase/area housing the steps`,
      },
      {
        heading: '2. Walis / Walisin / Walisan (The -IN vs. -AN Rule)',
        paragraphs: [
          'This single rule solves half of Filipino verb-choice questions on the exam:',
        ],
        diagramLabel: '-IN = Thing Removed  ·  -AN = Place / Surface',
        diagram: `WALIS    = the broom (noun)
           "Kunin mo ang WALIS."

WALISIN  = sweep the DIRT / OBJECT being removed (-IN = object!)
           "WALISIN mo ang mga tuyong dahon at alikabok."

WALISAN  = sweep the PLACE / SURFACE (-AN = location!)
           "WALISAN mo ang sahig at ang bakuran."

Same -IN vs. -AN rule for PAHIRIN / PAHIRAN:
  PAHIRIN  = wipe OFF (remove sweat/dirt): "PAHIRIN ang pawis sa mukha."
  PAHIRAN  = apply ONTO (add oil/paint):   "PAHIRAN ng langis ang balat."`,
        tone: 'tip',
      },
      {
        heading: '3. Subukin vs. Subukan',
        paragraphs: [
          'These two words sound nearly identical, yet mean completely different actions in formal Filipino:',
        ],
        bullets: [
          'SUBUKIN = to TEST or TRY OUT the strength, quality, or ability of something or someone: “SUBUKIN natin ang bagong sabon / ang talino ng bata.”',
          'SUBUKAN = to SPY ON, secretly watch, or catch someone doing something: “SUBUKAN mo kung saan siya nagpupunta pagkatapos ng trabaho.”',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 15.4',
      lines: [
        'PINTO = door panel (close/knock)  ·  PINTUAN = doorway/opening (stand/pass)',
        'WALISIN = dirt/object (-IN)  ·  WALISAN = floor/place (-AN)',
        'PAHIRIN = wipe OFF  ·  PAHIRAN = put/apply ONTO',
        'SUBUKIN = test/try out  ·  SUBUKAN = secretly watch/spy on',
      ],
    },
    practiceSubject: 'filipino',
  },
};
