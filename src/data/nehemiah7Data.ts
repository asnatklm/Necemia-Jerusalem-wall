// Complete Data for Nehemiah Chapter 7 (נחמיה פרק ז׳)
// Based on the Biblical text, Masoretic Hebrew and English translations

export interface CensusItem {
  id: string;
  nameHe: string;
  nameEn: string;
  count?: number;
  verses: string;
  category: 'clan' | 'town' | 'priest' | 'levite' | 'singer' | 'gatekeeper' | 'nethinim' | 'solomon_servant' | 'unverified';
  detailsHe?: string;
  detailsEn?: string;
}

export interface Nehemiah7Leadership {
  id: string;
  titleHe: string;
  titleEn: string;
  leaderHe: string;
  leaderEn: string;
  verseHe: string;
  verseEn: string;
  descriptionHe: string;
  descriptionEn: string;
  characteristicsHe: string;
  characteristicsEn: string;
}

export interface SecurityProtocolRule {
  id: string;
  titleHe: string;
  titleEn: string;
  verseTextHe: string;
  verseTextEn: string;
  explanationHe: string;
  explanationEn: string;
  practicalApplicationHe: string;
  practicalApplicationEn: string;
}

export interface ContributionItem {
  donorHe: string;
  donorEn: string;
  goldDrachmas: number;
  silverMinas?: number;
  priestlyGarments?: number;
  basins?: number;
  verses: string;
  notesHe: string;
  notesEn: string;
}

// 1. LEADERSHIP & CIVIL CITADEL GOVERNANCE (Nehemiah 7:1–2)
export const NEHEMIAH_7_LEADERS: Nehemiah7Leadership[] = [
  {
    id: 'hanani',
    titleHe: 'אחי נחמיה ומושל ירושלים',
    titleEn: "Nehemiah's Brother & Jerusalem Governor",
    leaderHe: 'חֲנָנִי אָחִי',
    leaderEn: 'Hanani',
    verseHe: 'וָאֲצַוֶּה אֶת חֲנָנִי אָחִי... עַל יְרוּשָׁלָם (נחמיה ז׳, ב׳)',
    verseEn: 'I gave charge over Jerusalem to my brother Hanani (Nehemiah 7:2)',
    descriptionHe: 'אחיו של נחמיה, אשר הגיע לראשונה משושן הבירה בראשית הספר (נחמיה א׳, ב׳) כדי לדווח לו על שבר חומות ירושלים ושעריה השרופים. נחמיה מפקיד בידיו את ניהול העיר והסדר האזרחי.',
    descriptionEn: 'Brother of Nehemiah, who first arrived from Susa at the beginning of the book (Neh 1:2) to report the broken walls and burned gates. Nehemiah entrusts him with the civil governance and administration of Jerusalem.',
    characteristicsHe: 'איש אמון ומסירות לאומית לשיקום ירושלים',
    characteristicsEn: 'Trusted confidant of proven national devotion to the restoration of Jerusalem'
  },
  {
    id: 'hananiah-sar-habirah',
    titleHe: 'שַׂר הַבִּירָה (מפקד מצודת ירושלים)',
    titleEn: 'Commander of the Citadel (Sar HaBirah)',
    leaderHe: 'חֲנַנְיָה שַׂר הַבִּירָה',
    leaderEn: 'Hananiah, Commander of the Citadel',
    verseHe: 'וְאֶת חֲנַנְיָה שַׂר הַבִּירָה עַל יְרוּשָׁלָם, כִּי הוּא כְּאִישׁ אֱמֶת וְיָרֵא אֶת הָאֱלֹהִים מֵרַבִּים (נחמיה ז׳, ב׳)',
    verseEn: 'And Hananiah the commander of the citadel, for he was a faithful man and feared God more than many (Nehemiah 7:2)',
    descriptionHe: 'מפקד מצודת הבירה (המבצר הצבאי הסמוך למקדש מצפון, שממנו נשלטה העיר כולה). מונה למפקד הביטחון הצבאי הראשי של ירושלים בזכות יושרו הבלתי מתפשר ויראת האל העמוקה שלו.',
    descriptionEn: 'Military commander of the Birah (the fortress immediately north of the Temple commanding the entire city). Appointed chief military security commander of Jerusalem due to his unshakeable integrity and profound piety.',
    characteristicsHe: '״כְּאִישׁ אֱמֶת וְיָרֵא אֶת הָאֱלֹהִים מֵרַבִּים״ – שילוב נדיר של מנהיגות צבאית, אמינות מוחלטת ויראת שמיים',
    characteristicsEn: '"A faithful man and feared God more than many" – a rare combination of military command, absolute integrity, and devotion'
  }
];

// 2. THE STRICT GATE & WATCH PROTOCOL (Nehemiah 7:1–4)
export const NEHEMIAH_7_SECURITY_PROTOCOL: SecurityProtocolRule[] = [
  {
    id: 'hanging-doors',
    titleHe: 'העמדת הדלתות ומינוי המשמרות הקודשים',
    titleEn: 'Mounting the Doors & Appointing Holy Guards',
    verseTextHe: 'וַיְהִי כַּאֲשֶׁר נִבְנְתָה הַחוֹמָה וָאַעֲמִיד הַדְּלָתוֹת, וַיִּפָּקְדוּ הַשּׁוֹעֲרִים וְהַמְשֹׁרְרִים וְהַלְוִיִּם (נחמיה ז׳, א׳)',
    verseTextEn: 'Now when the wall was built and I had set up the doors, and the gatekeepers and the singers and the Levites were appointed (Neh 7:1)',
    explanationHe: 'החומה הושלמה תוך 52 יום בלבד, אולם ללא דלתות נעולות ובריחים העיר עודנה פגיעה. במעמד זה מונו שוערי השערים (138 במספר), יחד עם המשוררים והלוויים, ליצירת מערך שומרים מלוכד סביב קדושת העיר.',
    explanationEn: 'The wall was completed in 52 days, but without hinged doors and bolts, the city remained vulnerable. Here gatekeepers (138 total), singers, and Levites were mobilized into a cohesive sanctified watch.',
    practicalApplicationHe: 'הגנה היקפית על כל 10 שערי החומה בידי בעלי תפקידים מוגדרים',
    practicalApplicationEn: 'Perimeter protection across all 10 city gates manned by designated sacred posts'
  },
  {
    id: 'noon-gate-rule',
    titleHe: 'פתיחת שערים רק בעת ״חום השמש״',
    titleEn: 'Gates Kept Closed Until Midday Sun',
    verseTextHe: 'וָאֹמַר לָהֶם: לֹא יִפָּתְחוּ שַׁעֲרֵי יְרוּשָׁלַם עַד חֹם הַשֶּׁמֶשׁ (נחמיה ז׳, ג׳)',
    verseTextEn: 'And I said unto them: Let not the gates of Jerusalem be opened until the sun be hot (Neh 7:3)',
    explanationHe: 'בניגוד לערים רגילות הפותחות שערים עם שחר, נחמיה קבע נוהל ביטחון קפדני ויוצא דופן: שערי ירושלים יישארו נעולים על בריח עד שהשמש תזרח במלוא עוזה (שעות הבוקר המאוחרות). כך נמנעת כל אפשרות להתקפת פתע בערפל הבוקר בידי סנבלט, טוביה או הערבים.',
    explanationEn: 'Unlike ordinary cities that opened gates at dawn, Nehemiah instituted a rigorous protocol: Jerusalem gates stayed barred until the sun was hot in broad daylight, eliminating dawn sneak attacks by Sanballat or Arab confederates.',
    practicalApplicationHe: 'איסור מוחלט על כניסה ויציאה בשעות השחר והערפל המוקדמות',
    practicalApplicationEn: 'Strict prohibition against opening during misty dawn vulnerability hours'
  },
  {
    id: 'bolting-on-watch',
    titleHe: 'נעילה והגפת השערים בעוד השומרים עומדים',
    titleEn: 'Barring Doors While Sentinels Stand Post',
    verseTextHe: 'וְעַד הֵם עֹמְדִים יָגִיפוּ הַדְּלָתוֹת וֶאֱחֹזוּ (נחמיה ז׳, ג׳)',
    verseTextEn: 'And while they stand by, let them shut the doors, and bar them (Neh 7:3)',
    explanationHe: 'השומרים והשוערים אינם עוזבים את שערם כאשר נועלים את העיר; עליהם לעמוד על משמרתם פיזית ולהחזיק בבריחים בעת ההגפה כדי לוודא שאין איש מסתנן או מחבל במנעולים.',
    explanationEn: 'Sentinels did not abandon gates upon closure; they physically stood post holding the crossbars and locks to ensure no infiltrators tampered with the bolts.',
    practicalApplicationHe: 'פיקוח ישיר ומגע יד מתמיד על הבריחים והמנעולים',
    practicalApplicationEn: 'Direct physical oversight on locking mechanisms and gate crossbars'
  },
  {
    id: 'house-watch',
    titleHe: 'משמרות יושבי ירושלים – איש נגד ביתו',
    titleEn: 'Citizen Watches – Each Man Opposite His Own House',
    verseTextHe: 'וְהַעֲמֵיד מִשְׁמְרוֹת יֹשְׁבֵי יְרוּשָׁלַם, אִישׁ בְּמִשְׁמָרוֹ וְאִישׁ נֶגֶד בֵּיתוֹ (נחמיה ז׳, ג׳)',
    verseTextEn: 'And appoint watches of the inhabitants of Jerusalem, every one in his watch, and every one to be over against his house (Neh 7:3)',
    explanationHe: 'כל תושב בירושלים נקרא להשתבץ ברוטציית משמרות: חלקם שמרו על עמדות ציבוריות ייעודיות בחומה (״איש במשמרו״), וכל היתר ניצבו בעמדת הגנה ישירות מעל או מול בית משפחתו (״איש נגד ביתו״), כדי להבטיח מוטיבציית שיא להגנה על היקרים להם.',
    explanationEn: 'Every Jerusalem citizen served in defensive rotations: some on official wall rampart shifts ("each in his watch"), and others stationed on guard right opposite their family homes ("opposite his house"), ensuring maximum personal vigilance.',
    practicalApplicationHe: 'הגנה עצמית מונעת פחד: כל אב ומשפחה מגנים על הגזרה הצמודה לביתם',
    practicalApplicationEn: 'Hyper-local defense: families personally protect their adjacent wall sectors'
  }
];

