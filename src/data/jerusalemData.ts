import { BuilderCard, DisputedArea, GeoFeature, HostileGroup, Landmark, SecurityElement, WallSegment } from '../types';

// Topographic Zones of 445 BCE Ancient Jerusalem
export const TOPOGRAPHY_ZONES: GeoFeature[] = [
  {
    id: 'temple-mount',
    nameHe: 'הר הבית',
    nameEn: 'Temple Mount',
    type: 'sacred',
    color: '#fffef7', // bright limestone tone
    points: [
      [520, 110], [690, 160], [710, 310], [540, 270], [500, 190]
    ],
    elevation: 48,
    labelPos: [600, 265],
    descriptionHe: 'המתחם המקודש המוגבה בצפון-מזרח העיר (כ-740 מטר מעל פני הים). מקום בית המקדש השני שנבנה בימי שיבת ציון.'
  },
  {
    id: 'ophel',
    nameHe: 'העופל',
    nameEn: 'The Ophel',
    type: 'ophel',
    color: '#edd8be', // transition saddle
    points: [
      [540, 270], [710, 310], [670, 420], [520, 390]
    ],
    elevation: 36,
    labelPos: [605, 345],
    descriptionHe: 'האוכף המוגבה והמבוצר המחבר בין הר הבית שמצפון לעיר דוד שמדרום. מקום מושב הנתינים ומבני הממשל.'
  },
  {
    id: 'city-of-david',
    nameHe: 'עיר דוד',
    nameEn: 'City of David',
    type: 'city_of_david',
    color: '#e7c88d', // ochre / yellow ridge
    points: [
      [520, 390], [670, 420], [640, 610], [570, 780], [490, 770], [440, 620], [480, 430]
    ],
    elevation: 25,
    labelPos: [545, 540],
    descriptionHe: 'השלוחה הצרה והמקורית של ירושלים הקדומה היורדת דרומה, מוקפת מדרונות סלעיים תלולים מעל מעיין הגיחון.'
  },
  {
    id: 'kidron-valley',
    nameHe: 'נחל קדרון',
    nameEn: 'Kidron Valley',
    type: 'valley',
    color: '#d6c6aa', // deep steep valley
    points: [
      [710, 90], [860, 210], [800, 520], [690, 840], [640, 880], [620, 740], [690, 430], [720, 250]
    ],
    elevation: 0,
    labelPos: [780, 430],
    descriptionHe: 'ערוץ עמוק ותלול ממזרח לחומות, שהיווה מחסום טופוגרפי בלתי עביר ומקור מים טבעי (מעיין הגיחון).'
  },
  {
    id: 'tyropoeon-valley',
    nameHe: 'הגיא המרכזי / הטירופויון',
    nameEn: 'Tyropoeon (Central) Valley',
    type: 'valley',
    color: '#ded1ba',
    points: [
      [420, 220], [480, 290], [450, 490], [420, 640], [470, 790], [430, 830], [370, 650], [370, 390]
    ],
    elevation: 4,
    labelPos: [400, 510],
    descriptionHe: 'הגיא שהפריד בימי בית ראשון ושני בין הגבעה המזרחית (עיר דוד) לבין הגבעה המערבית.'
  },
  {
    id: 'hinnom-valley',
    nameHe: 'גיא בן הינום',
    nameEn: 'Hinnom Valley',
    type: 'valley',
    color: '#d1c0a5',
    points: [
      [180, 560], [290, 670], [430, 830], [530, 920], [460, 960], [270, 820], [140, 680]
    ],
    elevation: 0,
    labelPos: [290, 790],
    descriptionHe: 'הגיא העמוק התוחם את ירושלים מדרום ומדרום-מערב, נפגש עם נחל קדרון באזור עין רוגל ובריכת השילוח.'
  },
  {
    id: 'kings-garden-zone',
    nameHe: 'גן המלך',
    nameEn: "King's Garden",
    type: 'valley',
    color: '#cbd9b7', // soft verdant
    points: [
      [520, 780], [580, 785], [560, 860], [490, 850]
    ],
    elevation: 8,
    labelPos: [535, 820],
    descriptionHe: 'בוסתן מלכותי פורה בסמוך לבריכת השילוח, שהושקה ממי הגיחון ותעלות השלחין.'
  }
];

