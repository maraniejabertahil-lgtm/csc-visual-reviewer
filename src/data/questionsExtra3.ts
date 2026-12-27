import { Question } from '../types';

export const QUESTIONS_EXTRA_3: Question[] = [
  // ===================== FILIPINO: CH 15.2, CH 16 & CH 17 (6) =====================
  {
    id: 'fil-7',
    subject: 'filipino',
    level: 'both',
    topic: 'Daw vs. Raw at Dito vs. Rito',
    relatedLessonId: '15.2',
    prompt: 'Piliin ang tamang pares upang mabuo ang pangungusap: "Tuloy ___ ang seminar bukas, kaya huwag kang mag-atubiling magtanong ___."',
    choices: ['daw ... rito', 'raw ... dito', 'raw ... rito', 'daw ... dito'],
    correctIndex: 1,
    explanationTitle: 'Tingnan ang Huling Titik ng Salita Bago ang Blangko',
    plainIntro:
      'Parehong tuntunin ang sinusunod ng daw/raw, din/rin, at dito/rito. Laging tingnan ang huling titik ng salitang nasa unahan ng blangko. Kapag nagtapos sa patinig (a, e, i, o, u) o malapatinig (w, y), R ang gamit. Kapag ibang katinig, D ang gamit.',
    visualDiagram: `Tuloy [Y]  ___  ->  nagtatapos sa Y (malapatinig)  ->  RAW
magtanong [G]  ___  ->  nagtatapos sa G (katinig)  ->  DITO`,
    diagramCaption: 'Huwag kalimutan: sumasama ang W at Y sa grupo ng patinig para sa R.',
    steps: [
      {
        label: 'Suriin ang unang blangko',
        detail: 'Ang salita bago ang unang blangko ay "Tuloy", na nagtatapos sa titik "y". Dahil malapatinig ang y, gamitin ang "raw".',
      },
      {
        label: 'Suriin ang ikalawang blangko',
        detail: 'Ang salita bago ang ikalawang blangko ay "magtanong", na nagtatapos sa katinig na "g". Gamitin ang "dito".',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Baliktad ang pares na ito: dapat "raw" pagkatapos ng y, at "dito" pagkatapos ng g.',
      },
      {
        choiceIndex: 2,
        reason: 'Tama ang "raw", pero mali ang "rito" dahil katinig na "g" ang huling titik ng "magtanong".',
      },
      {
        choiceIndex: 3,
        reason: 'Tama ang "dito", pero nakalimutang malapatinig ang "y" sa "Tuloy" kaya dapat "raw".',
      },
    ],
    memoryRule: 'Nagtatapos sa a, e, i, o, u, w, y -> R (rin, raw, rito). Ibang katinig -> D (din, daw, dito).',
  },
  {
    id: 'fil-8',
    subject: 'filipino',
    level: 'both',
    topic: 'Tamang Gamit ng Gitling (-)',
    relatedLessonId: '16.1',
    prompt: 'Alin sa mga sumusunod ang MAY TAMANG gamit ng gitling (-)?',
    choices: ['mag-luto', 'taga-Maynila', 'pag-lakad', 'kasi-yahan'],
    correctIndex: 1,
    explanationTitle: 'Kailan Talaga Kailangan ang Gitling',
    plainIntro:
      'Hindi lahat ng salitang may panlapi ay nilalagyan ng gitling. Ginagamit ito kapag inuulit ang salitang-ugat, kapag nagtatapos sa katinig ang panlapi at patinig ang simula ng salitang-ugat, o bago ang pangngalang pantangi gaya ng "Maynila".',
    visualDiagram: `taga- + Maynila (pangngalang pantangi)  ->  taga-Maynila  (TAMA)
mag- + luto (katinig + katinig)         ->  magluto       (walang gitling)
pag- + lakad (katinig + katinig)        ->  paglakad      (walang gitling)
kasi + yahan (iisa ang salitang-ugat)   ->  kasiyahan     (walang gitling)`,
    diagramCaption: 'Laging may gitling bago ang malaking titik na pangalan ng lugar o tao.',
    steps: [
      {
        label: 'Hanapin ang pangngalang pantangi o patinig pagkatapos ng katinig',
        detail: 'Sa "taga-Maynila", nakakabit ang panlaping "taga-" sa pangalan ng lugar na nagsisimula sa malaking titik.',
      },
      {
        label: 'Alisin ang maling gitling sa iba',
        detail: 'Magkadikit dapat ang "magluto", "paglakad", at "kasiyahan" dahil hindi sila pasok sa tuntunin ng gitling.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Katinig na "l" ang kasunod ng "mag-", kaya "magluto" dapat ang baybay.',
      },
      {
        choiceIndex: 2,
        reason: 'Katinig na "l" ang kasunod ng "pag-", kaya walang gitling ang "paglakad".',
      },
      {
        choiceIndex: 3,
        reason: 'Hindi salitang inuulit o pangngalang pantangi ang "kasiyahan", kaya hindi ito ginigitlingan.',
      },
    ],
    memoryRule: 'May gitling sa inuulit (araw-araw), katinig + patinig (mag-aral), at bago ang pangngalang pantangi (taga-Maynila).',
  },
  {
    id: 'fil-9',
    subject: 'filipino',
    level: 'both',
    topic: 'Ayos ng Pangungusap',
    relatedLessonId: '16.2',
    prompt: 'Alin sa mga sumusunod na pangungusap ang nasa DI-KARANIWANG ayos?',
    choices: [
      'Maagang dumating sa opisina ang bagong kawani.',
      'Malinis at maayos ang silid-aklatan ng barangay.',
      'Ang mga dokumento ay nilagdaan na ng punong-guro.',
      'Nag-ayos ng mga upuan ang mga mag-aaral kahapon.',
    ],
    correctIndex: 2,
    explanationTitle: 'Pagkilala sa Karaniwan vs. Di-Karaniwang Ayos',
    plainIntro:
      'Sa Filipino, mas madalas na nauuna ang panaguri (sinasabi) bago ang simuno (pinag-uusapan). Kapag binaligtad ito at inuna ang simuno gamit ang salitang "ay", di-karaniwan na ang ayos.',
    visualDiagram: `Karaniwan:     [Panaguri] + [Simuno]       (walang "ay")
Di-karaniwan:  [Simuno] + "ay" + [Panaguri]

"Ang mga dokumento  AY  nilagdaan na ng punong-guro."
 ^^^^^^^^^^^^^^^^^       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
      simuno                       panaguri`,
    diagramCaption: 'Pinakamabilis na palatandaan ng di-karaniwang ayos: simuno muna bago ang "ay".',
    steps: [
      {
        label: 'Hanapin ang pangungusap na may "ay"',
        detail: 'Tanging ang ikatlong pagpipilian ang gumagamit ng "ay" upang pagdugtungin ang simuno at panaguri.',
      },
      {
        label: 'Tiyakin kung nauuna ang simuno',
        detail: 'Ang pinag-uusapan ay "Ang mga dokumento", at nasa unahan ito ng pangungusap.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Karaniwang ayos ito dahil nauna ang panaguring "Maagang dumating sa opisina".',
      },
      {
        choiceIndex: 1,
        reason: 'Karaniwang ayos ito dahil nauna ang paglalarawang "Malinis at maayos" bago ang silid-aklatan.',
      },
      {
        choiceIndex: 3,
        reason: 'Karaniwang ayos ito dahil nauna ang kilos na "Nag-ayos ng mga upuan" bago ang gumawa nito.',
      },
    ],
    memoryRule: 'Walang "ay" at nauuna ang panaguri = karaniwan. Nauuna ang simuno + "ay" = di-karaniwan.',
  },
  {
    id: 'fil-10',
    subject: 'filipino',
    level: 'both',
    topic: 'Idyoma (Matalinghagang Salita)',
    relatedLessonId: '17.1',
    prompt: 'Ano ang kahulugan ng idyomang "butas ang bulsa" sa pangungusap: "Hindi na siya sumama sa kainan dahil butas ang bulsa niya ngayon."?',
    choices: [
      'Sira ang tahi ng pantalon',
      'Walang pera',
      'Malaki ang utang sa bangko',
      'Masinop sa paggastos',
    ],
    correctIndex: 1,
    explanationTitle: 'Huwag Basahin nang Literal ang Idyoma',
    plainIntro:
      'May ibang kahulugan ang idyoma na malayo sa literal na salita. Kapag sinabing "butas ang bulsa", hindi talaga punit ang tela. Sinasabi lang na walang lamang pera ang bulsa.',
    visualDiagram: `"butas ang bulsa"  ->  walang laman ang bulsa  ->  walang pera`,
    diagramCaption: 'Laging tingnan ang konteksto ng pangungusap para makuha ang tunay na kahulugan.',
    steps: [
      {
        label: 'Iugnay sa sitwasyon sa pangungusap',
        detail: 'Hindi siya sumama sa kainan. Ang pinakamalinaw na dahilan kung bakit naglalarawan sa "bulsa" ay kawalan ng pambayad.',
      },
      {
        label: 'Iwasan ang literal na sagot',
        detail: 'Ang pagkasira ng tahi ng pantalon ay literal na pakahulugan, kaya hindi ito ang sagot sa idyoma.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Literal na kahulugan ito ng "butas ang bulsa", hindi ang kahulugan ng idyoma.',
      },
      {
        choiceIndex: 2,
        reason: 'Ang pagkakaroon ng malaking utang ay "baon sa utang", hindi "butas ang bulsa".',
      },
      {
        choiceIndex: 3,
        reason: 'Ang taong masinop o matipid ay iba sa taong walang pera sa kasalukuyan.',
      },
    ],
    memoryRule: 'Kapag may idyoma sa tanong, alisin muna ang literal na sagot bago pumili.',
  },
  {
    id: 'fil-11',
    subject: 'filipino',
    level: 'both',
    topic: 'Pagkuha ng Pangunahing Diwa',
    relatedLessonId: '17.2',
    passage:
      'Simula nang magtayo ng maliit na taniman ng gulay sa likod ng paaralan, natuto ang mga mag-aaral kung paano magtipid at mag-alaga ng kalikasan. Nabawasan din ang gastos ng kantina sa pagbili ng gulay para sa feeding program. Higit sa lahat, mas naging masigla ang pakikilahok ng mga magulang tuwing Sabado.',
    prompt: 'Ano ang pangunahing diwa ng talata?',
    choices: [
      'Mahal ang presyo ng gulay sa palengke tuwing Sabado.',
      'Maraming magulang ang hindi nakadadalo sa pulong ng paaralan.',
      'Maraming pakinabang ang proyektong gulayan sa paaralan.',
      'Isinara ng paaralan ang lumang kantina nito.',
    ],
    correctIndex: 2,
    explanationTitle: 'Ang Pangunahing Diwa ay Sumasakop sa Buong Talata',
    plainIntro:
      'Bawat pangungusap sa talata ay nagbibigay ng isang magandang dulot ng gulayan: para sa mga bata, para sa kantina, at para sa mga magulang. Ang tamang sagot ay ang kaisipang bumubuo sa tatlong iyon.',
    visualDiagram: `Pakinabang 1: Natuto ang mag-aaral
Pakinabang 2: Nabawasan ang gastos ng kantina
Pakinabang 3: Mas aktibo ang mga magulang
  -> Pangunahing diwa: Maraming pakinabang ang gulayan sa paaralan`,
    diagramCaption: 'Piliin ang sagot na sumasakop sa lahat ng suportang pangungusap.',
    steps: [
      {
        label: 'Ilista ang tatlong puntong binanggit',
        detail: 'Pagtitipid ng mag-aaral, pagbaba ng gastos ng kantina, at pakikilahok ng mga magulang.',
      },
      {
        label: 'Hanapin ang pangungusap na bumubuod dito',
        detail: 'Tanging ang ikatlong pagpipilian ang naglalarawan sa lahat ng tatlong benepisyong ito.',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Hindi binanggit sa talata ang presyo ng gulay sa palengke tuwing Sabado.',
      },
      {
        choiceIndex: 1,
        reason: 'Kabaligtaran ito ng nakasaad dahil mas naging masigla ang pakikilahok ng mga magulang.',
      },
      {
        choiceIndex: 3,
        reason: 'Hindi isinara ang kantina; nabawasan lang ang gastos nito sa pagbili ng gulay.',
      },
    ],
    memoryRule: 'Ang pangunahing diwa ay ang kabuuang punto ng talata, hindi isang detalye lang.',
  },
  {
    id: 'fil-12',
    subject: 'filipino',
    level: 'both',
    topic: 'Pagsasaayos ng mga Pangungusap',
    relatedLessonId: '17.3',
    passage:
      'P. Pagkatapos malinis, pinatutuyo muna ang mga ito sa araw bago itago.\nQ. Una, hinuhugasan nang mabuti ang mga garapong gagamitin sa pag-iimbak.\nR. Sa huli, nilalagyan ng malinaw na tatak at petsa ang bawat lalagyan.\nS. Kapag tuyo na, saka lang isinasalin ang mga tuyong pagkain tulad ng bigas o monggo.',
    prompt: 'Ano ang tamang pagkakasunod-sunod ng mga pangungusap?',
    choices: ['Q - S - P - R', 'P - Q - S - R', 'Q - P - S - R', 'S - Q - P - R'],
    correctIndex: 2,
    explanationTitle: 'Sundan ang mga Salitang Nag-uugnay ng Hakbang',
    plainIntro:
      'Malinaw ang mga palatandaang salita sa bawat pangungusap. Iugnay lang ang bawat dulo sa kasunod nitong simula para mabuo ang tamang daloy ng proseso.',
    visualDiagram: `Q: "Una, hinuhugasan..."
  -> P: "Pagkatapos malinis, pinatutuyo..."
    -> S: "Kapag tuyo na, saka lang isinasalin..."
      -> R: "Sa huli, nilalagyan ng tatak at petsa..."`,
    diagramCaption: 'Laging ipares ang dulong salita ng hakbang sa panimula ng kasunod.',
    steps: [
      {
        label: 'Hanapin ang simula at wakas',
        detail: 'Malinaw na simula ang Q ("Una") at malinaw na pangwakas ang R ("Sa huli").',
      },
      {
        label: 'Ayusin ang gitna gamit ang ugnayan',
        detail: 'Sinusundan ng "pinatutuyo" (P) ang paghuhugas (Q), at saka lang papasok ang "Kapag tuyo na" (S).',
      },
    ],
    wrongChoices: [
      {
        choiceIndex: 0,
        reason: 'Hindi maaaring mauna ang S ("Kapag tuyo na") bago ang P na nagtuturo pa lang na patuyuin ito.',
      },
      {
        choiceIndex: 1,
        reason: 'Hindi nauuna ang "Pagkatapos malinis" sa "Una, hinuhugasan".',
      },
      {
        choiceIndex: 3,
        reason: 'Hindi maaaring simulan ang talata sa "Kapag tuyo na" nang hindi pa nababanggit kung ano ang pinatutuyo.',
      },
    ],
    memoryRule: 'Sa mga tanong na proseso, ikabit ang mga salitang hudyat: Una -> Pagkatapos -> Kapag -> Sa huli.',
  },
];