// 3. THE URBAN & DEMOGRAPHIC DILEMMA (Nehemiah 7:4–5)
export const NEHEMIAH_7_URBAN_CONTEXT = {
  verseHe: 'וְהָעִיר רַחֲבַת יָדַיִם וּגְדוֹלָה, וְהָעָם מְעַט בְּתוֹכָהּ, וְאֵין בָּתִּים בְּנוּיִם (נחמיה ז׳, ד׳)',
  verseEn: 'Now the city was wide and large; but the people were few therein, and the houses were not builded (Neh 7:4)',
  insightHe: 'החומות הקיפו שטח נרחב (עיר דוד, הר הבית, העופל ומרחב הביצורים), אך האוכלוסייה שהתגוררה בפועל בתוך ירושלים הייתה קטנה ומפוזרת. רוב שבי ציון גרו בערי יהודה הכפריות (בית לחם, ענתות, ירחו, לוד). רוב השטח שבתוך החומות עמד שומם מבתים בנויים. דילמה זו הובילה את נחמיה לפתוח במפקד היחש (פרק ז׳) ומאוחר יותר להטלת גורל ליישוב עשירית מן העם בירושלים (פרק י״א).',
  insightEn: 'The walls encompassed a vast perimeter, yet the actual population residing inside Jerusalem was sparse and scattered. Most repatriates dwelt in regional agrarian villages (Bethlehem, Anathoth, Jericho, Lod). Large tracts within the wall remained vacant of rebuilt houses. This urban void prompted Nehemiah to review the genealogical census (Chapter 7) and later conduct the lottery requiring 1 in 10 Jews to move inside Jerusalem (Chapter 11).'
};

// 4. THE 12 FOUNDING RETURN LEADERS (Nehemiah 7:7)
export const NEHEMIAH_7_FOUNDING_LEADERS = [
  { nameHe: 'זְרֻבָּבֶל', nameEn: 'Zerubbabel', titleHe: 'פחת יהודה מבית דוד', titleEn: 'Governor of Judah, Davidic Line' },
  { nameHe: 'יֵשׁוּעַ', nameEn: 'Jeshua', titleHe: 'הכהן הגדול בן יהוצדק', titleEn: 'High Priest son of Jehozadak' },
  { nameHe: 'נְחֶמְיָה', nameEn: 'Nehemiah', titleHe: 'ממנהיגי השיבה הראשונים', titleEn: 'Early leader (contemporary of Zerubbabel)' },
  { nameHe: 'עֲזַרְיָה', nameEn: 'Azariah', titleHe: 'מראשי ההנהגה (שריה בעזרא)', titleEn: 'Leader of the Return (Seraiah in Ezra)' },
  { nameHe: 'רַעַמְיָה', nameEn: 'Raamiah', titleHe: 'ממנהיגי העולים', titleEn: 'Leader of Returnees' },
  { nameHe: 'נַחֲמָנִי', nameEn: 'Nahamani', titleHe: 'מזקני ההנהגה', titleEn: 'Elder Leader' },
  { nameHe: 'מָרְדֳּכַי', nameEn: 'Mordecai', titleHe: 'איש מועצת שבי ציון', titleEn: 'Council Member of Return' },
  { nameHe: 'בִּלְשָׁן', nameEn: 'Bilshan', titleHe: 'מראשי הקהל', titleEn: 'Prominent Leader' },
  { nameHe: 'מִסְפֶּרֶת', nameEn: 'Mispereth', titleHe: 'ממנהיגי העולים', titleEn: 'Leader of Returnees' },
  { nameHe: 'בִּגְוַי', nameEn: 'Bigvai', titleHe: 'ראש בית אב מרכזי', titleEn: 'Head of Major Clan' },
  { nameHe: 'נְחוּם', nameEn: 'Nehum', titleHe: 'מראשי שבי ציון', titleEn: 'Leader of Returnees' },
  { nameHe: 'בַּעֲנָה', nameEn: 'Baanah', titleHe: 'מראשי העדה', titleEn: 'Leader of Congregation' }
];

