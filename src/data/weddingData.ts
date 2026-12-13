export type Lang = 'en' | 'hi';

export interface StoryChapter {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  quote: string;
  scriptWord: string;
}

export interface VenueEvent {
  key: string;
  eyebrow: string;
  titleFirst: string;
  titleSecond: string;
  modalEyebrow: string;
  modalTitle: string;
  dateLabel: string;
  modalWhen: string;
  schedule: Array<{ label: string; time: string }>;
  venueName: string;
  venueLandmark: string;
  address: string;
  directions: string;
  about: string;
  mapUrl: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  kicker: string;
  aspectClass: string;
  objectPosition: string;
}

export const IMAGES = {
  heroTemple: '/src/assets/images/hero_temple_garden_1797067635553.jpg',
  shivParvatiWedding: '/src/assets/images/shiv_parvati_wedding_1797067637525.jpg',
  coupleGarden: '/src/assets/images/couple_garden_laugh_1797067637330.jpg',
  couplePalms: '/src/assets/images/couple_palms_moment_1797067638202.jpg',
  coupleSangeet: '/src/assets/images/couple_sangeet_dance_1797067638953.jpg',
  couplePalace: '/src/assets/images/couple_palace_lanterns_1797067639916.jpg',
} as const;

export const WEDDING_CONFIG = {
  bride: 'Seema',
  groom: 'Bhupesh',
  brideFullName: 'Seema Khawa',
  groomFullName: 'Bhupesh Nain',
  brideParents: '',
  groomParents: '',
  hostName: 'The Khawa & Nain Families',
  familyRegards: 'The Khawa & Nain Families',
  weddingISO: '2026-12-28T19:00:00+05:30',
  coordinationPhones: [
    { display: '9311909097', href: 'tel:+919311909097' },
    { display: '9871909097', href: 'tel:+919871909097' },
  ],
} as const;

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    num: 'I · TWO PATHS',
    title: 'Before we knew',
    description:
      'Two souls, two families, two different cities — and a quiet plan the universe had written long before either of us knew it.',
    image: IMAGES.coupleGarden,
    imageAlt: 'Seema and Bhupesh smiling together in a sunlit garden',
    objectPosition: '50% 25%',
    quote: 'Some souls just understand each other upon meeting.',
    scriptWord: 'destiny',
  },
  {
    id: 'ch-2',
    num: 'II · THE FIRST HELLO',
    title: 'A conversation',
    description:
      'Meant to last a few minutes, it lasted until the stars came out — and somewhere between the laughter and the silences, we found home.',
    image: IMAGES.couplePalms,
    imageAlt: 'Seema and Bhupesh standing tenderly among palm fronds',
    objectPosition: '52% 35%',
    quote: 'You are the answer to every prayer I have offered.',
    scriptWord: 'the beginning',
  },
  {
    id: 'ch-3',
    num: 'III · TWO FAMILIES',
    title: 'The blessing',
    description:
      'Over chai, sweets and endless stories, two homes became one family — and our elders gave the blessing that makes everything sacred.',
    image: IMAGES.coupleSangeet,
    imageAlt: 'Seema laughing joyfully as Bhupesh dips her mid-dance',
    objectPosition: '50% 30%',
    quote: 'Where there is love, there is life.',
    scriptWord: 'aashirwad',
  },
  {
    id: 'ch-4',
    num: 'IV · FOREVER',
    title: 'Seven steps',
    description:
      'Under the gaze of Mahadev and Gauri, we take seven steps around the sacred fire and walk into forever together.',
    image: IMAGES.couplePalace,
    imageAlt: 'Seema and Bhupesh in a palace courtyard under hanging lanterns',
    objectPosition: '50% 40%',
    quote: 'Saat phere, saat vachan — ek jeevan.',
    scriptWord: 'saptapadi',
  },
];