// Reconstructed Wall Segments following Nehemiah ch. 3
export const WALL_SEGMENTS: WallSegment[] = [
  // 1. Sheep Gate to Towers
  {
    id: 'wall-sheep-to-hundred',
    sectionNumber: 1,
    nameHe: 'משער הצאן אל מגדל המאה ומגדל חננאל',
    from: [660, 150, 46],
    to: [610, 120, 48],
    builderCardId: 1
  },
  {
    id: 'wall-hundred-to-hananel',
    nameHe: 'ממגדל המאה למגדל חננאל',
    from: [610, 120, 48],
    to: [560, 115, 48],
    builderCardId: 1
  },
  // 2. Hananel toward Fish Gate
  {
    id: 'wall-hananel-to-fish',
    sectionNumber: 2,
    nameHe: 'ממגדל חננאל אל שער הדגים',
    from: [560, 115, 48],
    to: [470, 130, 44],
    builderCardId: 2
  },
  // 3. Fish Gate to Old Gate
  {
    id: 'wall-fish-to-old',
    sectionNumber: 3,
    nameHe: 'משער הדגים אל השער הישן',
    from: [470, 130, 44],
    to: [380, 170, 38],
    builderCardId: 3
  },
  // 4. Old Gate to Broad Wall & Tower of Ovens
  {
    id: 'wall-old-to-broad',
    sectionNumber: 4,
    nameHe: 'מהשער הישן עד החומה הרחבה',
    from: [380, 170, 38],
    to: [310, 230, 32],
    builderCardId: 4
  },
  {
    id: 'wall-broad-to-ovens',
    sectionNumber: 4,
    nameHe: 'מהחומה הרחבה אל מגדל התנורים',
    from: [310, 230, 32],
    to: [270, 310, 30],
    builderCardId: 4
  },
  // 5. Tower of Ovens to Valley Gate
  {
    id: 'wall-ovens-to-valley',
    sectionNumber: 5,
    nameHe: 'ממגדל התנורים אל שער הגיא',
    from: [270, 310, 30],
    to: [260, 410, 26],
    builderCardId: 5
  },
  // 6. The 1,000 Cubit Section (Valley Gate to Dung Gate) - HIGHLIGHTED IN ORANGE
  {
    id: 'wall-1000-cubits',
    sectionNumber: 6,
    nameHe: 'אלף אמה משער הגיא אל שער האשפות',
    from: [260, 410, 26],
    to: [410, 770, 16],
    is1000Cubit: true, // thick orange wall segment!
    builderCardId: 6
  },
  // 7. Dung Gate to Fountain Gate
  {
    id: 'wall-dung-to-fountain',
    sectionNumber: 7,
    nameHe: 'משער האשפות אל שער העין',
    from: [410, 770, 16],
    to: [470, 815, 14],
    builderCardId: 7
  },
  // 8. Fountain Gate & Shelah Pool wall
  {
    id: 'wall-fountain-to-stairs',
    sectionNumber: 8,
    nameHe: 'משער העין, בריכת שלח והמעלות היורדות',
    from: [470, 815, 14],
    to: [510, 810, 16],
    builderCardId: 8
  },
  // 9. King's Garden wall & stairs
  {
    id: 'wall-garden-stairs',
    sectionNumber: 9,
    nameHe: 'קיר בריכת השלח לגן המלך ועד המעלות',
    from: [510, 810, 16],
    to: [560, 760, 20],
    builderCardId: 9
  },
  // 10. Tombs of David, Artificial Pool, House of Heroes
  {
    id: 'wall-david-tombs-heroes',
    sectionNumber: 10,
    nameHe: 'נגד קברי דוד, הבריכה העשויה ובית הגיבורים',
    from: [560, 760, 20],
    to: [610, 640, 24],
    builderCardId: 10
  },
  // 11. Eastern Wall, Water Gate, The Ophel
  {
    id: 'wall-water-gate-ophel',
    sectionNumber: 11,
    nameHe: 'ממול שער המים למזרח והמגדל היוצא בעופל',
    from: [610, 640, 24],
    to: [650, 460, 32],
    builderCardId: 11
  },
  // 12. Horse Gate (above priests houses)
  {
    id: 'wall-horse-gate',
    sectionNumber: 12,
    nameHe: 'מעל שער הסוסים החזיקו הכהנים איש לנגד ביתו',
    from: [650, 460, 32],
    to: [680, 350, 38],
    builderCardId: 12
  },
  // 13. East Gate
  {
    id: 'wall-east-gate',
    sectionNumber: 13,
    nameHe: 'אחריו החזיק שמעיה בן שכניה שומר שער המזרח',
    from: [680, 350, 38],
    to: [695, 270, 42],
    builderCardId: 13
  },
  // 14. Miphkad (Inspection) Gate
  {
    id: 'wall-miphkad-gate',
    sectionNumber: 14,
    nameHe: 'עד שער המפקד ועד עליית הפינה',
    from: [695, 270, 42],
    to: [680, 190, 44],
    builderCardId: 14
  },
  // 15. Corner Ascent back to Sheep Gate
  {
    id: 'wall-corner-to-sheep',
    sectionNumber: 15,
    nameHe: 'בין עליית הפינה לשער הצאן',
    from: [680, 190, 44],
    to: [660, 150, 46],
    builderCardId: 15
  }
];