// 5. CLANS OF ISRAEL (Nehemiah 7:8–25)
export const NEHEMIAH_7_CLANS: CensusItem[] = [
  { id: 'parosh', nameHe: 'בְּנֵי פַרְעֹשׁ', nameEn: 'Sons of Parosh', count: 2172, verses: 'ז׳, ח׳', category: 'clan', detailsHe: 'משפחה גדולה מיוצגת בבניית החומה בידי פדיה בן פרעוש (פרק ג׳, כ״ה)', detailsEn: 'Major clan represented in wall reconstruction by Pedaiah (Neh 3:25)' },
  { id: 'shephatiah', nameHe: 'בְּנֵי שְׁפַטְיָה', nameEn: 'Sons of Shephatiah', count: 372, verses: 'ז׳, ט׳', category: 'clan' },
  { id: 'arah', nameHe: 'בְּנֵי אָרַח', nameEn: 'Sons of Arah', count: 652, verses: 'ז׳, י׳', category: 'clan', detailsHe: 'משפחה עשירה; שכניה בן ארח השיא בתו לטוביה העמוני (נחמיה ו׳, י״ח)', detailsEn: 'Prominent family; Shecaniah married his daughter to Tobiah the Ammonite (6:18)' },
  { id: 'pahath-moab', nameHe: 'בְּנֵי פַחַת מוֹאָב (יֵשׁוּעַ וְיוֹאָב)', nameEn: 'Sons of Pahath-Moab (Jeshua & Joab)', count: 2818, verses: 'ז׳, י״א', category: 'clan', detailsHe: 'המשפחה הגדולה ביותר בין עולי ישראל. בניה בנו את שער הישן (ג׳, י״א)', detailsEn: 'Largest lay family among returnees. Sons repaired Old Gate section (3:11)' },
  { id: 'elam', nameHe: 'בְּנֵי עֵילָם', nameEn: 'Sons of Elam', count: 1252, verses: 'ז׳, י״ב', category: 'clan' },
  { id: 'zattu', nameHe: 'בְּנֵי זַתּוּא', nameEn: 'Sons of Zattu', count: 845, verses: 'ז׳, י״ג', category: 'clan' },
  { id: 'zaccai', nameHe: 'בְּנֵי זַכָּי', nameEn: 'Sons of Zaccai', count: 760, verses: 'ז׳, י״ד', category: 'clan' },
  { id: 'binnui', nameHe: 'בְּנֵי בִנּוּי', nameEn: 'Sons of Binnui', count: 648, verses: 'ז׳, ט״ו', category: 'clan' },
  { id: 'bebai', nameHe: 'בְּנֵי בֵבָי', nameEn: 'Sons of Bebai', count: 628, verses: 'ז׳, ט״ז', category: 'clan' },
  { id: 'azgad', nameHe: 'בְּנֵי עַזְגָּד', nameEn: 'Sons of Azgad', count: 2322, verses: 'ז׳, י״ז', category: 'clan', detailsHe: 'משפחה ענפה ומשמעותית ביותר', detailsEn: 'One of the most populous clans' },
  { id: 'adonikam', nameHe: 'בְּנֵי אֲדֹנִיקָם', nameEn: 'Sons of Adonikam', count: 667, verses: 'ז׳, י״ח', category: 'clan' },
  { id: 'bigvai', nameHe: 'בְּנֵי בִגְוָי', nameEn: 'Sons of Bigvai', count: 2067, verses: 'ז׳, י״ט', category: 'clan' },
  { id: 'adin', nameHe: 'בְּנֵי עָדִין', nameEn: 'Sons of Adin', count: 655, verses: 'ז׳, כ׳', category: 'clan' },
  { id: 'ater-hezekiah', nameHe: 'בְּנֵי אָטֵר לְחִזְקִיָּה', nameEn: 'Sons of Ater of Hezekiah', count: 98, verses: 'ז׳, כ״א', category: 'clan' },
  { id: 'hashum', nameHe: 'בְּנֵי חָשֻׁם', nameEn: 'Sons of Hashum', count: 328, verses: 'ז׳, כ״ב', category: 'clan' },
  { id: 'bezai', nameHe: 'בְּנֵי בֵצָי', nameEn: 'Sons of Bezai', count: 324, verses: 'ז׳, כ״ג', category: 'clan' },
  { id: 'hariph', nameHe: 'בְּנֵי חָרִיף', nameEn: 'Sons of Hariph', count: 112, verses: 'ז׳, כ״ד', category: 'clan' },
  { id: 'gibeon', nameHe: 'בְּנֵי גִבְעוֹן', nameEn: 'Children of Gibeon', count: 95, verses: 'ז׳, כ״ה', category: 'clan', detailsHe: 'אנשי גבעון בנו קטע מרכזי בחומה (נחמיה ג׳, ז׳)', detailsEn: 'Men of Gibeon repaired a key wall section (Neh 3:7)' }
];

// 6. TOWNS & SETTLEMENTS (Nehemiah 7:26–38)
export const NEHEMIAH_7_TOWNS: CensusItem[] = [
  { id: 'bethlehem-netophah', nameHe: 'אַנְשֵׁי בֵית לֶחֶם וּנְטֹפָה', nameEn: 'Men of Bethlehem & Netophah', count: 188, verses: 'ז׳, כ״ו', category: 'town', detailsHe: 'מדרום לירושלים, לב נחלת יהודה', detailsEn: 'South of Jerusalem in the heart of Judah' },
  { id: 'anathoth', nameHe: 'אַנְשֵׁי עֲנָתוֹת', nameEn: 'Men of Anathoth', count: 128, verses: 'ז׳, כ״ז', category: 'town', detailsHe: 'עיר כהנים מצפון-מזרח לירושלים (עיר הולדתו של ירמיהו)', detailsEn: 'Priestly city northeast of Jerusalem (hometown of Jeremiah)' },
  { id: 'beth-azmaveth', nameHe: 'אַנְשֵׁי בֵּית עַזְמָוֶת', nameEn: 'Men of Beth-Azmaveth', count: 42, verses: 'ז׳, כ״ח', category: 'town' },
  { id: 'kiriath-jearim-beeroth', nameHe: 'אַנְשֵׁי קִרְיַת יְעָרִים כְּפִירָה וּבְאֵרוֹת', nameEn: 'Men of Kiriath-Jearim, Chephirah & Beeroth', count: 743, verses: 'ז׳, כ״ט', category: 'town', detailsHe: 'שלוש ערי הגבעונים ברכס המערבי של בנימין', detailsEn: 'Three Gibeonite towns on western Benjamin ridge' },
  { id: 'ramah-geba', nameHe: 'אַנְשֵׁי הָרָמָה וָגָבַע', nameEn: 'Men of Ramah & Geba', count: 621, verses: 'ז׳, ל׳', category: 'town', detailsHe: 'ערי מבצר על מעברות בנימין מצפון לירושלים', detailsEn: 'Fortified towns controlling Benjamin passes north of Jerusalem' },
  { id: 'michmas', nameHe: 'אַנְשֵׁי מִכְמָס', nameEn: 'Men of Michmas', count: 122, verses: 'ז׳, ל״א', category: 'town', detailsHe: 'מעל מעבר מכמס המפורסם', detailsEn: 'Overlooking famous pass of Michmas' },
  { id: 'bethel-ai', nameHe: 'אַנְשֵׁי בֵית אֵל וְהָעָי', nameEn: 'Men of Bethel & Ai', count: 123, verses: 'ז׳, ל״ב', category: 'town', detailsHe: 'הגבול הצפוני ההיסטורי של נחלת בנימין', detailsEn: 'Historic northern border of Benjamin' },
  { id: 'nebo', nameHe: 'אַנְשֵׁי נְבוֹ אַחֵר', nameEn: 'Men of the Other Nebo', count: 52, verses: 'ז׳, ל״ג', category: 'town' },
  { id: 'other-elam', nameHe: 'בְּנֵי עֵילָם אַחֵר', nameEn: 'Children of the Other Elam', count: 1252, verses: 'ז׳, ל״ד', category: 'town' },
  { id: 'harim-town', nameHe: 'בְּנֵי חָרִם', nameEn: 'Children of Harim', count: 320, verses: 'ז׳, ל״ה', category: 'town' },
  { id: 'jericho', nameHe: 'בְּנֵי יְרֵחוֹ', nameEn: 'Children of Jericho', count: 345, verses: 'ז׳, ל״ו', category: 'town', detailsHe: 'אנשי יריחו בנו קטע מרכזי בצפון החומה (נחמיה ג׳, ב׳)', detailsEn: 'Men of Jericho rebuilt north wall section (Neh 3:2)' },
  { id: 'lod-hadid-ono', nameHe: 'בְּנֵי לֹד חָדִיד וְאוֹנוֹ', nameEn: 'Children of Lod, Hadid & Ono', count: 721, verses: 'ז׳, ל״ז', category: 'town', detailsHe: 'ערי השפלה והחוף, בקעת אונו (שם ניסו סנבלט וטוביה לפתות את נחמיה)', detailsEn: 'Shephelah plain towns, Valley of Ono (where enemies plotted against Nehemiah)' },
  { id: 'senaah', nameHe: 'בְּנֵי סְנָאָה', nameEn: 'Children of Senaah', count: 3930, verses: 'ז׳, ל״ח', category: 'town', detailsHe: 'הקבוצה היישובית הגדולה ביותר. בניה בנו את שער הדגים (נחמיה ג׳, ג׳)', detailsEn: 'Largest single settlement contingent. Built the Fish Gate (Neh 3:3)' }
];

