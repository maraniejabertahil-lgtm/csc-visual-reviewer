import { FullLecture } from '../types';

export const EXTRA_LECTURES_9: Record<string, FullLecture> = {
  '13.2': {
    id: '13.2',
    code: '13.2',
    title: 'Direct Facts vs. Hidden Meanings',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Direct questions repeat a fact right on the page. Inference (hidden meaning) questions make you connect two clues — without guessing outside the passage.',
    sections: [
      {
        heading: '1. Stated Fact vs. Safe Inference',
        paragraphs: [
          'Think of a safe inference like wet footprints on the floor: the text didn’t literally say “it rained,” yet the footprints force that logical conclusion:',
        ],
        diagramLabel: 'How Far Are You Allowed to Step?',
        diagram: `DIRECT FACT:    Literally written inside the passage (just locate & match!).
SAFE INFERENCE: 1 small logical step supported directly by 2 clues in the text.
WILD GUESS:     Adds outside opinions, future predictions, or extreme words!

Signal words for inference questions:
  "implies" · "suggests" · "most likely" · "can be concluded" · "infers"`,
      },
      {
        heading: '2. Spot Extreme-Word Traps Immediately',
        paragraphs: [
          'Cross out choices with extreme words unless the passage literally used them:',
        ],
        bullets: [
          'Usually WRONG: always, never, all, none, only, completely, impossible, everyone.',
          'Often RIGHT: may, often, generally, tends to, suggests, likely, some, most.',
        ],
        tone: 'trap',
      },
      {
        heading: '3. The Proof-Line Check',
        paragraphs: [
          'Before shading any reading answer, ask: “Which exact line in the passage proves this?” If you cannot point to a line, drop that choice.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 13.2',
      lines: [
        'Direct = stated verbatim · Inference = 1 small step backed by text clues',
        'Be suspicious of extreme words: always, never, only, all, none',
        'If you cannot point to proof inside the passage, cross the choice out',
      ],
    },
    practiceSubject: 'english',
  },

  '13.3': {
    id: '13.3',
    code: '13.3',
    title: 'Handling Long Passages Without Running Out of Time',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Long reading passages eat up exam minutes only when you read them twice blindly. Preview the questions FIRST so your eyes know exactly what to hunt for.',
    sections: [
      {
        heading: '1. The 3-Step Fast Passage Strategy',
        paragraphs: [
          'Use this exact order on every long 3- to 5-paragraph passage:',
        ],
        diagramLabel: 'Stop Reading Twice — Hunt Once!',
        diagram: `Step 1 (15 sec): Read the QUESTIONS first (NOT the choices!).
                 Underline names, dates, numbers, and keywords.

Step 2 (60 sec): Skim the passage ONCE.
                 Read the FIRST sentence of every paragraph carefully,
                 and circle any keyword you spotted in Step 1.

Step 3 (Answer): Answer DETAIL questions first (fastest!),
                 then MAIN IDEA / TONE questions last (after reading all!).`,
      },
      {
        heading: '2. Read Line-by-Line ONLY Where the Keyword Lives',
        paragraphs: [
          'When a question mentions a date, person, or paragraph number, jump straight to that spot and read 1 sentence BEFORE and 1 sentence AFTER it.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Don’t Bring Outside Knowledge Into the Exam!',
        paragraphs: [
          'Answer strictly according to “what the passage says” — even if you personally know a newer real-world fact that differs from the paragraph!',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 13.3',
      lines: [
        'Preview questions FIRST → skim passage once → circle keywords',
        'Answer specific detail items before Main Idea / Author’s Tone',
        'Read strictly from the passage — leave outside knowledge at the door',
      ],
    },
    practiceSubject: 'english',
  },

  '14.1': {
    id: '14.1',
    code: '14.1',
    title: 'Spotting the Opening Sentence',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Paragraph Organization becomes an easy puzzle once you find Sentence #1. The true opening sentence can stand completely alone with zero mystery words.',
    sections: [
      {
        heading: '1. The Stand-Alone Test for Sentence #1',
        paragraphs: [
          'Read each scrambled sentence separately and imagine it is the VERY FIRST sentence of a news article. Cross out any sentence that begs the question “Wait — what?”',
        ],
        diagramLabel: 'What disqualifies a sentence from being #1?',
        diagram: `CANNOT BE #1 (depends on an earlier sentence!):
  ✗ Starts with pronouns:  He, She, They, It, This, That, These, Those
  ✗ Starts with transitions: However, Therefore, Also, In addition,
                             Finally, As a result, For example, Second
  ✗ Says "the + noun" when referring back to something never introduced!

STRONG #1 CANDIDATE (introduces the topic cleanly!):
  ✓ Names the full person, organization, event, or broad topic clearly
  ✓ Makes 100% sense all by itself with zero context needed!`,
      },
      {
        heading: '2. Use the Choices to Save Time!',
        paragraphs: [
          'Check the FIRST letter of Choices A–D (for example: A = 2-1-4-3, B = 2-4-1-3, C = 3-1-2-4, D = 1-3-2-4). You often only need to test sentences 1, 2, and 3 to cut your choices in half instantly!',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 14.1',
      lines: [
        'Opening sentence (#1) introduces the full topic and stands completely alone',
        'Cross out starters with: he/she/they/this/these/however/therefore/also/finally',
        'Check first letters of A–D to eliminate 2–3 choices immediately',
      ],
    },
    practiceSubject: 'english',
  },

  '14.2': {
    id: '14.2',
    code: '14.2',
    title: 'Follow-the-Clues Words (however, first, therefore, this, they)',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 4,
    level: 'both',
    preview:
      'Paragraph Organization sentences are chained together like train cars. Match each transition word and pronoun hook directly to the car right in front of it.',
    sections: [
      {
        heading: '1. Match Every Clue Word to Its Exact Job',
        paragraphs: [
          'Transition words tell you EXACTLY what kind of sentence came right before:',
        ],
        diagramLabel: 'The Train-Car Connector Map',
        diagram: `ORDER / SEQUENCE:   First → Second / Next / Then → Finally / Lastly
ADDITION:           Also, Moreover, Furthermore, In addition (adds SAME side!)
CONTRAST / FLIP:    However, But, On the other hand, Although (flips idea!)
RESULT / EFFECT:    Therefore, Thus, Consequently, As a result (conclusion!)
EXAMPLE:            For example, For instance, Such as (follows general rule!)`,
      },
      {
        heading: '2. Pronoun & Noun-Pair Hooks (Glue Pairs Together!)',
        paragraphs: [
          'Once you spot a locked pair (for example, sentence 4 introduces “Maria Santos” and sentence 2 starts with “She”), glue them as [4 → 2] and eliminate every choice that splits them apart!',
        ],
        bullets: [
          'Full name (“Dr. Jose Rizal”) ALWAYS comes BEFORE short name (“Rizal”) or pronoun (“he”).',
          'Full organization name (“Civil Service Commission”) comes BEFORE acronym (“CSC”).',
          'Dates move chronologically unless a sentence explicitly says “Earlier…”',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 14.2',
      lines: [
        'Chain clues: First → Next → Finally  ·  However = flip  ·  Therefore = result',
        'Full name / full term ALWAYS comes before pronoun (he/she/they) or acronym',
        'Lock 1 guaranteed pair (e.g. 4 → 2) and cross out choices that break it',
      ],
    },
    practiceSubject: 'english',
  },

  '14.3': {
    id: '14.3',
    code: '14.3',
    title: 'Spotting the Closing Sentence',
    subjectLabel: 'Verbal — English',
    subject: 'english',
    readMinutes: 3,
    level: 'both',
    preview:
      'Closing sentences wrap up the whole idea, state a final result, or give a recommendation. Combine your #1 opener and final closer to lock the right order fast.',
    sections: [
      {
        heading: '1. Signals of a Strong Closing Sentence',
        paragraphs: [
          'Look for sentences that naturally feel like the end of a talk — nothing new needs to follow:',
        ],
        bullets: [
          'Result/summary starters: “Therefore,” “Thus,” “As a result,” “In conclusion,” “Overall,” “Ultimately,” “Finally.”',
          'Future hope or lesson learned: “With continued effort, agencies can serve citizens even better.”',
          'Answers the opening question or brings back the exact theme of Sentence #1.',
        ],
      },
      {
        heading: '2. Read Your Final Order Out Loud in Your Head',
        paragraphs: [
          'Never skip the 10-second final check: read all 4–5 sentences smoothly in your chosen sequence. Every jump from one sentence to the next should feel natural with zero sudden bumps.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 14.3',
      lines: [
        'Closing clues: Therefore, Thus, In conclusion, Finally, As a result',
        'A closer sums up or calls to action — it does not start a brand-new subtopic',
        'Always read your chosen order straight through once to verify smooth flow',
      ],
    },
    practiceSubject: 'english',
  },

  '15.2': {
    id: '15.2',
    code: '15.2',
    title: 'Din/Rin, Daw/Raw & Dito/Rito Rules',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 3,
    level: 'both',
    preview:
      'The single easiest mistake in Filipino is looking at the word AFTER the blank instead of BEFORE it. Lock your eyes ONLY on the last letter sitting right BEFORE the blank.',
    sections: [
      {
        heading: '1. Look Strictly at the LAST Letter of the Word BEFORE!',
        paragraphs: [
          'Ignore whatever comes after the blank! Only check the ending letter of the word right BEFORE the blank (sa KALIWA):',
        ],
        diagramLabel: 'Left-Side Letter Check',
        diagram: `Ending letter BEFORE blank = PATINIG (a, e, i, o, u) o W / Y
  ──►  gumamit ng  R :   RIN · RAW · RITO · ROON · RINE
       Halimbawa:  "SasamA  RIN  ako."      (nagtatapos sa A → RIN!)
                   "MasayA  RAW  siya."     (nagtatapos sa A → RAW!)
                   "Araw-araW  RAW."        (nagtatapos sa W → RAW!)

Ending letter BEFORE blank = ibang KATINIG (b, d, g, k, l, m, n, p, s, t…)
  ──►  gumamit ng  D :   DIN · DAW · DITO · DOON · DINE
       Halimbawa:  "AaliS  DIN  tayo."      (nagtatapos sa S → DIN!)
                   "AbaT   DAW  iyan."      (nagtatapos sa T → DAW!)`,
      },
      {
        heading: '2. Classic Exception: “-ra, -re, -ri, -ro, -ru”',
        paragraphs: [
          'According to modern KWF grammar guidelines, when the word BEFORE ends in a syllable with “r” sound like “ra, re, ri, ro, ru” (for example, “maaari” or “pera”), keeping DIN / DAW / DITO avoids an awkward double-R sound: “maaari DIN” instead of “maaari rin.”',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Don’t Flip With May/Mayroon!',
        paragraphs: [
          'Keep the two directions cleanly separated: DIN/RIN checks the word BEFORE (left side) · MAY/MAYROON checks the word AFTER (right side).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 15.2',
      lines: [
        'Check ONLY the last letter of the word BEFORE the blank (left side!)',
        'Ends in a, e, i, o, u, w, y → RIN / RAW / RITO',
        'Ends in consonant (b, d, g, k, l, m, n, p, s, t…) → DIN / DAW / DITO',
      ],
    },
    practiceSubject: 'filipino',
  },

  '16.1': {
    id: '16.1',
    code: '16.1',
    title: 'Tamang Gamit ng Gitling at Bantas',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 4,
    level: 'both',
    preview:
      'In Filipino spelling (KWF Ortograpiyang Pambansa), the hyphen (gitling) is not decoration — it shows exact word structure. Know the 5 places where a gitling is required.',
    sections: [
      {
        heading: '1. The 5 Must-Know Uses of Gitling (Hyphen)',
        paragraphs: [
          'Check these 5 classic rules — one of them almost always appears in Filipino Error Identification:',
        ],
        diagramLabel: 'Kailan Ginagamit ang Gitling (-)?',
        diagram: `1. INUULIT NA SALITANG-UGAT (repeated full root word):
   araw-araw  ·  gabi-gabi  ·  baha-bahagi  ·  isa-isa

2. PANLAPING NAGSTATAPOS SA KATINIG + SALITANG NAGSISIMULA SA PATINIG:
   mag-aral  ·  pag-ibig  ·  tag-init  ·  mang-api

3. "DE-" + SALITANG HIRAM / PANGALAN:
   de-lata  ·  de-kahon  ·  de-kolor  ·  de-motor

4. "MAKA-" / "PA-" / "TAGA-" + PANGNGALANG PANTANGI (proper noun):
   maka-Rizal  ·  taga-Cebu  ·  pa-Manila

5. ORAS, PETSA AT APELYIDO:
   ika-8 ng umaga  ·  ika-12 ng Hunyo  ·  (ngunit: ikawalo kapag salita!)`,
      },
      {
        heading: '2. Common Errors: NO Gitling Needed Here!',
        paragraphs: [
          'Watch carefully for words where writers mistakenly insert an extra hyphen:',
        ],
        bullets: [
          '✗ Wrong: “paru-paro” (modern KWF uses “paruparo” — “paro” is NOT a standalone root word!). Same with “alaala,” “gamugamo.”',
          '✗ Wrong: “ikawalo” has NO hyphen when spelled out as a word; only “ika-8” uses a hyphen with digits!',
          '✓ Check kuwit (comma): use a comma in dates (“Hunyo 12, 1898”), places (“Lungsod Quezon, Kalakhang Maynila”), and after introductory words (“Gayunman, pumasa siya.”).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 16.1',
      lines: [
        'Gitling needed: repeated roots (araw-araw) · consonant + vowel (mag-aral, pag-ibig)',
        'Gitling needed: before proper nouns (taga-Cebu, maka-Rizal) & digits (ika-8)',
        'NO gitling when the root cannot stand alone (paruparo, alaala, gamugamo)',
      ],
    },
    practiceSubject: 'filipino',
  },

  '16.2': {
    id: '16.2',
    code: '16.2',
    title: 'Simuno, Panaguri at Ayos ng Pangungusap',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 4,
    level: 'both',
    preview:
      'Every Filipino sentence has two parts: Simuno (paksa / topic) and Panaguri (what is said about it). Remember the funny rule: in Filipino, “karaniwan” puts the panaguri FIRST!',
    sections: [
      {
        heading: '1. Karaniwan vs. Di-Karaniwang Ayos',
        paragraphs: [
          'Do NOT mix this up with English order! Natural everyday Filipino puts the verb/comment FIRST (no “ay”):',
        ],
        diagramLabel: 'Spot the Magic Word “AY”!',
        diagram: `KARANIWANG AYOS (walang "ay" — PANAGURI muna, bago SIMUNO):
  "Nagbabasa ng libro  si Ana."
   └──── panaguri ──┘  └simuno┘

DI-KARANIWANG AYOS (MAY "ay" — SIMUNO muna, bago PANAGURI):
  "Si Ana  ay  nagbabasa ng libro."
   └simuno┘    └──── panaguri ───┘`,
      },
      {
        heading: '2. Quick Trick to Flip Between Both Forms',
        paragraphs: [
          'To convert Karaniwan → Di-karaniwan: move the Simuno to the front and insert “AY.” To convert back: move the Simuno to the end and REMOVE “ay.”',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Watch Out: “Ay” Is NOT Always a Verb!',
        paragraphs: [
          'In Filipino grammar, “ay” is a pananda/pang-angkop (linking marker), NOT a true verb like English “is/are.” Its presence is simply your instant clue that the sentence is in DI-KARANIWANG ayos.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 16.2',
      lines: [
        'Simuno (paksa) = pinag-uusapan  ·  Panaguri = sinasabi tungkol sa simuno',
        'Karaniwan = Panaguri muna (NO “ay”)  ·  “Masipag ang guro.”',
        'Di-karaniwan = Simuno muna (WITH “ay”)  ·  “Ang guro ay masipag.”',
      ],
    },
    practiceSubject: 'filipino',
  },

  '17.1': {
    id: '17.1',
    code: '17.1',
    title: 'Kasingkahulugan, Kasalungat at Idyoma',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 4,
    level: 'both',
    preview:
      'Idyoma (sawikain) never means the literal words inside it. Review the most common Filipino idioms tested on the CSC exam so you spot their true meaning instantly.',
    sections: [
      {
        heading: '1. Kasingkahulugan vs. Kasalungat',
        paragraphs: [
          'Circle whether the item asks for KASINGKAHULUGAN (kapareho / same) or KASALUNGAT (kabaligtaran / opposite) before touching Choices A–D!',
        ],
        diagramLabel: 'Common CSC Filipino Pairs',
        diagram: `KASINGKAHULUGAN (same):
  marikit ↔ maganda       ·   wagas ↔ dalisay / tapat
  bihasa  ↔ eksperto      ·   salat ↔ kulang / kapos
  mapanglaw ↔ malungkot   ·   tanyag ↔ sikat / kilala

KASALUNGAT (opposite):
  masinop ↔ pabaya        ·   matipid ↔ magastos
  malumanay ↔ magaspang   ·   sagana ↔ salat`,
      },
      {
        heading: '2. High-Frequency Filipino Idyoma (Sawikain)',
        paragraphs: [
          'Keep these 8 classic idioms ready — they show up constantly:',
        ],
        bullets: [
          'balat-sibuyas = maramdamin / madaling masaktan (sensitive)',
          'butas ang bulsa = walang pera (broke)',
          'ilaw ng tahanan = ina · haligi ng tahanan = ama',
          'di-mahulugang karayom = napakasiksikan / maraming tao',
          'anak-pawis = manggagawa / mahirap na nagsusumikap',
          'magdilang-anghel = magkatotoo sana ang sinabi',
          'taingang-kawali = nagbibingi-bingihan (pretends not to hear)',
          'matalas ang ulo = matalino (sharp-minded)',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 17.1',
      lines: [
        'Kasingkahulugan = kapareho (same)  ·  Kasalungat = kabaligtaran (opposite)',
        'Idyoma = figurative meaning, NEVER literal word-for-word',
        'Top classics: balat-sibuyas (sensitive) · butas ang bulsa (broke) · taingang-kawali (deaf ear)',
      ],
    },
    practiceSubject: 'filipino',
  },

  '17.2': {
    id: '17.2',
    code: '17.2',
    title: 'Pagkuha ng Pangunahing Diwa sa Maikling Talata',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 4,
    level: 'both',
    preview:
      'Just like English Main Idea, the Pangunahing Diwa is the single big message that holds the entire Filipino paragraph together — not just one small example.',
    sections: [
      {
        heading: '1. Paano Hanapin ang Pangunahing Diwa',
        paragraphs: [
          'Look first at the opening sentence (pamaksang pangungusap), last sentence (kongklusyon), and any sentence right after “ngunit,” “subalit,” “kaya,” or “samakatuwid.”',
        ],
        diagramLabel: 'The 3-Check Rule',
        diagram: `1. Sakop ba ng sagot ang BUONG talata?
   (Cross out choices that mention only 1 small detail!)
2. Totoo ba ito ayon sa binasa lamang?
   (Cross out choices that add outside opinions!)
3. May salitang sobrang eksakto ba tulad ng "lahat," "palagi," "kailanman"?
   (Be cautious of extreme words!)`,
      },
      {
        heading: '2. Layunin ng May-Akda (PIE sa Filipino)',
        paragraphs: [
          'Check the tone of the author to answer “Ano ang layunin ng talata?”:',
        ],
        bullets: [
          'Magbigay-impormasyon (inform) — may datos, petsa, o paliwanag.',
          'Manghikayat (persuade) — may “dapat,” “kailangan,” o panawagan.',
          'Manlibang (entertain) — kuwento, karanasan, o katatawanan.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 17.2',
      lines: [
        'Pangunahing diwa = kabuuang mensahe ng buong talata (hindi iisang detalye lang)',
        'Check: unang pangungusap, huling pangungusap, at kasunod ng “ngunit / kaya”',
        'Iwasan ang sagot na sobrang kitid, sobrang lawak, o may dagdag na opinyon',
      ],
    },
    practiceSubject: 'filipino',
  },

  '17.3': {
    id: '17.3',
    code: '17.3',
    title: 'Pagsasaayos ng mga Pangungusap sa Tamang Pagkakasunod-sunod',
    subjectLabel: 'Verbal — Filipino',
    subject: 'filipino',
    readMinutes: 4,
    level: 'both',
    preview:
      'Filipino paragraph ordering uses the exact same train-car trick as English: find the stand-alone opener, then link signal words like “una, pagkatapos, ngunit, kaya, sa huli.”',
    sections: [
      {
        heading: '1. Filipino Signal Words to Lock the Order',
        paragraphs: [
          'Circle these exact connector words to snap sentences into order:',
        ],
        diagramLabel: 'Mga Palatandaang Salita',
        diagram: `SIMULA (#1):        Full topic, walang "siya/sila/ito/iyon" sa unahan
SUNOD-SUNOD:        Una → Pangalawa / Pagkatapos / Kasunod → Sa huli
DAGDAG NA IDEYA:    Bukod dito, Gayundin, Dagdag pa rito
PAGSALUNGAT (flip): Ngunit, Subalit, Datapwat, Gayunman
BUNGA / RESULTA:    Kaya, Kung kaya, Bunga nito, Dahil dito, Samakatuwid`,
      },
      {
        heading: '2. Quick Pairing Rule (Pangalan → Panghalip)',
        paragraphs: [
          'A full name or noun (“Si Maria” / “Ang programang ito ng CSC”) ALWAYS comes BEFORE a pronoun (“siya,” “ito,” “sila,” “niya”). Lock that pair first and eliminate choices that break it!',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Final Read-Through',
        paragraphs: [
          'After picking your choice, read the numbered sentences smoothly in that exact order in Filipino. Any sudden jump in time or missing noun immediately gives itself away.',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 17.3',
      lines: [
        '#1 stands alone (no “siya / ito / ngunit / kaya” at the start)',
        'Chain: Una → Pagkatapos → Kaya / Sa huli',
        'Buong pangalan muna bago panghalip (siya, sila, ito, nila)',
      ],
    },
    practiceSubject: 'filipino',
  },
};