// Visual Landmarks & Symbols (Symbols: Gate, Tower, Water, Garden, Royal, Disputed)
export const LANDMARKS: Landmark[] = [
  // GATES (Red diamond)
  {
    id: 'sheep-gate',
    nameHe: 'שער הצאן',
    nameEn: 'Sheep Gate',
    symbol: 'gate',
    x: 660,
    y: 150,
    elevation: 46,
    notesHe: 'שער בצפון-מזרח המקדש ששימש להכנסת צאן לקרבנות. קודש בידי אלישיב הכהן הגדול והכהנים.'
  },
  {
    id: 'fish-gate',
    nameHe: 'שער הדגים',
    nameEn: 'Fish Gate',
    symbol: 'gate',
    x: 470,
    y: 130,
    elevation: 44,
    notesHe: 'שער בחומה הצפונית דרכו הביאו דייגים מצור ומן הים דגים לשוקי ירושלים.'
  },
  {
    id: 'old-gate',
    nameHe: 'השער הישן',
    nameEn: 'Old Gate (Jeshanah)',
    symbol: 'gate',
    x: 380,
    y: 170,
    elevation: 38,
    notesHe: 'השער הישן או שער ישנה בפינה הצפון-מערבית של העיר הקדומה.'
  },
  {
    id: 'valley-gate',
    nameHe: 'שער הגיא',
    nameEn: 'Valley Gate',
    symbol: 'gate',
    x: 260,
    y: 410,
    elevation: 26,
    notesHe: 'שער הפונה מערבה לעבר הגיא, ממנו יצא נחמיה בלילה לסיורו לבדיקת חומות ירושלים ההרוסות.'
  },
  {
    id: 'dung-gate',
    nameHe: 'שער האשפות',
    nameEn: 'Dung Gate',
    symbol: 'gate',
    x: 410,
    y: 770,
    elevation: 16,
    notesHe: 'שער בדרום העיר ששימש לפינוי פסולת ואפר לעבר גיא בן הינום ונחל קדרון.'
  },
  {
    id: 'fountain-gate',
    nameHe: 'שער העין',
    nameEn: 'Fountain Gate',
    symbol: 'gate',
    x: 470,
    y: 815,
    elevation: 14,
    notesHe: 'שער בדרום-מזרח העיר ליד מעיין הגיחון ובריכת השילוח.'
  },
  {
    id: 'water-gate',
    nameHe: 'שער המים',
    nameEn: 'Water Gate',
    symbol: 'gate',
    x: 645,
    y: 490,
    elevation: 30,
    notesHe: 'שער במזרח עיר דוד מעל מעיין הגיחון. במקום זה קרא עזרא הסופר בתורה לעיני העם ברחוב שער המים.'
  },
  {
    id: 'horse-gate',
    nameHe: 'שער הסוסים',
    nameEn: 'Horse Gate',
    symbol: 'gate',
    x: 680,
    y: 350,
    elevation: 38,
    notesHe: 'שער מזרחי המוביל אל מתחם הארמון והמקדש, שדרכו נכנסו רכובים על סוסים.'
  },
  {
    id: 'east-gate',
    nameHe: 'שער המזרח',
    nameEn: 'East Gate',
    symbol: 'gate',
    x: 695,
    y: 270,
    elevation: 42,
    notesHe: 'שער מזרחי ישיר אל חצר בית המקדש, נשמר בידי שמעיה בן שכניה.'
  },
  {
    id: 'miphkad-gate',
    nameHe: 'שער המפקד',
    nameEn: 'Miphkad (Inspection) Gate',
    symbol: 'gate',
    x: 680,
    y: 190,
    elevation: 44,
    notesHe: 'שער הביקורת והמפקד סמוך לחצר המטרה ועליית הפינה בקרבת שער הצאן.'
  },

  // TOWERS (Yellow triangle)
  {
    id: 'tower-hundred',
    nameHe: 'מגדל המאה',
    nameEn: 'Tower of the Hundred',
    symbol: 'tower',
    x: 610,
    y: 120,
    elevation: 48,
    notesHe: 'מגדל שמירה חזק בחומה הצפונית של המקדש (אולי נקרא על שם יחידת מאה לוחמים).'
  },
  {
    id: 'tower-hananel',
    nameHe: 'מגדל חננאל',
    nameEn: 'Tower of Hananel',
    symbol: 'tower',
    x: 560,
    y: 115,
    elevation: 48,
    notesHe: 'מגדל צפוני מרכזי מבוצר היטב, המוזכר גם בירמיהו וזכריה כנקודת ציון צפונית מובהקת.'
  },
  {
    id: 'broad-wall',
    nameHe: 'החומה הרחבה',
    nameEn: 'The Broad Wall',
    symbol: 'tower', // landmark structure
    x: 310,
    y: 230,
    elevation: 32,
    notesHe: 'קטע ביצור אדיר מימי חזקיהו (רוחב כ-7 מטרים) שנחשף בחפירות נחמן אביגד, שולב ושופץ בימי נחמיה.'
  },
  {
    id: 'tower-ovens',
    nameHe: 'מגדל התנורים',
    nameEn: 'Tower of the Ovens / Bakers',
    symbol: 'tower',
    x: 270,
    y: 310,
    elevation: 30,
    notesHe: 'מגדל בחומה המערבית, ככל הנראה בקרבת אזור האופים של ירושלים ("רחוב האופים").'
  },
  {
    id: 'projecting-tower-ophel',
    nameHe: 'המגדל היוצא (עופל)',
    nameEn: 'The Projecting Tower',
    symbol: 'tower',
    x: 660,
    y: 430,
    elevation: 34,
    notesHe: 'מגדל מבוצר הבולט מקו חומת העופל מעל נחל קדרון.'
  },

  // WATER SOURCES & POOLS (Blue circle)
  {
    id: 'gihon-spring',
    nameHe: 'מעיין הגיחון',
    nameEn: 'Gihon Spring',
    symbol: 'water',
    x: 665,
    y: 535,
    elevation: 12,
    notesHe: 'מקור המים החי היחיד של ירושלים, בנביעה בתחתית מדרון הקדרון בעיר דוד.'
  },
  {
    id: 'pool-shelah',
    nameHe: 'בריכת השילוח / בריכת שלח',
    nameEn: 'Pool of Siloam / Shelah',
    symbol: 'water',
    x: 485,
    y: 800,
    elevation: 12,
    notesHe: 'בריכת אגירה בדרום העיר שקיבלה את מי הגיחון דרך נקבת חזקיהו ותעלת השלחין.'
  },
  {
    id: 'pool-artificial',
    nameHe: 'הבריכה העשויה',
    nameEn: 'The Artificial Pool',
    symbol: 'water',
    x: 580,
    y: 690,
    elevation: 20,
    notesHe: 'בריכת מאגר מלאכותית שנחצבה בתוך עיר דוד לאגירת מי גשמים ונגר.'
  },

  // GARDEN (Green pentagon)
  {
    id: 'kings-garden',
    nameHe: 'גן המלך',
    nameEn: "The King's Garden",
    symbol: 'garden',
    x: 535,
    y: 825,
    elevation: 10,
    notesHe: 'הגן והבוסתן המלכותי ליד שער העין ומפגש הגיאיות, מוזכר גם בספר מלכים וירמיהו.'
  },

  // ROYAL / CITY OF DAVID SITES (Purple hexagon)
  {
    id: 'david-tombs',
    nameHe: 'קברי דוד',
    nameEn: 'Tombs of the House of David',
    symbol: 'royal',
    x: 565,
    y: 720,
    elevation: 22,
    notesHe: 'מערות הקבורה של מלכי בית דוד בדרום מזרח עיר דוד, סמוך למעלות היורדות.'
  },
  {
    id: 'house-heroes',
    nameHe: 'בית הגיבורים',
    nameEn: 'House of the Mighty Men',
    symbol: 'royal',
    x: 595,
    y: 650,
    elevation: 24,
    notesHe: 'מגורי משמר המלך והלוחמים הנבחרים של בית דוד.'
  },
  {
    id: 'city-of-david-stairs',
    nameHe: 'המעלות היורדות מעיר דוד',
    nameEn: 'Stairs descending from City of David',
    symbol: 'royal',
    x: 515,
    y: 790,
    elevation: 16,
    notesHe: 'גרם מדרגות חצוב בסלע המוביל מעיר דוד לעבר בריכת שלח וגן המלך.'
  },
  {
    id: 'birah-citadel',
    nameHe: 'מצודת הבירה (משכן שר הבירה)',
    nameEn: 'The Birah Citadel (Hananiah\'s Fortress)',
    symbol: 'royal',
    x: 535,
    y: 125,
    elevation: 50,
    notesHe: 'המצודה הצבאית הראשית מצפון להר הבית, עליה פיקד חנניה שר הבירה ("כאיש אמת וירא את האלהים מרבים", נחמיה ז׳, ב׳). ממנה נשלטה ירושלים כולה ונוהל משמר השערים.',
    notesEn: 'The chief military fortress north of the Temple Mount, commanded by Hananiah Commander of the Citadel ("a faithful man and feared God more than many", Neh 7:2), where the defense and gate security was headquartered.'
  }
];

// Disputed Areas (Scholarly debate regarding whether Nehemiah enclosed the Western Hill or only the narrow eastern ridge)
export const DISPUTED_AREAS: DisputedArea[] = [
  {
    id: 'disputed-western-suburb',
    nameHe: 'הגבעה המערבית / משנה (מיקום שנוי במחלוקת)',
    nameEn: 'Western Hill / Mishneh (Scholarly Debate)',
    rect: { x: 230, y: 220, width: 150, height: 180, rotation: -12 },
    scholarlyNoteHe: 'פולמוס ארכיאולוגי מרכזי: "הגישה המרחיבה" גורסת שחומת נחמיה הקיפה גם חלק מהגבעה המערבית (שער הגיא, אלף אמה, מגדל התנורים). "הגישה המצמצמת" טוענת שנחמיה ביצר רק את עיר דוד והר הבית.',
    scholarlyNoteEn: 'Key archaeological debate: The "Minimalist" view holds that Nehemiah fortified only the City of David and Temple Mount. The "Maximalist" view argues the wall also encompassed parts of the Western Hill.'
  },
  {
    id: 'disputed-miphkad-location',
    nameHe: 'שער המפקד ועליית הפינה (מיקום שנוי במחלוקת)',
    nameEn: 'Miphkad (Inspection) Gate & Upper Room (Debated)',
    rect: { x: 650, y: 160, width: 65, height: 50 },
    scholarlyNoteHe: 'המיקום המדויק של שער המפקד בחומה המזרחית ביחס לחומת הר הבית ולבית המקדש.',
    scholarlyNoteEn: 'The exact location of the Inspection Gate on the eastern wall relative to the Temple Mount enclosure and temple precincts.'
  },
  {
    id: 'disputed-house-of-heroes',
    nameHe: 'בית הגיבורים והבריכה העשויה (מיקום שנוי במחלוקת)',
    nameEn: 'House of the Mighty Men & Artificial Pool (Debated)',
    rect: { x: 550, y: 640, width: 70, height: 60 },
    scholarlyNoteHe: 'זיהוי מוסדות השלטון מימי בית ראשון שמוזכרים כציוני דרך בבניית החומה.',
    scholarlyNoteEn: 'Identification of First Temple royal institutions used as geographic boundary markers for the wall builders.'
  }
];