// 7. PRIESTS (Nehemiah 7:39–42)
export const NEHEMIAH_7_PRIESTS: CensusItem[] = [
  { id: 'priest-jedaiah', nameHe: 'הַכֹּהֲנִים בְּנֵי יְדַעְיָה לְבֵית יֵשׁוּעַ', nameEn: 'Priests: Sons of Jedaiah (House of Jeshua)', count: 973, verses: 'ז׳, ל״ט', category: 'priest', detailsHe: 'משמרת הכהונה הראשונה של בית יהוצדק', detailsEn: 'First priestly course of high-priestly house' },
  { id: 'priest-immer', nameHe: 'בְּנֵי אִמֵּר', nameEn: 'Sons of Immer', count: 1052, verses: 'ז׳, מ׳', category: 'priest', detailsHe: 'צדוק בן אימר בנה נגד ביתו ליד שער המזרח (נחמיה ג׳, כ״ט)', detailsEn: 'Zadok ben Immer repaired opposite his house by East Gate (Neh 3:29)' },
  { id: 'priest-pashhur', nameHe: 'בְּנֵי פַשְׁחוּר', nameEn: 'Sons of Pashhur', count: 1247, verses: 'ז׳, מ״א', category: 'priest', detailsHe: 'משפחת כהונה מרכזית בירושלים', detailsEn: 'Major Jerusalem priestly family' },
  { id: 'priest-harim', nameHe: 'בְּנֵי חָרִם', nameEn: 'Sons of Harim', count: 1017, verses: 'ז׳, מ״ב', category: 'priest', detailsHe: 'מלכיה בן חרם בנה קטע חומה ואת מגדל התנורים (נחמיה ג׳, י״א)', detailsEn: 'Malchijah ben Harim repaired wall and Tower of Ovens (Neh 3:11)' }
];

// 8. LEVITES, SINGERS, GATEKEEPERS (Nehemiah 7:43–45)
export const NEHEMIAH_7_LEVITES_AND_MINISTERS: CensusItem[] = [
  { id: 'levites-jeshua-kadmiel', nameHe: 'הַלְוִיִּם בְּנֵי יֵשׁוּעַ לְקַדְמִיאֵל (לִבְנֵי לְהוֹדֵוָה)', nameEn: 'Levites: Sons of Jeshua & Kadmiel', count: 74, verses: 'ז׳, מ״ג', category: 'levite', detailsHe: 'עזר בן ישוע שר המצפה חיזק קטע מול עליית הנשק (ג׳, י״ט)', detailsEn: 'Ezer ben Jeshua ruler of Mizpah repaired opposite ascent to armory (3:19)' },
  { id: 'singers-asaph', nameHe: 'הַמְשֹׁרְרִים בְּנֵי אָסָף', nameEn: 'Singers: Sons of Asaph', count: 148, verses: 'ז׳, מ״ד', category: 'singer', detailsHe: 'משוררי המקדש המשוררים בהלל ותודה בעת חנוכת החומה', detailsEn: 'Temple singers leading praises at the dedication of the wall' },
  { id: 'gatekeepers-shallum-etc', nameHe: 'הַשּׁוֹעֲרִים: שַׁלּוּם, אָטֵר, טַלְמֹן, עַקּוּב, חֲטִיטָא, שֹׁבָי', nameEn: 'Gatekeepers: Shallum, Ater, Talmon, Akkub, Hatita, Shobai', count: 138, verses: 'ז׳, מ״ה', category: 'gatekeeper', detailsHe: '138 שוערי השערים המופקדים על שמירת שערי ירושלים, דלתותיה ובריחיה עד חום השמש', detailsEn: '138 gatekeepers guarding city gates, locking crossbars, and enforcing Nehemiah 7 protocol' }
];

// 9. TEMPLE SERVANTS (NETHINIM) & SOLOMON'S SERVANTS (Nehemiah 7:46–60)
export const NEHEMIAH_7_NETHINIM_CLANS: string[] = [
  'צִיחָא (Ziha)', 'חֲשׂוּפָא (Hasupha)', 'טַבָּעוֹת (Tabbaoth)', 'קֵירֹס (Keros)',
  'סִיעָא (Sia)', 'פָדוֹן (Padon)', 'לְבָנָה (Lebana)', 'חֲגָבָא (Hagaba)',
  'שַׁלְמָי (Salmai)', 'חָנָן (Hanan)', 'גִּדֵּל (Giddel)', 'גַּחַר (Gahar)',
  'רְאָיָה (Reaiah)', 'רְצִין (Rezin)', 'נְקוֹדָא (Nekoda)', 'גַּזָּם (Gazzam)',
  'עֻזָּא (Uzza)', 'פָסֵחַ (Paseah)', 'בֵסָי (Besai)', 'מְעוּנִים (Meunim)',
  'נְפִישְׁסִים (Nephushesim)', 'בַּקְבּוּק (Bakbuk)', 'חֲקוּפָא (Hakupha)', 'חַרְחוּר (Harhur)',
  'בַּצְלִית (Bazlith)', 'מְחִידָא (Mehida)', 'חַרְשָׁא (Harsha)', 'בַּרְקוֹס (Barkos)',
  'סִיסְרָא (Sisera)', 'תָמַח (Temah)', 'נְצִיחַ (Neziah)', 'חֲטִיפָא (Hatipha)'
];

export const NEHEMIAH_7_SOLOMON_SERVANTS: string[] = [
  'סוֹטָי (Sotai)', 'סוֹפֶרֶת (Sophereth)', 'פְּרִידָא (Perida)', 'יַעְלָא (Jaala)',
  'דַּרְקוֹן (Darkon)', 'גִּדֵּל (Giddel)', 'שְׁפַטְיָה (Shephatiah)', 'חַטִּיל (Hattil)',
  'פֹּכֶרֶת הַצְּבָיִים (Pochereth-Hazzebaim)', 'אָמוֹן (Amon)'
];

export const NEHEMIAH_7_NETHINIM_TOTAL = {
  count: 392,
  verses: 'ז׳, ס׳',
  noteHe: 'כָּל הַנְּתִינִים וּבְנֵי עַבְדֵי שְׁלֹמֹה: שְׁלֹשׁ מֵאוֹת תִּשְׁעִים וּשְׁנָיִם. רובם ישבו בעופל סמוך לשער המים (נחמיה ג׳, כ״ו).',
  noteEn: 'All the Nethinim and sons of Solomon\'s servants: 392. Most dwelt in the Ophel near the Water Gate (Neh 3:26).'
};

