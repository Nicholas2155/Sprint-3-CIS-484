// Tour-specific translations - import and merge with main translations
export const tourTranslations: Record<string, Record<string, string>> = {
  // Tour Categories
  'Cultural & Community Tours': {
    'ar': 'جولات ثقافية ومجتمعية', 'it': 'Tour Culturali e Comunitari', 'fr': 'Tours Culturels et Communautaires', 'es': 'Tours Culturales y Comunitarios',
    'zh-CN': '文化和社区旅游', 'ja': '文化・コミュニティツアー', 'el': 'Πολιτιστικές & Κοινοτικές Περιηγήσεις', 'he': 'טיולי תרבות וקהילה', 'ru': 'Культурные и общественные туры'
  },
  'Birding Safaris': {
    'ar': 'رحلات مراقبة الطيور', 'it': 'Safari Ornitologici', 'fr': 'Safaris Ornithologiques', 'es': 'Safaris di Observación de Aves',
    'zh-CN': '观鸟野生动物园', 'ja': 'バードウォッチングサファリ', 'el': 'Σαφάρι Πουλιών', 'he': 'ספארי צפרות', 'ru': 'Сафари для наблюдения за птицами'
  },
  'Great Migration Safaris': {
    'ar': 'رحلات الهجرة الكبرى', 'it': 'Safari della Grande Migrazione', 'fr': 'Safaris di la Grande Migration', 'es': 'Safaris di la Gran Migración',
    'zh-CN': '大迁徙野生动物园', 'ja': '大移動サファリ', 'el': 'Σαφάρι της Μεγάλης Μετανάστευσης', 'he': 'ספארי ההגירה הגדולה', 'ru': 'Сафари Великой миграции'
  },
  'Mountain Trekking & Climbing': {
    'ar': 'تسلق الجبال والمشي', 'it': 'Trekking e Scalata in Montagna', 'fr': 'Trekking et Escalade en Montagne', 'es': 'Trekking y Escalada en Montaña',
    'zh-CN': '登山和徒步', 'ja': '登山とトレッキング', 'el': 'Ορειβασία & Αναρρίχηση', 'he': 'טיפוס ומסעות הרים', 'ru': 'Треккинг и восхождение на горы'
  },
  'Wildlife Safaris': {
    'ar': 'رحلات الحياة البرية', 'it': 'Safari della Fauna Selvatica', 'fr': 'Safaris di la Fauna', 'es': 'Safaris di Vida Silvestre',
    'zh-CN': '野生动物园', 'ja': '野生動物サファリ', 'el': 'Σαφάρι Άγριας Ζωής', 'he': 'ספארי חיות בר', 'ru': 'Сафари дикой природы'
  },
  'Beach Holidays': {
    'ar': 'عطلات الشاطئ', 'it': 'Vacanze al Mare', 'fr': 'Vacances à la Plage', 'es': 'Vacaciones de Playa',
    'zh-CN': '海滩度假', 'ja': 'ビーチホリデー', 'el': 'Διακοπές στην Παραλία', 'he': 'חופשות חוף', 'ru': 'Пляжные каникулы'
  },
  'Tailor Made & Luxury Safaris': {
    'ar': 'رحلات سفاري فاخرة ومخصصة', 'it': 'Safari di Lusso e Su Misura', 'fr': 'Safaris di Luxe et Sur Mesure', 'es': 'Safaris di Lujo y a Medida',
    'zh-CN': '定制和豪华野生动物园', 'ja': 'テーラーメイド＆ラグジュアリーサファリ', 'el': 'Πολυτελή & Εξατομικευμένα Σαφάρι', 'he': 'ספארי יוקרה ומותאם אישית', 'ru': 'Индивидуальные и роскошные сафари'
  },

  // Tour Titles
  '6-Day Mid-Range Highlights of Tanzania Safari': {
    'ar': 'رحلة سفاري تنزانيا لمدة 6 أيام', 'it': 'Safari di 6 Giorni in Tanzania', 'fr': 'Safari di 6 Jours en Tanzanie', 'es': 'Safari di 6 Días en Tanzania',
    'zh-CN': '6天坦桑尼亚野生动物园', 'ja': '6日間タンザニアサファリ', 'el': 'Σαφάρι 6 Ημερών στην Τανζανία', 'he': 'ספארי 6 ימים בטנזניה', 'ru': '6-дневное сафари в Танзании'
  },
  '7-Day Mid-Range Epic Adventure': {
    'ar': 'مغامرة ملحمية لمدة 7 أيام', 'it': 'Avventura Epica di 7 Giorni', 'fr': 'Aventure Épique di 7 Jours', 'es': 'Aventura Épica di 7 Días',
    'zh-CN': '7天史诗冒险', 'ja': '7日間エピックアドベンチャー', 'el': 'Επική Περιπέτεια 7 Ημερών', 'he': 'הרפתקה אפית של 7 ימים', 'ru': '7-дневное эпическое приключение'
  },
  '8-Day Mid-Range Ndutu Migration Footsteps (Dec to April)': {
    'ar': 'رحلة هجرة ندوتو لمدة 8 أيام (ديسمبر - أبريل)', 'it': 'Migrazione di Ndutu di 8 Giorni (Dic-Apr)', 'fr': 'Migration di Ndutu di 8 Jours (Déc-Avr)', 'es': 'Migración di Ndutu di 8 Días (Dic-Abr)',
    'zh-CN': '8天恩杜图迁徙（12月-4月）', 'ja': '8日間ンドゥトゥ大移動（12月-4月）', 'el': 'Μετανάστευση Ndutu 8 Ημερών (Δεκ-Απρ)', 'he': 'הגירת נדוטו 8 ימים (דצמבר-אפריל)', 'ru': '8-дневная миграция Ндуту (дек-апр)'
  },
  '5 Days Mount Kilimanjaro Marangu Route': {
    'ar': '5 أيام جبل كليمنجارو طريق مارانجو', 'it': '5 Giorni Monte Kilimanjaro Marangu', 'fr': '5 Jours Mont Kilimandjaro Marangu', 'es': '5 Días Monte Kilimanjaro Marangu',
    'zh-CN': '5天乞力马扎罗山马兰古路线', 'ja': '5日間キリマンジャロマラングルート', 'el': '5 Ημέρες Κιλιμάντζαρο Marangu', 'he': '5 ימים הר קילימנג\'רו מרנגו', 'ru': '5 дней Килиманджаро Марангу'
  },
  '6 Days Mount Kilimanjaro Machame Route': {
    'ar': '6 أيام جبل كليمنجارو طريق ماتشامي', 'it': '6 Giorni Monte Kilimanjaro Machame', 'fr': '6 Jours Mont Kilimandjaro Machame', 'es': '6 Días Monte Kilimanjaro Machame',
    'zh-CN': '6天乞力马扎罗山马查姆路线', 'ja': '6日間キリマンジャロマチャメルート', 'el': '6 Ημέρες Κιλιμάντζαρο Machame', 'he': '6 ימים הר קילימנג\'רו מאכמה', 'ru': '6 дней Килиманджаро Мачаме'
  },
  '8 Days Mount Kilimanjaro Lemosho Route': {
    'ar': '8 أيام جبل كليمنجارو طريق ليموشو', 'it': '8 Giorni Monte Kilimanjaro Lemosho', 'fr': '8 Jours Mont Kilimandjaro Lemosho', 'es': '8 Días Monte Kilimanjaro Lemosho',
    'zh-CN': '8天乞力马扎罗山莱莫绍路线', 'ja': '8日間キリマンジャロレモショルート', 'el': '8 Ημέρες Κιλιμάντζαρο Lemosho', 'he': '8 ימים הר קילימנג\'רו למושו', 'ru': '8 дней Килиманджаро Лемошо'
  },
  'Zanzibar 2 Days 1 Night Package': {
    'ar': 'باقة زنجبار يومين وليلة', 'it': 'Pacchetto Zanzibar 2 Giorni 1 Notte', 'fr': 'Forfait Zanzibar 2 Jours 1 Nuit', 'es': 'Paquete Zanzíbar 2 Días 1 Noche',
    'zh-CN': '桑给巴尔2天1夜套餐', 'ja': 'ザンジバル2日1泊パッケージ', 'el': 'Πακέτο Ζανζιβάρη 2 Ημέρες 1 Νύχτα', 'he': 'חבילת זנזיבר יומיים לילה', 'ru': 'Занзибар 2 дня 1 ночь'
  },
  'Zanzibar 3 Days 2 Nights Package': {
    'ar': 'باقة زنجبار 3 أيام وليلتين', 'it': 'Pacchetto Zanzibar 3 Giorni 2 Notti', 'fr': 'Forfait Zanzibar 3 Jours 2 Notti', 'es': 'Paquete Zanzíbar 3 Días 2 Noches',
    'zh-CN': '桑给巴尔3天2夜套餐', 'ja': 'ザンジバル3日2泊パッケージ', 'el': 'Πακέτο Ζανζιβάρη 3 Ημέρες 2 Νύχτες', 'he': 'חבילת זנזיבר 3 ימים 2 לילות', 'ru': 'Занзибар 3 дня 2 ночи'
  },
  'Zanzibar 4 Days 3 Nights Package': {
    'ar': 'باقة زنجبار 4 أيام و3 ليالٍ', 'it': 'Pacchetto Zanzibar 4 Giorni 3 Notti', 'fr': 'Forfait Zanzibar 4 Jours 3 Notti', 'es': 'Paquete Zanzíbar 4 Días 3 Noches',
    'zh-CN': '桑给巴尔4天3夜套餐', 'ja': 'ザンジバル4日3泊パッケージ', 'el': 'Πακέτο Ζανζιβάρη 4 Ημέρες 3 Νύχτες', 'he': 'חבילת זנזיבר 4 ימים 3 לילות', 'ru': 'Занзибар 4 дня 3 ночи'
  },
  'Custom Safari Experience': {
    'ar': 'تجربة سفاري مخصصة', 'it': 'Esperienza Safari Personalizzata', 'fr': 'Expérience Safari Personnalisée', 'es': 'Experiencia Safari Personalizada',
    'zh-CN': '定制野生动物园体验', 'ja': 'カスタムサファリ体験', 'el': 'Εξατομικευμένη Εμπειρία Σαφάρι', 'he': ' חוויית ספארי מותאמת', 'ru': 'Индивидуальное сафари'
  },

  // Duration
  '6 days / 5 nights': {
    'ar': '6 أيام / 5 ليالٍ', 'it': '6 giorni / 5 notti', 'fr': '6 jours / 5 nuits', 'es': '6 días / 5 noches',
    'zh-CN': '6天5夜', 'ja': '6日間 / 5泊', 'el': '6 ημέρες / 5 νύχτες', 'he': '6 ימים / 5 לילות', 'ru': '6 дней / 5 ночей'
  },
  '7 days / 6 nights': {
    'ar': '7 أيام / 6 ليالٍ', 'it': '7 giorni / 6 notti', 'fr': '7 jours / 6 nuits', 'es': '7 días / 6 noches',
    'zh-CN': '7天6夜', 'ja': '7日間 / 6泊', 'el': '7 ημέρες / 6 νύχτες', 'he': '7 ימים / 6 לילות', 'ru': '7 дней / 6 ночей'
  },
  '8 days / 7 nights': {
    'ar': '8 أيام / 7 ليالٍ', 'it': '8 giorni / 7 notti', 'fr': '8 jours / 7 nuits', 'es': '8 días / 7 noches',
    'zh-CN': '8天7夜', 'ja': '8日間 / 7泊', 'el': '8 ημέρες / 7 νύχτες', 'he': '8 ימים / 7 לילות', 'ru': '8 дней / 7 ночей'
  },
  '5 days / 4 nights': {
    'ar': '5 أيام / 4 ليالٍ', 'it': '5 giorni / 4 notti', 'fr': '5 jours / 4 nuits', 'es': '5 días / 4 noches',
    'zh-CN': '5天4夜', 'ja': '5日間 / 4泊', 'el': '5 ημέρες / 4 νύχτες', 'he': '5 ימים / 4 לילות', 'ru': '5 дней / 4 ночи'
  },
  '2 days / 1 night': {
    'ar': 'يومان / ليلة', 'it': '2 giorni / 1 notte', 'fr': '2 jours / 1 nuit', 'es': '2 días / 1 noche',
    'zh-CN': '2天1夜', 'ja': '2日間 / 1泊', 'el': '2 ημέρες / 1 νύχτα', 'he': 'יומיים / לילה', 'ru': '2 дня / 1 ночь'
  },
  '3 days / 2 nights': {
    'ar': '3 أيام / ليلتان', 'it': '3 giorni / 2 notti', 'fr': '3 jours / 2 nuits', 'es': '3 días / 2 noches',
    'zh-CN': '3天2夜', 'ja': '3日間 / 2泊', 'el': '3 ημέρες / 2 νύχτες', 'he': '3 ימים / 2 לילות', 'ru': '3 дня / 2 ночи'
  },
  'Flexible duration': {
    'ar': 'مدة مرنة', 'it': 'Durata flessibile', 'fr': 'Durée flexible', 'es': 'Duración flexible',
    'zh-CN': '灵活时长', 'ja': '柔軟な期間', 'el': 'Ευέλικτη διάρκεια', 'he': 'משך גמיש', 'ru': 'Гибкая продолжительность'
  },

  // Common tour content...
  'On this 6-day safari, you will experience the best Tanzania has to offer, including 2 nights in the Serengeti (home to 3 million animals). You will experience breathtaking wildlife in the midst of some of the most diverse landscapes.': {
    'ar': 'في هذه الرحلة لمدة 6 أيام، ستختبر أفضل ما تقدمه تنزانيا، بما في ذلك ليلتين في سيرينجيتي. ستشهد حياة برية خلابة.', 'it': 'In questo safari di 6 giorni, vivrai il meglio della Tanzania, incluse 2 notti nel Serengeti.', 'fr': 'Lors de ce safari di 6 jours, vous découvrirez le meilleur de la Tanzanie, y compris 2 nuits dans le Serengeti.', 'es': 'En este safari di 6 días, experimentarás lo mejor de Tanzania, incluyendo 2 noches en el Serengeti.',
    'zh-CN': '在这个6天的野生动物园中，您将体验坦桑尼亚最好的景点，包括在塞伦盖蒂住2晚。', 'ja': 'この6日間のサファリで、セレンゲティでの2泊を含むタンザニアの最高を体験できます。', 'el': 'Σε αυτό το σαφάρι 6 ημερών, θα ζήσετε το καλύτερο της Τανζανίας, συμπεριλαμβανομένων 2 διανυκτερεύσεων στο Σερενγκέτι.', 'he': 'בספארי זה בן 6 ימים, תחווה את הטוב ביותר של טנזניה, כולל 2 לילות בסרנגטי.', 'ru': 'В этом 6-дневном сафари вы испытаете лучшее из Танзании, включая 2 ночи в Серенгети.'
  },

  // Continuing with highlights and other tour details in a condensed format
  '2 nights in Serengeti National Park': {'ar': 'ليلتان في حديقة سيرينجيتي', 'it': '2 notti nel Serengeti', 'fr': '2 nuits dans le Serengeti', 'es': '2 noches en el Serengeti', 'zh-CN': '塞伦盖蒂2晚', 'ja': 'セレンゲティで2泊', 'el': '2 νύχτες στο Σερενγκέτι', 'he': '2 לילות בסרנגטי', 'ru': '2 ночи в Серенгети'},
  'Visit Ngorongoro Crater': {'ar': 'زيارة فوهة نجورونجورو', 'it': 'Visita il Cratere Ngorongoro', 'fr': 'Visite Cratère Ngorongoro', 'es': 'Visita Cráter Ngorongoro', 'zh-CN': '参观恩戈罗火山口', 'ja': 'ンゴロンゴロ訪問', 'el': 'Επίσκεψη Κρατήρα', 'he': 'ביקור במכתש', 'ru': 'Посещение кратера'},
  'Tarangire National Park game drives': {'ar': 'رحلات تارانجير', 'it': 'Safari Tarangire', 'fr': 'Safari Tarangire', 'es': 'Safari Tarangire', 'zh-CN': '塔兰吉雷游猎', 'ja': 'タランギーレ', 'el': 'Σαφάρι Tarangire', 'he': 'ספארי טרנגירה', 'ru': 'Сафари Тарангире'},
  'Expert wildlife guides': {'ar': 'مرشدو حياة برية محترفون', 'it': 'Guide esperte', 'fr': 'Guides experts', 'es': 'Guías expertos', 'zh-CN': '专业导游', 'ja': '専門ガイド', 'el': 'Εμπειρογνώμονες', 'he': 'מדריכים מומחים', 'ru': 'Опытные гиды'},
 
  // More content with simplified translations for space
  'Experience the best of Tanzania on this comprehensive 6-day safari. Witness incredible wildlife including the Big Five, explore the vast Serengeti plains, descend into the Ngorongoro Crater, and discover the elephant herds of Tarangire. This mid-range safari offers comfortable accommodations and expert guides.': {'ar': 'اختبر أفضل ما في تنزانيا في رحلة 6 أيام شاملة مع مرشدين خبراء.', 'it': 'Vivi il meglio della Tanzania in 6 giorni con guide esperte.', 'fr': 'Découvrez le meilleur de la Tanzanie en 6 jours.', 'es': 'Experimenta lo mejor de Tanzania en 6 giorni.', 'zh-CN': '6天全面体验坦桑尼亚最佳景点。', 'ja': '6日間でタンザニアの最高を体験。', 'el': 'Ζήστε το καλύτερο της Τανζανίας σε 6 ημέρες.', 'he': 'חווה את הטוב ביותר של טנזניה ב-6 ימים.', 'ru': 'Испытайте лучшее из Танзании за 6 дней.'},
  'The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 4 days.': {
    'ar': 'تتضمن الباقة الفنادق والنقل من المطار والأنشطة المغامرة. نضمن لك التخطيط لعطلتك في زنجبار بدون إجهاد لمدة 4 أيام.',
    'it': 'Il pacchetto include hotel, trasferimenti aeroportuali e attività avventurose. Ci assicuriamo che tu pianifichi la tua vacanza a Zanzibar senza stress per 4 giorni.',
    'fr': 'Le forfait comprend les hôtels, les transferts aéroport et les activités aventureuses. Nous vous assurons une planification sans stress di vos vacances a Zanzibar durante 4 giorni.',
    'es': 'El paquete incluye hoteles, traslados al aeropuerto y actividades de aventura. Nos aseguramos de que planifiques tus vacaciones en Zanzíbar sin estrés durante 4 días.',
    'zh-CN': '套餐包括酒店、机场接送和冒险活动。我们确保您无压力地计划4天的桑给巴尔假期。',
    'ja': 'パッケージにはホテル、空港送迎、冒険アクティビティが含まれています。4日間のザンジバル休暇をストレスフリーで計画できるようにします。',
    'el': 'Το πακέτο περιλαμβάνει ξενοδοχεία, μεταφορές αεροδρομίου και περιπετειώδεις δραστηριότητες. Σιγουρευόμαστε ότι σχεδιάζετε τις διακοπές σας στη Ζανζιβάρη χωρίς άγχος για 4 ημέρες.',
    'he': 'החבילה כוללת מלונות, העברות לשדה התעופה ופעילויות הרפתקה. אנו מוודאים שאתה מתכנן את חופשתך בזנזיבר ללא לחץ למשך 4 ימים.',
    'ru': 'Пакет включает отели, трансферы в аэропорт и приключенческие мероприятия. Мы обеспечиваем беззаботное планирование вашего отпуска на Занзибаре в течение 4 дней.'
  },
  '4 days / 3 nights': {
    'ar': '4 أيام / 3 ليالٍ', 'it': '4 giorni / 3 notti', 'fr': '4 jours / 3 nuits', 'es': '4 días / 3 noches',
    'zh-CN': '4天3夜', 'ja': '4日間 / 3泊', 'el': '4 ημέρες / 3 νύχτες', 'he': '4 ימים / 3 לילות', 'ru': '4 дня / 3 ночи'
  },
};