// 15 Builder Cards from Nehemiah ch. 3
export const BUILDER_CARDS: BuilderCard[] = [
  {
    id: 1,
    sectionTitleHe: '1. שער הצאן ומגדלי הצפון',
    sectionTitleEn: '1. Sheep Gate & Northern Towers',
    buildersHe: 'אלישיב הכהן הגדול והכהנים',
    buildersEn: 'Eliashib the High Priest & the Priests',
    actionHe: 'בנו וקידשו את השער, העמידו דלתותיו, מנעוליו ובריחיו, ועד מגדל המאה ומגדל חננאל.',
    actionEn: 'Built and consecrated the Sheep Gate, hung its doors, locks, and bars, and fortified the wall as far as the Tower of the Hundred and the Tower of Hananel.',
    biblicalRef: 'נחמיה ג׳, א׳: "וַיָּקָם אֶלְיָשִׁיב הַכֹּהֵן הַגָּדוֹל וְאֶחָיו הַכֹּהֲנִים וַיִּבְנוּ אֶת שַׁעַר הַצֹּאן הֵמָּה קִדְּשׁוּהוּ וַיַּעֲמִידוּ דַּלְתֹתָיו וְעַד מִגְדַּל הַמֵּאָה קִדְּשׁוּהוּ עַד מִגְדַּל חֲנַנְאֵל"',
    biblicalRefEn: 'Nehemiah 3:1: "Then Eliashib the high priest arose with his brothers the priests and built the Sheep Gate; they consecrated it and hung its doors, even as far as the Tower of the Hundred, and the Tower of Hananel."',
    category: 'priests',
    featuresIncludedHe: ['שער הצאן', 'מגדל המאה', 'מגדל חננאל'],
    featuresIncludedEn: ['Sheep Gate', 'Tower of the Hundred', 'Tower of Hananel'],
    wallCoord: [635, 135]
  },
  {
    id: 2,
    sectionTitleHe: '2. שער הדגים',
    sectionTitleEn: '2. The Fish Gate',
    buildersHe: 'בני הסנאה',
    buildersEn: 'Sons of Hassenaah',
    actionHe: 'קרוהו (הניחו קורות), והעמידו דלתותיו, מנעוליו ובריחיו.',
    actionEn: 'Laid its beams, hung its doors, and set in place its bolts and bars.',
    biblicalRef: 'נחמיה ג׳, ג׳: "וְאֵת שַׁעַר הַדָּגִים בָּנוּ בְּנֵי הַסְּנָאָה הֵמָּה קֵרוּהוּ וַיַּעֲמִידוּ דַּלְתֹתָיו מַנְעוּלָיו וּבְרִיחָיו"',
    biblicalRefEn: 'Nehemiah 3:3: "The sons of Hassenaah built the Fish Gate; they laid its beams and hung its doors with its bolts and bars."',
    category: 'families',
    featuresIncludedHe: ['שער הדגים'],
    featuresIncludedEn: ['Fish Gate'],
    wallCoord: [470, 130]
  },
  {
    id: 3,
    sectionTitleHe: '3. השער הישן',
    sectionTitleEn: '3. The Old Gate (Jeshanah)',
    buildersHe: 'יוידע בן פסח ומשולם בן בסודיה',
    buildersEn: 'Joiada son of Paseah & Meshullam son of Besodeiah',
    actionHe: 'חיזקו את השער, קרוהו והעמידו דלתותיו, מנעוליו ובריחיו.',
    actionEn: 'Repaired the Jeshanah Gate, laid its beams, and hung its doors with its bolts and bars.',
    biblicalRef: 'נחמיה ג׳, ו׳: "וְאֵת שַׁעַר הַיְשָׁנָה הֶחֱזִיקוּ יוֹיָדָע בֶּן פָּסֵחַ וּמְשֻׁלָּם בֶּן בְּסוֹדְיָה הֵמָּה קֵרוּהוּ וַיַּעֲמִידוּ דַּלְתֹתָיו מַנְעוּלָיו וּבְרִיחָיו"',
    biblicalRefEn: 'Nehemiah 3:6: "Joiada the son of Paseah and Meshullam the son of Besodeiah repaired the Old Gate; they laid its beams and hung its doors with its bolts and bars."',
    category: 'individuals',
    featuresIncludedHe: ['השער הישן'],
    featuresIncludedEn: ['Old Gate (Jeshanah)'],
    wallCoord: [380, 170]
  },
  {
    id: 4,
    sectionTitleHe: '4. מגדל התנורים והחומה הרחבה',
    sectionTitleEn: '4. Tower of the Ovens & The Broad Wall',
    buildersHe: 'מלכיה בן חרם וחשוב בן פחת מואב',
    buildersEn: 'Malchijah son of Harim & Hasshub son of Pahath-Moab',
    actionHe: 'חיזקו את החומה הרחבה ואת מגדל התנורים (מידה שנייה).',
    actionEn: 'Repaired the Broad Wall and the Tower of the Ovens (a second section).',
    biblicalRef: 'נחמיה ג׳, י״א: "מִדָּה שֵׁנִית הֶחֱזִיק מַלְכִּיָּה בֶן חָרִם וְחַשּׁוּב בֶּן פַּחַת מוֹאָב וְאֵת מִגְדַּל הַתַּנּוּרִים"',
    biblicalRefEn: 'Nehemiah 3:11: "Malchijah the son of Harim and Hasshub the son of Pahath-Moab repaired another section and the Tower of the Ovens."',
    category: 'individuals',
    featuresIncludedHe: ['החומה הרחבה', 'מגדל התנורים'],
    featuresIncludedEn: ['The Broad Wall', 'Tower of the Ovens'],
    wallCoord: [290, 270]
  },
  {
    id: 5,
    sectionTitleHe: '5. שער הגיא',
    sectionTitleEn: '5. The Valley Gate',
    buildersHe: 'חנון ויושבי זנוח',
    buildersEn: 'Hanun & the inhabitants of Zanoah',
    actionHe: 'החזיקו ובנו את שער הגיא, העמידו דלתותיו, מנעוליו ובריחיו.',
    actionEn: 'Repaired and rebuilt the Valley Gate, set up its doors, locks, and bars.',
    biblicalRef: 'נחמיה ג׳, י״ג: "אֵת שַׁעַר הַגַּיְא הֶחֱזִיק חָנוּן וְיֹשְׁבֵי זָנוֹחַ הֵמָּה בָנוּהוּ וַיַּעֲמִידוּ דַּלְתֹתָיו מַנְעוּלָיו וּבְרִיחָיו"',
    biblicalRefEn: 'Nehemiah 3:13: "Hanun and the inhabitants of Zanoah repaired the Valley Gate; they built it and hung its doors with its bolts and bars."',
    category: 'settlements',
    settlementOrigin: 'זנוח',
    settlementOriginEn: 'Zanoah',
    featuresIncludedHe: ['שער הגיא'],
    featuresIncludedEn: ['Valley Gate'],
    wallCoord: [260, 410]
  },
  {
    id: 6,
    sectionTitleHe: '6. אלף אמה (מודגש בכתום)',
    sectionTitleEn: '6. One Thousand Cubits (Highlighted in Orange)',
    buildersHe: 'חנון ויושבי זנוח',
    buildersEn: 'Hanun & the inhabitants of Zanoah',
    actionHe: 'בנו קטע חומה באורך 1,000 אמות (כ-450-500 מטרים) משער הגיא ועד לשער האשפות.',
    actionEn: 'Built an unbroken 1,000-cubit section of the wall (~450–500 meters) from the Valley Gate to the Dung Gate.',
    biblicalRef: 'נחמיה ג׳, י״ג: "...וְאֶלֶף אַמָּה בַּחוֹמָה עַד שַׁעַר הָאַשְׁפּוֹת"',
    biblicalRefEn: 'Nehemiah 3:13: "...and a thousand cubits of the wall as far as the Dung Gate."',
    category: 'settlements',
    settlementOrigin: 'זנוח',
    settlementOriginEn: 'Zanoah',
    featuresIncludedHe: ['אלף אמה בחומה', 'משער הגיא לשער האשפות'],
    featuresIncludedEn: ['1,000 Cubits of the Wall', 'From Valley Gate to Dung Gate'],
    wallCoord: [335, 590]
  },
  {
    id: 7,
    sectionTitleHe: '7. שער האשפות',
    sectionTitleEn: '7. The Dung Gate',
    buildersHe: 'מלכיה בן רכב, שר פלך בית הכרם',
    buildersEn: 'Malchijah son of Rechab, Ruler of Beth-Haccherem District',
    actionHe: 'בנה את שער האשפות, העמיד דלתותיו, מנעוליו ובריחיו.',
    actionEn: 'Rebuilt the Dung Gate, set up its doors, locks, and bars.',
    biblicalRef: 'נחמיה ג׳, י״ד: "וְאֵת שַׁעַר הָאַשְׁפּוֹת הֶחֱזִיק מַלְכִּיָּה בֶן רֵכָב שַׂר פֶּלֶךְ בֵּית הַכָּרֶם הוּא יִבְנֶנּוּ וְיַעֲמִיד דַּלְתֹתָיו מַנְעוּלָיו וּבְרִיחָיו"',
    biblicalRefEn: 'Nehemiah 3:14: "Malchijah the son of Rechab, leader of the district of Beth-Haccherem, repaired the Dung Gate; he built it and hung its doors with its bolts and bars."',
    category: 'district_rulers',
    settlementOrigin: 'בית הכרם',
    settlementOriginEn: 'Beth-Haccherem',
    featuresIncludedHe: ['שער האשפות'],
    featuresIncludedEn: ['Dung Gate'],
    wallCoord: [410, 770]
  },
  {
    id: 8,
    sectionTitleHe: '8. שער העין',
    sectionTitleEn: '8. The Fountain Gate',
    buildersHe: 'שלום בן כל־חזה, שר פלך המצפה',
    buildersEn: 'Shallun son of Col-Hozeh, Ruler of Mizpah District',
    actionHe: 'בנה את השער, קירו (קירוי גג), והעמיד דלתותיו, מנעוליו ובריחיו.',
    actionEn: 'Rebuilt and roofed the Fountain Gate, and set up its doors, locks, and bars.',
    biblicalRef: 'נחמיה ג׳, ט״ו: "וְאֵת שַׁעַר הָעַיִן הֶחֱזִיק שַׁלּוּן בֶּן כָּל חֹזֶה שַׂר פֶּלֶךְ הַמִּצְפָּה הוּא יִבְנֶנּוּ וִיטַלְלֶנּוּ וְיַעֲמִיד דַּלְתֹתָיו מַנְעוּלָיו וּבְרִיחָיו"',
    biblicalRefEn: 'Nehemiah 3:15: "Shallun the son of Col-Hozeh, leader of the district of Mizpah, repaired the Fountain Gate; he built it, roofed it, and hung its doors with its bolts and bars."',
    category: 'district_rulers',
    settlementOrigin: 'המצפה',
    settlementOriginEn: 'Mizpah',
    featuresIncludedHe: ['שער העין'],
    featuresIncludedEn: ['Fountain Gate'],
    wallCoord: [470, 815]
  },
  {
    id: 9,
    sectionTitleHe: '9. בריכת שלח וגן המלך',
    sectionTitleEn: "9. Pool of Shelah & King's Garden",
    buildersHe: 'שלום בן כל־חזה (המשך)',
    buildersEn: 'Shallun son of Col-Hozeh (Continued)',
    actionHe: 'בנה את חומת בריכת השלח לגן המלך ועד המעלות היורדות מעיר דוד.',
    actionEn: 'Rebuilt the wall of the Pool of Shelah by the King’s Garden, up to the stairs descending from the City of David.',
    biblicalRef: 'נחמיה ג׳, ט״ו: "...וְאֵת חוֹמַת בְּרֵכַת הַשֶּׁלַח לְגַן הַמֶּלֶךְ וְעַד הַמַּעֲלוֹת הַיּוֹרְדוֹת מֵעִיר דָּוִיד"',
    biblicalRefEn: 'Nehemiah 3:15: "...and the wall of the Pool of Shelah by the King’s Garden, as far as the stairs that go down from the City of David."',
    category: 'district_rulers',
    settlementOrigin: 'המצפה',
    settlementOriginEn: 'Mizpah',
    featuresIncludedHe: ['בריכת שלח', 'גן המלך', 'המעלות היורדות מעיר דוד'],
    featuresIncludedEn: ['Pool of Shelah (Siloam)', "King's Garden", 'Stairs descending from City of David'],
    wallCoord: [510, 810]
  },
  {
    id: 10,
    sectionTitleHe: '10. קברי דוד, הבריכה העשויה ובית הגיבורים',
    sectionTitleEn: '10. Tombs of David, Artificial Pool & House of Mighty Men',
    buildersHe: 'נחמיה בן עזבוק, שר חצי פלך בית צור',
    buildersEn: 'Nehemiah son of Azbuk, Ruler of Half Beth-Zur District',
    actionHe: 'החזיק עד נגד קברי דוד, ועד הבריכה העשויה, ועד בית הגיבורים.',
    actionEn: 'Carried out repairs opposite the Tombs of David, up to the Artificial Pool and the House of the Mighty Men.',
    biblicalRef: 'נחמיה ג׳, ט״ז: "אַחֲרָיו הֶחֱזִיק נְחֶמְיָה בֶן עַזְבּוּק שַׂר חֲצִי פֶּלֶךְ בֵּית צוּר עַד נֶגֶד קִבְרֵי דָוִיד וְעַד הַבְּרֵכָה הָעֲשׂוּיָה וְעַד בֵּית הַגִּבֹּרִים"',
    biblicalRefEn: 'Nehemiah 3:16: "After him Nehemiah son of Azbuk, ruler of half the district of Beth-Zur, made repairs opposite the Tombs of David, as far as the Artificial Pool and the House of the Mighty Men."',
    category: 'district_rulers',
    settlementOrigin: 'בית צור',
    settlementOriginEn: 'Beth-Zur',
    featuresIncludedHe: ['קברי דוד', 'הבריכה העשויה', 'בית הגיבורים'],
    featuresIncludedEn: ['Tombs of David', 'The Artificial Pool', 'House of the Mighty Men'],
    wallCoord: [560, 760]
  },
  {
    id: 11,
    sectionTitleHe: '11. שער המים והעופל',
    sectionTitleEn: '11. The Water Gate & The Ophel',
    buildersHe: 'הנתינים יושבי העופל',
    buildersEn: 'The Temple Servants (Nethinim) living on the Ophel',
    actionHe: 'החזיקו עד נגד שער המים למזרח והמגדל היוצא.',
    actionEn: 'Repaired opposite the Water Gate to the east and the Great Projecting Tower.',
    biblicalRef: 'נחמיה ג׳, כ״ו: "וְהַנְּתִינִים הָיוּ יֹשְׁבִים בָּעֹפֶל עַד נֶגֶד שַׁעַר הַמַּיִם לַמִּזְרָח וְהַמִּגְדָּל הַיּוֹצֵא"',
    biblicalRefEn: 'Nehemiah 3:26: "The temple servants dwelling in Ophel made repairs opposite the Water Gate toward the east and the projecting tower."',
    category: 'families',
    featuresIncludedHe: ['שער המים', 'העופל', 'המגדל היוצא'],
    featuresIncludedEn: ['Water Gate', 'The Ophel', 'The Projecting Tower'],
    wallCoord: [630, 550]
  },
  {
    id: 12,
    sectionTitleHe: '12. שער הסוסים',
    sectionTitleEn: '12. The Horse Gate',
    buildersHe: 'הכהנים איש לנגד ביתו',
    buildersEn: 'The Priests, each opposite his own house',
    actionHe: 'מעל שער הסוסים החזיקו הכהנים, איש לנגד ביתו הפרטי.',
    actionEn: 'Above the Horse Gate, the priests made repairs, each one directly opposite his own dwelling.',
    biblicalRef: 'נחמיה ג׳, כ״ח: "מֵעַל שַׁעַר הַסּוּסִים הֶחֱזִיקוּ הַכֹּהֲנִים אִישׁ לְנֶגֶד בֵּיתוֹ"',
    biblicalRefEn: 'Nehemiah 3:28: "Above the Horse Gate the priests made repairs, each one opposite his own house."',
    category: 'priests',
    featuresIncludedHe: ['שער הסוסים'],
    featuresIncludedEn: ['Horse Gate'],
    wallCoord: [665, 405]
  },
  {
    id: 13,
    sectionTitleHe: '13. שער המזרח',
    sectionTitleEn: '13. The East Gate',
    buildersHe: 'שמעיה בן שכניה, שומר שער המזרח',
    buildersEn: 'Shemaiah son of Shecaniah, Keeper of the East Gate',
    actionHe: 'החזיק את קטע החומה ממול שער המזרח בו שימש כשומר.',
    actionEn: 'Repaired the wall section opposite the East Gate where he served as gatekeeper.',
    biblicalRef: 'נחמיה ג׳, כ״ט: "אַחֲרָיו הֶחֱזִיק שְׁמַעְיָה בֶן שְׁכַנְיָה שֹׁמֵר שַׁעַר הַמִּזְרָח"',
    biblicalRefEn: 'Nehemiah 3:29: "After him Shemaiah the son of Shecaniah, the keeper of the East Gate, made repairs."',
    category: 'individuals',
    featuresIncludedHe: ['שער המזרח'],
    featuresIncludedEn: ['East Gate'],
    wallCoord: [688, 310]
  },
  {
    id: 14,
    sectionTitleHe: '14. שער המפקד ועד עליית הפינה',
    sectionTitleEn: '14. Inspection (Miphkad) Gate to the Upper Room',
    buildersHe: 'מלכיה בן הצרפי, הצורפים והרוכלים',
    buildersEn: 'Malchijah the goldsmith, with the merchants',
    actionHe: 'החזיק עד נגד שער המפקד ועד עליית הפינה.',
    actionEn: 'Repaired as far as the house of the temple servants and merchants, opposite the Inspection Gate, up to the Upper Room of the Corner.',
    biblicalRef: 'נחמיה ג׳, ל״א: "אַחֲרָיו הֶחֱזִיק מַלְכִּיָּה בֶּן הַצֹּרְפִי עַד בֵּית הַנְּתִינִים וְהָרֹכְלִים נֶגֶד שַׁעַר הַמִּפְקָד וְעַד עֲלִיַּת הַפִּנָּה"',
    biblicalRefEn: 'Nehemiah 3:31: "After him Malchijah, one of the goldsmiths, made repairs as far as the house of the temple servants and of the merchants, opposite the Inspection Gate, and to the upper room at the corner."',
    category: 'craftsmen',
    featuresIncludedHe: ['שער המפקד', 'עליית הפינה'],
    featuresIncludedEn: ['Inspection (Miphkad) Gate', 'Upper Room of the Corner'],
    wallCoord: [688, 230]
  },
  {
    id: 15,
    sectionTitleHe: '15. בין שער המפקד לשער הצאן',
    sectionTitleEn: '15. Between the Corner Room & Sheep Gate',
    buildersHe: 'הצורפים והרוכלים',
    buildersEn: 'The Goldsmiths & Merchants',
    actionHe: 'סגרו את טבעת החומה כולה: בין עליית הפינה לשער הצאן שבו התחילה המלאכה.',
    actionEn: 'Completed the circuit of the entire wall: between the Upper Room of the Corner and the Sheep Gate where the work began.',
    biblicalRef: 'נחמיה ג׳, ל״ב: "וּבֵין עֲלִיַּת הַפִּנָּה לְשַׁעַר הַצֹּאן הֶחֱזִיקוּ הַצֹּרְפִים וְהָרֹכְלִים"',
    biblicalRefEn: 'Nehemiah 3:32: "And between the upper room of the corner and the Sheep Gate the goldsmiths and the merchants made repairs."',
    category: 'craftsmen',
    featuresIncludedHe: ['סגירת טבעת החומה', 'שער הצאן'],
    featuresIncludedEn: ['Completion of Wall Circuit', 'Sheep Gate'],
    wallCoord: [670, 170]
  }
];

