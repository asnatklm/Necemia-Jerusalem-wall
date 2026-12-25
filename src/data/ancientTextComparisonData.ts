/**
 * Scholarly Textual Comparison for Nehemiah Chapters 3, 4, and 7
 * Comparing strictly:
 * 1. Masoretic Text (MT - נוסח המסורה) - Biblical Hebrew
 * 2. Septuagint (LXX - Ἔσדρας Β´ / 2 Esdras 13, 14, 17) - Ancient Greek
 * 3. Peshitta (פשיטתא) - Classical Syriac / Aramaic
 * 
 * STRICT CONSTRAINT: Exclusively Persian period Yehud Medinata (445 BCE) & ancient textual witnesses.
 * NO Roman, Byzantine, or medieval anachronisms.
 */

export interface TextualComparisonItem {
  id: string;
  chapter: 3 | 4 | 7;
  verseRef: string;
  category: 'gate' | 'tower' | 'landmark' | 'security' | 'adversary' | 'protocol' | 'census' | 'treasury';
  titleHe: string;
  titleEn: string;
  mt: {
    text: string;
    transliteration: string;
    meaningHe: string;
    meaningEn: string;
  };
  lxx: {
    greek: string;
    transliteration: string;
    meaningHe: string;
    meaningEn: string;
    notes?: string;
  };
  peshitta: {
    syriacScript: string;
    hebrewScript: string;
    transliteration: string;
    meaningHe: string;
    meaningEn: string;
    notes?: string;
  };
  scholarlyNotesHe: string;
  scholarlyNotesEn: string;
}