export const CELEBRATION_EVENT: VenueEvent = {
  key: 'wedding',
  eyebrow: 'Monday · The union',
  titleFirst: 'Wedding',
  titleSecond: 'Ceremony',
  modalEyebrow: 'Event II · Wedding Ceremony',
  modalTitle: 'Seema weds Bhupesh',
  dateLabel: 'Monday, 28th December, 2026',
  modalWhen: 'Monday, 28th December 2026 · Dinner 7:00 PM onwards',
  schedule: [{ label: 'Dinner', time: '07:00 PM onwards' }],
  venueName: 'Lotus Gardens, Faridabad, Palwal',
  venueLandmark: 'Near Gadpuri Toll Plaza',
  address: 'Lotus Gardens, Faridabad, Palwal — near Gadpuri Toll Plaza, Haryana.',
  directions:
    'By road from Delhi, take Mathura Road (NH-19) through Faridabad towards Palwal; the venue is near the Gadpuri Toll Plaza.',
  about:
    'With the blessings of both families — the pheras beneath a royal floral mandap, followed by dinner. The night two families become one.',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Lotus+Gardens+Gadpuri+Palwal+Haryana',
  image: IMAGES.shivParvatiWedding,
  imageAlt: 'Painting of Shiva and Parvati in wedding garlands holding hands',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: IMAGES.coupleGarden,
    title: 'Laughter, always',
    kicker: 'Seema & Bhupesh',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 22%',
  },
  {
    id: 'gal-2',
    src: IMAGES.coupleSangeet,
    title: 'The dance',
    kicker: 'Sangeet',
    aspectClass: 'aspect-[4/3]',
    objectPosition: '50% 30%',
  },
  {
    id: 'gal-3',
    src: IMAGES.couplePalace,
    title: 'Under the lanterns',
    kicker: 'Mahal',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 35%',
  },
  {
    id: 'gal-4',
    src: IMAGES.couplePalms,
    title: 'Among the palms',
    kicker: 'Bagh',
    aspectClass: 'aspect-[4/3]',
    objectPosition: '50% 32%',
  },
  {
    id: 'gal-5',
    src: IMAGES.shivParvatiWedding,
    title: 'Sacred union',
    kicker: 'Shiv & Shakti',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 35%',
  },
  {
    id: 'gal-6',
    src: IMAGES.heroTemple,
    title: 'Lotus pavilion',
    kicker: 'Shubh Vivah',
    aspectClass: 'aspect-[16/10]',
    objectPosition: '50% 55%',
  },
];