// Side Legend Categories in Hebrew and English
export interface LegendCategoryItem {
  id: string;
  nameHe: string;
  nameEn: string;
  descHe: string;
  descEn: string;
  count: number;
  color: string;
}

export const LEGEND_CATEGORIES: LegendCategoryItem[] = [
  {
    id: 'priests',
    nameHe: 'כוהנים',
    nameEn: 'Priests',
    descHe: 'אלישיב הכהן הגדול והכהנים הבונים ליד שער הצאן ואיש לנגד ביתו מעל שער הסוסים.',
    descEn: 'Eliashib the High Priest and the priests building near the Sheep Gate and opposite their own houses above the Horse Gate.',
    count: 3,
    color: '#8b5cf6'
  },
  {
    id: 'families',
    nameHe: 'משפחות',
    nameEn: 'Clans & Families',
    descHe: 'בתי אב שנטלו על עצמם קטעים שלמים, כגון בני הסנאה, משפחות הלוויים והנתינים.',
    descEn: 'Ancestral clans taking on entire sections, including the sons of Hassenaah, Levitical families, and the Temple servants (Nethinim).',
    count: 8,
    color: '#3b82f6'
  },
  {
    id: 'craftsmen',
    nameHe: 'בעלי מלאכה: צורפים ורוקחים',
    nameEn: 'Craftsmen: Goldsmiths & Perfumers',
    descHe: 'גילדות מקצועיות של אנשי מלאכה בעלי אמצעים (מלכיה בן הצרפי, חנניה בן הרקחים).',
    descEn: 'Trade guilds of wealthy artisans and merchants (Malchijah the goldsmith, Hananiah the perfumer).',
    count: 4,
    color: '#d97706'
  },
  {
    id: 'district_rulers',
    nameHe: 'שרי פלכים',
    nameEn: 'District Governors',
    descHe: 'מושלי המחוזות המנהליים של פחוות יהודה (מצפה, בית הכרם, בית צור, קעילה, ירושלים).',
    descEn: 'Rulers of the administrative sub-districts of Yehud Medinata (Mizpah, Beth-Haccherem, Beth-Zur, Keilah, Jerusalem).',
    count: 7,
    color: '#b91c1c'
  },
  {
    id: 'women',
    nameHe: 'נשים משתתפות',
    nameEn: 'Women Participants',
    descHe: 'נחמיה ג׳, י״ב: "שַׁלּוּם בֶּן הַלּוֹחֵשׁ שַׂר חֲצִי פֶּלֶךְ יְרוּשָׁלָם הוּא וּבְנוֹתָיו" - עדות נדירה להשתתפות פעילה של נשים.',
    descEn: 'Nehemiah 3:12: "Shallum son of Hallohesh, ruler of half Jerusalem district, he and his daughters" — rare biblical documentation of women builders.',
    count: 1,
    color: '#ec4899'
  },
  {
    id: 'individuals',
    nameHe: 'יחידים',
    nameEn: 'Individual Citizens',
    descHe: 'אזרחים פרטיים שבנו איש מול חדרו הפרטי (צדוק, משולם בן ברכיה, שמעיה בן שכניה).',
    descEn: 'Private homeowners repairing the segment directly facing their personal dwelling chamber (Zadok, Meshullam son of Berechiah, Shemaiah).',
    count: 6,
    color: '#10b981'
  },
  {
    id: 'settlements',
    nameHe: 'קבוצות לפי יישוב: יריחו, תקוע, זנוח, גבעון, מצפה',
    nameEn: 'Regional Town Delegations (Jericho, Tekoa, Zanoah, Gibeon, Mizpah)',
    descHe: 'משלחות מיישובי הפריפריה של יהודה שבאו לחזק את עיר הבירה (אנשי תקוע בנו פעמיים!).',
    descEn: 'Delegations from peripheral Judaean towns arriving to fortify the capital (the men of Tekoa repaired two distinct sections!).',
    count: 5,
    color: '#6366f1'
  }
];