// 10. UNVERIFIED LINEAGE & URIM AND THUMMIM DECREE (Nehemiah 7:61–65)
export const NEHEMIAH_7_UNVERIFIED_DATA = {
  layPersons: {
    originHe: 'מִתֵּל מֶלַח, תֵּל חַרְשָׁא, כְּרוּב, אַדּוֹן וְאִמֵּר',
    originEn: 'From Tel-melah, Tel-harsha, Cherub, Addon, and Immer',
    familiesHe: 'בְּנֵי דְלָיָה, בְּנֵי טוֹבִיָּה, בְּנֵי נְקוֹדָא',
    familiesEn: 'Children of Delaiah, Tobiah, Nekoda',
    count: 642,
    verses: 'ז׳, ס״א–ס״ב',
    issueHe: '״וְלֹא יָכְלוּ לְהַגִּיד בֵּית אֲבוֹתָם וְזַרְעָם אִם מִיִּשְׂרָאֵל הֵם״ – לא יכלו להמציא מגילות יוחסין להוכחת מוצאם מישראל.',
    issueEn: '"They could not show their father\'s house, nor their seed, whether they were of Israel" – lacking archival genealogical proof.'
  },
  priestlyFamilies: {
    familiesHe: 'בְּנֵי חֳבָיָה, בְּנֵי הַקּוֹץ, בְּנֵי בַרְזִלַּי',
    familiesEn: 'Sons of Habaiah, Sons of Hakkoz, Sons of Barzillai',
    verses: 'ז׳, ס״ג–ס״ה',
    decreeHe: '״אֵלֶּה בִּקְשׁוּ כְתָבָם הַמִּתְיַחְשִׂים וְלֹא נִמְצָא, וַיְגֹאֲלוּ מִן הַכְּהֻנָּה. וַיֹּאמֶר הַתִּרְשָׁתָא לָהֶם אֲשֶׁר לֹא יֹאכְלוּ מִקֹּדֶשׁ הַקֳּדָשִׁים עַד עֲמֹד הַכֹּהֵן לְאוּרִים וְתֻמִּים״.',
    decreeEn: '"These sought their register among those that were reckoned by genealogy, but it was not found: therefore were they deemed polluted and put from the priesthood. And the Tirshatha said unto them, that they should not eat of the most holy things, till there stood up a priest with Urim and Thummim."',
    significanceHe: 'נחמיה התרשתא שמר על טהרת הקודש וההלכה בקפדנות, והשעה את זכויות הכהונה מאלה שיוחסין שלהם נקטעו עד להתגלות אלוהית באורים ותומים.',
    significanceEn: 'Nehemiah the Tirshatha strictly maintained the sanctity of the priesthood, suspending sacred privileges until divine verification through Urim and Thummim.'
  }
};

// 11. GRAND TOTALS & LIVESTOCK (Nehemiah 7:66–69)
export const NEHEMIAH_7_TOTALS = {
  assemblyCount: 42360,
  assemblyVerseHe: 'כָּל הַקָּהָל כְּאֶחָד: אַרְבַּע רִבּוֹא אַלְפַּיִם שְׁלֹשׁ מֵאוֹת וְשִׁשִּׁים (42,360)',
  assemblyVerseEn: 'The whole congregation together was forty and two thousand three hundred and threescore (42,360)',
  
  servantsCount: 7337,
  servantsVerseHe: 'מִלְּבַד עַבְדֵיהֶם וְאַמְהֹתֵיהֶם אֵלֶּה: שִׁבְעַת אֲלָפִים שְׁלֹשׁ מֵאוֹת שְׁלֹשִׁים וְשִׁבְעָה (7,337)',
  servantsVerseEn: 'Beside their menservants and their maidservants, of whom there were seven thousand three hundred thirty and seven (7,337)',

  singersCount: 245,
  singersVerseHe: 'וְלָהֶם מְשֹׁרְרִים וּמְשֹׁרְרוֹת: מָאתַיִם וְאַרְבָּעִים וַחֲמִשָּׁה (245)',
  singersVerseEn: 'And they had two hundred forty and five singing men and singing women (245)',

  livestock: [
    { nameHe: 'סוּסִים', nameEn: 'Horses', count: 736, icon: 'horse' },
    { nameHe: 'פְּרָדִים', nameEn: 'Mules', count: 245, icon: 'mule' },
    { nameHe: 'גְּמַלִּים', nameEn: 'Camels', count: 435, icon: 'camel' },
    { nameHe: 'חֲמֹרִים', nameEn: 'Donkeys', count: 6720, icon: 'donkey' }
  ],
  totalLivestock: 8136
};

// 12. CONTRIBUTIONS TO THE TREASURY & WORK (Nehemiah 7:70–72)
export const NEHEMIAH_7_CONTRIBUTIONS: ContributionItem[] = [
  {
    donorHe: 'הַתִּרְשָׁתָא (נחמיה הפחה)',
    donorEn: 'The Tirshatha (Governor Nehemiah)',
    goldDrachmas: 1000,
    basins: 50,
    priestlyGarments: 530,
    verses: 'ז׳, ע׳',
    notesHe: 'נחמיה תרם מכספו האישי זהב טהור, 50 מזרקות קודש לכלי שרת, ו-530 כותנות לכהנים',
    notesEn: 'Nehemiah donated from his personal wealth pure gold, 50 sacred basins, and 530 priestly robes'
  },
  {
    donorHe: 'רָאשֵׁי הָאָבוֹת (זקני המשפחות)',
    donorEn: "Heads of Fathers' Houses",
    goldDrachmas: 20000,
    silverMinas: 2200,
    verses: 'ז׳, ע״א',
    notesHe: 'ראשי המשפחות תרמו לאוצר המלאכה סכום עתק של 20,000 דרכמוני זהב ו-2,200 מנה כסף',
    notesEn: 'Heads of families donated a massive 20,000 gold drachmas and 2,200 silver minas to the work treasury'
  },
  {
    donorHe: 'שְׁאָר הָעָם (כלל הציבור)',
    donorEn: 'The Rest of the People',
    goldDrachmas: 20000,
    silverMinas: 2000,
    priestlyGarments: 67,
    verses: 'ז׳, ע״ב',
    notesHe: 'כלל הציבור השתתף בעין יפה: 20,000 דרכמוני זהב, 2,000 מנה כסף ו-67 כותנות כהונה',
    notesEn: 'The general populace gave generously: 20,000 gold drachmas, 2,000 silver minas, and 67 priestly robes'
  }
];

export const NEHEMIAH_7_CONTRIBUTIONS_TOTALS = {
  totalGoldDrachmas: 41000,
  totalSilverMinas: 4200,
  totalPriestlyGarments: 597,
  totalBasins: 50
};

