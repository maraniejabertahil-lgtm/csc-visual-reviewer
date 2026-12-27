import { FullLecture } from '../types';

export const EXTRA_LECTURES_11: Record<string, FullLecture> = {
  '25.1': {
    id: '25.1',
    code: '25.1',
    title: 'The Preamble & National Territory (Plain-English Walkthrough)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Think of the Preamble as the mission statement of the 1987 Constitution, and Article I as the map drawing what belongs to the Philippines — land, sea, underground, and sky.',
    sections: [
      {
        heading: '1. The Preamble (Mission Statement — Ratified Feb. 2, 1987)',
        paragraphs: [
          'The Preamble does NOT create standalone court rights by itself — instead, it explains WHO created the Constitution (“We, the sovereign Filipino people”) and WHY (building a just and humane society under truth, justice, freedom, love, equality, and peace).',
        ],
        diagramLabel: 'Key Words Inside the Preamble',
        diagram: `Opening:  "We, the sovereign Filipino people, imploring the aid of
           Almighty God, in order to build a just and humane society..."

Core values listed (love + 5):
  truth · justice · freedom · love · equality · peace

Constitution ratified in a national plebiscite:  February 2, 1987`,
      },
      {
        heading: '2. Article I — National Territory & the Archipelagic Doctrine',
        paragraphs: [
          'Under Article I, the Philippine national territory includes the entire archipelago (all islands and waters), plus all other territories over which the Philippines has sovereignty or jurisdiction — covering land (terrestrial), water (fluvial), air (aerial), seabed, subsoil, insular shelves, and submarine areas.',
        ],
        bullets: [
          'Archipelagic Doctrine: the waters around, between, and connecting the islands of the Philippines — regardless of their breadth and dimensions — form part of our INTERNAL waters.',
          'Think of it like connecting all the outer dots of the islands into one single nation, NOT scattered separate pieces!',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 25.1',
      lines: [
        '1987 Constitution ratified February 2, 1987 (Preamble = mission, not a law alone)',
        '6 Preamble ideals: truth, justice, freedom, love, equality, peace',
        'Archipelagic doctrine: waters connecting the islands = internal waters',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '25.2': {
    id: '25.2',
    code: '25.2',
    title: 'Bill of Rights (Key Rights Every Citizen Should Know)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 5,
    level: 'both',
    preview:
      'Article III (Bill of Rights) is your shield against government abuse. Know the 8 most frequently tested rights and their exact Constitutional limits.',
    sections: [
      {
        heading: '1. The Top 8 Bill of Rights Protections (Article III)',
        paragraphs: [
          'Scan each right together with the exact phrase CSC exams love to test:',
        ],
        diagramLabel: 'Article III Quick Map',
        diagram: `Sec. 1  Due process & equal protection (life, liberty, property)
Sec. 2  Search & arrest warrant → probable cause decided by a JUDGE!
Sec. 3  Privacy of communication and correspondence
Sec. 4  Freedom of speech, press, peaceful assembly & petition
Sec. 12 Miranda Rights → remain silent + independent counsel
        (waiver ONLY in writing AND in the presence of counsel!)
Sec. 14 Presumed innocent until proven guilty; speedy, public trial
Sec. 15 Writ of habeas corpus → suspended ONLY for INVASION or REBELLION
Sec. 20 NO imprisonment for DEBT or non-payment of poll tax (cedula)`,
      },
      {
        heading: '2. Three Extra Legal Terms to Know cold',
        paragraphs: [
          'Keep these three classic exam definitions separated clearly:',
        ],
        bullets: [
          'Double jeopardy (Sec. 21): cannot be put on trial TWICE for the exact same offense.',
          'Ex post facto law (Sec. 22): illegal law punishing an act that was NOT a crime when it was done.',
          'Bill of attainder (Sec. 22): illegal law punishing someone directly WITHOUT a court trial.',
        ],
        tone: 'tip',
      },
      {
        heading: '3. Common Trap: Can a Prosecutor Issue a Search Warrant?',
        paragraphs: [
          'NO! Under Article III, Section 2, ONLY a JUDGE may personally determine probable cause and issue a search warrant or warrant of arrest (with narrow lawful exceptions).',
        ],
        tone: 'trap',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 25.2',
      lines: [
        'Warrants require probable cause determined personally by a JUDGE',
        'Habeas corpus suspended ONLY for invasion or rebellion',
        'No imprisonment for debt · Double jeopardy = tried twice · Ex post facto = retroactive crime',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '25.6': {
    id: '25.6',
    code: '25.6',
    title: 'Accountability of Public Officers & Impeachment',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      '“Public office is a public trust.” Article XI sets the rules for removing top officials through impeachment — memorize the ONLY 5 impeachable roles and the 1/3 → 2/3 votes.',
    sections: [
      {
        heading: '1. Who Can Be Impeached? (ONLY These 5!)',
        paragraphs: [
          'Under Article XI, Section 2, NO other officials can be removed by impeachment:',
        ],
        diagramLabel: 'The ONLY 5 Impeachable Officials',
        diagram: `1. President
2. Vice President
3. Members of the Supreme Court
4. Members of the Constitutional Commissions (CSC, COMELEC, COA)
5. The Ombudsman

6 Grounds:  culpable violation of the Constitution · treason · bribery ·
            graft and corruption · other high crimes · betrayal of public trust

(TRAP: Senators, Congressmen, Governors, and Cabinet Secretaries
 are NOT impeachable!)`,
      },
      {
        heading: '2. House vs. Senate Impeachment Roles (1/3 → 2/3)',
        paragraphs: [
          'Remember which House starts it and which House decides the verdict:',
        ],
        bullets: [
          'House of Representatives: EXCLUSIVE power to INITIATE (at least 1/3 vote of all members sends it to the Senate).',
          'Senate: SOLE power to TRY and DECIDE (at least 2/3 vote of ALL Senators needed to convict!).',
          'Limit: NO impeachment proceeding against the same official more than ONCE within 1 year.',
          'Ombudsman (Tanodbayan): investigates/prosecutes erring public officials · Sandiganbayan: special anti-graft court.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 25.6',
      lines: [
        '5 impeachable ONLY: Pres · VP · Supreme Court · CSC/COMELEC/COA · Ombudsman',
        'House initiates (1/3 vote)  ·  Senate tries & convicts (2/3 vote)',
        'Max 1 impeachment proceeding per official within 1 year',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '26.1': {
    id: '26.1',
    code: '26.1',
    title: 'The 8 Norms of Conduct (Made Easy to Remember)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 5,
    level: 'both',
    preview:
      'Section 4 of R.A. 6713 lists the 8 core values expected of every Philippine government worker. One tiny acronym locks all 8 in place for exam day.',
    sections: [
      {
        heading: '1. All 8 Norms of Conduct (R.A. 6713, Sec. 4)',
        paragraphs: [
          'Read each norm alongside its plain-English everyday meaning:',
        ],
        diagramLabel: 'Mnemonic:  C · P · J · P · R · N · C · S',
        diagram: `1. Commitment to public interest  →  public good BEFORE personal gain
2. Professionalism                →  skill, integrity, high standards
3. Justness and sincerity         →  fair to all; never discriminate!
4. Political neutrality           →  serve everyone regardless of party
5. Responsiveness to the public   →  prompt, courteous, clear service
6. Nationalism and patriotism     →  loyalty to PH; prefer local goods
7. Commitment to democracy        →  uphold Constitution & civilian rule
8. Simple living                  →  modest lifestyle; no flaunting wealth`,
      },
      {
        heading: '2. Spot Which Norm a Scenario Breaks!',
        paragraphs: [
          'CSC exams often give a short story and ask which norm it describes:',
        ],
        bullets: [
          'Buying extravagant luxury cars way beyond your government salary → violates SIMPLE LIVING.',
          'Refusing to assist a citizen because they voted for the rival party → violates POLITICAL NEUTRALITY.',
          'Using plain language and cutting red tape at the counter → shows RESPONSIVENESS TO THE PUBLIC.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 26.1',
      lines: [
        'C-P-J-P-R-N-C-S: Public Interest · Professionalism · Justness · Neutrality',
        'Responsiveness · Nationalism · Democracy · Simple Living',
        'No discrimination / equal service regardless of party = Justness + Political Neutrality',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '26.3': {
    id: '26.3',
    code: '26.3',
    title: 'Prohibited Acts, Gifts & Conflict of Interest',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Section 7 of R.A. 6713 draws clear red lines for public servants: no self-dealing, no leaking secrets, no soliciting gifts, and quick divestment when conflicts arise.',
    sections: [
      {
        heading: '1. The 4 Prohibited Acts (R.A. 6713, Sec. 7)',
        paragraphs: [
          'Review each banned behavior in plain English:',
        ],
        diagramLabel: '4 Red Lines Under R.A. 6713, Sec. 7',
        diagram: `1. Financial/material interest in any deal requiring your office’s approval
2. Outside employment / owning or advising private firms regulated by
   your office, OR practicing your profession without proper authority
3. Misusing or leaking confidential office information for private gain
4. Soliciting or accepting gifts, favors, loans, or anything of monetary
   value connected to your official duties`,
      },
      {
        heading: '2. Conflict of Interest & Divestment Deadlines (Sec. 9)',
        paragraphs: [
          'If your private business clashes with your public job, memorize these exact two numbers:',
        ],
        bullets: [
          'Resign from the conflicting private position within 30 DAYS from assumption of office.',
          'Divest (sell/give up) conflicting shareholdings or business interests within 60 DAYS.',
          'Gift exception: unsolicited gifts of nominal/insignificant value NOT given in exchange for or anticipation of a favor.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 26.3',
      lines: [
        'Banned: self-dealing, conflicting side jobs, leaking secrets, soliciting/taking gifts',
        'Conflict of interest: resign private role in 30 days · divest interest in 60 days',
        'Do NOT accept gifts tied to official duties or pending transactions',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '27.1': {
    id: '27.1',
    code: '27.1',
    title: 'Basic Human Rights (UDHR & Philippine Protections)',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Every human being holds basic rights simply by being human — not because a government decided to hand them out as favors.',
    sections: [
      {
        heading: '1. The UDHR & 3 Core Traits of Human Rights',
        paragraphs: [
          'The Universal Declaration of Human Rights (UDHR) was adopted by the United Nations General Assembly on December 10, 1948 (that is why Human Rights Day is celebrated every December 10!).',
        ],
        diagramLabel: '3 Essential Traits',
        diagram: `1. UNIVERSAL    → Belongs to EVERY person everywhere, no exceptions
2. INALIENABLE  → Cannot be taken away or given up arbitrarily
3. INDIVISIBLE  → Civil, political, economic, social & cultural rights
                  all depend on each other equally!`,
      },
      {
        heading: '2. Commission on Human Rights (CHR) in the Philippines',
        paragraphs: [
          'Created under Article XIII of the 1987 Constitution, the independent CHR investigates all forms of human rights violations involving CIVIL AND POLITICAL rights (1 Chairperson + 4 Members = 5 total).',
        ],
        tone: 'check',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 27.1',
      lines: [
        'UDHR adopted December 10, 1948 (Human Rights Day = Dec. 10)',
        '3 traits: Universal · Inalienable · Indivisible / Interdependent',
        'CHR = independent Art. XIII body (NOT one of Art. IX’s 3 Commissions!)',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '27.2': {
    id: '27.2',
    code: '27.2',
    title: 'Peace Concepts & Non-Violent Conflict Resolution',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Real peace is more than just “no fighting.” Know the difference between negative peace and positive peace, plus the 3 classic ways to settle disputes without violence.',
    sections: [
      {
        heading: '1. Negative Peace vs. Positive Peace',
        paragraphs: [
          'This exact pair shows up often in Peace & Human Rights questions:',
        ],
        diagramLabel: 'Compare Both Meanings',
        diagram: `NEGATIVE PEACE  =  Simply the ABSENCE of war or physical violence
                   (no bullets flying — yet unfairness or tension may remain!)

POSITIVE PEACE  =  Presence of JUSTICE, equality, fair laws, respect for
                   rights, cooperation & opportunity (lasting peace!)`,
      },
      {
        heading: '2. Non-Violent Ways to Settle Conflicts',
        paragraphs: [
          'Keep these three everyday terms cleanly separated:',
        ],
        bullets: [
          'Negotiation: the two sides talk directly with each other to reach a win-win compromise.',
          'Mediation: a neutral 3rd person helps BOTH sides communicate and agree — the mediator does NOT force a verdict.',
          'Arbitration: a neutral 3rd person hears both sides and issues a BINDING decision.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 27.2',
      lines: [
        'Negative peace = absence of war/violence  ·  Positive peace = presence of justice & fairness',
        'Negotiation = direct talk · Mediation = guided talk (no verdict) · Arbitration = binding ruling',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '27.3': {
    id: '27.3',
    code: '27.3',
    title: 'Gender Sensitivity & Women/Children Rights Basics',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Separate “sex” (biological) from “gender” (social roles), and match the 4 landmark Philippine protection laws to their exact R.A. numbers.',
    sections: [
      {
        heading: '1. Sex vs. Gender in One Line',
        paragraphs: [
          'SEX refers to biological differences at birth (male/female). GENDER refers to socially learned roles, expectations, and behaviors that society assigns to men and women — and those roles can change across time and culture.',
        ],
      },
      {
        heading: '2. The 4 Landmark Philippine Laws (Match the R.A. Number!)',
        paragraphs: [
          'Scan these 4 law numbers side by side:',
        ],
        diagramLabel: 'Women, Children & Safe Spaces Laws',
        diagram: `R.A. 9710   →  Magna Carta of Women (comprehensive women’s rights & equality)
R.A. 9262   →  Anti-VAWC Act of 2004 (Violence Against Women & Their Children:
               physical, sexual, psychological, AND economic abuse!)
R.A. 7610   →  Special Protection of Children Against Abuse, Exploitation
               & Discrimination Act
R.A. 11313  →  Safe Spaces Act (“Bawal Bastos Law” — protects against gender-
               based harassment in streets, public, online, work & schools)`,
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 27.3',
      lines: [
        'Sex = biological · Gender = socially learned roles & expectations',
        'R.A. 9710 = Magna Carta of Women · R.A. 9262 = Anti-VAWC',
        'R.A. 7610 = Child Protection · R.A. 11313 = Safe Spaces (Bawal Bastos)',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '28.2': {
    id: '28.2',
    code: '28.2',
    title: 'Clean Air (R.A. 8749) & Clean Water (R.A. 9275) Basics',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Memorize one crisp fact about each sister environmental law so you never confuse R.A. 8749 (Air), R.A. 9275 (Water), and R.A. 9003 (Solid Waste).',
    sections: [
      {
        heading: '1. Clean Air Act vs. Clean Water Act',
        paragraphs: [
          'Compare both laws side by side:',
        ],
        diagramLabel: 'R.A. 8749  vs.  R.A. 9275',
        diagram: `R.A. 8749 — Philippine Clean Air Act of 1999:
  • Keeps air clean via emission standards & smoke-belching checks
  • BANS incineration (open burning of municipal, biomedical & hazardous waste)
  • Promotes cleaner fuels (phased out leaded gasoline)

R.A. 9275 — Philippine Clean Water Act of 2004:
  • Protects rivers, lakes, seas, and groundwater from pollution
  • Sets up Water Quality Management Areas (WQMAs) & wastewater treatment
  • Requires discharge permits & applies the “polluter pays” principle`,
      },
      {
        heading: '2. Quick Memory Hook for the 4 Numbers',
        paragraphs: [
          'Put them in order by year: 6969 (1990 Toxic/Hazardous) → 8749 (1999 Air) → 9003 (2000 Solid Waste) → 9275 (2004 Water)!',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 28.2',
      lines: [
        'R.A. 8749 = Clean Air Act of 1999 (bans waste incineration!)',
        'R.A. 9275 = Clean Water Act of 2004 (wastewater & discharge permits)',
        'Timeline: 6969 Toxic · 8749 Air · 9003 Solid Waste · 9275 Water',
      ],
    },
    practiceSubject: 'geninfo',
  },

  '28.3': {
    id: '28.3',
    code: '28.3',
    title: 'Climate Change, Disaster Readiness & Conservation',
    subjectLabel: 'General Information',
    subject: 'geninfo',
    readMinutes: 4,
    level: 'both',
    preview:
      'Know the exact difference between Mitigation (reducing the cause) and Adaptation (preparing for the impact), plus the 4 stages of Philippine disaster readiness.',
    sections: [
      {
        heading: '1. Greenhouse Effect, Mitigation & Adaptation',
        paragraphs: [
          'Greenhouse gases (carbon dioxide CO₂, methane CH₄, nitrous oxide N₂O) trap heat in Earth’s atmosphere, driving stronger typhoons, sea-level rise, and droughts.',
        ],
        diagramLabel: 'Mitigation vs. Adaptation',
        diagram: `MITIGATION  =  Reduce the CAUSE of climate change
               (solar/wind energy, planting trees, less fossil fuel, carpooling)

ADAPTATION  =  Adjust to live safely WITH climate impacts
               (flood walls, elevated houses, drought-resistant crops, warnings)`,
      },
      {
        heading: '2. Philippine DRRM & Climate Laws',
        paragraphs: [
          'Keep these two modern law numbers ready for General Information:',
        ],
        bullets: [
          'R.A. 10121 — Philippine DRRM Act of 2010 (created NDRRMC). 4 stages: Prevention & Mitigation → Preparedness → Response → Rehabilitation & Recovery.',
          'R.A. 9729 — Climate Change Act of 2009 (created the Climate Change Commission).',
          'Everyday Go-Bag essentials: water, non-perishable food, flashlight, radio, whistle, first-aid kit, medicines, IDs in a waterproof pouch.',
        ],
        tone: 'tip',
      },
    ],
    cheatBox: {
      title: 'Quick Memory Box — Lesson 28.3',
      lines: [
        'Mitigation = cut causes (solar, trees) · Adaptation = adjust to effects (floodwalls)',
        'R.A. 10121 = DRRM Act (4 stages: Prevent/Mitigate, Prepare, Respond, Recover)',
        'R.A. 9729 = Climate Change Act of 2009',
      ],
    },
    practiceSubject: 'geninfo',
  },
};