// Security Layer from Nehemiah ch. 4
export const SECURITY_ELEMENTS: SecurityElement[] = [
  {
    id: 'worker-1',
    type: 'worker_armed',
    pos: [470, 130, 44],
    labelHe: 'בונה אוחז כלי ושלח ("בידו האחת עושה במלאכה ואחת מחזקת השלח")',
    labelEn: 'Builder with tool and spear ("with one hand worked and with the other held a weapon")',
    verseRefHe: 'נחמיה ד׳, י״א',
    verseRefEn: 'Nehemiah 4:17'
  },
  {
    id: 'worker-2',
    type: 'worker_armed',
    pos: [310, 230, 32],
    labelHe: 'בנאים חמושים בחרב על מתניהם בחומה הרחבה',
    labelEn: 'Builders girded with swords at their waists along the Broad Wall',
    verseRefHe: 'נחמיה ד׳, י״ב',
    verseRefEn: 'Nehemiah 4:18'
  },
  {
    id: 'worker-3',
    type: 'worker_armed',
    pos: [560, 760, 20],
    labelHe: 'נושאי המשא בונים ביד אחת ומחזיקים רומח ביד השנייה',
    labelEn: 'Burden bearers building with one hand and grasping a javelin with the other',
    verseRefHe: 'נחמיה ד׳, י״א',
    verseRefEn: 'Nehemiah 4:17'
  },
  {
    id: 'guard-hananel',
    type: 'guard',
    pos: [560, 115, 62],
    labelHe: 'שומר צופה על מגדל חננאל',
    labelEn: 'Sentry watchman on the Tower of Hananel',
    verseRefHe: 'נחמיה ד׳, ג׳',
    verseRefEn: 'Nehemiah 4:9'
  },
  {
    id: 'guard-ovens',
    type: 'guard',
    pos: [270, 310, 44],
    labelHe: 'משמר מגדל התנורים הצופה לגיא',
    labelEn: 'Watchman on the Tower of the Ovens overlooking the valley',
    verseRefHe: 'נחמיה ד׳, ג׳',
    verseRefEn: 'Nehemiah 4:9'
  },
  {
    id: 'guard-ophel',
    type: 'guard',
    pos: [660, 430, 48],
    labelHe: 'שומרי המגדל היוצא מעל נחל קדרון',
    labelEn: 'Guards on the Great Projecting Tower over the Kidron Valley',
    verseRefHe: 'נחמיה ד׳, ג׳',
    verseRefEn: 'Nehemiah 4:9'
  },
  {
    id: 'family-1',
    type: 'family_guard',
    pos: [650, 400, 34],
    labelHe: 'משפחות שומרות ליד בתיהן ברומחים ובקשתות',
    labelEn: 'Families stationed by their houses with spears, swords, and bows',
    verseRefHe: 'נחמיה ד׳, ז׳: "וָאַעֲמִיד לְמִשְׁפָּחוֹת עִם חַרְבֹתֵיהֶם רָמְחֵיהֶם וְקַשְּׁתֹתֵיהֶם"',
    verseRefEn: 'Nehemiah 4:13: "I stationed the people by their families, with their swords, their spears, and their bows"'
  },
  {
    id: 'family-2',
    type: 'family_guard',
    pos: [540, 520, 26],
    labelHe: 'משפחה חמושה מאחורי חומת עיר דוד',
    labelEn: 'Armed family detachment guarding behind the City of David wall',
    verseRefHe: 'נחמיה ד׳, ז׳',
    verseRefEn: 'Nehemiah 4:13'
  },
  {
    id: 'shofar-watcher',
    type: 'shofar_blower',
    pos: [520, 390, 42],
    labelHe: 'התוקע בשופר העומד ליד נחמיה להזעיק העם',
    labelEn: 'The Shofar Blower standing beside Nehemiah to sound the alarm',
    verseRefHe: 'נחמיה ד׳, י״ב: "וְהַתּוֹקֵעַ בַּשּׁוֹפָר אֶצְלִי"',
    verseRefEn: 'Nehemiah 4:18: "And he who sounded the horn was beside me"'
  },
  // Nehemiah Chapter 7 Guard & Gatekeeper Posts
  {
    id: 'hananiah-command',
    type: 'guard',
    pos: [535, 125, 54],
    labelHe: 'חנניה שר הבירה במצודת ירושלים ("כאיש אמת וירא את האלהים מרבים")',
    labelEn: 'Hananiah Commander of the Citadel ("a faithful man and feared God more than many")',
    verseRefHe: 'נחמיה ז׳, ב׳',
    verseRefEn: 'Nehemiah 7:2'
  },
  {
    id: 'gatekeeper-valley',
    type: 'guard',
    pos: [260, 410, 36],
    labelHe: 'משמר השוערים: שער נעול עד חום השמש ובריחים ביד השומרים',
    labelEn: 'Gatekeepers watch: barred until midday sun, crossbars held by guards',
    verseRefHe: 'נחמיה ז׳, ג׳: "לֹא יִפָּתְחוּ שַׁעֲרֵי יְרוּשָׁלַם עַד חֹם הַשֶּׁמֶשׁ"',
    verseRefEn: 'Nehemiah 7:3: "Let not the gates of Jerusalem be opened until the sun is hot"'
  },
  {
    id: 'gatekeeper-fish',
    type: 'guard',
    pos: [470, 130, 52],
    labelHe: 'משמר השוערים בני שלום, אטר ועקוב (138 שוערי השערים)',
    labelEn: 'Gatekeeper watch: Shallum, Ater, Akkub (138 gatekeepers total)',
    verseRefHe: 'נחמיה ז׳, א׳, מ״ה',
    verseRefEn: 'Nehemiah 7:1, 45'
  }
];