// 13. FULL CHAPTER VERSES (Verses 1–73 Hebrew & English)
export const NEHEMIAH_7_FULL_VERSES: { verseNum: number; he: string; en: string }[] = [
  {
    verseNum: 1,
    he: 'וַיְהִי כַּאֲשֶׁר נִבְנְתָה הַחוֹמָה וָאַעֲמִיד הַדְּלָתוֹת, וַיִּפָּקְדוּ הַשּׁוֹעֲרִים וְהַמְשֹׁרְרִים וְהַלְוִיִּם.',
    en: 'Now it came to pass, when the wall was built, and I had set up the doors, and the porters and the singers and the Levites were appointed,'
  },
  {
    verseNum: 2,
    he: 'וָאֲצַוֶּה אֶת חֲנָנִי אָחִי וְאֶת חֲנַנְיָה שַׂר הַבִּירָה עַל יְרוּשָׁלָם, כִּי הוּא כְּאִישׁ אֱמֶת וְיָרֵא אֶת הָאֱלֹהִים מֵרַבִּים.',
    en: 'That I gave my brother Hanani, and Hananiah the ruler of the palace, charge over Jerusalem: for he was a faithful man, and feared God above many.'
  },
  {
    verseNum: 3,
    he: 'וָאֹמַר לָהֶם: לֹא יִפָּתְחוּ שַׁעֲרֵי יְרוּשָׁלַם עַד חֹם הַשֶּׁמֶשׁ, וְעַד הֵם עֹמְדִים יָגִיפוּ הַדְּלָתוֹת וֶאֱחֹזוּ, וְהַעֲמֵיד מִשְׁמְרוֹת יֹשְׁבֵי יְרוּשָׁלַם אִישׁ בְּמִשְׁמָרוֹ וְאִישׁ נֶגֶד בֵּיתוֹ.',
    en: 'And I said unto them, Let not the gates of Jerusalem be opened until the sun be hot; and while they stand by, let them shut the doors, and bar them: and appoint watches of the inhabitants of Jerusalem, every one in his watch, and every one to be over against his house.'
  },
  {
    verseNum: 4,
    he: 'וְהָעִיר רַחֲבַת יָדַיִם וּגְדוֹלָה, וְהָעָם מְעַט בְּתוֹכָהּ, וְאֵין בָּתִּים בְּנוּיִם.',
    en: 'Now the city was large and great: but the people were few therein, and the houses were not builded.'
  },
  {
    verseNum: 5,
    he: 'וַיִּתֵּן אֱלֹהַי אֶל לִבִּי וָאֶקְבְּצָה אֶת הַחֹרִים וְאֶת הַסְּגָנִים וְאֶת הָעָם לְהִתְיַחֵשׂ, וָאֶמְצָא סֵפֶר הַיַּחַשׂ הָעוֹלִים בָּרִאשׁוֹנָה, וָאֶמְצָא כָּתוּב בּוֹ.',
    en: 'And my God put into mine heart to gather together the nobles, and the rulers, and the people, that they might be reckoned by genealogy. And I found a register of the genealogy of them which came up at the first, and found written therein,'
  },
  {
    verseNum: 6,
    he: 'אֵלֶּה בְּנֵי הַמְּדִינָה הָעֹלִים מִשְּׁבִי הַגּוֹלָה אֲשֶׁר הֶגְלָה נְבוּכַדְנֶצַּר מֶלֶךְ בָּבֶל, וַיָּשׁוּבוּ לִירוּשָׁלַם וְלִיהוּדָה אִישׁ לְעִירוֹ.',
    en: 'These are the children of the province, that went up out of the captivity, of those that had been carried away, whom Nebuchadnezzar the king of Babylon had carried away, and came again to Jerusalem and to Judah, every one unto his city;'
  },
  {
    verseNum: 7,
    he: 'הַבָּאִים עִם זְרֻבָּבֶל: יֵשׁוּעַ, נְחֶמְיָה, עֲזַרְיָה, רַעַמְיָה, נַחֲמָנִי, מָרְדֳּכַי, בִּלְשָׁן, מִסְפֶּרֶת, בִּגְוַי, נְחוּם, בַּעֲנָה. מִסְפַּר אַנְשֵׁי עַם יִשְׂרָאֵל.',
    en: 'Who came with Zerubbabel, Jeshua, Nehemiah, Azariah, Raamiah, Nahamani, Mordecai, Bilshan, Mispereth, Bigvai, Nehum, Baanah. The number, I say, of the men of the people of Israel was this;'
  },
  {
    verseNum: 8,
    he: 'בְּנֵי פַרְעֹשׁ: אַלְפַּיִם מֵאָה וְשִׁבְעִים וּשְׁנָיִם (2,172).',
    en: 'The children of Parosh, two thousand an hundred seventy and two.'
  },
  {
    verseNum: 9,
    he: 'בְּנֵי שְׁפַטְיָה: שְׁלֹשׁ מֵאוֹת שִׁבְעִים וּשְׁנָיִם (372).',
    en: 'The children of Shephatiah, three hundred seventy and two.'
  },
  {
    verseNum: 10,
    he: 'בְּנֵי אָרַח: שֵׁשׁ מֵאוֹת חֲמִשִּׁים וּשְׁנָיִם (652).',
    en: 'The children of Arah, six hundred fifty and two.'
  },
  {
    verseNum: 11,
    he: 'בְּנֵי פַחַת מוֹאָב לִבְנֵי יֵשׁוּעַ וְיוֹאָב: אַלְפַּיִם וּשְׁמֹנֶה מֵאוֹת שְׁמֹנָה עָשָׂר (2,818).',
    en: 'The children of Pahath-moab, of the children of Jeshua and Joab, two thousand and eight hundred and eighteen.'
  },
  {
    verseNum: 12,
    he: 'בְּנֵי עֵילָם: אֶלֶף מָאתַיִם חֲמִשִּׁים וּשְׁנָיִם (1,252).',
    en: 'The children of Elam, a thousand two hundred fifty and two.'
  },
  {
    verseNum: 13,
    he: 'בְּנֵי זַתּוּא: שְׁמֹנֶה מֵאוֹת אַרְבָּעִים וַחֲמִשָּׁה (845).',
    en: 'The children of Zattu, eight hundred forty and five.'
  },
  {
    verseNum: 14,
    he: 'בְּנֵי זַכָּי: שְׁבַע מֵאוֹת וְשִׁשִּׁים (760).',
    en: 'The children of Zaccai, seven hundred and threescore.'
  },
  {
    verseNum: 15,
    he: 'בְּנֵי בִנּוּי: שֵׁשׁ מֵאוֹת אַרְבָּעִים וּשְׁמֹנָה (648).',
    en: 'The children of Binnui, six hundred forty and eight.'
  },
  {
    verseNum: 16,
    he: 'בְּנֵי בֵבָי: שֵׁשׁ מֵאוֹת עֶשְׂרִים וּשְׁמֹנָה (628).',
    en: 'The children of Bebai, six hundred twenty and eight.'
  },
  {
    verseNum: 17,
    he: 'בְּנֵי עַזְגָּד: אַלְפַּיִם שְׁלֹשׁ מֵאוֹת עֶשְׂרִים וּשְׁנָיִם (2,322).',
    en: 'The children of Azgad, two thousand three hundred twenty and two.'
  },
  {
    verseNum: 18,
    he: 'בְּנֵי אֲדֹנִיקָם: שֵׁשׁ מֵאוֹת שִׁשִּׁים וְשִׁבְעָה (667).',
    en: 'The children of Adonikam, six hundred threescore and seven.'
  },
  {
    verseNum: 19,
    he: 'בְּנֵי בִגְוָי: אַלְפַּיִם שִׁשִּׁים וְשִׁבְעָה (2,067).',
    en: 'The children of Bigvai, two thousand threescore and seven.'
  },
  {
    verseNum: 20,
    he: 'בְּנֵי עָדִין: שֵׁשׁ מֵאוֹת חֲמִשִּׁים וַחֲמִשָּׁה (655).',
    en: 'The children of Adin, six hundred fifty and five.'
  },
  {
    verseNum: 21,
    he: 'בְּנֵי אָטֵר לְחִזְקִיָּה: תִּשְׁעִים וּשְׁמֹנָה (98).',
    en: 'The children of Ater of Hezekiah, ninety and eight.'
  },
  {
    verseNum: 22,
    he: 'בְּנֵי חָשֻׁם: שְׁלֹשׁ מֵאוֹת עֶשְׂרִים וּשְׁמֹנָה (328).',
    en: 'The children of Hashum, three hundred twenty and eight.'
  },
  {
    verseNum: 23,
    he: 'בְּנֵי בֵצָי: שְׁלֹשׁ מֵאוֹת עֶשְׂרִים וְאַרְבָּעָה (324).',
    en: 'The children of Bezai, three hundred twenty and four.'
  },
  {
    verseNum: 24,
    he: 'בְּנֵי חָרִיף: מֵאָה שְׁנֵים עָשָׂר (112).',
    en: 'The children of Hariph, an hundred and twelve.'
  },
  {
    verseNum: 25,
    he: 'בְּנֵי גִבְעוֹן: תִּשְׁעִים וַחֲמִשָּׁה (95).',
    en: 'The children of Gibeon, ninety and five.'
  },
  {
    verseNum: 26,
    he: 'אַנְשֵׁי בֵית לֶחֶם וּנְטֹפָה: מֵאָה שְׁמֹנִים וּשְׁמֹנָה (188).',
    en: 'The men of Bethlehem and Netophah, an hundred fourscore and eight.'
  },
  {
    verseNum: 27,
    he: 'אַנְשֵׁי עֲנָתוֹת: מֵאָה עֶשְׂרִים וּשְׁמֹנָה (128).',
    en: 'The men of Anathoth, an hundred twenty and eight.'
  },
  {
    verseNum: 28,
    he: 'אַנְשֵׁי בֵּית עַזְמָוֶת: אַרְבָּעִים וּשְׁנָיִם (42).',
    en: 'The men of Beth-azmaveth, forty and two.'
  },
  {
    verseNum: 29,
    he: 'אַנְשֵׁי קִרְיַת יְעָרִים כְּפִירָה וּבְאֵרוֹת: שְׁבַע מֵאוֹת אַרְבָּעִים וּשְׁלֹשָׁה (743).',
    en: 'The men of Kirjath-jearim, Chephirah, and Beeroth, seven hundred forty and three.'
  },
  {
    verseNum: 30,
    he: 'אַנְשֵׁי הָרָמָה וָגָבַע: שֵׁשׁ מֵאוֹת עֶשְׂרִים וְאֶחָד (621).',
    en: 'The men of Ramah and Geba, six hundred twenty and one.'
  },
  {
    verseNum: 31,
    he: 'אַנְשֵׁי מִכְמָס: מֵאָה וְעֶשְׂרִים וּשְׁנָיִם (122).',
    en: 'The men of Michmas, an hundred and twenty and two.'
  },
  {
    verseNum: 32,
    he: 'אַנְשֵׁי בֵית אֵל וְהָעָי: מֵאָה עֶשְׂרִים וּשְׁלֹשָׁה (123).',
    en: 'The men of Bethel and Ai, an hundred twenty and three.'
  },
  {
    verseNum: 33,
    he: 'אַנְשֵׁי נְבוֹ אַחֵר: חֲמִשִּׁים וּשְׁנָיִם (52).',
    en: 'The men of the other Nebo, fifty and two.'
  },
  {
    verseNum: 34,
    he: 'בְּנֵי עֵילָם אַחֵר: אֶלֶף מָאתַיִם חֲמִשִּׁים וּשְׁנָיִם (1,252).',
    en: 'The children of the other Elam, a thousand two hundred fifty and two.'
  },
  {
    verseNum: 35,
    he: 'בְּנֵי חָרִם: שְׁלֹשׁ מֵאוֹת וְעֶשְׂרִים (320).',
    en: 'The children of Harim, three hundred and twenty.'
  },
  {
    verseNum: 36,
    he: 'בְּנֵי יְרֵחוֹ: שְׁלֹשׁ מֵאוֹת אַרְבָּעִים וַחֲמִשָּׁה (345).',
    en: 'The children of Jericho, three hundred forty and five.'
  },
  {
    verseNum: 37,
    he: 'בְּנֵי לֹד חָדִיד וְאוֹנוֹ: שְׁבַע מֵאוֹת עֶשְׂרִים וְאֶחָד (721).',
    en: 'The children of Lod, Hadid, and Ono, seven hundred twenty and one.'
  },
  {
    verseNum: 38,
    he: 'בְּנֵי סְנָאָה: שְׁלֹשֶׁת אֲלָפִים תְּשַׁע מֵאוֹת וּשְׁלֹשִׁים (3,930).',
    en: 'The children of Senaah, three thousand nine hundred and thirty.'
  },
  {
    verseNum: 39,
    he: 'הַכֹּהֲנִים בְּנֵי יְדַעְיָה לְבֵית יֵשׁוּעַ: תְּשַׁע מֵאוֹת שִׁבְעִים וּשְׁלֹשָׁה (973).',
    en: 'The priests: the children of Jedaiah, of the house of Jeshua, nine hundred seventy and three.'
  },
  {
    verseNum: 40,
    he: 'בְּנֵי אִמֵּר: אֶלֶף חֲמִשִּׁים וּשְׁנָיִם (1,052).',
    en: 'The children of Immer, a thousand fifty and two.'
  },
  {
    verseNum: 41,
    he: 'בְּנֵי פַשְׁחוּר: אֶלֶף מָאתַיִם אַרְבָּעִים וְשִׁבְעָה (1,247).',
    en: 'The children of Pashur, a thousand two hundred forty and seven.'
  },
  {
    verseNum: 42,
    he: 'בְּנֵי חָרִם: אֶלֶף שִׁבְעָה עָשָׂר (1,017).',
    en: 'The children of Harim, a thousand and seventeen.'
  },
  {
    verseNum: 43,
    he: 'הַלְוִיִּם בְּנֵי יֵשׁוּעַ לְקַדְמִיאֵל לִבְנֵי לְהוֹדֵוָה: שִׁבְעִים וְאַרְבָּעָה (74).',
    en: 'The Levites: the children of Jeshua, of Kadmiel, and of the children of Hodevah, seventy and four.'
  },
  {
    verseNum: 44,
    he: 'הַמְשֹׁרְרִים בְּנֵי אָסָף: מֵאָה אַרְבָּעִים וּשְׁמֹנָה (148).',
    en: 'The singers: the children of Asaph, an hundred forty and eight.'
  },
  {
    verseNum: 45,
    he: 'הַשּׁוֹעֲרִים: בְּנֵי שַׁלּוּם, בְּנֵי אָטֵר, בְּנֵי טַלְמֹן, בְּנֵי עַקּוּב, בְּנֵי חֲטִיטָא, בְּנֵי שֹׁבָי: מֵאָה שְׁלֹשִׁים וּשְׁמֹנָה (138).',
    en: 'The porters: the children of Shallum, the children of Ater, the children of Talmon, the children of Akkub, the children of Hatita, the children of Shobai, an hundred thirty and eight.'
  },
  {
    verseNum: 46,
    he: 'הַנְּתִינִים: בְּנֵי צִיחָא, בְנֵי חֲשֻׂפָא, בְּנֵי טַבָּעוֹת.',
    en: 'The Nethinims: the children of Ziha, the children of Hashupha, the children of Tabbaoth,'
  },
  {
    verseNum: 47,
    he: 'בְּנֵי קֵירֹס, בְּנֵי סִיעָא, בְּנֵי פָדוֹן.',
    en: 'The children of Keros, the children of Sia, the children of Padon,'
  },
  {
    verseNum: 48,
    he: 'בְּנֵי לְבָנָה, בְנֵי חֲגָבָא, בְּנֵי שַׁלְמָי.',
    en: 'The children of Lebana, the children of Hagaba, the children of Shalmai,'
  },
  {
    verseNum: 49,
    he: 'בְּנֵי חָנָן, בְּנֵי גִדֵּל, בְּנֵי גָחַר.',
    en: 'The children of Hanan, the children of Giddel, the children of Gahar,'
  },
  {
    verseNum: 50,
    he: 'בְּנֵי רְאָיָה, בְנֵי רְצִין, בְּנֵי נְקוֹדָא.',
    en: 'The children of Reaiah, the children of Rezin, the children of Nekoda,'
  },
  {
    verseNum: 51,
    he: 'בְּנֵי גַזָּם, בְּנֵי עֻזָּא, בְּנֵי פָסֵחַ.',
    en: 'The children of Gazzam, the children of Uzza, the children of Phaseah,'
  },
  {
    verseNum: 52,
    he: 'בְּנֵי בֵסָי, בְּנֵי מְעוּנִים, בְּנֵי נְפִישְׁסִים.',
    en: 'The children of Besai, the children of Meunim, the children of Nephishesim,'
  },
  {
    verseNum: 53,
    he: 'בְּנֵי בַקְבּוּק, בְּנֵי חֲקוּפָא, בְּנֵי חַרְחוּר.',
    en: 'The children of Bakbuk, the children of Hakupha, the children of Harhur,'
  },
  {
    verseNum: 54,
    he: 'בְּנֵי בַצְלִית, בְּנֵי מְחִידָא, בְּנֵי חַרְשָׁא.',
    en: 'The children of Bazlith, the children of Mehida, the children of Harsha,'
  },
  {
    verseNum: 55,
    he: 'בְּנֵי בַרְקוֹס, בְּנֵי סִיסְרָא, בְּנֵי תָמַח.',
    en: 'The children of Barkos, the children of Sisera, the children of Tamah,'
  },
  {
    verseNum: 56,
    he: 'בְּנֵי נְצִיחַ, בְּנֵי חֲטִיפָא.',
    en: 'The children of Neziah, the children of Hatipha.'
  },
  {
    verseNum: 57,
    he: 'בְּנֵי עַבְדֵי שְׁלֹמֹה: בְּנֵי סוֹטַי, בְּנֵי סוֹפֶרֶת, בְּנֵי פְרִידָא.',
    en: 'The children of Solomon\'s servants: the children of Sotai, the children of Sophereth, the children of Perida,'
  },
  {
    verseNum: 58,
    he: 'בְּנֵי יַעְלָא, בְנֵי דַרְקוֹן, בְּנֵי גִדֵּל.',
    en: 'The children of Jaala, the children of Darkon, the children of Giddel,'
  },
  {
    verseNum: 59,
    he: 'בְּנֵי שְׁפַטְיָה, בְנֵי חַטִּיל, בְּנֵי פֹּכֶרֶת הַצְּבָיִים, בְּנֵי אָמוֹן.',
    en: 'The children of Shephatiah, the children of Hattil, the children of Pochereth of Zebaim, the children of Amon.'
  },
  {
    verseNum: 60,
    he: 'כָּל הַנְּתִינִים וּבְנֵי עַבְדֵי שְׁלֹמֹה: שְׁלֹשׁ מֵאוֹת תִּשְׁעִים וּשְׁנָיִם (392).',
    en: 'All the Nethinims, and the children of Solomon\'s servants, were three hundred ninety and two.'
  },
  {
    verseNum: 61,
    he: 'וְאֵלֶּה הָעוֹלִים מִתֵּל מֶלַח, תֵּל חַרְשָׁא, כְּרוּב, אַדּוֹן וְאִמֵּר, וְלֹא יָכְלוּ לְהַגִּיד בֵּית אֲבוֹתָם וְזַרְעָם אִם מִיִּשְׂרָאֵל הֵם.',
    en: 'And these were they which went up also from Tel-melah, Tel-haresha, Cherub, Addon, and Immer: but they could not shew their father\'s house, nor their seed, whether they were of Israel.'
  },
  {
    verseNum: 62,
    he: 'בְּנֵי דְלָיָה, בְנֵי טוֹבִיָּה, בְּנֵי נְקוֹדָא: שֵׁשׁ מֵאוֹת וְאַרְבָּעִים וּשְׁנָיִם (642).',
    en: 'The children of Delaiah, the children of Tobiah, the children of Nekoda, six hundred forty and two.'
  },
  {
    verseNum: 63,
    he: 'וּמִן הַכֹּהֲנִים: בְּנֵי חֳבָיָה, בְּנֵי הַקּוֹץ, בְּנֵי בַרְזִלַּי, אֲשֶׁר לָקַח מִבְּנוֹת בַּרְזִלַּי הַגִּלְעָדִי אִשָּׁה וַיִּקָּרֵא עַל שְׁמָם.',
    en: 'And of the priests: the children of Habaiah, the children of Koz, the children of Barzillai, which took one of the daughters of Barzillai the Gileadite to wife, and was called after their name.'
  },
  {
    verseNum: 64,
    he: 'אֵלֶּה בִּקְשׁוּ כְתָבָם הַמִּתְיַחְשִׂים וְלֹא נִמְצָא, וַיְגֹאֲלוּ מִן הַכְּהֻנָּה.',
    en: 'These sought their register among those that were reckoned by genealogy, but it was not found: therefore were they, as polluted, put from the priesthood.'
  },
  {
    verseNum: 65,
    he: 'וַיֹּאמֶר הַתִּרְשָׁתָא לָהֶם אֲשֶׁר לֹא יֹאכְלוּ מִקֹּדֶשׁ הַקֳּדָשִׁים עַד עֲמֹד הַכֹּהֵן לְאוּרִים וְתֻמִּים.',
    en: 'And the Tirshatha said unto them, that they should not eat of the most holy things, till there stood up a priest with Urim and Thummim.'
  },
  {
    verseNum: 66,
    he: 'כָּל הַקָּהָל כְּאֶחָד: אַרְבַּע רִבּוֹא אַלְפַּיִם שְׁלֹשׁ מֵאוֹת וְשִׁשִּׁים (42,360).',
    en: 'The whole congregation together was forty and two thousand three hundred and threescore,'
  },
  {
    verseNum: 67,
    he: 'מִלְּבַד עַבְדֵיהֶם וְאַמְהֹתֵיהֶם אֵלֶּה שִׁבְעַת אֲלָפִים שְׁלֹשׁ מֵאוֹת שְׁלֹשִׁים וְשִׁבְעָה (7,337), וְלָהֶם מְשֹׁרְרִים וּמְשֹׁרְרוֹת מָאתַיִם וְאַרְבָּעִים וַחֲמִשָּׁה (245).',
    en: 'Beside their manservants and their maidservants, of whom there were seven thousand three hundred thirty and seven: and they had two hundred forty and five singing men and singing women.'
  },
  {
    verseNum: 68,
    he: 'סוּסֵיהֶם: שְׁבַע מֵאוֹת שְׁלֹשִׁים וְשִׁשָּׁה (736); פִּרְדֵיהֶם: מָאתַיִם אַרְבָּעִים וַחֲמִשָּׁה (245).',
    en: 'Their horses, seven hundred thirty and six: their mules, two hundred forty and five:'
  },
  {
    verseNum: 69,
    he: 'גְּמַלִּים: אַרְבַּע מֵאוֹת שְׁלֹשִׁים וַחֲמִשָּׁה (435); חֲמֹרִים: שֵׁשֶׁת אֲלָפִים שְׁבַע מֵאוֹת וְעֶשְׂרִים (6,720).',
    en: 'Their camels, four hundred thirty and five: six thousand seven hundred and twenty asses.'
  },
  {
    verseNum: 70,
    he: 'וּמִקְצָת רָאשֵׁי הָאָבוֹת נָתְנוּ לַמְּלָאכָה; הַתִּרְשָׁתָא נָתַן לָאוֹצָר: זָהָב דַּרְכְּמוֹנִים אֶלֶף (1,000), מִזְרָקוֹת חֲמִשִּׁים (50), כָּתְנוֹת כֹּהֲנִים שְׁלֹשִׁים וַחֲמֵשׁ מֵאוֹת (530).',
    en: 'And some of the chief of the fathers gave unto the work. The Tirshatha gave to the treasure a thousand drams of gold, fifty basons, five hundred and thirty priests\' garments.'
  },
  {
    verseNum: 71,
    he: 'וּמֵרָאשֵׁי הָאָבוֹת נָתְנוּ לְאוֹצַר הַמְּלָאכָה: זָהָב דַּרְכְּמוֹנִים שְׁתֵּי רִבּוֹת (20,000), וְכֶסֶף מָנִים אַלְפַּיִם וּמָאתָיִם (2,200).',
    en: 'And some of the chief of the fathers gave to the treasure of the work twenty thousand drams of gold, and two thousand and two hundred pound of silver.'
  },
  {
    verseNum: 72,
    he: 'וַאֲשֶׁר נָתְנוּ שְׁאֵרִית הָעָם: זָהָב דַּרְכְּמוֹנִים שְׁתֵּי רִבּוֹא (20,000), וְכֶסֶף מָנִים אַלְפָּיִם (2,000), וְכָתְנֹת כֹּהֲנִים שִׁשִּׁים וְשִׁבְעָה (67).',
    en: 'And that which the rest of the people gave was twenty thousand drams of gold, and two thousand pound of silver, and threescore and seven priests\' garments.'
  },
  {
    verseNum: 73,
    he: 'וַיֵּשְׁבוּ הַכֹּהֲנִים וְהַלְוִיִּם וְהַשּׁוֹעֲרִים וְהַמְשֹׁרְרִים וּמִן הָעָם וְהַנְּתִינִים וְכָל יִשְׂרָאֵל בְּעָרֵיהֶם, וַיִּגַּע הַחֹדֶשׁ הַשְּׁבִיעִי וּבְנֵי יִשְׂרָאֵל בְּעָרֵיהֶם.',
    en: 'So the priests, and the Levites, and the porters, and the singers, and some of the people, and the Nethinims, and all Israel, dwelt in their cities; and when the seventh month came, the children of Israel were in their cities.'
  }
];