export const HI_TRANSLATIONS: Record<string, string> = {
  'Seema & Bhupesh · Shubh Vivah · December 2026': 'सीमा & भूपेश · शुभ विवाह · दिसंबर 2026',
  'Seema & Bhupesh': 'सीमा & भूपेश',
  Seema: 'सीमा',
  Bhupesh: 'भूपेश',
  'Seema Khawa': 'सीमा खावा',
  'Bhupesh Nain': 'भूपेश नैन',
  'OPENING THE GATES…': 'द्वार खुल रहे हैं…',
  'TAP THE SEAL TO ENTER': 'प्रवेश के लिए मुहर पर टैप करें',
  'request the honour of your gracious presence': 'आपकी गरिमामयी उपस्थिति की कामना करते हैं',
  'SCROLL TO BEGIN': 'आगे देखने के लिए स्क्रॉल करें',
  Swagatam: 'स्वागतम्',
  Welcome: 'सुस्वागतम्',
  'The Khawa & Nain Families': 'खावा एवं नैन परिवार',
  'Would be honoured to have your blessings and gracious presence on the auspicious occasion of the wedding ceremonies of':
    'शुभ विवाह समारोह के पावन अवसर पर आपके आशीर्वाद एवं गरिमामयी उपस्थिति की कामना करते हैं',
  'request the pleasure of your company at their wedding':
    'अपने विवाह समारोह में आपकी उपस्थिति की कामना करते हैं',
  'Our Story': 'हमारी कहानी',
  'Written in the stars, told in four chapters': 'सितारों में लिखी, चार अध्यायों में कही',
  'I · TWO PATHS': 'I · दो राहें',
  'Before we knew': 'जब हम अनजान थे',
  'Two souls, two families, two different cities — and a quiet plan the universe had written long before either of us knew it.':
    'दो आत्माएँ, दो परिवार, दो अलग शहर — और एक ख़ामोश योजना, जो क़ुदरत ने हमारे जानने से बहुत पहले लिख दी थी।',
  'Some souls just understand each other upon meeting.':
    'कुछ आत्माएँ मिलते ही एक-दूसरे को समझ जाती हैं।',
  destiny: 'नियति',
  'II · THE FIRST HELLO': 'II · पहली मुलाक़ात',
  'A conversation': 'एक बातचीत',
  'Meant to last a few minutes, it lasted until the stars came out — and somewhere between the laughter and the silences, we found home.':
    'बस कुछ मिनटों की बात होनी थी, पर बातें तारे निकलने तक चलती रहीं — और उस हँसी और ख़ामोशी के बीच कहीं, हमें अपना घर मिल गया।',
  'You are the answer to every prayer I have offered.': 'तुम मेरी हर प्रार्थना का उत्तर हो।',
  'the beginning': 'शुरुआत',
  'III · TWO FAMILIES': 'III · दो परिवार',
  'The blessing': 'आशीर्वाद',
  'Over chai, sweets and endless stories, two homes became one family — and our elders gave the blessing that makes everything sacred.':
    'चाय, मिठाइयों और अनगिनत क़िस्सों के बीच दो घर एक परिवार बन गए — और बड़ों ने वह आशीर्वाद दिया जो सब कुछ पावन कर देता है।',
  'Where there is love, there is life.': 'जहाँ प्रेम है, वहीं जीवन है।',
  aashirwad: 'आशीर्वाद',
  'IV · FOREVER': 'IV · सदा के लिए',
  'Seven steps': 'सात फेरे',
  'Under the gaze of Mahadev and Gauri, we take seven steps around the sacred fire and walk into forever together.':
    'महादेव और गौरी की छत्रछाया में, हम पवित्र अग्नि के सात फेरे लेकर सदा के लिए एक साथ चल पड़ते हैं।',
  'Saat phere, saat vachan — ek jeevan.': 'सात फेरे, सात वचन — एक जीवन।',
  saptapadi: 'सप्तपदी',
  'TAP TO FLIP': 'पलटने के लिए टैप करें',
  'TAP TO FLIP BACK': 'वापस पलटें',
  'The Celebrations': 'शुभ कार्यक्रम',
  'Tap the card to explore the venue': 'स्थल देखने के लिए कार्ड पर टैप करें',
  'VIEW VENUE ✦': 'स्थल देखें ✦',
  'Monday · The union': 'सोमवार · मिलन',
  Wedding: 'विवाह',
  Ceremony: 'समारोह',
  'Monday, 28th December, 2026': 'सोमवार, 28 दिसंबर, 2026',
  Dinner: 'रात्रि भोज',
  '07:00 PM onwards': 'शाम 7:00 बजे से',
  VENUE: 'स्थल',
  'Lotus Gardens, Faridabad, Palwal': 'लोटस गार्डन्स, फ़रीदाबाद, पलवल',
  'LOTUS GARDENS, FARIDABAD, PALWAL': 'लोटस गार्डन्स, फ़रीदाबाद, पलवल',
  'Near Gadpuri Toll Plaza': 'गदपुरी टोल प्लाज़ा के पास',
  'VENUE DETAILS': 'स्थल विवरण',
  LOCATION: 'लोकेशन',
  'Event II · Wedding Ceremony': 'कार्यक्रम II · विवाह समारोह',
  'Seema weds Bhupesh': 'सीमा संग भूपेश',
  'Monday, 28th December 2026 · Dinner 7:00 PM onwards':
    'सोमवार, 28 दिसंबर 2026 · रात्रि भोज शाम 7:00 बजे से',
  'With the blessings of both families — the pheras beneath a royal floral mandap, followed by dinner. The night two families become one.':
    'दोनों परिवारों के आशीर्वाद से — शाही पुष्प मंडप के नीचे फेरे, और उसके बाद रात्रि भोज। वह रात जब दो परिवार एक हो जाएँगे।',
  'Lotus Gardens, Faridabad, Palwal — near Gadpuri Toll Plaza, Haryana.':
    'लोटस गार्डन्स, फ़रीदाबाद, पलवल — गदपुरी टोल प्लाज़ा के पास, हरियाणा।',
  'By road from Delhi, take Mathura Road (NH-19) through Faridabad towards Palwal; the venue is near the Gadpuri Toll Plaza.':
    'दिल्ली से मथुरा रोड (NH-19) द्वारा फ़रीदाबाद होते हुए पलवल की ओर आएँ; स्थल गदपुरी टोल प्लाज़ा के पास है।',
  DIRECTIONS: 'मार्गदर्शन',
  'OPEN IN GOOGLE MAPS ↗': 'गूगल मैप्स में खोलें ↗',
  'The Gallery': 'यादों की गैलरी',
  'Moments, moods & muses': 'पल, भाव और यादें',
  'Laughter, always': 'सदा मुस्कान',
  'The dance': 'नृत्य',
  Sangeet: 'संगीत',
  'Under the lanterns': 'लालटेनों के नीचे',
  Mahal: 'महल',
  'Among the palms': 'ताड़ के पेड़ों के बीच',
  Bagh: 'बाग़',
  'Sacred union': 'पावन मिलन',
  'Shiv & Shakti': 'शिव-शक्ति',
  'Lotus pavilion': 'कमल मंडप',
  'Shubh Vivah': 'शुभ विवाह',
  'Counting the moments': 'पलों की गिनती',
  'until the wedding · Monday, 28th December 2026 · 7 PM':
    'विवाह तक · सोमवार, 28 दिसंबर 2026 · शाम 7 बजे',
  DAYS: 'दिन',
  HOURS: 'घंटे',
  MINUTES: 'मिनट',
  SECONDS: 'सेकंड',
  'Every second brings us closer to forever.': 'हर पल हमें हमेशा के और क़रीब ले जा रहा है।',
  'The celebrations have begun — thank you for being part of our story.':
    'उत्सव आरंभ हो चुका है — हमारी कहानी का हिस्सा बनने के लिए धन्यवाद।',
  'With gratitude': 'आभार सहित',
  Dhanyavaad: 'धन्यवाद',
  "Your presence is the most precious gift. We can't wait to celebrate under the stars with you - see you in December.":
    'आपकी उपस्थिति ही हमारे लिए सबसे अनमोल उपहार है। सितारों तले आपके साथ उत्सव मनाने की प्रतीक्षा है — दिसंबर में मिलते हैं।',
  'With warm regards,': 'सप्रेम अभिवादन,',
  'For coordination · Mobile No.:': 'समन्वय हेतु · मोबाइल नं.:',
  or: 'या',
  'Raag Bhupali': 'राग भूपाली',
};
