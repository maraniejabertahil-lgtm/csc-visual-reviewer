import { Question } from '../types';

export const QUESTIONS_EXTRA_4: Question[] = [
  // ===================== GENERAL INFO: CH 25, 26, 27 & 28 (10) =====================
  {
    id: 'gen-7',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution (Territory)',
    relatedLessonId: '25.1',
    prompt: 'Under Article I of the 1987 Philippine Constitution, what does the archipelagic doctrine say about the waters connecting the islands of the Philippines?',
    choices: [
      'They are open international waters that any foreign warship may claim.',
      'They form part of the internal waters of the Philippines, regardless of their width or dimension.',
      'They only belong to the Philippines if they are less than 12 nautical miles wide.',
      'They are shared equally with neighboring ASEAN countries.',
    ],
    correctIndex: 1,
    explanationTitle: 'Connecting Waters Count as Internal Waters',
    plainIntro:
      'Think of the Philippines as one connected home, not thousands of separate pieces. The archipelagic doctrine treats the waters around, between, and connecting the islands as part of the country\'s internal waters no matter how wide those gaps are.',
    visualDiagram: `[ Island A ]  ~~~ internal waters ~~~  [ Island B ]
   \\____________  treated as ONE unit  ____________/`,
    diagramCaption: 'Article I treats the islands and the waters between them as one single territory.',
    steps: [
      {
        label: 'Remember the point of the archipelagic doctrine',
        detail: 'Because the Philippines is made up of over 7,000 islands, drawing separate boundaries around each island would chop up the country.',
      },
      {
        label: 'Match the wording in Article I',
        detail: 'The Constitution states that waters around, between, and connecting the islands form part of our internal waters regardless of breadth and dimensions.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Connecting waters inside the archipelago aren\'t open international territory to be claimed by others.',
      },
      {
        choiceIndex: 2,
        reason: 'The 12-nautical-mile rule is for the territorial sea measured outward, not internal waters between islands.',
      },
      {
        choiceIndex: 3,
        reason: 'Internal waters fall under Philippine sovereignty and aren\'t split evenly with neighbors.',
      },
    ],
    memoryRule: 'Archipelagic doctrine = islands + connecting waters count as ONE unit (internal waters).',
  },
  {
    id: 'gen-8',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution (Bill of Rights)',
    relatedLessonId: '25.2',
    prompt: 'Under Article III, Section 2 of the 1987 Constitution, who has the authority to issue a search warrant or warrant of arrest after personally determining probable cause?',
    choices: ['A judge', 'A public prosecutor', 'A police chief', 'A city or municipal mayor'],
    correctIndex: 0,
    explanationTitle: 'Only a Judge Can Issue Valid Warrants',
    plainIntro:
      'A warrant lets officers enter a home or arrest someone, so the Constitution keeps that power out of the hands of police and politicians. Only a judge can weigh the facts personally and sign it.',
    visualDiagram: `Request for warrant -> Prosecutor/Police (asks)
                    -> JUDGE (personally checks probable cause & signs)`,
    diagramCaption: 'Even prosecutors and mayors can\'t sign warrants on their own.',
    steps: [
      {
        label: 'Check who acts as the neutral referee',
        detail: 'Under Section 2 of the Bill of Rights, probable cause must be determined personally by the judge after examining the complainant and witnesses under oath.',
      },
      {
        label: 'Rule out executive officers',
        detail: 'Police, mayors, and prosecutors belong to the executive side, not the judiciary.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 1,
        reason: 'A prosecutor files cases and recommends charges, but doesn\'t issue arrest or search warrants.',
      },
      {
        choiceIndex: 2,
        reason: 'Police officers carry out warrants; they don\'t have the power to issue their own.',
      },
      {
        choiceIndex: 3,
        reason: 'Mayors are local executive officials and aren\'t allowed to sign judicial warrants.',
      },
    ],
    memoryRule: 'No warrant without probable cause decided personally by a JUDGE.',
  },
  {
    id: 'gen-9',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution (Impeachment)',
    relatedLessonId: '25.6',
    prompt: 'Which official is NOT removable by impeachment under Article XI of the 1987 Constitution?',
    choices: [
      'The Vice President',
      'A Supreme Court Justice',
      'A city mayor',
      'The Ombudsman',
    ],
    correctIndex: 2,
    explanationTitle: 'Only Five High-Level Groups Are Impeachable',
    plainIntro:
      'Impeachment is reserved only for the specific top officials listed in Article XI. Local elected officials like mayors, governors, and barangay captains aren\'t on that list.',
    visualDiagram: `Impeachable ONLY:
  1. President
  2. Vice President
  3. Members of the Supreme Court
  4. Members of the Constitutional Commissions (CSC, COMELEC, COA)
  5. Ombudsman`,
    diagramCaption: 'Anyone outside these 5 groups goes through regular courts, admin cases, or recall.',
    steps: [
      {
        label: 'Check the five impeachable groups',
        detail: 'The Vice President, Supreme Court Justices, and the Ombudsman are all explicitly listed in Article XI, Section 2.',
      },
      {
        label: 'Eliminate the local official',
        detail: 'A city mayor can face suspension, administrative dismissal, criminal charges, or recall, but not impeachment.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'The Vice President is directly listed as an impeachable official.',
      },
      {
        choiceIndex: 1,
        reason: 'All Members of the Supreme Court are impeachable officials.',
      },
      {
        choiceIndex: 3,
        reason: 'The Ombudsman is included in the five impeachable groups.',
      },
    ],
    memoryRule: 'Impeachable = Pres, VP, SC Justices, CSC/COMELEC/COA Commissioners, Ombudsman.',
  },
  {
    id: 'gen-10',
    subject: 'geninfo',
    level: 'both',
    topic: 'R.A. 6713 (8 Norms of Conduct)',
    relatedLessonId: '26.1',
    prompt: 'A municipal clerk lives within her salary, uses a modest secondhand motorcycle instead of flashy cars, and avoids extravagant displays of wealth. Which norm of conduct under R.A. 6713 does this best show?',
    choices: [
      'Political Neutrality',
      'Simple Living',
      'Nationalism and Patriotism',
      'Responsiveness to the Public',
    ],
    correctIndex: 1,
    explanationTitle: 'Matching Everyday Habits to the 8 Norms',
    plainIntro:
      'R.A. 6713 expects public workers and their families to lead modest lives suited to their income. Avoiding flashy spending that doesn\'t match your pay is the textbook example of Simple Living.',
    visualDiagram: `Lives within salary + modest lifestyle + no flashy wealth
  -> Simple Living (Section 4(h), R.A. 6713)`,
    diagramCaption: 'Spot the exact clue words: "modest", "within salary", "not extravagant".',
    steps: [
      {
        label: 'Match the scenario keywords',
        detail: 'Living within her salary and skipping extravagant displays directly describes Section 4(h), Simple Living.',
      },
      {
        label: 'Compare against the other norms',
        detail: 'It doesn\'t mention elections, local products, or serving walk-in citizens.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Political Neutrality means serving everyone fairly regardless of political party.',
      },
      {
        choiceIndex: 2,
        reason: 'Nationalism and Patriotism covers loyalty to the country, language, and Filipino goods.',
      },
      {
        choiceIndex: 3,
        reason: 'Responsiveness to the Public is about prompt, courteous, and clear service to citizens.',
      },
    ],
    memoryRule: 'Modest life matching your actual income = Simple Living.',
  },
  {
    id: 'gen-11',
    subject: 'geninfo',
    level: 'both',
    topic: 'R.A. 6713 (Conflict of Interest)',
    relatedLessonId: '26.3',
    prompt: 'Under R.A. 6713, when a conflict of interest arises, within how many days must a public official resign from a private business position?',
    choices: ['15 days', '30 days', '60 days', '90 days'],
    correctIndex: 1,
    explanationTitle: '30 Days to Resign, 60 Days to Divest',
    plainIntro:
      'Don\'t mix up the three deadlines in R.A. 6713. The exam loves swapping them around, so tie each number to its exact action.',
    visualDiagram: `15 WORKING days  -> Reply to public letters/requests
30 days          -> Resign from private business position
60 days          -> Divest shareholdings/financial interest`,
    diagramCaption: 'Resigning takes 30 days. Selling off shares (divesting) takes 60 days.',
    steps: [
      {
        label: 'Check which action the question asks about',
        detail: 'The prompt asks for resigning from a private business position, not selling shares or replying to letters.',
      },
      {
        label: 'Pair the action with its deadline',
        detail: 'Resign within 30 days from assumption of office. Divestment comes later at 60 days.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: '15 working days is the rule for replying to letters and requests from the public.',
      },
      {
        choiceIndex: 2,
        reason: '60 days is the deadline to divest shareholdings or financial interest, not to resign.',
      },
      {
        choiceIndex: 3,
        reason: '90 days isn\'t the R.A. 6713 deadline for resigning from a conflicting private role.',
      },
    ],
    memoryRule: 'R.A. 6713 deadlines: 15 working days reply, 30 days resign, 60 days divest.',
  },
  {
    id: 'gen-12',
    subject: 'geninfo',
    level: 'both',
    topic: 'Human Rights & CHR',
    relatedLessonId: '27.1',
    prompt: 'What is the status of the Commission on Human Rights (CHR) under the 1987 Philippine Constitution?',
    choices: [
      'It is one of the three Constitutional Commissions under Article IX alongside CSC and COA.',
      'It is an independent office created under Article XIII on Social Justice and Human Rights.',
      'It is a regular division under the Department of Justice.',
      'It is a trial court that sentences human rights violators to prison.',
    ],
    correctIndex: 1,
    explanationTitle: 'CHR Is Independent, But Not Under Article IX',
    plainIntro:
      'Many examinees group the CHR together with CSC, COMELEC, and COA. That\'s a classic trap. The Constitution places the CHR separately under Article XIII.',
    visualDiagram: `Article IX  -> 3 Constitutional Commissions: CSC, COMELEC, COA
Article XIII -> Commission on Human Rights (independent office)`,
    diagramCaption: 'Only CSC, COMELEC, and COA sit inside Article IX.',
    steps: [
      {
        label: 'Recall Article IX',
        detail: 'Article IX covers only CSC, COMELEC, and COA.',
      },
      {
        label: 'Place the CHR accurately',
        detail: 'CHR is an independent office under Article XIII (Social Justice and Human Rights) that investigates violations and recommends action.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'The third Article IX commission is COMELEC, not the CHR.',
      },
      {
        choiceIndex: 2,
        reason: 'CHR is an independent constitutional office, not a bureau inside the Department of Justice.',
      },
      {
        choiceIndex: 3,
        reason: 'CHR investigates and recommends cases, but it doesn\'t try or sentence offenders like a court.',
      },
    ],
    memoryRule: 'Art. IX = CSC, COMELEC, COA only. CHR is separate under Art. XIII.',
  },
  {
    id: 'gen-13',
    subject: 'geninfo',
    level: 'both',
    topic: 'Peace & Conflict Resolution',
    relatedLessonId: '27.2',
    prompt: 'Two neighbors disagree about a boundary fence. They invite a neutral third person who guides their discussion so they can reach their own agreement, without forcing a binding ruling. What process is this?',
    choices: ['Arbitration', 'Mediation', 'Litigation', 'Adjudication'],
    correctIndex: 1,
    explanationTitle: 'Mediation Guides, Arbitration Decides',
    plainIntro:
      'The difference comes down to who makes the final call. If the neutral person just helps both sides talk it out and agree on their own, that\'s mediation.',
    visualDiagram: `Negotiation -> Just the 2 sides talking directly
Mediation   -> Neutral helper guides talk (NO forced ruling)
Arbitration -> Neutral third party makes a BINDING decision`,
    diagramCaption: 'No forced ruling = mediation. Binding ruling = arbitration.',
    steps: [
      {
        label: 'Notice the third party has no power to force a decision',
        detail: 'The neighbors still choose their own solution with the facilitator\'s help.',
      },
      {
        label: 'Pick the matching term',
        detail: 'Guided talk without a binding verdict is mediation (just like Lupong Tagapamayapa barangay mediation).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'In arbitration, the neutral third party issues a binding decision that both sides must follow.',
      },
      {
        choiceIndex: 2,
        reason: 'Litigation takes the dispute to a formal court where a judge decides.',
      },
      {
        choiceIndex: 3,
        reason: 'Adjudication means a judge or authorized body issues a formal legal ruling.',
      },
    ],
    memoryRule: 'Mediator helps you agree. Arbitrator decides for you.',
  },
  {
    id: 'gen-14',
    subject: 'geninfo',
    level: 'both',
    topic: 'Gender Sensitivity & Laws',
    relatedLessonId: '27.3',
    prompt: 'Which Philippine law is known as the Magna Carta of Women?',
    choices: ['R.A. 7610', 'R.A. 9262', 'R.A. 9710', 'R.A. 11313'],
    correctIndex: 2,
    explanationTitle: 'Quick Match for Women & Children Protection Laws',
    plainIntro:
      'These four law numbers show up often in General Information. Pair each number with its short nickname so you never swap them on test day.',
    visualDiagram: `R.A. 7610  -> Special Protection of Children
R.A. 9262  -> Anti-VAWC (Violence Against Women and Their Children)
R.A. 9710  -> Magna Carta of Women
R.A. 11313 -> Safe Spaces Act (Bawal Bastos Law)`,
    diagramCaption: '9710 = Magna Carta of Women. 9262 = Anti-VAWC.',
    steps: [
      {
        label: 'Check the law\'s main title',
        detail: 'R.A. 9710 is the Magna Carta of Women, promoting equal rights and ending discrimination against women.',
      },
      {
        label: 'Rule out the other protection laws',
        detail: '7610 protects children, 9262 addresses VAWC, and 11313 covers street, online, and workplace harassment.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'R.A. 7610 is the law on Special Protection of Children Against Abuse, Exploitation, and Discrimination.',
      },
      {
        choiceIndex: 1,
        reason: 'R.A. 9262 is the Anti-Violence Against Women and Their Children Act (Anti-VAWC).',
      },
      {
        choiceIndex: 3,
        reason: 'R.A. 11313 is the Safe Spaces Act, commonly called the Bawal Bastos Law.',
      },
    ],
    memoryRule: '7610 Children, 9262 VAWC, 9710 Magna Carta of Women, 11313 Safe Spaces.',
  },
  {
    id: 'gen-15',
    subject: 'geninfo',
    level: 'both',
    topic: 'Environmental Laws (Water)',
    relatedLessonId: '28.2',
    prompt: 'Which Philippine law protects rivers, lakes, and coastal waters from pollution and requires wastewater discharge permits?',
    choices: [
      'R.A. 8749 (Clean Air Act)',
      'R.A. 9003 (Ecological Solid Waste Management Act)',
      'R.A. 9275 (Philippine Clean Water Act)',
      'R.A. 6969 (Toxic Substances and Hazardous Wastes Act)',
    ],
    correctIndex: 2,
    explanationTitle: 'Order the 4 Core Environmental Laws by Number',
    plainIntro:
      'Put the four main environmental laws in number order and they\'re easy to tell apart: 6969 (Toxic), 8749 (Air), 9003 (Waste), 9275 (Water).',
    visualDiagram: `R.A. 6969  -> Toxic & hazardous chemicals
R.A. 8749  -> Clean AIR (bans waste incineration)
R.A. 9003  -> Solid WASTE (segregation & 3Rs)
R.A. 9275  -> Clean WATER (wastewater permits)`,
    diagramCaption: '6969 Toxic -> 8749 Air -> 9003 Waste -> 9275 Water.',
    steps: [
      {
        label: 'Spot the keyword in the question',
        detail: 'Rivers, lakes, coastal waters, and wastewater discharge permits all fall under the Philippine Clean Water Act.',
      },
      {
        label: 'Match the R.A. number',
        detail: 'The Philippine Clean Water Act of 2004 is R.A. 9275.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'R.A. 8749 covers air quality and bans waste incineration, not water discharge permits.',
      },
      {
        choiceIndex: 1,
        reason: 'R.A. 9003 focuses on solid waste segregation, recycling, and composting.',
      },
      {
        choiceIndex: 3,
        reason: 'R.A. 6969 regulates toxic chemicals and hazardous/nuclear wastes.',
      },
    ],
    memoryRule: 'Remember the number order: 6969 Toxic, 8749 Air, 9003 Waste, 9275 Water.',
  },
  {
    id: 'gen-16',
    subject: 'geninfo',
    level: 'both',
    topic: 'Climate Change (Adaptation)',
    relatedLessonId: '28.3',
    prompt: 'Which project is an example of climate change ADAPTATION rather than mitigation?',
    choices: [
      'Installing solar panels on a town hall roof',
      'Replacing diesel buses with electric jeepneys',
      'Building higher riverbank floodwalls and elevating evacuation centers',
      'Planting native trees on a bare hillside to absorb carbon',
    ],
    correctIndex: 2,
    explanationTitle: 'Mitigation Cuts the Cause; Adaptation Adjusts to Effects',
    plainIntro:
      'Think of mitigation as turning down the heat (cutting greenhouse gases), while adaptation is preparing your house for the weather that\'s already showing up.',
    visualDiagram: `Mitigation = Cut causes (solar power, electric vehicles, planting trees)
Adaptation = Adjust to impacts (floodwalls, elevated shelters, drought crops)`,
    diagramCaption: 'If it protects people from floods, heat, or rising seas, it\'s adaptation.',
    steps: [
      {
        label: 'Test each option',
        detail: 'Solar panels, electric jeepneys, and tree-planting all lower carbon in the air, so they\'re mitigation.',
      },
      {
        label: 'Spot the protection measure',
        detail: 'Higher floodwalls and elevated evacuation centers help a town handle heavier floods safely, making that adaptation.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Solar panels cut greenhouse gas emissions from electricity, so that\'s mitigation.',
      },
      {
        choiceIndex: 1,
        reason: 'Electric jeepneys reduce tailpipe emissions, which is mitigation.',
      },
      {
        choiceIndex: 3,
        reason: 'Planting trees absorbs carbon dioxide from the air, which is mitigation.',
      },
    ],
    memoryRule: 'Mitigation fights the cause (less carbon). Adaptation handles the impact (staying safe).',
  },
];