// Hostile Groups outside the Wall (Nehemiah ch. 4)
export const HOSTILE_GROUPS: HostileGroup[] = [
  {
    id: 'sanballat',
    leaderHe: 'סנבלט החורני',
    leaderEn: 'Sanballat the Horonite',
    titleHe: 'פחת שומרון',
    titleEn: 'Governor of Samaria',
    directionHe: 'צפון (שומרון)',
    directionEn: 'North (Samaria)',
    pos: [490, 40],
    threatDescriptionHe: 'לעג לבונים ("מה היהודים האמללים עושים? היחיו את האבנים מערימות העפר?"), תכנן פשיטה מצפון.',
    threatDescriptionEn: 'Mocked the builders ("What are these feeble Jews doing? Will they revive stones from rubbish heaps?"), planned an assault from the north.'
  },
  {
    id: 'tobiah',
    leaderHe: 'טוביה העבד העמוני',
    leaderEn: 'Tobiah the Ammonite Official',
    titleHe: 'שליט עמון בעבר הירדן',
    titleEn: 'Ruler of Ammon (Transjordan)',
    directionHe: 'מזרח (עבר הירדן)',
    directionEn: 'East (Transjordan)',
    pos: [850, 320],
    threatDescriptionHe: '"גם אשר הם בונים אם יעלה שועל ופרץ חומת אבניהם". קשר קשר להתקיף ממזרח.',
    threatDescriptionEn: '"Whatever they build, if even a fox goes up on it, he will break down their stone wall!" Conspired to attack from the east.'
  },
  {
    id: 'arabs',
    leaderHe: 'גשם הערבי / ערבים',
    leaderEn: 'Geshem the Arab & Arab Tribes',
    titleHe: 'ברית השבטים הערביים / קדרים',
    titleEn: 'Confederation of Qedarite Arab Tribes',
    directionHe: 'דרום (מדבר יהודה והנגב)',
    directionEn: 'South (Judaean Desert / Negev)',
    pos: [350, 940],
    threatDescriptionHe: 'הפיצו שמועות שנחמיה מורד במלך פרס ארתחשסתא, ואיימו לעלות מדרום במפתיע.',
    threatDescriptionEn: 'Spread rumors that Nehemiah was rebelling against Persian King Artaxerxes; threatened surprise raids from the south.'
  },
  {
    id: 'ammonites',
    leaderHe: 'עמונים',
    leaderEn: 'Ammonite Cohorts',
    titleHe: 'חילות בני עמון',
    titleEn: 'Troops of Ammon',
    directionHe: 'דרום-מזרח',
    directionEn: 'Southeast (Desert Frontier)',
    pos: [770, 720],
    threatDescriptionHe: '"ויהי כאשר שמע סנבלט וטוביה והערבים והעמונים כי עלתה ארוכה לחומות ירושלים וייחר להם מאד".',
    threatDescriptionEn: '"When Sanballat, Tobiah, the Arabs, and the Ammonites heard that the repairs to Jerusalem’s walls had gone ahead, they became furious."'
  },
  {
    id: 'ashdodites',
    leaderHe: 'אשדודים',
    leaderEn: 'Ashdodites (Philistine Coast)',
    titleHe: 'ערי החוף הפלשתיות',
    titleEn: 'Philistine Coastal Plain Towns',
    directionHe: 'מערב (מישור החוף)',
    directionEn: 'West (Mediterranean Coastal Plain)',
    pos: [140, 480],
    threatDescriptionHe: 'איימו לתקוף מן המערב דרך השפלה ולהשבית את מלאכת הבנייה.',
    threatDescriptionEn: 'Threatened to march up from the western Shephelah foothills to disrupt and halt the wall construction.'
  }
];