export const ANCIENT_TEXT_COMPARISONS: TextualComparisonItem[] = [
  // ==========================================
  // CHAPTER 3: WALLS, GATES, TOWERS & SITES
  // ==========================================
  {
    id: 'ch3-sheep-gate',
    chapter: 3,
    verseRef: '3:1, 3:32',
    category: 'gate',
    titleHe: 'שער הצאן',
    titleEn: 'The Sheep Gate',
    mt: {
      text: 'שַׁעַר הַצֹּאן',
      transliteration: "Ša'ar ha-Tzo'n",
      meaningHe: 'שער הצאן בצפון-מזרח העיר, סמוך לבית המקדש, דרכו הוכנסו הבהמות לקורבנות.',
      meaningEn: 'The Sheep Gate at the northeast corner near the Temple, through which sacrificial flocks were brought.'
    },
    lxx: {
      greek: 'πύλη ἡ προβατική',
      transliteration: 'pylē hē probatikē',
      meaningHe: 'השער של הצאן (פרובאטיקה)',
      meaningEn: 'The gate belonging to sheep (probatike).',
      notes: 'תרגום מילולי מדויק מיוונית προβατικός (השייך לצאן).'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܥܢܐ',
      hebrewScript: 'תַּרְעָא דְּעָנָא',
      transliteration: "Tar'a d'Ana",
      meaningHe: 'שער הצאן / הצאן והבקר',
      meaningEn: 'Gate of the sheep/flocks.',
      notes: 'המילה הסורית ״ענא״ מקבילה ישירות ל״צאן״ בעברית מקראית.'
    },
    scholarlyNotesHe: 'השער שנבנה וקודש על ידי אלישיב הכהן הגדול והכהנים. כל שלושת הנוסחים תואמים באופן מלא במשמעות שער המיועד לצאן הקורבנות.',
    scholarlyNotesEn: 'Consecrated by Eliashib the High Priest and his brethren. All three ancient witnesses match precisely in identifying it as the gate for sacrificial sheep.'
  },
  {
    id: 'ch3-tower-hundred',
    chapter: 3,
    verseRef: '3:1',
    category: 'tower',
    titleHe: 'מגדל המאה',
    titleEn: 'Tower of the Hundred',
    mt: {
      text: 'מִגְדַּל הַמֵּאָה',
      transliteration: 'Migdal ha-Me’ah',
      meaningHe: 'מגדל שמירה בחומה הצפונית, נקרא על שם יחידת מאה לוחמים או מאה אמות.',
      meaningEn: 'Watchtower on the northern wall, named for a unit of 100 soldiers or 100 cubits.'
    },
    lxx: {
      greek: 'πύργος τῶν ἑκατόν',
      transliteration: 'pyrgos tōn hekaton',
      meaningHe: 'מגדל המאה (הקאטון)',
      meaningEn: 'Tower of the hundred.',
      notes: 'תרגום מספרי מדויק של המסורה.'
    },
    peshitta: {
      syriacScript: 'ܡܓܕܠܐ ܕܡܐܐ',
      hebrewScript: 'מַגְדְּלָא דִּמְאָה',
      transliteration: "Magdla d'M'a",
      meaningHe: 'מגדל המאה',
      meaningEn: 'Tower of the hundred.',
      notes: 'סורית: ״מגדולא דמאה״.'
    },
    scholarlyNotesHe: 'מגדל מבוצר שהגן על הגישה הצפונית הפגיעה לירושלים ולהר הבית. זהות מוחלטת בכל הנוסחים.',
    scholarlyNotesEn: 'Fortified bastion shielding the vulnerable northern approach. Identical across MT, LXX, and Peshitta.'
  },
  {
    id: 'ch3-tower-hananel',
    chapter: 3,
    verseRef: '3:1',
    category: 'tower',
    titleHe: 'מגדל חננאל',
    titleEn: 'Tower of Hananel',
    mt: {
      text: 'מִגְדַּל חֲנַנְאֵל',
      transliteration: 'Migdal Ḥanan’el',
      meaningHe: 'המגדל הצפוני הגבוה ביותר בביצורי העיר (נזכר גם בירמיהו ל״א וזכריה י״ד).',
      meaningEn: 'The prominent northern watchtower in Jerusalem fortifications (mentioned in Jer 31:38, Zech 14:10).'
    },
    lxx: {
      greek: 'πύργος Ἁνανεήλ',
      transliteration: 'pyrgos Hananeēl',
      meaningHe: 'מגדל חננאל',
      meaningEn: 'Tower of Hananel.',
      notes: 'תעתיק יווני פונטי ישיר של השם העברי חננאל.'
    },
    peshitta: {
      syriacScript: 'ܡܓܕܠܐ ܕܚܢܢܐܝܠ',
      hebrewScript: 'מַגְדְּלָא דַּחֲנַנְאֵיל',
      transliteration: "Magdla da-Ḥnan'il",
      meaningHe: 'מגדל חננאל',
      meaningEn: 'Tower of Hananel.',
      notes: 'שמירה ארמית-סורית מדויקת של השם המקראי.'
    },
    scholarlyNotesHe: 'ציון גבול צפוני מרכזי של ירושלים המקראית. ה-LXX והפשיטתא מעבירים במדויק את שמו התאופורי.',
    scholarlyNotesEn: 'Crucial northern boundary marker of biblical Jerusalem; both Greek and Syriac preserve the theophoric Semitic name.'
  },
  {
    id: 'ch3-fish-gate',
    chapter: 3,
    verseRef: '3:3',
    category: 'gate',
    titleHe: 'שער הדגים',
    titleEn: 'The Fish Gate',
    mt: {
      text: 'שַׁעַר הַדָּגִים',
      transliteration: 'Ša‘ar ha-Dagim',
      meaningHe: 'שער בחומה הצפונית דרכו נכנסו סוחרי הדגים מצור, יפו ועכו.',
      meaningEn: 'Northern gate through which dried and salted fish merchants entered from Tyre, Jaffa, and the coast.'
    },
    lxx: {
      greek: 'πύλη ἰχθυηρά',
      transliteration: 'pylē ichthyēra',
      meaningHe: 'שער הדגים (איכתיאירה)',
      meaningEn: 'The fish gate / fish-market gate.',
      notes: 'שימוש בתואר היווני ἰχθυηρός הנגזר מ-ἰχθύς (דג).'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܢܘܢܐ',
      hebrewScript: 'תַּרְעָא דְּנוּנֵא',
      transliteration: "Tar'a d'Nune",
      meaningHe: 'שער הדגים (נונא = דג בארמית/סורית)',
      meaningEn: 'Gate of fish (Nuna = fish in Syriac/Aramaic).',
      notes: '״נונא״ היא המילה הארמית המדויקת לדגים (כמו נו״ן / שרקרק המים).'
    },
    scholarlyNotesHe: 'השער שנבנה על ידי בני הסנאה. כל התרגומים הקדומים שימרו את שמו המסחרי של השער.',
    scholarlyNotesEn: 'Built by the sons of Hassenaah. All ancient versions preserve its commercial name relating to coastal fish trade.'
  },
  {
    id: 'ch3-old-gate',
    chapter: 3,
    verseRef: '3:6',
    category: 'gate',
    titleHe: 'שער הישנה',
    titleEn: 'The Old Gate (Jeshanah)',
    mt: {
      text: 'שַׁעַר הַיְשָׁנָה',
      transliteration: 'Ša‘ar ha-Yəšanah',
      meaningHe: 'שער העיר הישנה או שער הפונה לעבר הישנה (שומרון).',
      meaningEn: 'The Old Gate, or gate oriented toward Jeshanah in Mount Ephraim.'
    },
    lxx: {
      greek: 'πύλη Ἰασαναί / πύλη τῆς παλαιᾶς',
      transliteration: 'pylē Iasanai / pyle tes palaias',
      meaningHe: 'שער יסנאי (תעתיק) / שער הישנה',
      meaningEn: 'Gate of Iasanai (transliteration of Jeshanah) / the old gate.',
      notes: 'בחלק מכתבי היד (קודקס סינאיטיקוס) מתועתק כשם פרטי: Ἰασαναί, ובחלקם כתרגום: παλαιᾶς (ישנה).'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܥܬܝܩܐ',
      hebrewScript: 'תַּרְעָא עַתִּיקָא',
      transliteration: "Tar'a 'Atiqa",
      meaningHe: 'השער העתיק / הישן',
      meaningEn: 'The ancient / old gate.',
      notes: 'תרגום סמנטי מובהק: ״עתיקא״ תמורת ״הישנה״.'
    },
    scholarlyNotesHe: 'חוקרי מקרא נחלקו האם "הישנה" היא תואר (העיר הישנה) או שם יישוב (הישנה בבנימין). ה-LXX משקף את שתי המסורות (שם פרטי ותרגום), בעוד הפשיטתא בחרה בתרגום "עתיקא".',
    scholarlyNotesEn: 'Scholars debate whether Yeshanah means "Old" or the town Jeshanah. Codex Sinaiticus transliterates Iasanai while Alexandrinus and Peshitta render it semantically as "Old Gate".'
  },
  {
    id: 'ch3-broad-wall',
    chapter: 3,
    verseRef: '3:8',
    category: 'landmark',
    titleHe: 'החומה הרחבה',
    titleEn: 'The Broad Wall',
    mt: {
      text: 'הַחוֹמָה הָרְחָבָה',
      transliteration: 'ha-Ḥomah ha-Rəḥavah',
      meaningHe: 'קטע חומה אדיר ברוחב כ-7 מטרים מימי חזקיהו ששולב במערך הביצור של נחמיה.',
      meaningEn: 'Massive ~7-meter thick fortification wall from Hezekiah integrated into Nehemiah’s defense.'
    },
    lxx: {
      greek: 'τὸ τεῖχος τὸ πλατύ',
      transliteration: 'to teichos to platy',
      meaningHe: 'החומה הרחבה (פלאטי)',
      meaningEn: 'The broad/wide wall.',
      notes: 'יוונית πλατύς (רחב), המקור למילה פלטפורמה וצלחת.'
    },
    peshitta: {
      syriacScript: 'ܫܘܪܐ ܦܬܝܐ',
      hebrewScript: 'שׁוּרָא פְּתָיָא',
      transliteration: 'Šura Ptaya',
      meaningHe: 'החומה הרחבה (פתייא = רחב בסורית/ארמית)',
      meaningEn: 'The broad wall (Ptaya = broad in Aramaic).',
      notes: 'המילה הסורית ״שורא״ מציינת חומת עיר מבוצרת.'
    },
    scholarlyNotesHe: 'נחמיה ג׳, ח׳: ״וַיַּעַזְבוּ יְרוּשָׁלַם עַד הַחוֹמָה הָרְחָבָה״. כל הנוסחים שומרים על התרגום המילולי המדויק לחומה הרחבה שנחשפה על ידי נחמן אביגד ברובע היהודי.',
    scholarlyNotesEn: 'Archaeologically confirmed by Avigad’s 7m-wide Iron Age wall. All ancient texts translate identically as "the broad wall".'
  },
  {
    id: 'ch3-tower-ovens',
    chapter: 3,
    verseRef: '3:11',
    category: 'tower',
    titleHe: 'מגדל התנורים',
    titleEn: 'Tower of the Ovens (Furnaces)',
    mt: {
      text: 'מִגְדַּל הַתַּנּוּרִים',
      transliteration: 'Migdal ha-Tannurim',
      meaningHe: 'מגדל בצפון-מערב החומה, סמוך לרחוב האופים או תנורי הקדרים.',
      meaningEn: 'Tower on the northwestern perimeter, adjacent to the bakers’ street or ceramic kilns.'
    },
    lxx: {
      greek: 'πύργος τῶν θαννουρίμ / Σενούριμ',
      transliteration: 'pyrgos tōn thannourim',
      meaningHe: 'מגדל תנורים (תעתיק ישיר מהעברית)',
      meaningEn: 'Tower of the Tannurim (direct transliteration).',
      notes: 'ה-LXX תעתק ישירות את המילה העברית ״תנורים״ (θαννουρίμ) במקום לתרגם κλίβανος (תנור).'
    },
    peshitta: {
      syriacScript: 'ܡܓܕܠܐ ܕܬܢܘܪܐ',
      hebrewScript: 'מַגְדְּלָא דְּתַנּוּרֵא',
      transliteration: "Magdla d'Tannure",
      meaningHe: 'מגדל התנורים',
      meaningEn: 'Tower of the ovens/furnaces.',
      notes: 'תנורא בסורית היא אותה מילה שמית שמקורה באכדית tinūru.'
    },
    scholarlyNotesHe: 'השבעים בחר בתעתיק פונטי שמי ישיר ״תנורים״ במקום תרגום ליוונית, עדות לשימור המונח הטופוגרפי המקומי הירושלמי.',
    scholarlyNotesEn: 'LXX opts for phonetic transliteration (Thannourim) rather than Greek translation (klibanoi), proving preservation of the local Jerusalem topographic name.'
  },
  {
    id: 'ch3-valley-gate',
    chapter: 3,
    verseRef: '3:13',
    category: 'gate',
    titleHe: 'שער הגיא',
    titleEn: 'The Valley Gate',
    mt: {
      text: 'שַׁעַר הַגַּיְא',
      transliteration: 'Ša‘ar ha-Gay’',
      meaningHe: 'שער במערב העיר הפונה אל גיא בן הינום או הגיא המרכזי.',
      meaningEn: 'Western gate exiting toward the Central/Tyropoeon Valley or Hinnom Valley.'
    },
    lxx: {
      greek: 'πύλη τῆς φάραγγος / πύλη Γαι',
      transliteration: 'pylē tēs pharangos / pyle Gai',
      meaningHe: 'שער הגיא (פארנגוס = ערוץ / גיא עמוק)',
      meaningEn: 'The ravine gate (pharynx/pharanx = gorge/ravine).',
      notes: 'יוונית φάραγξ מציינת ערוץ גיא עמוק ותלול, תרגום מדויק של ״גיא״.'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܢܚܠܐ',
      hebrewScript: 'תַּרְעָא דְּנַחְלָא',
      transliteration: "Tar'a d'Naḥla",
      meaningHe: 'שער הנחל / הוואדי',
      meaningEn: 'Gate of the stream / valley / wadi.',
      notes: 'נחלא בארמית מציין ערוץ זרימה וגיא.'
    },
    scholarlyNotesHe: 'השער שממנו יצא נחמיה לסיור הלילי המפורסם (נחמיה ב׳, י״ג). ה-LXX מתרגם pharangos (ערוץ עמוק) והפשיטתא "תרעא דנחלא".',
    scholarlyNotesEn: 'Gate of Nehemiah’s night inspection (Neh 2:13). LXX translates pharangos (steep gorge) and Peshitta uses Naḥla (wadi/ravine).'
  },
  {
    id: 'ch3-thousand-cubits',
    chapter: 3,
    verseRef: '3:13',
    category: 'landmark',
    titleHe: 'אלף אמה בחומה',
    titleEn: '1,000 Cubits of Wall',
    mt: {
      text: 'אֶלֶף אַמָּה בַּחוֹמָה',
      transliteration: 'Elef Ammah ba-Ḥomah',
      meaningHe: 'מקטע באורך 1,000 אמות (כ-450–500 מטרים) משער הגיא עד שער האשפות.',
      meaningEn: 'A 1,000 cubit continuous section (~450–500m) from Valley Gate to Dung Gate.'
    },
    lxx: {
      greek: 'χιλίους πήχεις ἐν τῷ τείχει',
      transliteration: 'chilious pēcheis en tō teichei',
      meaningHe: 'אלף אמות בחומה',
      meaningEn: 'One thousand cubits on the wall.',
      notes: 'יוונית πῆχυς היא האמה המקראית (כ-45 ס״מ).'
    },
    peshitta: {
      syriacScript: 'ܐܠܦܐ ܐܡܝܢ ܒܫܘܪܐ',
      hebrewScript: 'אַלְפָא אַמִּין בְּשׁוּרָא',
      transliteration: "Alpa Ammin b'Šura",
      meaningHe: 'אלף אמות בחומה',
      meaningEn: 'A thousand cubits in the wall.',
      notes: 'סורית: ״אמין״ ברבים מקביל ל״אמות״ בעברית.'
    },
    scholarlyNotesHe: 'המקטע הארוך ביותר בבנייה, שנמסר לחנון ויושבי זנוח לאורך המדרון המערבי התלול. זהות מספרית וסמנטית מלאה בכל המקורות.',
    scholarlyNotesEn: 'The longest stretch entrusted to a single cohort (Hanun and Zanoah). Perfect numerical and textual concordance across all witnesses.'
  },
  {
    id: 'ch3-dung-gate',
    chapter: 3,
    verseRef: '3:14',
    category: 'gate',
    titleHe: 'שער האשפות',
    titleEn: 'The Dung Gate',
    mt: {
      text: 'שַׁעַר הָאַשְׁפּוֹת',
      transliteration: 'Ša‘ar ha-Ašpot',
      meaningHe: 'שער בדרום העיר דרכו הוצאה האשפה ופסולת העיר לעבר גיא בן הינום.',
      meaningEn: 'Southern gate through which urban refuse and ash were carried out into the Hinnom Valley.'
    },
    lxx: {
      greek: 'πύλη τῆς κοπρίας',
      transliteration: 'pylē tēs koprias',
      meaningHe: 'שער האשפה והגללים (קופריאה)',
      meaningEn: 'The dung / refuse gate.',
      notes: 'יוונית κοπρία פירושה גללי צאן, אשפה ופסולת אורגנית.'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܩܝܩܠܬܐ',
      hebrewScript: 'תַּרְעָא דְּקִיקַלְתָּא',
      transliteration: "Tar'a d'Qiqalta",
      meaningHe: 'שער ערימות האשפה / גללי האשפות',
      meaningEn: 'Gate of the dunghill / refuse heaps.',
      notes: 'המילה הארמית-סורית ״קיקלתא״ משמעה ערימת אשפה ודומן (השווה מסכת בבא בתרא: ״יושב על קיקלתא״).'
    },
    scholarlyNotesHe: 'השער שתוקן על ידי מלכיה בן רכב שר פלך בית הכרם. הפשיטתא מתרגמת במדויק "תרעא דקיקלתא" (שער ערימות האשפה), והשבעים "שער הגללים והאשפה".',
    scholarlyNotesEn: 'Repaired by Malchijah son of Rechab of Beth-Hakkerem. Syriac Qiqalta accurately mirrors Aramaic "dunghill", matching Greek kopria.'
  },
  {
    id: 'ch3-fountain-gate',
    chapter: 3,
    verseRef: '3:15',
    category: 'gate',
    titleHe: 'שער העין',
    titleEn: 'The Fountain Gate',
    mt: {
      text: 'שַׁעַר הָעַיִן',
      transliteration: 'Ša‘ar ha-‘Ayin',
      meaningHe: 'השער הדרום-מזרחי הסמוך למעיין הגיחון, בריכת השילוח וגן המלך.',
      meaningEn: 'Southeastern gate near the Gihon Spring, Pool of Siloam, and King’s Garden.'
    },
    lxx: {
      greek: 'πύλη τῆς πηγῆς',
      transliteration: 'pylē tēs pēgēs',
      meaningHe: 'שער המעיין (פגה)',
      meaningEn: 'The gate of the spring / fountain.',
      notes: 'יוונית πηγή (מעיין מים נובע).'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܥܝܢܐ',
      hebrewScript: 'תַּרְעָא דְּעֵינָא',
      transliteration: "Tar'a d'Eyna",
      meaningHe: 'שער המעיין',
      meaningEn: 'Gate of the spring/eye.',
      notes: 'עינא בסורית וארמית היא מעיין מים חיים.'
    },
    scholarlyNotesHe: 'השער ששוקם על ידי שלון בן כל חוזה שר פלך המצפה. כל הנוסחים מזהים במדויק את המעיין (גיחון) המזין את השער.',
    scholarlyNotesEn: 'Restored by Shallun son of Col-Hozeh of Mizpah. All witnesses explicitly render "gate of the living spring".'
  },
  {
    id: 'ch3-pool-shelah',
    chapter: 3,
    verseRef: '3:15',
    category: 'landmark',
    titleHe: 'בריכת השלח לגן המלך',
    titleEn: 'Pool of Shelah by King’s Garden',
    mt: {
      text: 'בְּרֵכַת הַשֶּׁלַח לְגַן הַמֶּלֶךְ',
      transliteration: 'Bərekat ha-Šelaḥ lə-Gan ha-Melek',
      meaningHe: 'בריכת השילוח התחתונה בעמק הקדרון שהשקתה את בוסתן המלך.',
      meaningEn: 'Lower Siloam reservoir in Kidron valley irrigating the royal orchards.'
    },
    lxx: {
      greek: 'κολυμβήθρα τῶν κωδίων τῷ κήπῳ τοῦ βασιλέως',
      transliteration: 'kolymbēthra tōn kōdiōn tō kēpō tou basileōs',
      meaningHe: 'בריכת העורות / הגיזות לגן המלך (תרגום מדרשי של "שלח")',
      meaningEn: 'Pool of fleeces for the king’s garden.',
      notes: 'ה-LXX תרגם בטעות את ״שלח״ כמו שלח/עורות וגיזות (κώδιον), בעוד כתבי יד אחרים גורסים Σιλωάμ.'
    },
    peshitta: {
      syriacScript: 'ܒܪܟܬܐ ܕܫܝܠܘܚܐ ܠܓܢܬ ܡܠܟܐ',
      hebrewScript: 'בְּרֶכְתָּא דְּשִׁילֹוחָא לְגַנַּת מַלְכָּא',
      transliteration: "Brekta d'Šiloḥa l'Gannat Malka",
      meaningHe: 'בריכת השילוח לגן המלך',
      meaningEn: 'Pool of Siloam to the king’s garden.',
      notes: 'הפשיטתא משמרת את הצורה המקורית המפורשת: ״שילוחא״.'
    },
    scholarlyNotesHe: 'הבדל טקסטואלי מרתק: השבעים תרגם את "שלח" בטעות כעורות וגיזות (κώδια), בעוד הפשיטתא דייקה ונקטה "ברכתא דשילוחא".',
    scholarlyNotesEn: 'Fascinating variant: LXX misread Shelaḥ as related to skins/fleeces (kōdia), whereas the Peshitta accurately preserves "Pool of Shiloḥa" (Siloam).'
  },
  {
    id: 'ch3-house-heroes',
    chapter: 3,
    verseRef: '3:16',
    category: 'landmark',
    titleHe: 'בית הגיבורים',
    titleEn: 'House of the Mighty Men',
    mt: {
      text: 'בֵּית הַגִּבֹּרִים',
      transliteration: 'Beyt ha-Gibborim',
      meaningHe: 'מחנה או מגורי משמר הלוחמים הנבחרים של בית דוד בעיר דוד.',
      meaningEn: 'Barracks or quarters of the elite royal warrior guard in the City of David.'
    },
    lxx: {
      greek: 'οἶκος τῶν δυνατῶν',
      transliteration: 'oikos tōn dynastōn',
      meaningHe: 'בית החזקים והגיבורים (דונאטוי)',
      meaningEn: 'House of the powerful/mighty warriors.',
      notes: 'יוונית δυνατός (בעל כוח וגבורה קרבית).'
    },
    peshitta: {
      syriacScript: 'ܒܝܬ ܓܒܪܐ',
      hebrewScript: 'בֵּית גַּבָּרֵא',
      transliteration: 'Beyt Gabbare',
      meaningHe: 'בית הגיבורים',
      meaningEn: 'House of the mighty men.',
      notes: 'גברא בארמית שורשית היא מקבילה ישירה לגיבור מקראי.'
    },
    scholarlyNotesHe: 'נחמיה בן עזבוק תיקן עד נגד קברי דוד ועד הבריכה העשויה ועד בית הגיבורים. התאמה מלאה בכל הנוסחים למוסד הצבאי המלכותי של ימי בית ראשון.',
    scholarlyNotesEn: 'Repaired by Nehemiah son of Azbuk opposite David’s Tombs up to the House of Warriors. All witnesses agree on this royal military institution.'
  },
  {
    id: 'ch3-water-gate',
    chapter: 3,
    verseRef: '3:26',
    category: 'gate',
    titleHe: 'שער המים',
    titleEn: 'The Water Gate',
    mt: {
      text: 'שַׁעַר הַמַּיִם לַמִּזְרָח',
      transliteration: 'Ša‘ar ha-Mayim lam-Mizraḥ',
      meaningHe: 'שער בעופל הפונה מזרחה, דרכו הובילו מים ממעיין הגיחון אל המקדש.',
      meaningEn: 'Gate on the Ophel facing east through which water was drawn up from Gihon to the Temple.'
    },
    lxx: {
      greek: 'πύλη τοῦ ὕδατος εἰς ἀνατολάς',
      transliteration: 'pylē tou hydatos eis anatolas',
      meaningHe: 'שער המים למזרח',
      meaningEn: 'Gate of water toward the east.',
      notes: 'תרגום מילולי מושלם: ὕδωρ = מים, ἀνατολή = מזרח.'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܡܝܐ ܠܡܕܢܚܐ',
      hebrewScript: 'תַּרְעָא דְּמַיָּא לְמַדְנְחָא',
      transliteration: "Tar'a d'Mayya l'Madnḥa",
      meaningHe: 'שער המים למזרח',
      meaningEn: 'Gate of the waters to the east.',
      notes: 'מדנחא בארמית וסורית = זריחה, מזרח.'
    },
    scholarlyNotesHe: 'סמוך לעופל ולמגדל היוצא, שם התכנסו מאוחר יותר בפרק ח׳ לקריאת התורה. הנוסחים תמימי דעים.',
    scholarlyNotesEn: 'Adjacent to the Ophel and the Projecting Tower, the site of Ezra’s public Torah reading in Chapter 8. Complete textual harmony.'
  },
  {
    id: 'ch3-horse-gate',
    chapter: 3,
    verseRef: '3:28',
    category: 'gate',
    titleHe: 'שער הסוסים',
    titleEn: 'The Horse Gate',
    mt: {
      text: 'שַׁעַר הַסּוּסִים',
      transliteration: 'Ša‘ar ha-Susim',
      meaningHe: 'שער בחומה המזרחית מעל נחל קדרון שדרכו נכנסו סוסי המלך ומרכבותיו.',
      meaningEn: 'Eastern gate above the Kidron through which royal horses and cavalry entered.'
    },
    lxx: {
      greek: 'πύλη τῶν ἵππων',
      transliteration: 'pylē tōn hippōn',
      meaningHe: 'שער הסוסים (היפון)',
      meaningEn: 'Gate of the horses.',
      notes: 'יוונית ἵππος (סוס).'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܪܟܫܐ',
      hebrewScript: 'תַּרְעָא דְּרַכְשָׁא',
      transliteration: "Tar'a d'Rakša",
      meaningHe: 'שער הסוסים והרכש',
      meaningEn: 'Gate of horses / steeds.',
      notes: '״רכשא״ בסורית וארמית מקביל ל״רֶכֶשׁ״ המקראי (סוסי רכיבה מובחרים, השווה מלכים א ה׳:ח׳).'
    },
    scholarlyNotesHe: 'מעל שער הסוסים החזיקו הכהנים איש לנגד ביתו. הפשיטתא נוקטת את המונח השמי המדויק "רכשא" (סוסי רכיבה).',
    scholarlyNotesEn: 'Repaired by the priests opposite their homes. Peshitta preserves the Semitic cognate "Rakša" (cavalry mounts, biblical rekhesh).'
  },
  {
    id: 'ch3-inspection-gate',
    chapter: 3,
    verseRef: '3:31',
    category: 'gate',
    titleHe: 'שער המפקד',
    titleEn: 'The Inspection (Miphkad) Gate',
    mt: {
      text: 'שַׁעַר הַמִּפְקָד',
      transliteration: 'Ša‘ar ha-Mifqad',
      meaningHe: 'שער בצפון-מזרח החומה בו נערך מפקד צבאי או ביקורת קורבנות ומכס.',
      meaningEn: 'Northeast gate where military muster, census inspection, or customs occurred.'
    },
    lxx: {
      greek: 'πύλη τοῦ Μαφεκάδ / πύλη τῆς ἐπισκέψεως',
      transliteration: 'pylē tou Maphekad / pyle tes episkeptseos',
      meaningHe: 'שער מפכד (תעתיק) / שער הביקורת והפיקוד',
      meaningEn: 'Gate of Maphekad (transliteration) / gate of inspection.',
      notes: 'קודקס ותיקנוס מתעתק פונטית Μαφεκάδ, וקודקסים אחרים מתרגמים ἐπίσκεψις (ביקורת/פקידה).'
    },
    peshitta: {
      syriacScript: 'ܬܪܥܐ ܕܦܩܘܕܐ',
      hebrewScript: 'תַּרְעָא דִּפְקוּדָא',
      transliteration: "Tar'a d'Pquda",
      meaningHe: 'שער הפקודה / השליט והמפקח',
      meaningEn: 'Gate of the order / commander / inspection.',
      notes: 'פקודא בארמית הוא מפקח ומצווה.'
    },
    scholarlyNotesHe: 'השבעים מתעתק בחלק מעדיו את השם העברי כמות שהוא "Μαφεκάδ" ובחלקם מתרגם כביקורת, ואילו הפשיטתא מתרגמת תרעא דפקודא (שער הפיקוח והציווי).',
    scholarlyNotesEn: 'LXX manuscripts vary between transliteration (Maphekad) and semantic translation (episkepsis = inspection). Peshitta renders "Gate of the Commander/Order".'
  },
  {
    id: 'ch3-corner-upper-room',
    chapter: 3,
    verseRef: '3:31–32',
    category: 'landmark',
    titleHe: 'עליית הפינה',
    titleEn: 'Upper Room of the Corner',
    mt: {
      text: 'עֲלִיַּת הַפִּנָּה',
      transliteration: '‘Aliyyat ha-Pinah',
      meaningHe: 'חדר מבוצר מוגבה בפינה הצפון-מזרחית של החומה, המקשר לשער הצאן.',
      meaningEn: 'Elevated chamber at the northeastern wall angle closing the circuit to the Sheep Gate.'
    },
    lxx: {
      greek: 'ὑπερῷον τῆς καμπῆς',
      transliteration: 'hyperōon tēs kampēs',
      meaningHe: 'החדר העליון של העיקול / הפינה',
      meaningEn: 'The upper room of the bend / corner.',
      notes: 'יוונית ὑπερῷον מציינת חדר גג עליון (עליה).'
    },
    peshitta: {
      syriacScript: 'ܥܠܝܬܐ ܕܙܘܝܬܐ',
      hebrewScript: 'עִלִּיתָא דְּזָוִיתָא',
      transliteration: "'Ellita d'Zawita",
      meaningHe: 'עליית הזווית / הפינה',
      meaningEn: 'The upper room of the angle / corner.',
      notes: 'סורית ״זויתא״ = פינה, זווית (השווה ״אבן זווית״).'
    },
    scholarlyNotesHe: 'סגירת טבעת החומה כולה: בין עליית הפינה לשער הצאן. הפשיטתא תרגמה במדויק "עליתא דזויתא", וה-LXX תרגם hyperoon tes kampes (עליית העיקול).',
    scholarlyNotesEn: 'Climax of the 15 wall stations. Peshitta translates "upper chamber of the angle" and LXX uses hyperōon (upper room) of the bend.'
  },

  // ==========================================
  // CHAPTER 4: WEAPONS, SECURITY & OPPONENTS
  // ==========================================
  {
    id: 'ch4-sanballat',
    chapter: 4,
    verseRef: '4:1 [MT 3:33]',
    category: 'adversary',
    titleHe: 'סנבלט החורני פחת שומרון',
    titleEn: 'Sanballat the Horonite, Governor of Samaria',
    mt: {
      text: 'סַנְבַלַּט הַחֹרֹנִי',
      transliteration: 'Sanballaṭ ha-Ḥoroni',
      meaningHe: 'מושל פחוות שומרון מטעם האימפריה הפרסית, צורר הבונים.',
      meaningEn: 'Governor of Persian Samaria (Sin-uballit in cuneiform), chief opponent of the wall.'
    },
    lxx: {
      greek: 'Σαναβαλλὰτ ὁ Ἀρωνί',
      transliteration: 'Sanaballat ho Arōni',
      meaningHe: 'סנבלט הארוני',
      meaningEn: 'Sanaballat the Horonite.',
      notes: 'ה-LXX משמיט את החי״ת הפונטית ומתעתק Arōni.'
    },
    peshitta: {
      syriacScript: 'ܣܢܒܠܛ ܚܘܪܢܝܐ',
      hebrewScript: 'סַנְבַלַּט חוֹרָנָיָא',
      transliteration: 'Sanballaṭ Ḥoranaya',
      meaningHe: 'סנבלט החורני',
      meaningEn: 'Sanballat the Horonite.',
      notes: 'שימור שמי מדויק עם סיומת הייחוס הארמית ״-יא״.'
    },
    scholarlyNotesHe: 'שמו של סנבלט מוכר גם מפפירוסי יב (אלפנטינה) בפרסית ובארמית: סנאבלט פחת שומרון. העדות ההיסטורית הפרסית תואמת לחלוטין את שלושת הנוסחים.',
    scholarlyNotesEn: 'Name confirmed by the Elephantine Aramaic papyri (Sin-uballit, governor of Samaria). All three texts reflect this authentic Persian provincial title.'
  },
  {
    id: 'ch4-tobiah',
    chapter: 4,
    verseRef: '4:3 [MT 3:35]',
    category: 'adversary',
    titleHe: 'טוביה העבד העמוני',
    titleEn: 'Tobiah the Ammonite Official',
    mt: {
      text: 'טוֹבִיָּה הָעֶבֶד הָעַמּוֹנִי',
      transliteration: 'Ṭoviyyah ha-‘Eved ha-‘Ammoni',
      meaningHe: 'מושל או פקיד פרסי בכיר בעבר הירדן (״עבד״ = עבד המלך, תואר פקידות בכיר).',
      meaningEn: 'High-ranking Persian provincial officer in Transjordan ("servant" = royal courtier).'
    },
    lxx: {
      greek: 'Τωβίας ὁ δοῦλος ὁ Ἀμμανίτης',
      transliteration: 'Tōbias ho doulos ho Ammanitēs',
      meaningHe: 'טוביאס העבד העמוני',
      meaningEn: 'Tobias the servant/official the Ammonite.',
      notes: 'יוונית δοῦλος משמשת כתרגום ל״עבד״.'
    },
    peshitta: {
      syriacScript: 'ܛܘܒܝܐ ܥܒܕܐ ܥܡܘܢܝܐ',
      hebrewScript: 'טוֹבִיָּה עַבְדָּא עַמּוֹנָיָא',
      transliteration: "Ṭoviya 'Avda 'Ammonaya",
      meaningHe: 'טוביה העבד העמוני',
      meaningEn: 'Tobiah the Ammonite servant/official.',
      notes: 'עבדא בארמית וסורית = פקיד המלכות.'
    },
    scholarlyNotesHe: 'הכינוי "עבד" אינו עבד פשוט אלא "עבד המלך הפרסי" - תואר רשמי של שליט אוסטראקין בעבר הירדן, המוכר גם מכתובות עראק אל-אמיר של בית טוביה.',
    scholarlyNotesEn: 'The title "servant" reflects Persian court terminology (ebed ha-melek / royal minister in Ammon), later attested at Araq el-Amir.'
  },
  {
    id: 'ch4-weapons-triad',
    chapter: 4,
    verseRef: '4:13 [MT 4:7]',
    category: 'security',
    titleHe: 'שלישיית כלי הנשק: חרבות, רמחים וקשתות',
    titleEn: 'Weapons Triad: Swords, Spears & Bows',
    mt: {
      text: 'חַרְבֹתֵיהֶם רָמְחֵיהֶם וְקַשְּׁתֹתֵיהֶם',
      transliteration: 'Ḥarvoteihem Romḥeihem və-Qaššətoteihem',
      meaningHe: 'מערך ההגנה החמוש של המשפחות ליד בתיהן.',
      meaningEn: 'The armed household defense posts stationed by family.'
    },
    lxx: {
      greek: 'ῥομφαίας αὐτῶν, σειρομάστας αὐτῶν καὶ τόξα αὐτῶν',
      transliteration: 'rhomphaias autōn, seiromastas autōn kai toxa autōn',
      meaningHe: 'חרבותיהם, רמחיהם (סירומסטס) וקשתותיהם',
      meaningEn: 'Their broadswords, barbed javelins, and bows.',
      notes: 'σειρομάστης הוא כינוי יווני צבאי מיוחד לחנית/רומח בעל ראש מושחז.'
    },
    peshitta: {
      syriacScript: 'ܣܝܦܝܗܘܢ ܘܢܝܙܟܝܗܘܢ ܘܩܫܬܬܗܘܢ',
      hebrewScript: 'סַיְפֵיהוֹן וְנֵיזְכֵיהוֹן וְקֶשְׁתָּתְהוֹן',
      transliteration: 'Sayfayhon v-Neyzkayhon v-Qeštathon',
      meaningHe: 'חרבותיהם (סייפיהון), רמחיהם (ניזכיהון) וקשתותיהם',
      meaningEn: 'Their swords (sayfe), their spears/javelins (neyzke), and their bows.',
      notes: '״ניזכא״ היא מילה ארמית/פרסית קלאסית לחנית קרב ורומח (נַיְזָךְ).'
    },
    scholarlyNotesHe: 'הפשיטתא משתמשת במונח "ניזכא" (nayzak) - מילת השאלה פרסית מובהקת לרומח קרב, עדות לאותנטיות התקופה הפרסית. ה-LXX משתמש ברומפאיה וסירומסטס.',
    scholarlyNotesEn: 'Peshitta employs the Persian loanword "nayzak" (spear/javelin), authentic to Achaemenid military parlance, while LXX selects technical Hellenistic terms.'
  },
  {
    id: 'ch4-builder-weapon',
    chapter: 4,
    verseRef: '4:17 [MT 4:11]',
    category: 'security',
    titleHe: 'בונה ביד אחת ומחזיק השלח בשנייה',
    titleEn: 'Working with One Hand, Holding Weapon in Other',
    mt: {
      text: 'בְּיָדוֹ הָאַחַת עֹשֶׂה בַמְּלָאכָה וְאַחַת מַחֲזֶקֶת הַשָּׁלַח',
      transliteration: 'bə-Yado ha-Aḥat ‘Ośeh vam-Məlakhah v-Aḥat maḥazeqet ha-Šalaḥ',
      meaningHe: 'התיאור המונומנטלי של בוני החומה הנכונים לקרב בכל רגע.',
      meaningEn: 'The iconic posture of wall builders working while holding weapons.'
    },
    lxx: {
      greek: 'ἐν μιᾷ χειρὶ ἐποίει ἐν τῷ ἔργῳ καὶ τῇ μιᾷ ἐκράτει τὸ βέλος',
      transliteration: 'en mia cheiri epoiei en tō ergō kai tē mia ekratei to belos',
      meaningHe: 'ביד אחת עשה במלאכה ובאחת החזיק את החץ/הנשק (בלוס)',
      meaningEn: 'With one hand labored on the work and with the other held a weapon/dart.',
      notes: 'יוונית βέλος מציינת כלי נשק מוטל, חנית או חץ.'
    },
    peshitta: {
      syriacScript: 'ܒܝܕܗ ܚܕܐ ܥܒܕ ܒܥܒܝܕܬܐ ܘܒܚܕܐ ܐܚܕ ܙܝܢܐ',
      hebrewScript: 'בִּידֵיהּ חֲדָא עָבֵד בַּעֲבִידְתָּא וּבַחֲדָא אָחֵד זֵינָא',
      transliteration: "b-Yideh ḥda 'aved b-'avidta u-b-ḥda aḥed zayna",
      meaningHe: 'בידו האחת עובד בעבודה ובאחת אוחז כלי זין/נשק',
      meaningEn: 'With one hand did the work and with one grasped arms (zayna).',
      notes: 'המילה ״זינא״ בארמית/סורית היא מקור המילה העברית ״כלי זין״ / נשק.'
    },
    scholarlyNotesHe: 'המילה המקראית "שלח" (חרב או חנית שלוחה) מתורגמת בפשיטתא "זינא" (כלי נשק), וב-LXX כ-belos (כלי הטלה/נשק).',
    scholarlyNotesEn: 'Biblical "shelah" (thrusting blade/missile) is rendered "zayna" (arms/weaponry) in Syriac and "belos" (missile/weapon) in Greek.'
  },
  {
    id: 'ch4-shofar-trumpeter',
    chapter: 4,
    verseRef: '4:18 [MT 4:12]',
    category: 'security',
    titleHe: 'התוקע בשופר אצלי',
    titleEn: 'The Horn Blower beside Nehemiah',
    mt: {
      text: 'וְהַתּוֹקֵעַ בַּשּׁוֹפָר אֶצְלִי',
      transliteration: 'və-hat-Toqe‘a baš-Šofar Etzli',
      meaningHe: 'אות האזעקה המרכזי של נחמיה להקהלת העם במקרה של פשיטה פתאומית.',
      meaningEn: 'Central emergency acoustic alarm to gather defenders wherever breached.'
    },
    lxx: {
      greek: 'καὶ ὁ σαλπίζων τῇ κερατίνῃ παρ’ ἐμοί',
      transliteration: 'kai ho salpizōn tē keratine par’ emoi',
      meaningHe: 'והתוקע בחצוצרת הקרן (קרטינה = שופר קרן) לצידי',
      meaningEn: 'And he who sounded the horn (keratine) was beside me.',
      notes: 'κερατίνη = קרן שופר (מ-κέρας, קרן איל).'
    },
    peshitta: {
      syriacScript: 'ܘܕܢܦܚ ܒܫܝܦܘܪܐ ܨܝܕܝ',
      hebrewScript: 'וְדִנְפַח בְּשִׁיפּוּרָא צֵידַי',
      transliteration: "v-d'Nafaḥ b-Šipura Tzayday",
      meaningHe: 'ומי שנפח (תקע) בשופר לצידי',
      meaningEn: 'And he who blew the horn (shipura) beside me.',
      notes: 'נפח בשיפורא = התקיעה בשופר הארמי.'
    },
    scholarlyNotesHe: 'השבעים משתמש במונח המדויק keratine (קרן איל) להבדיל מחצוצרת מתכת ישרה (salpinx). הפשיטתא משמרת את המילה השמית המקורית "שיפורא".',
    scholarlyNotesEn: 'LXX accurately specifies "keratine" (ram’s horn / shofar) rather than bronze trumpet (salpinx). Peshitta retains Semitic "shipura".'
  },

  // ==========================================
  // CHAPTER 7: CITADEL, SECURITY PROTOCOLS & CENSUS
  // ==========================================
  {
    id: 'ch7-birah-citadel',
    chapter: 7,
    verseRef: '7:2',
    category: 'landmark',
    titleHe: 'מצודת הבירה ושר הבירה',
    titleEn: 'The Birah Citadel & Citadel Commander',
    mt: {
      text: 'וַחֲנַנְיָה שַׂר הַבִּירָה',
      transliteration: 'va-Ḥananyah Śar ha-Birah',
      meaningHe: 'חנניה מפקד מצודת הבירה הצפונית המגנה על הר הבית והעיר.',
      meaningEn: 'Hananiah, commander of the royal Persian Citadel fortress overlooking the Temple Mount.'
    },
    lxx: {
      greek: 'καὶ Ἁνανίας ἄρχων τῆς Βιρά',
      transliteration: 'kai Hananias archōn tēs Bira',
      meaningHe: 'וחנניה מושל הבירה (תעתיק ישיר של בירה!)',
      meaningEn: 'And Hananias the ruler of the Bira.',
      notes: 'ה-LXX תעתק ישירות את המונח הארמי-פרסי ״בירה״ (Βιρά) במקום להשתמש במילה יוונית רגילה למבצר (פרואיריון).'
    },
    peshitta: {
      syriacScript: 'ܘܚܢܢܝܐ ܪܒ ܒܝܪܬܐ',
      hebrewScript: 'וַחֲנַנְיָה רַב בִּירָאתָא',
      transliteration: "va-Ḥnanya Rav Birata",
      meaningHe: 'וחנניה שר ומפקד המצודה/הארמון',
      meaningEn: 'And Hananiah Chief of the Fortress/Citadel.',
      notes: '״בירתא״ בסורית וארמית מקורה ב-birtu האכדית והפרסית (מצודה שלטונית).'
    },
    scholarlyNotesHe: 'המונח "הבירה" (Akkadian birtu, Old Persian barā) הוא מונח מובהק של התקופה הפרסית למצודה השלטונית המרכזית. השבעים אף תעתק אותו כמות שהוא (Βιρά)! אין שום קשר לתקופות מאוחרות.',
    scholarlyNotesEn: 'The term "Birah" is an authentic Persian-era administrative loanword (birtu). LXX transliterates it directly as "Bira", and Peshitta uses "Birata" (fortress).'
  },
  {
    id: 'ch7-faithful-man',
    chapter: 7,
    verseRef: '7:2',
    category: 'protocol',
    titleHe: 'כי הוא כאיש אמת וירא את האלהים מרבים',
    titleEn: 'A Faithful Man who Feared God More than Many',
    mt: {
      text: 'כִּי הוּא כְּאִישׁ אֱמֶת וְיָרֵא אֶת הָאֱלֹהִים מֵרַבִּים',
      transliteration: 'ki Hu k-’Iš Emet v-Yare et ha-Elohim me-Rabbim',
      meaningHe: 'הנימוק המוסרי והדתי של נחמיה להפקדת הביטחון בידי חנניה.',
      meaningEn: 'Nehemiah’s theological rationale for appointing Hananiah over defense.'
    },
    lxx: {
      greek: 'ὅτι αὐτὸς ὡς ἀνὴρ ἀληθὴς καὶ φοβούμενος τὸν θεὸν παρὰ πολλούς',
      transliteration: 'hoti autos hōs anēr alēthēs kai phoboumenos ton theon para pollous',
      meaningHe: 'כי הוא איש אמיתי וירא את האלוהים יותר מרבים',
      meaningEn: 'Because he was a true man and feared God above many.',
      notes: 'יוונית ἀληθής (נאמן, איש אמת).'
    },
    peshitta: {
      syriacScript: 'ܡܛܠ ܕܗܘ ܓܒܪܐ ܗܘܐ ܫܪܝܪܐ ܘܕܚܠ ܗܘܐ ܡܢ ܐܠܗܐ ܝܬܝܪ ܡܢ ܣܓܝܐܐ',
      hebrewScript: 'מֶטֻּל דְּהוּ גַּבְרָא הֲוָא שַׁרִּירָא וְדָחֵל הֲוָא מִן אֱלָהָא יַתִּיר מִן סַגִּיאֵא',
      transliteration: "Meṭṭol d-hu gavra hwa šarrira v-daḥel hwa min Alaha yattir min saggi'e",
      meaningHe: 'משום שהוא היה איש ישר/נאמן וירא היה מאלוהים יותר מרבים',
      meaningEn: 'For he was a steadfast/true man, fearing God more than many.',
      notes: 'שרירא בסורית = איש אמת יציב ומהימן.'
    },
    scholarlyNotesHe: 'שבחו הנדיר של חנניה שר הבירה. כל שלושת הטקסטים מציגים התאמה מילולית ורעיונית מופתית לערכי נאמנות ויראת שמיים.',
    scholarlyNotesEn: 'High ethical tribute to Hananiah. All versions demonstrate verbatim theological fidelity: "true man" and "feared God above the multitude".'
  },
  {
    id: 'ch7-gate-noon-protocol',
    chapter: 7,
    verseRef: '7:3',
    category: 'protocol',
    titleHe: 'לא יפתחו שערי ירושלם עד חום השמש',
    titleEn: 'Gates Not Opened Until the Sun is Hot',
    mt: {
      text: 'לֹא יִפָּתְחוּ שַׁעֲרֵי יְרוּשָׁלַם עַד חֹם הַשֶּׁמֶשׁ וְעַד הֵם עֹמְדִים יָגִיפוּ הַדְּלָתוֹת וֶאֱחֹזוּ',
      transliteration: 'Lo yippatḥu Ša‘arei Yərušalam ‘ad Ḥom haš-Šemeš',
      meaningHe: 'פקודת ביטחון קפדנית: פתיחה מאוחרת רק באור יום מלא, ונעילה בידי השומרים עצמם.',
      meaningEn: 'Strict defensive curfew: gates open only in full midday heat, locked while sentinels stand watch.'
    },
    lxx: {
      greek: 'μὴ ἀνοιγήτωσαν αἱ πύλαι Ἱερουσαλὴμ ἕως ἅμα τῷ ἡλίῳ ... συγκλειέτωσαν τὰς θύρας καὶ σφηνούτωσαν',
      transliteration: 'mē anoigētōsan hai pylai Ierousalēm heōs hama tō hēliō',
      meaningHe: 'שלא ייפתחו שערי ירושלים עד שהשמש תזרח בחום... יסגרו את הדלתות וינעלו בבריח',
      meaningEn: 'Let not the gates be opened until the sun is hot ... let them shut the doors and bar them.',
      notes: 'σφηνούτωσαν = לתקוע יתד ובריח נעילה כבד.'
    },
    peshitta: {
      syriacScript: 'ܠܐ ܢܬܦܬܚܘܢ ܬܪܥܝ ܕܐܘܪܫܠܡ ܥܕ ܕܢܚܡ ܫܡܫܐ ܘܥܕ ܕܩܝܡܝܢ ܢܐܚܕܘܢ ܬܪܥܐ ܘܢܣܟܪܘܢ',
      hebrewScript: 'לָא נֶתְפַּתְּחוּן תַּרְעֵי דְּאוּרִשְׁלֶם עַד דְּנֵחַם שִׁמְשָׁא וְעַד דְּקָיְמִין נַאֲחֲדוּן תַּרְעָא וְנִסְכְּרוּן',
      transliteration: "La netpatḥun tar'ey d-Urišlem 'ad d-neḥam šimša...",
      meaningHe: 'לא ייפתחו שערי ירושלים עד שיתחמם השמש, ובעוד שהם עומדים יאחזו הדלתות ויסגרום',
      meaningEn: 'Gates shall not open until the sun grows warm, and while standing they shall hold and bar the doors.',
      notes: '״נסכרון״ בארמית/סורית = לנעול בסוגר ובריח.'
    },
    scholarlyNotesHe: 'הנוהל הצבאי המחמיר למניעת מתקפת פתע של סנבלט וטוביה עם שחר. ה-LXX מדגיש σφηνούτωσαν (נעילה בטריז/בריח), והפשיטתא "יסכרון" (לסכור ולנעול).',
    scholarlyNotesEn: 'Military rule preventing dawn infiltrations by Sanballat. LXX specifies wedging/barring (sphēnoutōsan), Peshitta uses "niskrun" (bolt and shut).'
  },
  {
    id: 'ch7-wide-city-few-people',
    chapter: 7,
    verseRef: '7:4',
    category: 'protocol',
    titleHe: 'והעיר רחבת ידים וגדולה והעם מעט בתוכה',
    titleEn: 'The City Wide and Large, People Few Inside',
    mt: {
      text: 'וְהָעִיר רַחֲבַת יָדַיִם וּגְדוֹלָה וְהָעָם מְעַט בְּתוֹכָהּ וְאֵין בָּתִּים בְּנוּיִם',
      transliteration: 'və-ha-‘Ir raḥavat yadayim u-gədolah, və-ha-‘Am me‘aṭ b-tokhah',
      meaningHe: 'הבעיה הדמוגרפית-אורבנית של בירת יהודה: שטח מבוצר רחב אך מעט תושבים.',
      meaningEn: 'The demographic-urban paradox: broad fortified perimeter but sparse population.'
    },
    lxx: {
      greek: 'καὶ ἡ πόλις πλατεῖα καὶ μεγάλη καὶ ὁ λαὸς ὀλίγος ἐν αὐτῇ καὶ οὐκ ἦσαν οἰκίαι ᾠκοδομημέναι',
      transliteration: 'kai hē polis plateia kai megalē kai ho laos oligos en autē',
      meaningHe: 'והעיר רחבה וגדולה והעם מועט בתוכה ולא היו בתים בנויים',
      meaningEn: 'And the city was wide and large and the people few in it and houses were not built.',
      notes: 'תרגום קלאסי יפהפה: πλατεῖα (רחבה) מקביל ל״רחבת ידים״.'
    },
    peshitta: {
      syriacScript: 'ܘܡܕܝܢܬܐ ܦܬܝܐ ܘܪܒܐ ܘܥܡܐ ܙܥܘܪ ܗܘܐ ܒܓܘܗ ܘܒܬܐ ܠܐ ܒܢܝܢ ܗܘܘ',
      hebrewScript: 'וּמְדִינְתָּא פְּתָיָא וְרַבָּא וְעַמָּא זְעוּר הֲוָא בְּגַוָּהּ וּבָתֵּא לָא בְנֵין הֲווֹ',
      transliteration: "u-Mavinta ptaya v-rabba v-'amma z'or hwa b-gawwah...",
      meaningHe: 'והמדינה/העיר רחבה וגדולה והעם זעיר (מועט) בתוכה ובתים לא בנויים היו',
      meaningEn: 'And the city was broad and large and the people few inside it and houses were not built.',
      notes: '״מדינתא״ בארמית מקראית וסורית מציינת עיר ראשית או מחוז שלטוני (השווה ״יהוד מדינתא״).'
    },
    scholarlyNotesHe: 'הפשיטתא נוקטת במילה "מדינתא" - מונח מנהלי שמי-פרסי לעיר בירה מחוזית (כמו "יהוד מדינתא"). הרקע המדויק ליוזמת הגרלת האחד מכל עשרה בפרק י״א.',
    scholarlyNotesEn: 'Peshitta uses "Medinta" reflecting Achaemenid provincial terminology (Yehud Medinata). Sets the stage for the 1-in-10 resettlement lottery in Neh 11.'
  },
  {
    id: 'ch7-tirshatha-title',
    chapter: 7,
    verseRef: '7:65, 7:70',
    category: 'census',
    titleHe: 'תואר התרשתא (נחמיה)',
    titleEn: 'The Title "Tirshatha" (Governor Nehemiah)',
    mt: {
      text: 'וַיֹּאמֶר הַתִּרְשָׁתָא לָהֶם',
      transliteration: 'vay-Yomer hat-Tiršatha lahem',
      meaningHe: 'נחמיה המושל (תרשתא = תואר מושל פרסי רשמי, מפרסית עתיקה tarsata).',
      meaningEn: 'Governor Nehemiah ("Tirshatha" = Old Persian title for provincial governor/feared authority).'
    },
    lxx: {
      greek: 'καὶ εἶπεν Ἀθερσαθὰ αὐτοῖς',
      transliteration: 'kai eipen Athersatha autois',
      meaningHe: 'ויאמר אתרשתא להם',
      meaningEn: 'And the Athersatha said to them.',
      notes: 'ה-LXX תעתק ישירות את התואר הפרסי המקורי: Ἀθερσαθά (אתרשתא) בלי לשנותו.'
    },
    peshitta: {
      syriacScript: 'ܘܐܡܪ ܬܪܫܬܐ ܠܗܘܢ',
      hebrewScript: 'וֶאֱמַר תַּרְשְׁתָא לְהוֹן',
      transliteration: "w-emar Taršta l-hon",
      meaningHe: 'ויאמר התרשתא להם',
      meaningEn: 'And the Tirshatha said to them.',
      notes: 'הפשיטתא משמרת במדויק את המונח הפרסי ״תרשתא״.'
    },
    scholarlyNotesHe: 'הוכחה ניצחת לתקופה הפרסית: התואר "תרשתא" (Old Persian: tarsata / הירא / המכובד) מופיע רק בספרי עזרא ונחמיה. השבעים והפשיטתא שניהם שימרו את התואר הפרסי המקורי בתעתיק ישיר.',
    scholarlyNotesEn: 'Crucial Persian-period marker: Old Persian "tarsata" (revered governor). Both Septuagint (Athersatha) and Peshitta (Tarshta) transcribe this authentic Persian title verbatim.'
  },
  {
    id: 'ch7-urim-thummim',
    chapter: 7,
    verseRef: '7:65',
    category: 'census',
    titleHe: 'הכרעת האורים והתומים',
    titleEn: 'The Urim and Thummim Decree',
    mt: {
      text: 'עַד עֲמֹד הַכֹּהֵן לְאוּרִים וְתֻמִּים',
      transliteration: '‘ad ‘Amod ha-Kohen lə-Urim və-Tummim',
      meaningHe: 'איסור אכילת קודש הקדשים לכהנים חסרי היחש עד לקבלת מענה שמימי באורים ותומים.',
      meaningEn: 'Exclusion of unverified priests from sacred meals until oracular confirmation by Urim & Thummim.'
    },
    lxx: {
      greek: 'ἕως ἀναστῇ ὁ ἱερεὺς φωτίζων καὶ τελειώσεων',
      transliteration: 'heōs anastē ho hiereus phōtizōn kai teleiōseōn',
      meaningHe: 'עד אשר יקום הכהן המאיר (אורים) והמשלים (תומים)',
      meaningEn: 'Until there should arise a priest illuminating (Urim) and with perfections (Thummim).',
      notes: 'ה-LXX מפרש אטימולוגית: אורים = אור/הארה (phōtizōn), תומים = שלמות ותום (teleiōsis).'
    },
    peshitta: {
      syriacScript: 'ܥܕܡܐ ܕܢܩܘܡ ܟܗܢܐ ܕܢܝܪ ܘܫܪܝܪ',
      hebrewScript: 'עֲדַמָּא דִּנְקוּם כָּהֲנָא דְּנִיר וְשַׁרִּיר',
      transliteration: "‘Adamma d-nqum Kahna d-nayyer w-šarrir",
      meaningHe: 'עד שיקום כהן המאיר (דניר) והאמיתי/הנאמן (שריר)',
      meaningEn: 'Until a priest arises who is illuminating (nayyer) and steadfast/true (sharrir).',
      notes: 'תרגום סמנטי ארמי: ״נהיר ושריר״ מקביל לאור ותום.'
    },
    scholarlyNotesHe: 'השבעים והפשיטתא שניהם תרגמו את צמד המילים המסתורי "אורים ותומים" באופן אטימולוגי: מאיר (פוטוזון / דניר) ומושלם/אמיתי (טליאוסיס / שריר).',
    scholarlyNotesEn: 'Both Greek and Syriac render Urim & Thummim conceptually: "illuminating" (light) and "perfection/steadfast truth".'
  },
  {
    id: 'ch7-gold-drachmas',
    chapter: 7,
    verseRef: '7:70–72',
    category: 'treasury',
    titleHe: 'דרכמוני זהב (דריקים פרסיים)',
    titleEn: 'Gold Drachmas (Persian Darics)',
    mt: {
      text: 'דַּרְכְּמוֹנִים זָהָב',
      transliteration: 'Darkəmonim Zahav',
      meaningHe: 'מטבעות זהב פרסיות רשמיות במשקל כ-8.4 גרם עם דמות המלך הפרסי (דריקים).',
      meaningEn: 'Persian imperial gold coinage weighing ~8.4g depicting the royal archer (darics).'
    },
    lxx: {
      greek: 'χρυσοῦς δραχμῶν / χρυσοῦς δαρεικούς',
      transliteration: 'chrysous drachmōn / chrysous dareikous',
      meaningHe: 'דראכמות / דריקים מזהב',
      meaningEn: 'Gold drachmas / gold darics.',
      notes: 'חלק מכתבי היד של תרגום השבעים נוקטים במפורש δαρεικούς (דריקים פרסיים!).'
    },
    peshitta: {
      syriacScript: 'ܕܪܟܡܘܢܐ ܕܕܗܒܐ',
      hebrewScript: 'דַּרְכְּמוֹנֵא דְּדַהְבָא',
      transliteration: "Darkəmone d-Dahva",
      meaningHe: 'דרכמונים של זהב',
      meaningEn: 'Gold drachmas / darics of gold.',
      notes: 'שימור המטבע הפרסי השמי ״דרכמונא״.'
    },
    scholarlyNotesHe: 'מטבע הדריק/דרכמון (Old Persian: dari-) הוטבע על ידי דריווש הראשון וארתחשסתא הראשון. ה-LXX בקודקסים קדומים אף משתמש במילה המפורשת "Dareikous", עדות חותכת לעולם המטבעות של המאה ה-5 לפנה״ס.',
    scholarlyNotesEn: 'The daric coin was minted by Darius I and Artaxerxes I. Early LXX witnesses explicitly use the term "Dareikous" (Persian darics), authenticating the 5th-century BCE context.'
  },
  {
    id: 'ch7-assembly-total',
    chapter: 7,
    verseRef: '7:66',
    category: 'census',
    titleHe: 'כל הקהל כאחד: ארבע ריבוא אלפיים שלוש מאות שישים',
    titleEn: 'Whole Assembly Count: 42,360',
    mt: {
      text: 'כָּל הַקָּהָל כְּאֶחָד אַרְבַּע רִבּוֹא אַלְפַּיִם שְׁלֹשׁ מֵאוֹת שִׁשִּׁים',
      transliteration: 'Kol ha-Qahal k-Eḥad arba‘ ribbo alapayim šəloš me’ot šišiym',
      meaningHe: 'סך כל קהל שבי ציון העולים: 42,360 נפש.',
      meaningEn: 'Grand total of the returnee congregation: 42,360 persons.'
    },
    lxx: {
      greek: 'πᾶσα δὲ ἡ ἐκκλησία ὡσεὶ τέσσαρες μυριάδες δισχίλιοι τριακόσιοι ἑξήκοντα',
      transliteration: 'pasa de hē ekklēsia hōsei tessares myriades dischilioi triakosioi hexēkonta',
      meaningHe: 'וכל הקהילה (אקלסיה) כארבע רבבות, אלפיים, שלוש מאות ושישים',
      meaningEn: 'And all the assembly about four myriads, two thousand, three hundred and sixty (42,360).',
      notes: 'זהות מספרית מושלמת (42,360).'
    },
    peshitta: {
      syriacScript: 'ܟܠܗ ܟܢܘܫܬܐ ܐܟܚܕܐ ܐܪܒܥ ܪܒܘܢ ܘܬܪܝܢ ܐܠܦܝܢ ܘܬܠܬ ܡܐܐ ܘܫܬܝܢ',
      hebrewScript: 'כֻּלַּהּ כְּנוּשְׁתָּא אַכְחֲדָא אַרְבַּע רִבְוָן וּתְרֵין אַלְפִין וּתְלָת מְאָה וְשִׁתִּין',
      transliteration: "Kullah knušta akḥda arba' ribvan u-treyn alfin u-tlat m'a u-šittin",
      meaningHe: 'כל העדה כאחד ארבע רבבות ושני אלפים ושלוש מאות ושישים (42,360)',
      meaningEn: 'The whole congregation together four myriads and two thousand and three hundred and sixty.',
      notes: 'כנושתא = קהילה / עדה (אסיפה).'
    },
    scholarlyNotesHe: 'סכום הקהל זהה באופן מושלם בכל שלושת הנוסחים (42,360). הפשיטתא מתרגמת "כנושתא אכחדא" (כל הכנסת/העדה כאחד).',
    scholarlyNotesEn: 'Total congregation count is mathematically identical across MT, LXX, and Peshitta: 42,360 souls.'
  }
];
