/* ============================================================
   DARIYA MART — Competition-Grade Application Logic
   All 7 Core Features + Real Seafood & Vendor Photography
   ============================================================ */

// ===== DATA STORE =====
const PRODUCTS = [
  {
    id: 1,
    name: 'Silver Pomfret',
    nameHi: 'पापलेट (सफेद)', nameMr: 'पापलेट', nameGu: 'પાપલેટ', nameUr: 'پاپلیٹ',
    aliases: ['pomfret', 'paplet', 'पापलेट', 'પાપલેટ', 'پاپلیٹ', 'fish'],
    desc: 'Wild-caught silver pomfret, cleaned and ready',
    category: 'Fresh Seafood', price: 650, unit: 'kg',
    image: 'assets/images/silver-pomfret.jpg',
    freshTag: 'Landed 5:30 AM',
    vendor: 'Sunita Koli', vendorId: 1, location: 'Worli Koliwada, Mumbai',
    rating: 4.8, reviewsCount: 124, available: 15,
    reviews: [
      { author: 'Priya M.', rating: 5, text: 'The silver pomfret was crystal clear and super fresh! Arrived on ice within 90 minutes, cleaned perfectly.' },
      { author: 'Sneha R.', rating: 5, text: 'Sunita tai gave great size pomfret after a quick chat bargain. Best Friday fish fry at home!' }
    ]
  },
  {
    id: 2,
    name: 'Surmai Steaks',
    nameHi: 'सुरमई स्लाइस', nameMr: 'सुरमई तुकडे', nameGu: 'સુરમાઈ સ્ટેક્સ', nameUr: 'سرمئی',
    aliases: ['surmai', 'seer', 'kingfish', 'सुरमई', 'સુરમાઈ', 'سرمئی'],
    desc: 'King mackerel / Seer fish, cut into thick steaks',
    category: 'Ready to Cook', price: 800, unit: 'kg',
    image: 'assets/images/surmai-steaks.jpg',
    freshTag: 'Cleaned & Cut',
    vendor: 'Rekha Patil', vendorId: 2, location: 'Sassoon Dock, Mumbai',
    rating: 4.9, reviewsCount: 89, available: 8,
    reviews: [
      { author: 'Rahul S.', rating: 5, text: 'Evenly cut thick surmai steaks with zero fishy smell. Ready to marinate right out of the pack!' },
      { author: 'Vikram T.', rating: 5, text: 'Fresh morning Sassoon Dock catch. Worth every rupee.' }
    ]
  },
  {
    id: 3,
    name: 'Bombil Fry Fillets',
    nameHi: 'बॉम्बिल फ्राय', nameMr: 'बोंबील फ्राय', nameGu: 'બોમ્બિલ ફ્રાય', nameUr: 'بومبل',
    aliases: ['bombil', 'bombay duck', 'बॉम्बिल', 'बोंबील', 'બોમ્બિલ'],
    desc: 'Bombay duck fillets marinated in Koli spices & rava, ready to fry',
    category: 'Ready to Fry', price: 450, unit: 'kg',
    image: 'assets/images/bombil-fry.jpg',
    freshTag: 'Rava Marinated',
    vendor: 'Rekha Patil', vendorId: 2, location: 'Sassoon Dock, Mumbai',
    rating: 4.6, reviewsCount: 67, available: 12,
    reviews: [
      { author: 'Neha P.', rating: 5, text: 'Crispy outside, melt-in-mouth inside! Saved me 45 minutes of cleaning and pressing.' },
      { author: 'Karan J.', rating: 4, text: 'Great spicy coastal masala coating, kids loved it.' }
    ]
  },
  {
    id: 4,
    name: 'Rawas / Indian Salmon',
    nameHi: 'रावस (इंडियन सैल्मन)', nameMr: 'रावस', nameGu: 'રાવસ', nameUr: 'راوس',
    aliases: ['rawas', 'salmon', 'रावस', 'રાવસ'],
    desc: 'Premium Indian salmon, whole cleaned with steaks',
    category: 'Fresh Seafood', price: 750, unit: 'kg',
    image: 'assets/images/rawas-salmon.jpg',
    freshTag: 'Morning Catch',
    vendor: 'Sunita Koli', vendorId: 1, location: 'Worli Koliwada, Mumbai',
    rating: 4.7, reviewsCount: 95, available: 6,
    reviews: [
      { author: 'Dr. Anjali V.', rating: 5, text: 'Rich, firm flesh and very fresh eyes. Great source of Omega-3 straight from the dock.' },
      { author: 'Rohan M.', rating: 4, text: 'Negotiated ₹700/kg for 2 kg and got complimentary filleting.' }
    ]
  },
  {
    id: 5,
    name: 'Tiger Prawns',
    nameHi: 'टाइगर झींगा', nameMr: 'वाघ्या कोळंबी', nameGu: 'ટાઈગર ઝીંગા', nameUr: 'جھینگا',
    aliases: ['prawn', 'prawns', 'shrimp', 'jhinga', 'kolambi', 'झींगा', 'कोळंबी', 'ઝીંગા', 'جھینگا'],
    desc: 'Large coastal tiger prawns, deveined and cleaned',
    category: 'Fresh Seafood', price: 900, unit: 'kg',
    image: 'assets/images/tiger-prawns.jpg',
    freshTag: 'Deveined Fresh',
    vendor: 'Laxmi Bhoir', vendorId: 3, location: 'Versova, Mumbai',
    rating: 4.9, reviewsCount: 156, available: 10,
    reviews: [
      { author: 'Meera K.', rating: 5, text: 'Best jumbo tiger prawns in Mumbai! Laxmi tai always packs with extra crushed ice.' },
      { author: 'Siddharth N.', rating: 5, text: 'Sweet, snappy texture — made tandoori prawns and everyone asked where I bought them.' }
    ]
  },
  {
    id: 6,
    name: 'Koli Fish Curry Kit',
    nameHi: 'कोली फिश करी किट', nameMr: 'कोळी फिश करी किट', nameGu: 'કોલી ફિશ કરી કિટ', nameUr: 'کولی فش کری کٹ',
    aliases: ['curry', 'kit', 'koli', 'masala', 'करी', 'किट'],
    desc: 'Complete kit with fresh fish, Koli masala, kokum & coconut for 4 servings',
    category: 'Meal Kits', price: 599, unit: 'kit',
    image: 'assets/images/koli-curry-kit.jpg',
    freshTag: '15-Min Cook',
    vendor: 'Sunita Koli', vendorId: 1, location: 'Worli Koliwada, Mumbai',
    rating: 4.8, reviewsCount: 203, available: 20,
    reviews: [
      { author: 'Amit D.', rating: 5, text: 'Authentic Worli Koli curry taste at home! All spices and fresh fish neatly packed together.' },
      { author: 'Pooja G.', rating: 5, text: 'Even as a beginner cook, this meal kit made dinner effortless.' }
    ]
  },
  {
    id: 7,
    name: 'Frozen Surmai Steaks',
    nameHi: 'फ्रोज़न सुरमई', nameMr: 'फ्रोझन सुरमई', nameGu: 'ફ્રોઝન સુરમાઈ', nameUr: 'فروزن سرمئی',
    aliases: ['frozen', 'surmai', 'फ्रोज़न', 'फ्रोझन'],
    desc: 'Flash-frozen surmai steaks, vacuum packed for 30-day freshness',
    category: 'Frozen Seafood', price: 700, unit: 'kg',
    image: 'assets/images/frozen-surmai.jpg',
    freshTag: 'Vacuum Sealed',
    vendor: 'Rekha Patil', vendorId: 2, location: 'Sassoon Dock, Mumbai',
    rating: 4.5, reviewsCount: 42, available: 25,
    reviews: [
      { author: 'Tanvi S.', rating: 5, text: 'Zero freezer burn, vacuum seal keeps every drop of flavor intact.' }
    ]
  },
  {
    id: 8,
    name: 'Mud Crab – Whole',
    nameHi: 'ताज़ा केकड़ा', nameMr: 'ताजा खेकडा', nameGu: 'તાજો કરચલો', nameUr: 'کیکڑا',
    aliases: ['crab', 'khekda', 'kekda', 'केकड़ा', 'खेकडा', 'કરચલો', 'کیکڑا'],
    desc: 'Live coastal mud crabs (Khekda), tied and packed in cool moss',
    category: 'Fresh Seafood', price: 1200, unit: 'kg',
    image: 'assets/images/mud-crab.jpg',
    freshTag: 'Live Catch',
    vendor: 'Laxmi Bhoir', vendorId: 3, location: 'Versova, Mumbai',
    rating: 4.7, reviewsCount: 78, available: 5,
    reviews: [
      { author: 'Sameer K.', rating: 5, text: 'Heavy, meaty crabs straight from Versova creek. Made incredible crab sukka!' }
    ]
  },
  {
    id: 9,
    name: 'Bangda / Mackerel',
    nameHi: 'ताज़ा बांगडा', nameMr: 'ताजा बांगडा', nameGu: 'તાજા બાંગડા', nameUr: 'بانگڑا',
    aliases: ['bangda', 'mackerel', 'बांगडा', 'બાંગડા'],
    desc: 'Shiny Indian mackerel, ideal for rava fry and spicy curries',
    category: 'Fresh Seafood', price: 250, unit: 'kg',
    image: 'assets/images/bangda-mackerel.jpg',
    freshTag: 'Best Value',
    vendor: 'Laxmi Bhoir', vendorId: 3, location: 'Versova, Mumbai',
    rating: 4.5, reviewsCount: 310, available: 30,
    reviews: [
      { author: 'Deepak L.', rating: 5, text: 'Super affordable daily protein! Got 2 kg at ₹230/kg after bargaining.' }
    ]
  },
  {
    id: 10,
    name: 'Squid Rings',
    nameHi: 'स्क्विड रिंग्स', nameMr: 'माकुळ रिंग्स', nameGu: 'સ્ક્વિડ રિંગ્સ', nameUr: 'اسکوڈ',
    aliases: ['squid', 'calamari', 'makul', 'स्क्विड', 'माकुळ'],
    desc: 'Cleaned tender squid cut into uniform rings, ready to cook',
    category: 'Ready to Cook', price: 550, unit: 'kg',
    image: 'assets/images/squid-rings.jpg',
    freshTag: 'Tender Rings',
    vendor: 'Ramesh Worlikar', vendorId: 4, location: 'Dadar Fish Market, Mumbai',
    rating: 4.6, reviewsCount: 45, available: 8,
    reviews: [
      { author: 'Melissa F.', rating: 5, text: 'Clean white rings with zero grit, perfect for butter garlic calamari.' }
    ]
  },
  {
    id: 11,
    name: 'Steel Fillet Knife & Scaler',
    nameHi: 'फिलेट चाकू और स्केलर', nameMr: 'फिलेट सुरी आणि स्केलर', nameGu: 'ફિલેટ છરી', nameUr: 'چاقو',
    aliases: ['knife', 'scaler', 'accessories', 'चाकू'],
    desc: 'Professional 7" stainless steel flexible fillet knife + serrated fish scaler',
    category: 'Accessories', price: 1299, unit: 'piece',
    image: 'assets/images/fillet-knife.jpg',
    freshTag: 'Rustproof Steel',
    vendor: 'Dariya Mart', vendorId: 0, location: 'Mumbai Dispatch',
    rating: 4.7, reviewsCount: 33, available: 50,
    reviews: [
      { author: 'Chef Arvind', rating: 5, text: 'Razor-sharp blade and solid non-slip handle even with wet hands.' }
    ]
  },
  {
    id: 12,
    name: 'Insulated Ice Box 30L',
    nameHi: 'आइस बॉक्स 30L', nameMr: 'आइस बॉक्स 30L', nameGu: 'આઈસ બોક્સ 30L', nameUr: 'آئس باکس',
    aliases: ['ice box', 'cooler', 'box', 'आइस बॉक्स'],
    desc: '30 litre insulated fish cooler with heavy latches, gloves & hanging scale',
    category: 'Accessories', price: 2499, unit: 'piece',
    image: 'assets/images/ice-box.jpg',
    freshTag: '48h Ice Hold',
    vendor: 'Dariya Mart', vendorId: 0, location: 'Mumbai Dispatch',
    rating: 4.8, reviewsCount: 21, available: 15,
    reviews: [
      { author: 'Sagar Foods', rating: 5, text: 'Keeps our morning wholesale catch chilled all afternoon during delivery!' }
    ]
  }
];

const VENDORS = [
  {
    id: 1, name: "Sunita's Catch", owner: 'Sunita Koli', type: 'Women fish vendor',
    location: 'Worli Koliwada, Mumbai',
    desc: 'Third generation Koli fish vendor selling the morning catch straight from the boats.',
    image: 'assets/images/vendor-sunita.jpg',
    rating: 4.9, years: '18 yrs at Worli Dock'
  },
  {
    id: 2, name: 'Rekha Seafoods', owner: 'Rekha Patil', type: 'Fish shop',
    location: 'Sassoon Dock, Mumbai',
    desc: 'Cleaned steaks, marinated fillets, crabs and bulk trays for homes and restaurants.',
    image: 'assets/images/vendor-rekha.jpg',
    rating: 4.8, years: '12 yrs at Sassoon Dock'
  },
  {
    id: 3, name: 'Laxmi Fish Stall', owner: 'Laxmi Bhoir', type: 'Fisherman',
    location: 'Versova, Mumbai',
    desc: 'Daily catch from Versova jetty with live crabs, tiger prawns, and custom cut options.',
    image: 'assets/images/vendor-laxmi.jpg',
    rating: 4.9, years: '15 yrs at Versova Jetty'
  },
  {
    id: 4, name: 'Dadar Fish Market', owner: 'Ramesh Worlikar', type: 'Fish shop',
    location: 'Dadar Fish Market, Mumbai',
    desc: 'Wholesale and retail — serving Mumbai since 1985. Specialising in export-quality seafood.',
    image: 'assets/images/vendor-dadar.jpg',
    rating: 4.7, years: '40 yrs at Dadar Market'
  }
];

const AUCTIONS = [
  {
    id: 1, fish: 'Pomfret (Export Grade)', qty: 50, unit: 'kg', location: 'Sassoon Dock',
    vendor: 'Rekha Seafoods', vendorId: 2, minBid: 400, currentBid: 0, bids: 0,
    status: 'ended', secondsLeft: 0, image: 'assets/images/silver-pomfret.jpg'
  },
  {
    id: 2, fish: 'Surmai Whole Lot', qty: 30, unit: 'kg', location: 'Worli Koliwada',
    vendor: "Sunita's Catch", vendorId: 1, minBid: 500, currentBid: 540, bids: 2,
    status: 'live', secondsLeft: 8 * 3600 + 24 * 60, image: 'assets/images/surmai-steaks.jpg'
  },
  {
    id: 3, fish: 'Tiger Prawns (Jumbo)', qty: 20, unit: 'kg', location: 'Versova',
    vendor: 'Laxmi Fish Stall', vendorId: 3, minBid: 800, currentBid: 850, bids: 3,
    status: 'live', secondsLeft: 2 * 3600 + 10 * 60, image: 'assets/images/tiger-prawns.jpg'
  },
  {
    id: 4, fish: 'Bangda (Mackerel) Crate', qty: 100, unit: 'kg', location: 'Sassoon Dock',
    vendor: 'Rekha Seafoods', vendorId: 2, minBid: 200, currentBid: 225, bids: 5,
    status: 'live', secondsLeft: 45 * 60, image: 'assets/images/bangda-mackerel.jpg'
  }
];

const JOBS = [
  {
    id: 1, title: 'Fish cutter and cleaner', type: 'Fish cutter', jobType: 'Employment',
    company: "Sunita's Catch", location: 'Worli Koliwada', pay: 600, payUnit: 'per day',
    shift: '5am to 12pm', req: 'Knife handling & hygienic fish cleaning'
  },
  {
    id: 2, title: 'Delivery partner – morning shift', type: 'Delivery partner', jobType: 'Gig',
    company: 'Dariya Mart', location: 'Mumbai', pay: 500, payUnit: 'per day',
    shift: '6am to 11am', req: 'Two-wheeler or bicycle + insulated bag provided'
  },
  {
    id: 3, title: 'Fish packer – cold storage', type: 'Packaging', jobType: 'Employment',
    company: 'Rekha Seafoods', location: 'Sassoon Dock', pay: 550, payUnit: 'per day',
    shift: '7am to 3pm', req: 'Ice packing & vacuum sealing training given'
  },
  {
    id: 4, title: 'Quality checker – incoming catch', type: 'Quality checker', jobType: 'Employment',
    company: 'Dadar Fish Market', location: 'Dadar', pay: 700, payUnit: 'per day',
    shift: '4am to 10am', req: 'Knowledge of fresh fish eyes, gills & grading'
  },
  {
    id: 5, title: 'Cold storage operator', type: 'Cold storage', jobType: 'Employment',
    company: 'Rekha Seafoods', location: 'Sassoon Dock', pay: 650, payUnit: 'per day',
    shift: '8am to 5pm', req: 'Chiller temperature logging & crate handling'
  },
  {
    id: 6, title: 'Social media marketing intern', type: 'Marketing', jobType: 'Internship',
    company: 'Dariya Mart', location: 'Remote / Docks', pay: 8000, payUnit: 'per month',
    shift: 'Flexible', req: 'Reels & vendor story videos in Hindi/Marathi'
  },
  {
    id: 7, title: 'Customer support – voice & WhatsApp', type: 'Customer support', jobType: 'Part-time',
    company: 'Dariya Mart', location: 'Remote', pay: 400, payUnit: 'per day',
    shift: '9am to 1pm', req: 'Conversational Hindi, Marathi or Gujarati'
  },
  {
    id: 8, title: 'Restaurant bulk fish supplier', type: 'Delivery partner', jobType: 'Contract',
    company: 'Laxmi Fish Stall', location: 'Versova', pay: 800, payUnit: 'per day',
    shift: '5am to 10am', req: 'Morning hotel & restaurant delivery van'
  }
];

// ===== FULL MULTI-LANGUAGE DICTIONARY =====
const I18N = {
  en: {
    nav_home: 'Home', nav_shop: 'Shop', nav_vendors: 'Vendors', nav_auctions: 'Auctions',
    nav_careers: 'Careers', nav_orders: 'My Orders', nav_sell: 'Sell on Dariya', nav_signin: 'Sign in',
    choose_lang: 'Choose Language', notif_title: 'Notifications', play_all: 'Play all', listen: 'Listen',
    listen_on_short: 'Listen Mode ON', listen_catalog: 'Read listings aloud',
    hero_badge: 'Prime catch, landed this morning',
    hero_title: 'Fresh fish from the sea<br>to your doorstep',
    hero_subtitle: 'Buy directly from fish vendors, fishermen and local fish shops. Tap the mic and say what you want in Hindi, Marathi or Gujarati. The app is in English, your voice can be in your language.',
    search_placeholder: 'Search pomfret, prawns, crab...',
    shop_search_ph: 'Search fish or seller (e.g. pomfret, paplet, surmai)',
    act_buy_title: 'Buy Fresh Fish', act_buy_sub: 'Browse morning catch',
    act_bargain_title: 'Negotiate Price', act_bargain_sub: 'Bargain before confirming',
    act_auction_title: 'Live Auctions', act_auction_sub: 'Bid per kg at docks',
    act_sell_title: 'Sell by Voice', act_sell_sub: 'List catch in seconds',
    act_jobs_title: 'Find Work', act_jobs_sub: 'Daily & monthly jobs',
    shop_by_type: 'Shop by type', todays_catch: "Today's catch", see_all: 'See everything →',
    featured_vendors: 'Trusted dock vendors', meet_all_vendors: 'Meet all vendors →',
    cat_fresh: 'Fresh Seafood', cat_cook: 'Ready to Cook', cat_fry: 'Ready to Fry',
    cat_frozen: 'Frozen Seafood', cat_kits: 'Meal Kits', cat_acc: 'Accessories',
    how_it_works: 'How it works',
    step1_title: 'Speak or search', step1_desc: 'Say what fish you want in your language or type it in the search bar.',
    step2_title: 'Pick your fish', step2_desc: 'Browse fresh catches from local vendors. Listen to reviews & check freshness.',
    step3_title: 'Negotiate price', step3_desc: 'Chat or speak with the vendor, bargain the rate, and confirm your agreed price.',
    step4_title: 'Get it delivered', step4_desc: 'Fresh iced fish arrives at your door. Pay cash on delivery.',
    seller_pill: 'Zero commission for 3 months',
    seller_cta_title: 'Are you a fish vendor?',
    seller_cta_desc: 'List your daily catch with just your voice. No typing or smartphone expertise needed. Speak in Hindi, Marathi, Gujarati or Urdu — we turn it into a live shop listing.',
    start_selling: 'Start selling',
    back_shop: 'Back to shop', back: 'Back',
    vendors_title: 'Meet our vendors',
    vendors_desc: 'Fishermen, women fish vendors, local shops and restaurants. Buy straight from the person who caught or cut your fish.',
    auctions_title: 'Live fish auctions',
    auctions_desc: 'Fresh catch listed by sellers. Fish shops and restaurants bid per kg, the highest bid when the timer ends wins.',
    careers_title: 'Dariya Careers',
    careers_desc: 'Work and earning opportunities across the seafood chain. Pay, shifts and job type are shown up front. Browse roles and apply directly in one tap or with your voice.',
    orders_title: 'My orders', cart_title: 'Your cart', sell_title: 'Sell on Dariya Mart',
    btn_add: 'Add', btn_bargain: 'Bargain', btn_apply: 'Apply', btn_applied: '✓ Applied',
    footer_tagline: 'From Fishermen to Families.<br>One Digital Ocean.',
    footer_shop: 'Shop fish and accessories', footer_auctions: 'Live fish auctions', footer_careers: 'Dariya Careers',
    footer_seller: 'Become a seller', footer_vendors: 'Meet our vendors', footer_orders: 'Track an order'
  },
  hi: {
    nav_home: 'होम', nav_shop: 'दुकान', nav_vendors: 'विक्रेता', nav_auctions: 'नीलामी',
    nav_careers: 'रोज़गार', nav_orders: 'मेरे ऑर्डर', nav_sell: 'बेचें', nav_signin: 'लॉग इन',
    choose_lang: 'भाषा चुनें', notif_title: 'सूचनाएं', play_all: 'सब सुनें', listen: 'सुनें',
    listen_on_short: 'सुनने की सुविधा चालू', listen_catalog: 'सभी मछलियां सुनें',
    hero_badge: 'आज सुबह समुद्र से निकला ताज़ा माल',
    hero_title: 'समुद्र से ताज़ी मछली<br>सीधे आपके घर तक',
    hero_subtitle: 'मछली विक्रेताओं, मछुआरों और स्थानीय दुकानों से सीधे खरीदें। माइक पर टैप करें और हिंदी, मराठी या गुजराती में बोलें।',
    search_placeholder: 'पापलेट, झींगा, केकड़ा खोजें...',
    shop_search_ph: 'मछली या विक्रेता खोजें (जैसे सुरमई, पापलेट)',
    act_buy_title: 'ताज़ी मछली खरीदें', act_buy_sub: 'सुबह की ताज़ी पकड़ देखें',
    act_bargain_title: 'मोलभाव करें', act_bargain_sub: 'पक्का करने से पहले भाव तय करें',
    act_auction_title: 'लाइव नीलामी', act_auction_sub: 'बंदरगाह से प्रति किलो बोली लगाएं',
    act_sell_title: 'बोलकर बेचें', act_sell_sub: 'आवाज़ से लिस्टिंग बनाएं',
    act_jobs_title: 'काम खोजें', act_jobs_sub: 'दैनिक व मासिक नौकरियां',
    shop_by_type: 'श्रेणी के अनुसार खरीदें', todays_catch: 'आज की ताज़ी पकड़', see_all: 'सब देखें →',
    featured_vendors: 'विश्वसनीय स्थानीय विक्रेता', meet_all_vendors: 'सभी विक्रेता देखें →',
    cat_fresh: 'ताज़ा सीफूड', cat_cook: 'पकाने को तैयार', cat_fry: 'तलने को तैयार',
    cat_frozen: 'फ्रोज़न सीफूड', cat_kits: 'करी मील किट', cat_acc: 'उपकरण',
    how_it_works: 'यह कैसे काम करता है',
    step1_title: 'बोलें या खोजें', step1_desc: 'अपनी भाषा में बोलकर या लिखकर मनपसंद मछली खोजें।',
    step2_title: 'मछली चुनें', step2_desc: 'विक्रेताओं की ताज़ी मछलियां देखें, समीक्षा सुनें और ताज़गी जांचें।',
    step3_title: 'मोलभाव करें', step3_desc: 'विक्रेता से चैट या बात करके भाव तय करें और पक्का करें।',
    step4_title: 'होम डिलीवरी पाएं', step4_desc: 'बर्फ में पैक ताज़ी मछली घर पहुंचेगी। कैश ऑन डिलीवरी।',
    seller_pill: '3 महीने तक कोई कमीशन नहीं',
    seller_cta_title: 'क्या आप मछली विक्रेता हैं?',
    seller_cta_desc: 'सिर्फ अपनी आवाज़ से आज की पकड़ लिस्ट करें। टाइपिंग की जरूरत नहीं — हिंदी, मराठी या गुजराती में बोलें।',
    start_selling: 'बेचना शुरू करें',
    back_shop: 'दुकान पर वापस', back: 'वापस',
    vendors_title: 'हमारे स्थानीय विक्रेता',
    vendors_desc: 'मछुआरों, कोली महिला विक्रेताओं और स्थानीय मछली दुकानों से सीधे ताज़ी मछली खरीदें।',
    auctions_title: 'लाइव मछली नीलामी',
    auctions_desc: 'ताज़ी पकड़ पर प्रति किलो बोली लगाएं। समय खत्म होने पर सबसे ऊंची बोली जीतती है।',
    careers_title: 'दरिया करियर (रोज़गार)',
    careers_desc: 'मछली कटिंग, पैकिंग, डिलीवरी और क्वालिटी चेक में काम के अवसर। वेतन और शिफ्ट पहले से स्पष्ट।',
    orders_title: 'मेरे ऑर्डर', cart_title: 'आपकी टोकरी', sell_title: 'दरिया मार्ट पर बेचें',
    btn_add: 'जोड़ें', btn_bargain: 'मोलभाव', btn_apply: 'आवेदन करें', btn_applied: '✓ आवेदन हुआ',
    footer_tagline: 'मछुआरों से परिवारों तक।<br>एक डिजिटल महासागर।',
    footer_shop: 'मछली और उपकरण खरीदें', footer_auctions: 'लाइव मछली नीलामी', footer_careers: 'दरिया रोज़गार',
    footer_seller: 'विक्रेता बनें', footer_vendors: 'हमारे विक्रेता', footer_orders: 'ऑर्डर ट्रैक करें'
  },
  mr: {
    nav_home: 'मुख्यपृष्ठ', nav_shop: 'दुकान', nav_vendors: 'विक्रेते', nav_auctions: 'लिलाव',
    nav_careers: 'नोकऱ्या', nav_orders: 'माझ्या ऑर्डर्स', nav_sell: 'विका', nav_signin: 'लॉगिन',
    choose_lang: 'भाषा निवडा', notif_title: 'सूचना', play_all: 'सर्व ऐका', listen: 'ऐका',
    listen_on_short: 'ऐकणे सुरू आहे', listen_catalog: 'यादी मोठ्याने ऐका',
    hero_badge: 'आज सकाळची ताजी मासळी',
    hero_title: 'समुद्रातून ताजे मासे<br>थेट तुमच्या दारापर्यंत',
    hero_subtitle: 'कोळी बांधव, महिला विक्रेते आणि स्थानिक मासळी दुकानातून थेट खरेदी करा. माइक दाबून मराठी, हिंदी किंवा गुजरातीमध्ये बोला.',
    search_placeholder: 'पापलेट, कोळंबी, खेकडा शोधा...',
    shop_search_ph: 'मासा किंवा विक्रेता शोधा (उदा. सुरमई, पापलेट)',
    act_buy_title: 'ताजे मासे खरेदी', act_buy_sub: 'सकाळची ताजी मासळी पहा',
    act_bargain_title: 'भाव ठरवा (मोलभाव)', act_bargain_sub: 'ऑर्डरआधी भाव कमी करा',
    act_auction_title: 'थेट लिलाव', act_auction_sub: 'किलोमागे बोली लावा',
    act_sell_title: 'बोलून विका', act_sell_sub: 'आवाजातून माल नोंदवा',
    act_jobs_title: 'काम मिळवा', act_jobs_sub: 'रोजगार आणि शिफ्ट पहा',
    shop_by_type: 'प्रकारानुसार खरेदी', todays_catch: 'आजचा ताजा माल', see_all: 'सर्व पहा →',
    featured_vendors: 'विश्वासू कोळी विक्रेते', meet_all_vendors: 'सर्व विक्रेते पहा →',
    cat_fresh: 'ताजे मासे', cat_cook: 'शिजवण्यासाठी तयार', cat_fry: 'तळण्यासाठी तयार',
    cat_frozen: 'फ्रोझन मासे', cat_kits: 'करी किट', cat_acc: 'साहित्य',
    how_it_works: 'हे कसे काम करते',
    step1_title: 'बोला किंवा शोधा', step1_desc: 'तुमच्या भाषेत बोलून किंवा टाइप करून आवडीचे मासे शोधा.',
    step2_title: 'मासा निवडा', step2_desc: 'विक्रेत्यांची ताजी मासळी पहा आणि ग्राहकांचे अभिप्राय ऐका.',
    step3_title: 'भाव ठरवा', step3_desc: 'विक्रेत्याशी बोलून भाव कमी करा आणि सौदा पक्का करा.',
    step4_title: 'घरपोच डिलिव्हरी', step4_desc: 'बर्फातील ताजी मासळी दारात मिळेल. घरपोच रोख पैसे द्या.',
    seller_pill: '३ महिने शून्य कमिशन',
    seller_cta_title: 'तुम्ही मासळी विक्रेते आहात का?',
    seller_cta_desc: 'फक्त बोलून आजची मासळी नोंदवा. टायपिंगची गरज नाही — मराठी, हिंदी किंवा गुजरातीमध्ये बोला.',
    start_selling: 'विक्री सुरू करा',
    back_shop: 'दुकानात परत', back: 'मागे',
    vendors_title: 'आमचे स्थानिक विक्रेते',
    vendors_desc: 'कोळी बांधव आणि स्थानिक विक्रेत्यांकडून थेट ताजे मासे खरेदी करा.',
    auctions_title: 'थेट मासळी लिलाव',
    auctions_desc: 'ताज्या मासळीवर प्रति किलो बोली लावा. वेळ संपल्यावर सर्वाधिक बोली जिंकते.',
    careers_title: 'दरिया करिअर (नोकऱ्या)',
    careers_desc: 'मासे कापणे, पॅकिंग, डिलिव्हरी आणि तपासणी कामाच्या संधी. पगार आणि वेळ आधीच स्पष्ट.',
    orders_title: 'माझ्या ऑर्डर्स', cart_title: 'तुमची पिशवी', sell_title: 'दरिया मार्टवर विका',
    btn_add: 'जोडा', btn_bargain: 'भाव ठरवा', btn_apply: 'अर्ज करा', btn_applied: '✓ अर्ज केला',
    footer_tagline: 'कोळ्यांपासून कुटुंबांपर्यंत.<br>एक डिजिटल महासागर.',
    footer_shop: 'मासे व साहित्य खरेदी', footer_auctions: 'थेट लिलाव', footer_careers: 'दरिया नोकऱ्या',
    footer_seller: 'विक्रेते व्हा', footer_vendors: 'आमचे विक्रेते', footer_orders: 'ऑर्डर पहा'
  },
  gu: {
    nav_home: 'હોમ', nav_shop: 'દુકાન', nav_vendors: 'વિક્રેતા', nav_auctions: 'હરાજી',
    nav_careers: 'નોકરી', nav_orders: 'મારા ઓર્ડર', nav_sell: 'વેચો', nav_signin: 'સાઇન ઇન',
    choose_lang: 'ભાષા પસંદ કરો', notif_title: 'સૂચનાઓ', play_all: 'બધું સાંભળો', listen: 'સાંભળો',
    listen_on_short: 'સાંભળવાનું ચાલુ છે', listen_catalog: 'બધી માછલી સાંભળો',
    hero_badge: 'આજે સવારનો તાજો શિકાર',
    hero_title: 'સમુદ્રમાંથી તાજી માછલી<br>સીધી તમારા ઘર સુધી',
    hero_subtitle: 'માછીમારો અને સ્થાનિક વિક્રેતાઓ પાસેથી સીધી ખરીદી કરો. માઇક પર ટેપ કરી ગુજરાતી, હિન્દી કે મરાઠીમાં બોલો.',
    search_placeholder: 'પાપલેટ, ઝીંગા, કરચલો શોધો...',
    shop_search_ph: 'માછલી અથવા વિક્રેતા શોધો',
    act_buy_title: 'તાજી માછલી ખરીદો', act_buy_sub: 'સવારનો તાજો માલ જુઓ',
    act_bargain_title: 'ભાવતાલ કરો', act_bargain_sub: 'કન્ફર્મ પહેલા ભાવ નક્કી કરો',
    act_auction_title: 'લાઇવ હરાજી', act_auction_sub: 'કિલો દીઠ બોલી લગાવો',
    act_sell_title: 'બોલીને વેચો', act_sell_sub: 'અવાજથી લિસ્ટિંગ બનાવો',
    act_jobs_title: 'કામ શોધો', act_jobs_sub: 'રોજગાર અને શિફ્ટ જુઓ',
    shop_by_type: 'પ્રકાર પ્રમાણે ખરીદો', todays_catch: 'આજની તાજી પકડ', see_all: 'બધું જુઓ →',
    featured_vendors: 'વિશ્વાસુ વિક્રેતાઓ', meet_all_vendors: 'બધા વિક્રેતા જુઓ →',
    cat_fresh: 'તાજું સીફૂડ', cat_cook: 'રાંધવા તૈયાર', cat_fry: 'તળવા તૈયાર',
    cat_frozen: 'ફ્રોઝન સીફૂડ', cat_kits: 'કરી કિટ', cat_acc: 'સાધનો',
    how_it_works: 'કેવી રીતે કામ કરે છે',
    step1_title: 'બોલો અથવા શોધો', step1_desc: 'તમારી ભાષામાં બોલીને કે લખીને માછલી શોધો.',
    step2_title: 'માછલી પસંદ કરો', step2_desc: 'તાજી માછલી જુઓ અને ગ્રાહકોના રિવ્યુ સાંભળો.',
    step3_title: 'ભાવતાલ કરો', step3_desc: 'વિક્રેતા સાથે વાત કરીને ભાવ નક્કી કરો.',
    step4_title: 'ઘરે ડિલિવરી મેળવો', step4_desc: 'બરફમાં તાજી માછલી ઘરે આવશે. કેશ ઓન ડિલિવરી.',
    seller_pill: '3 મહિના શૂન્ય કમિશન',
    seller_cta_title: 'શું તમે માછલી વિક્રેતા છો?',
    seller_cta_desc: 'ફક્ત અવાજથી તમારો માલ લિસ્ટ કરો. ટાઈપિંગની જરૂર નથી.',
    start_selling: 'વેચવાનું શરૂ કરો',
    back_shop: 'દુકાન પર પાછા', back: 'પાછા',
    vendors_title: 'અમારા વિક્રેતાઓ',
    vendors_desc: 'માછીમારો અને સ્થાનિક દુકાનો પાસેથી સીધી તાજી માછલી ખરીદો.',
    auctions_title: 'લાઇવ માછલી હરાજી',
    auctions_desc: 'તાજી માછલી પર પ્રતિ કિલો બોલી લગાવો.',
    careers_title: 'દરિયા કરિયર',
    careers_desc: 'માછલી કટિંગ, પેકિંગ અને ડિલિવરીની નોકરીઓ. પગાર અને સમય પહેલેથી સ્પષ્ટ.',
    orders_title: 'મારા ઓર્ડર', cart_title: 'તમારી કાર્ટ', sell_title: 'દરિયા માર્ટ પર વેચો',
    btn_add: 'ઉમેરો', btn_bargain: 'ભાવતાલ', btn_apply: 'અરજી કરો', btn_applied: '✓ અરજી થઈ',
    footer_tagline: 'માછીમારોથી પરિવારો સુધી.<br>એક ડિજિટલ મહાસાગર.',
    footer_shop: 'માછલી અને સાધનો ખરીદો', footer_auctions: 'લાઇવ હરાજી', footer_careers: 'દરિયા નોકરીઓ',
    footer_seller: 'વિક્રેતા બનો', footer_vendors: 'અમારા વિક્રેતાઓ', footer_orders: 'ઓર્ડર ટ્રેક કરો'
  },
  ur: {
    nav_home: 'ہوم', nav_shop: 'دکان', nav_vendors: 'فروشندے', nav_auctions: 'نیلامی',
    nav_careers: 'نوکریاں', nav_orders: 'میرے آرڈر', nav_sell: 'بیچیں', nav_signin: 'سائن ان',
    choose_lang: 'زبان منتخب کریں', notif_title: 'اطلاعات', play_all: 'سب سنیں', listen: 'سنیں',
    listen_on_short: 'سننے کی سہولت آن', listen_catalog: 'فہرست سنیں',
    hero_badge: 'آج صبح کا تازہ شکار',
    hero_title: 'سمندر سے تازہ مچھلی<br>آپ کی دہلیز تک',
    hero_subtitle: 'ماہی گیروں اور مقامی مچھلی فروشوں سے براہ راست خریدیں۔ مائیک پر ٹیپ کریں اور اردو، ہندی یا مراٹھی میں بولیں۔',
    search_placeholder: 'پاپلیٹ، جھینگا، کیکڑا تلاش کریں...',
    shop_search_ph: 'مچھلی یا دکان تلاش کریں',
    act_buy_title: 'تازہ مچھلی خریدیں', act_buy_sub: 'صبح کا تازہ مال دیکھیں',
    act_bargain_title: 'مول بھاؤ کریں', act_bargain_sub: 'تصدیق سے پہلے قیمت طے کریں',
    act_auction_title: 'لائیو نیلامی', act_auction_sub: 'فی کلو بولی لگائیں',
    act_sell_title: 'بول کر بیچیں', act_sell_sub: 'آواز سے لسٹنگ بنائیں',
    act_jobs_title: 'کام تلاش کریں', act_jobs_sub: 'روزانہ اور ماہانہ نوکریاں',
    shop_by_type: 'قسم کے مطابق خریدیں', todays_catch: 'آج کی تازہ پکڑ', see_all: 'سب دیکھیں ←',
    featured_vendors: 'مقامی مچھلی فروش', meet_all_vendors: 'تمام فروشندے دیکھیں ←',
    cat_fresh: 'تازہ سی فوڈ', cat_cook: 'پکانے کو تیار', cat_fry: 'تلنے کو تیار',
    cat_frozen: 'فروزن مچھلی', cat_kits: 'کری کٹ', cat_acc: 'آلات',
    how_it_works: 'یہ کیسے کام کرتا ہے',
    step1_title: 'بولیں یا تلاش کریں', step1_desc: 'اپنی زبان میں بول کر یا لکھ کر مچھلی تلاش کریں۔',
    step2_title: 'مچھلی منتخب کریں', step2_desc: 'تازہ مچھلی دیکھیں اور تبصرے سنیں۔',
    step3_title: 'قیمت طے کریں', step3_desc: 'فروشندے سے بات کر کے مناسب قیمت طے کریں۔',
    step4_title: 'گھر پر ڈلیوری', step4_desc: 'برف میں پیک تازہ مچھلی گھر پہنچے گی۔ کیش آن ڈلیوری۔',
    seller_pill: '3 ماہ تک صفر کمیشن',
    seller_cta_title: 'کیا آپ مچھلی فروش ہیں؟',
    seller_cta_desc: 'صرف اپنی آواز سے آج کی مچھلی لسٹ کریں۔ ٹائپنگ کی ضرورت نہیں۔',
    start_selling: 'بیچنا شروع کریں',
    back_shop: 'دکان پر واپس', back: 'واپس',
    vendors_title: 'ہمارے مقامی فروشندے',
    vendors_desc: 'ماہی گیروں اور مقامی دکانوں سے براہ راست تازہ مچھلی خریدیں۔',
    auctions_title: 'لائیو مچھلی نیلامی',
    auctions_desc: 'تازہ مچھلی پر فی کلو بولی لگائیں۔',
    careers_title: 'دریا کیریئرز',
    careers_desc: 'مچھلی کٹنگ، پیکنگ اور ڈلیوری کے مواقع۔ تنخواہ اور اوقات واضح ہیں۔',
    orders_title: 'میرے آرڈر', cart_title: 'آپ کی ٹوکری', sell_title: 'دریا مارٹ پر بیچیں',
    btn_add: 'شامل کریں', btn_bargain: 'مول بھاؤ', btn_apply: 'درخواست دیں', btn_applied: '✓ جمع ہو گئی',
    footer_tagline: 'ماہی گیروں سے خاندانوں تک۔<br>ایک ڈیجیٹل سمندر۔',
    footer_shop: 'مچھلی اور آلات خریدیں', footer_auctions: 'لائیو نیلامی', footer_careers: 'دریا نوکریاں',
    footer_seller: 'فروشندہ بنیں', footer_vendors: 'ہمارے فروشندے', footer_orders: 'آرڈر دیکھیں'
  }
};

// ===== APP STATE =====
let cart = [];
let orders = [];
let jobApplications = [];
let notifications = [
  { id: 1, text: "Morning catch landed at Worli Koliwada: Silver Pomfret & Surmai fresh from the boats!", time: "Just now" },
  { id: 2, text: "Live auction ending in 45 minutes: Bangda Mackerel 100 kg crate at Sassoon Dock.", time: "10m ago" }
];
let currentPage = 'home';
let currentCategory = 'All';
let currentVendorFilter = null;
let currentProduct = null;
let currentLang = 'en';
let voiceLang = 'hi-IN';
let listenMode = false;
let recognition = null;
let activeVoiceTargetId = null;
let synth = window.speechSynthesis;

// Bargaining state
let negotiateState = {
  productId: 1,
  qty: 2,
  vendorPrice: 650,
  floorPrice: 550,
  agreed: false,
  messages: []
};

// Voice draft & job modal state
let pendingVoiceDraft = null;
let activeJobForModal = null;
let sellerProducts = [];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  renderTodaysCatch();
  renderHomeVendorsStrip();
  renderShopProducts();
  renderVendors();
  renderAuctions();
  renderJobs('All');
  renderNotificationsDrawer();
  renderSellerDashboard();
  updateCartCount();
  initScrollListener();
  initVoiceRecognition();
  startAuctionTicker();
});

// ===== NAVIGATION =====
function navigateTo(page, param) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const navLink = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (navLink) navLink.classList.add('active');

  if (page === 'shop') {
    if (typeof param === 'string') {
      currentVendorFilter = null;
      filterByCategory(param);
    } else if (typeof param === 'object' && param && param.vendorId) {
      currentVendorFilter = param.vendorId;
      currentCategory = 'All';
      document.querySelectorAll('#shopTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.cat === 'All'));
      renderShopProducts();
    } else if (!param) {
      renderShopProducts();
    }
  } else if (page === 'product') {
    renderProductDetail(param || 1);
  } else if (page === 'negotiate') {
    renderNegotiate(param || 1);
  } else if (page === 'sell') {
    renderSellerDashboard();
  }

  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) {
    pageEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  currentPage = page;
  document.getElementById('navLinks').classList.remove('show');
}

function handleHeroSearch() {
  const q = document.getElementById('heroSearch').value.trim();
  navigateTo('shop', 'All');
  document.getElementById('shopSearch').value = q;
  filterProducts();
}

// ===== HELPER: TRANSLATED STRINGS =====
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function getLocalizedFishName(product) {
  const map = { hi: 'nameHi', mr: 'nameMr', gu: 'nameGu', ur: 'nameUr' };
  const field = map[currentLang];
  return field ? (product[field] || product.name) : '';
}

function matchProductImageByText(text) {
  const low = (text || '').toLowerCase();
  if (low.includes('surmai') || low.includes('सुरमई') || low.includes('સુરમાઈ')) return 'assets/images/surmai-steaks.jpg';
  if (low.includes('pomfret') || low.includes('paplet') || low.includes('पापलेट') || low.includes('પાપલેટ')) return 'assets/images/silver-pomfret.jpg';
  if (low.includes('prawn') || low.includes('kolambi') || low.includes('jhinga') || low.includes('कोळंबी') || low.includes('झींगा')) return 'assets/images/tiger-prawns.jpg';
  if (low.includes('crab') || low.includes('khekda') || low.includes('खेकडा') || low.includes('केकड़ा')) return 'assets/images/mud-crab.jpg';
  if (low.includes('bangda') || low.includes('mackerel') || low.includes('बांगडा')) return 'assets/images/bangda-mackerel.jpg';
  if (low.includes('bombil') || low.includes('बोंबील') || low.includes('बॉम्बिल')) return 'assets/images/bombil-fry.jpg';
  if (low.includes('rawas') || low.includes('salmon') || low.includes('रावस')) return 'assets/images/rawas-salmon.jpg';
  if (low.includes('squid') || low.includes('calamari')) return 'assets/images/squid-rings.jpg';
  return 'assets/images/silver-pomfret.jpg';
}

// ===== PRODUCT RENDERING =====
function renderProductCard(product) {
  const localName = getLocalizedFishName(product);
  return `
    <div class="product-card" onclick="navigateTo('product', ${product.id})">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" class="product-photo" loading="lazy">
        <span class="product-badge">${product.category}</span>
        <span class="product-fresh-tag">${product.freshTag || 'Fresh Catch'}</span>
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        ${localName ? `<div class="product-local-name">${localName}</div>` : ''}
        <div class="product-desc">${product.desc}</div>
        <div class="product-vendor">by <span>${product.vendor}</span> · ${product.location}</div>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
          <span>${product.rating} (${product.reviewsCount})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">₹${product.price} <small>/ ${product.unit}</small></div>
          <div class="product-actions">
            <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">${t('btn_add')}</button>
            <button class="btn-negotiate" onclick="event.stopPropagation(); navigateTo('negotiate', ${product.id})">${t('btn_bargain')}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderTodaysCatch() {
  const grid = document.getElementById('todaysCatch');
  const featured = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[4], PRODUCTS[7]]; // Pomfret, Surmai, Tiger Prawns, Mud Crab
  grid.innerHTML = featured.map(renderProductCard).join('');
}

function renderHomeVendorsStrip() {
  const el = document.getElementById('homeVendorsStrip');
  if (!el) return;
  el.innerHTML = VENDORS.map(v => `
    <div class="vendor-card" style="cursor:pointer;" onclick="browseVendorShop(${v.id})">
      <div class="vendor-card-photo">
        <img src="${v.image}" alt="${v.name}" loading="lazy">
      </div>
      <div class="vendor-card-body">
        <span class="vendor-type">${v.type}</span>
        <div class="vendor-name" style="font-size:17px;">${v.name}</div>
        <div class="vendor-loc">📍 ${v.location}</div>
        <span class="vendor-link" style="font-size:13px;">Browse catch →</span>
      </div>
    </div>
  `).join('');
}

function browseVendorShop(vendorId) {
  navigateTo('shop', { vendorId });
}

function clearVendorFilter() {
  currentVendorFilter = null;
  renderShopProducts();
}

function renderShopProducts() {
  const grid = document.getElementById('shopProducts');
  const filterTag = document.getElementById('vendorFilterTag');
  let filtered = [...PRODUCTS];

  if (currentVendorFilter !== null) {
    const v = VENDORS.find(x => x.id === currentVendorFilter);
    filtered = filtered.filter(p => p.vendorId === currentVendorFilter);
    filterTag.style.display = 'block';
    filterTag.innerHTML = `Showing catch from <strong>${v ? v.name : 'Vendor'}</strong> · <a href="#" onclick="clearVendorFilter(); return false;" style="text-decoration:underline;">Show all vendors</a>`;
  } else {
    filterTag.style.display = 'none';
  }

  if (currentCategory !== 'All') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  const searchTerm = (document.getElementById('shopSearch')?.value || '').toLowerCase().trim();
  if (searchTerm) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.desc.toLowerCase().includes(searchTerm) ||
      p.vendor.toLowerCase().includes(searchTerm) ||
      (p.aliases && p.aliases.some(a => searchTerm.includes(a) || a.includes(searchTerm)))
    );
  }

  const locTerm = (document.getElementById('locationSearch')?.value || '').toLowerCase().trim();
  if (locTerm) {
    filtered = filtered.filter(p => p.location.toLowerCase().includes(locTerm));
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>No matching fish found</h3><p>Try clearing search or picking "All" categories.</p><button class="btn btn-primary" onclick="resetShopFilters()">Show all catch</button></div>`;
    return;
  }

  grid.innerHTML = filtered.map(renderProductCard).join('');
}

function resetShopFilters() {
  currentVendorFilter = null;
  currentCategory = 'All';
  document.getElementById('shopSearch').value = '';
  document.getElementById('locationSearch').value = '';
  document.querySelectorAll('#shopTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.cat === 'All'));
  document.getElementById('shopPageTitle').textContent = 'All Seafood';
  renderShopProducts();
}

function renderProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  currentProduct = product;

  const container = document.getElementById('productDetail');
  const vendor = VENDORS.find(v => v.id === product.vendorId) || { image: 'assets/images/vendor-sunita.jpg', name: product.vendor };
  const reviews = product.reviews || [];

  container.innerHTML = `
    <div class="product-detail-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-detail-info">
      <span class="job-type-badge">${product.category} · ${product.freshTag || 'Fresh Catch'}</span>
      <h1>${product.name}</h1>
      <p class="detail-desc">${product.desc}</p>
      <div class="detail-vendor">
        <div class="detail-vendor-avatar"><img src="${vendor.image}" alt="${product.vendor}"></div>
        <div style="flex:1;">
          <div class="detail-vendor-name">${product.vendor}</div>
          <div class="detail-vendor-loc">📍 ${product.location}</div>
        </div>
        <button class="review-listen" onclick="speakText('${product.name} from ${product.vendor} at ${product.location}. Price is ${product.price} rupees per ${product.unit}.')">
          🔊 Listen
        </button>
      </div>
      <div class="product-rating" style="font-size:15px;">
        <span class="stars" style="font-size:18px;">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
        <span>${product.rating} (${product.reviewsCount} reviews)</span>
      </div>
      <div class="detail-price">₹${product.price} <small>/ ${product.unit}</small></div>
      <p style="font-size:13px;color:var(--gray-500);margin-bottom:18px;">Available right now: ${product.available} ${product.unit}</p>
      <div class="detail-actions">
        <div class="qty-selector">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <span class="qty-value" id="qtyValue">1</span>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>
        <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, parseInt(document.getElementById('qtyValue').textContent))">
          Add to cart · ₹${product.price}
        </button>
        <button class="btn btn-outline" onclick="navigateTo('negotiate', ${product.id})">
          💬 Negotiate price
        </button>
      </div>

      <div class="reviews-section">
        <div class="reviews-header-row">
          <h3 style="font-family:var(--font-display);font-size:18px;color:var(--navy);">Customer reviews</h3>
          <button class="review-listen" onclick="playAllProductReviews(${product.id})">
            🔊 Play all reviews
          </button>
        </div>
        ${reviews.map(r => `
          <div class="review-card">
            <div class="review-header">
              <span class="review-author">${r.author} <span class="stars" style="font-size:13px;">${'★'.repeat(r.rating)}</span></span>
              <button class="review-listen" onclick="speakText('${r.author} rated ${r.rating} stars and says: ${r.text.replace(/'/g, "\\'")}')">
                🔊 Listen
              </button>
            </div>
            <p class="review-text">${r.text}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function playAllProductReviews(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || !product.reviews?.length) return;
  const script = product.reviews.map(r => `${r.author} says: ${r.text}`).join(' Next review: ');
  speakText(`Customer reviews for ${product.name}. ${script}`);
}

// ===== VENDORS PAGE =====
function renderVendors() {
  const grid = document.getElementById('vendorsGrid');
  grid.innerHTML = VENDORS.map(v => `
    <div class="vendor-card">
      <div class="vendor-card-photo">
        <img src="${v.image}" alt="${v.name}" loading="lazy">
      </div>
      <div class="vendor-card-body">
        <span class="vendor-type">${v.type} · ★ ${v.rating}</span>
        <div class="vendor-name">${v.name}</div>
        <div class="vendor-owner">${v.owner} · <span style="color:var(--gray-400);font-weight:400;">${v.years}</span></div>
        <div class="vendor-loc">📍 ${v.location}</div>
        <div class="vendor-desc">${v.desc}</div>
        <div class="vendor-card-footer">
          <a class="vendor-link" onclick="browseVendorShop(${v.id})">Browse the shop →</a>
          <button class="review-listen" onclick="speakText('${v.name} run by ${v.owner} at ${v.location}. ${v.desc.replace(/'/g, "\\'")}')">
            🔊 Listen
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== LIVE AUCTIONS =====
function formatCountdown(secs) {
  if (secs <= 0) return 'Ended';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}h ${m}m ${s}s left`;
  return `${m}m ${s}s left`;
}

function renderAuctions() {
  const grid = document.getElementById('auctionsGrid');
  grid.innerHTML = AUCTIONS.map(a => {
    const activeBid = a.currentBid || a.minBid;
    return `
      <div class="auction-card">
        <div class="auction-photo">
          <img src="${a.image}" alt="${a.fish}" loading="lazy">
          <span class="auction-status ${a.status}">
            <span class="dot"></span>
            <span id="aucTimer-${a.id}">${a.status === 'live' ? formatCountdown(a.secondsLeft) : 'Ended'}</span>
          </span>
        </div>
        <div class="auction-body">
          <div class="auction-fish">${a.fish}</div>
          <div class="auction-meta">${a.qty} ${a.unit} · ${a.location} · by ${a.vendor}</div>
          <div class="auction-price">₹${activeBid} <small>/${a.unit}</small></div>
          <div class="auction-bids">
            ${a.bids > 0 ? `${a.bids} bid${a.bids > 1 ? 's' : ''} · highest ₹${activeBid}/${a.unit}` : `No bids yet · minimum ₹${a.minBid}/${a.unit}`}
          </div>
          <div class="auction-bid-controls">
            ${a.status === 'live' ? `
              <input type="number" id="bidInput-${a.id}" class="auction-bid-input" value="${activeBid + 25}" min="${activeBid + 1}">
              <button class="btn-bid" onclick="placeBid(${a.id})">🔨 Place Bid</button>
            ` : `
              <button class="btn-bid" disabled>Closed</button>
            `}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function startAuctionTicker() {
  setInterval(() => {
    AUCTIONS.forEach(a => {
      if (a.status === 'live' && a.secondsLeft > 0) {
        a.secondsLeft -= 1;
        const el = document.getElementById(`aucTimer-${a.id}`);
        if (el) el.textContent = formatCountdown(a.secondsLeft);
        if (a.secondsLeft <= 0) {
          a.status = 'ended';
          renderAuctions();
        }
      }
    });
  }, 1000);
}

function placeBid(auctionId) {
  const auction = AUCTIONS.find(a => a.id === auctionId);
  if (!auction || auction.status === 'ended') return;
  const currentFloor = auction.currentBid || auction.minBid;
  const input = document.getElementById(`bidInput-${auction.id}`);
  const val = parseInt(input?.value || '0', 10);

  if (!val || val <= currentFloor) {
    showNotification(`Your bid must be higher than ₹${currentFloor}/${auction.unit}.`);
    return;
  }

  auction.currentBid = val;
  auction.bids += 1;
  renderAuctions();
  showNotification(`Bid placed! You are leading at ₹${val}/${auction.unit} for ${auction.fish}.`);
}

// ===== JOBS & APPLICATIONS =====
function renderJobs(filter) {
  const list = document.getElementById('jobsList');
  let filtered = JOBS;
  if (filter && filter !== 'All') {
    filtered = JOBS.filter(j => j.type === filter);
  }
  list.innerHTML = filtered.map(j => {
    const isApplied = jobApplications.some(app => app.jobId === j.id);
    return `
      <div class="job-card">
        <div>
          <span class="job-type-badge">${j.jobType}</span>
          <div class="job-title">${j.title}</div>
          <div class="job-company">${j.company}</div>
          <div class="job-details">
            <span>📍 ${j.location}</span>
            <span>💰 ₹${j.pay} ${j.payUnit}</span>
            <span>🕐 ${j.shift}</span>
          </div>
          <div class="job-reqs">Needs: ${j.req}</div>
        </div>
        <div class="job-actions">
          <button class="review-listen" onclick="speakText('${j.title} at ${j.company}, ${j.location}. Pay is ${j.pay} rupees ${j.payUnit}. Shift ${j.shift}. Requirements: ${j.req}')">
            🔊 Listen
          </button>
          <button class="btn-apply ${isApplied ? 'applied' : ''}" ${isApplied ? 'disabled' : ''} onclick="openJobModal(${j.id})">
            ${isApplied ? t('btn_applied') : t('btn_apply')}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openJobModal(jobId) {
  const job = JOBS.find(j => j.id === jobId);
  if (!job) return;
  activeJobForModal = job;
  document.getElementById('jobModalTitle').textContent = `Apply: ${job.title}`;
  document.getElementById('jobModalMeta').textContent = `${job.company} · ${job.location} · ₹${job.pay} ${job.payUnit} · ${job.shift}`;
  document.getElementById('jobModal').classList.add('show');
}

function closeJobModal() {
  document.getElementById('jobModal').classList.remove('show');
}

function submitJobApplication() {
  if (!activeJobForModal) return;
  const name = document.getElementById('jobAppName').value.trim() || 'Applicant';
  const phone = document.getElementById('jobAppPhone').value.trim() || '+91 98765 43210';
  const note = document.getElementById('jobAppNote').value.trim() || 'Available immediately';

  jobApplications.unshift({
    id: `APP${Date.now().toString().slice(-5)}`,
    jobId: activeJobForModal.id,
    title: activeJobForModal.title,
    company: activeJobForModal.company,
    location: activeJobForModal.location,
    pay: `₹${activeJobForModal.pay} ${activeJobForModal.payUnit}`,
    name, phone, note,
    date: new Date().toLocaleDateString('en-IN')
  });

  closeJobModal();
  renderJobs('All');
  renderApplications();
  showNotification(`Application submitted for "${activeJobForModal.title}" at ${activeJobForModal.company}!`);
}

function renderApplications() {
  const badge = document.getElementById('appsCountBadge');
  if (badge) badge.textContent = jobApplications.length;

  const emptyEl = document.getElementById('emptyApplications');
  const listEl = document.getElementById('applicationsList');
  if (!emptyEl || !listEl) return;

  if (jobApplications.length === 0) {
    emptyEl.style.display = 'block';
    listEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  listEl.style.display = 'flex';
  listEl.innerHTML = jobApplications.map(app => `
    <div class="order-card">
      <div class="order-header">
        <span class="order-id">Application #${app.id} · ${app.date}</span>
        <span class="order-status confirmed">✓ Submitted</span>
      </div>
      <div class="order-item-name" style="font-size:16px;">${app.title}</div>
      <div class="order-item-detail" style="margin:4px 0 8px;">${app.company} · 📍 ${app.location} · ${app.pay}</div>
      <div style="font-size:13px;color:var(--gray-600);">Applicant: ${app.name} (${app.phone}) — "${app.note}"</div>
    </div>
  `).join('');
}

// ===== INTERACTIVE PRICE NEGOTIATION (BARGAIN BEFORE CONFIRMING) =====
function renderNegotiate(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  currentProduct = product;

  negotiateState = {
    productId: product.id,
    qty: 2,
    listedPrice: product.price,
    vendorPrice: product.price,
    floorPrice: Math.round(product.price * 0.85),
    agreed: false,
    messages: [
      {
        sender: 'received',
        text: `Namaste! I'm ${product.vendor}. Today's fresh ${product.name} is listed at ₹${product.price}/${product.unit}. Tell me your price or quantity to make a deal!`
      }
    ]
  };

  paintNegotiateUI();
}

function paintNegotiateUI() {
  const product = PRODUCTS.find(p => p.id === negotiateState.productId);
  if (!product) return;
  const container = document.getElementById('negotiateContainer');
  const offer85 = Math.round(product.price * 0.85);
  const offer90 = Math.round(product.price * 0.90);
  const offer95 = Math.round(product.price * 0.95);
  const totalAtDeal = negotiateState.vendorPrice * negotiateState.qty;

  container.innerHTML = `
    <div class="negotiate-header">
      <div class="negotiate-product-left">
        <div class="negotiate-product-img"><img src="${product.image}" alt="${product.name}"></div>
        <div class="negotiate-product-info">
          <h3>${product.name}</h3>
          <p>Listed at ₹${product.price}/${product.unit} by ${product.vendor} (${product.location})</p>
        </div>
      </div>
      <div class="qty-selector">
        <button class="qty-btn" onclick="changeNegotiateQty(-1)">−</button>
        <span class="qty-value">${negotiateState.qty} ${product.unit}</span>
        <button class="qty-btn" onclick="changeNegotiateQty(1)">+</button>
      </div>
    </div>

    <div class="deal-status-bar ${negotiateState.agreed ? 'agreed' : ''}">
      <div class="deal-status-text">
        ${negotiateState.agreed
          ? `✅ Deal Agreed: ₹${negotiateState.vendorPrice}/${product.unit} × ${negotiateState.qty} ${product.unit} = ₹${totalAtDeal}`
          : `💬 Current Vendor Offer: ₹${negotiateState.vendorPrice}/${product.unit} (Listed ₹${product.price})`
        }
      </div>
      <button class="btn btn-success" onclick="confirmNegotiatedDeal()">
        ✓ Confirm ₹${negotiateState.vendorPrice}/${product.unit} &amp; Add to Cart
      </button>
    </div>

    <div class="negotiate-controls-row">
      <div class="negotiate-quick-offers">
        <span style="font-size:13px;color:var(--gray-500);">Quick bargain:</span>
        <button class="quick-offer" onclick="sendNegotiateOffer(${offer85})">Offer ₹${offer85}</button>
        <button class="quick-offer" onclick="sendNegotiateOffer(${offer90})">Offer ₹${offer90}</button>
        <button class="quick-offer" onclick="sendNegotiateOffer(${offer95})">Offer ₹${offer95}</button>
      </div>
    </div>

    <div class="chat-messages" id="chatMessages">
      ${negotiateState.messages.map(m => `
        <div class="chat-message ${m.sender}">
          <div class="chat-bubble">${m.text}</div>
          ${m.sender === 'received' ? `
            <button class="chat-listen-btn" onclick="speakText('${m.text.replace(/'/g, "\\'")}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 010 7.07"/>
              </svg>
            </button>
          ` : ''}
        </div>
      `).join('')}
    </div>

    <div class="chat-input-area">
      <input type="text" class="chat-input" id="chatInput" placeholder="Type your offer (e.g. '590' or 'Can you do ₹600?')..." onkeydown="if(event.key==='Enter') sendChatMessage()">
      <button class="voice-btn-sm" onclick="startVoiceInput('chatInput', event)" title="Speak offer">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
          <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/>
          <path d="M19 10v2a7 7 0 01-14 0v-2"/>
        </svg>
      </button>
      <button class="btn btn-primary" onclick="sendChatMessage()">Send Offer</button>
    </div>
  `;

  const box = document.getElementById('chatMessages');
  if (box) box.scrollTop = box.scrollHeight;
}

function changeNegotiateQty(delta) {
  negotiateState.qty = Math.max(1, Math.min(25, negotiateState.qty + delta));
  paintNegotiateUI();
}

function sendNegotiateOffer(price) {
  const input = document.getElementById('chatInput');
  input.value = `Can you do ₹${price} per ${currentProduct.unit} for ${negotiateState.qty} ${currentProduct.unit}?`;
  sendChatMessage();
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const message = (input?.value || '').trim();
  if (!message) return;

  negotiateState.messages.push({ sender: 'sent', text: message });
  paintNegotiateUI();

  // Extract offered number from message
  const numMatch = message.match(/\d{2,5}/);
  const offered = numMatch ? parseInt(numMatch[0], 10) : null;
  const product = PRODUCTS.find(p => p.id === negotiateState.productId);

  setTimeout(() => {
    let reply = '';
    if (offered && offered >= Math.round(product.price * 0.91)) {
      negotiateState.vendorPrice = offered;
      negotiateState.agreed = true;
      reply = `Done! 🤝 ₹${offered}/${product.unit} for ${negotiateState.qty} ${product.unit} works for me. Click "Confirm & Add to Cart" above to lock in this rate!`;
    } else if (offered && offered >= negotiateState.floorPrice) {
      const counter = Math.round((offered + negotiateState.vendorPrice) / 2);
      negotiateState.vendorPrice = counter;
      if (negotiateState.qty >= 3 && offered >= Math.round(product.price * 0.87)) {
        negotiateState.vendorPrice = offered;
        negotiateState.agreed = true;
        reply = `Since you are taking ${negotiateState.qty} ${product.unit}, OK — deal agreed at ₹${offered}/${product.unit}! Confirm above to add to your cart.`;
      } else {
        reply = `₹${offered} is slightly tight for today's catch, bhai. Let's meet in the middle at ₹${counter}/${product.unit}. Click Confirm above if that works!`;
      }
    } else if (offered) {
      const best = Math.round(product.price * 0.88);
      negotiateState.vendorPrice = best;
      reply = `₹${offered} is below our dock boat cost today! The lowest I can go is ₹${best}/${product.unit} with free cleaning. Shall we confirm at ₹${best}?`;
    } else {
      const best = Math.round(product.price * 0.92);
      negotiateState.vendorPrice = best;
      reply = `For today's fresh catch, I can give you a special rate of ₹${best}/${product.unit} with complimentary cleaning. Click Confirm above or type a counteroffer!`;
    }

    negotiateState.messages.push({ sender: 'received', text: reply });
    paintNegotiateUI();
    showNotification(`${product.vendor} replied: ₹${negotiateState.vendorPrice}/${product.unit}`);
    if (listenMode) speakText(reply);
  }, 650);
}

function confirmNegotiatedDeal() {
  const product = PRODUCTS.find(p => p.id === negotiateState.productId);
  if (!product) return;
  addToCart(product.id, negotiateState.qty, negotiateState.vendorPrice);
  navigateTo('cart');
}

// ===== CART =====
function addToCart(productId, qty = 1, negotiatedPrice = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.productId === productId && item.negotiatedPrice === negotiatedPrice);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId, qty, negotiatedPrice });
  }

  updateCartCount();
  renderCartItems();

  if (negotiatedPrice && negotiatedPrice < product.price) {
    showNotification(`Bargained deal added! ${product.name} at ₹${negotiatedPrice}/${product.unit} (saved ₹${product.price - negotiatedPrice}/${product.unit}).`);
  } else {
    showNotification(`${product.name} added to cart!`);
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCartItems();
}

function updateCartQty(index, delta) {
  const item = cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(index);
    return;
  }
  updateCartCount();
  renderCartItems();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = count;
}

function renderCartItems() {
  const emptyCart = document.getElementById('emptyCart');
  const cartItems = document.getElementById('cartItems');
  const cartItemsList = document.getElementById('cartItemsList');
  const savingsBanner = document.getElementById('cartSavingsBanner');

  if (cart.length === 0) {
    emptyCart.style.display = 'block';
    cartItems.style.display = 'none';
    return;
  }

  emptyCart.style.display = 'none';
  cartItems.style.display = 'block';

  let total = 0;
  let totalSavings = 0;

  cartItemsList.innerHTML = cart.map((item, idx) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return '';
    const unitPrice = item.negotiatedPrice || product.price;
    const itemTotal = unitPrice * item.qty;
    total += itemTotal;
    if (item.negotiatedPrice && item.negotiatedPrice < product.price) {
      totalSavings += (product.price - item.negotiatedPrice) * item.qty;
    }

    return `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${product.image}" alt="${product.name}"></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-vendor">
            ${item.negotiatedPrice && item.negotiatedPrice < product.price
              ? `<s style="color:var(--gray-400);">₹${product.price}</s> <strong style="color:var(--success);">₹${unitPrice}</strong>`
              : `₹${unitPrice}`
            } / ${product.unit} · ${product.vendor}
          </div>
          ${item.negotiatedPrice && item.negotiatedPrice < product.price ? `<span class="bargain-tag">🤝 Negotiated Rate</span>` : ''}
        </div>
        <div class="cart-item-right">
          <div class="qty-selector">
            <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
          </div>
          <span class="cart-item-price">₹${itemTotal}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${idx})" title="Remove">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (totalSavings > 0) {
    savingsBanner.style.display = 'block';
    savingsBanner.textContent = `🎉 You saved ₹${totalSavings} through direct vendor bargaining!`;
  } else {
    savingsBanner.style.display = 'none';
  }

  document.getElementById('cartTotal').textContent = `₹${total}`;
  document.getElementById('orderTotal').textContent = `₹${total}`;
}

function changeQty(delta) {
  const el = document.getElementById('qtyValue');
  let val = parseInt(el.textContent, 10) + delta;
  if (val < 1) val = 1;
  if (val > 50) val = 50;
  el.textContent = val;
}

// ===== ORDERS =====
function placeOrder() {
  if (cart.length === 0) return;

  const address = document.getElementById('addressInput')?.value.trim() || 'Mumbai Local Delivery';
  const total = cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    const price = item.negotiatedPrice || (product ? product.price : 0);
    return sum + price * item.qty;
  }, 0);

  const order = {
    id: `DM${Date.now().toString().slice(-6)}`,
    items: cart.map(i => ({ ...i })),
    total,
    address,
    status: 'confirmed',
    date: new Date().toLocaleDateString('en-IN')
  };

  orders.unshift(order);
  cart = [];
  updateCartCount();
  renderCartItems();
  renderOrders();
  renderSellerDashboard();

  showNotification(`Order #${order.id} confirmed! Total ₹${total}. Cash on delivery to ${address}.`);
  navigateTo('orders');
}

function renderOrders() {
  const emptyOrders = document.getElementById('emptyOrders');
  const ordersList = document.getElementById('ordersList');

  if (orders.length === 0) {
    emptyOrders.style.display = 'block';
    ordersList.style.display = 'none';
    return;
  }

  emptyOrders.style.display = 'none';
  ordersList.style.display = 'flex';

  ordersList.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <span class="order-id">Order #${order.id} · ${order.date} · 📍 ${order.address}</span>
        <span class="order-status ${order.status}">✓ Confirmed (Cash on Delivery)</span>
      </div>
      <div class="order-items">
        ${order.items.map(item => {
          const product = PRODUCTS.find(p => p.id === item.productId);
          if (!product) return '';
          const unitPrice = item.negotiatedPrice || product.price;
          return `
            <div class="order-item">
              <div class="order-item-img"><img src="${product.image}" alt="${product.name}"></div>
              <div>
                <div class="order-item-name">${product.name}</div>
                <div class="order-item-detail">${item.qty} ${product.unit} × ₹${unitPrice} ${item.negotiatedPrice ? '(Bargained)' : ''}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="order-footer-row">
        <button class="review-listen" onclick="speakText('Order ${order.id} is confirmed for ${order.address}. Total cash on delivery is ${order.total} rupees.')">
          🔊 Listen to status
        </button>
        <div class="order-total">Total ₹${order.total}</div>
      </div>
    </div>
  `).join('');
}

// ===== FILTERS & TABS =====
function filterByCategory(category) {
  currentCategory = category;
  document.querySelectorAll('#shopTabs .tab').forEach(t => {
    t.classList.toggle('active', t.dataset.cat === category);
  });
  document.getElementById('shopPageTitle').textContent = category === 'All' ? 'All Seafood' : category;
  renderShopProducts();
}

function filterProducts() { renderShopProducts(); }

function filterJobs(type, btn) {
  document.querySelectorAll('#jobTabs .tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderJobs(type);
}

function showSellTab(tab, btn) {
  document.querySelectorAll('.sell-content').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('#sellTabs .tab').forEach(t => t.classList.remove('active'));
  const cap = tab.charAt(0).toUpperCase() + tab.slice(1);
  const content = document.getElementById(`sell${cap}`);
  if (content) content.classList.add('active');
  if (btn) {
    btn.classList.add('active');
  } else {
    const match = document.querySelector(`#sellTabs .tab[data-sell="${tab}"]`);
    if (match) match.classList.add('active');
  }
  renderSellerDashboard();
}

function showOrderTab(tab, btn) {
  document.querySelectorAll('#ordersTabs .tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.getElementById('ordersContent').style.display = tab === 'orders' ? 'block' : 'none';
  document.getElementById('applicationsContent').style.display = tab === 'applications' ? 'block' : 'none';
}

function showAuthTab(tab, btn) {
  document.querySelectorAll('.auth-tabs .tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
}

// ===== SELLER VOICE LISTING & DASHBOARD =====
function fillVoiceSample(text) {
  document.getElementById('sellVoiceText').value = text;
  createVoiceListing();
}

function createVoiceListing() {
  const raw = document.getElementById('sellVoiceText').value.trim();
  if (!raw) {
    showNotification('Please tap the mic or type what catch you have.');
    return;
  }

  // Parse quantity, price, and fish species from natural voice input
  const nums = raw.match(/\d+/g) || [];
  let qty = 10;
  let price = 500;
  if (nums.length >= 2) {
    const n1 = parseInt(nums[0], 10);
    const n2 = parseInt(nums[1], 10);
    if (n1 < n2) { qty = n1; price = n2; } else { price = n1; qty = n2; }
  } else if (nums.length === 1) {
    const n = parseInt(nums[0], 10);
    if (n > 80) price = n; else qty = n;
  }

  let fishName = 'Fresh Surmai';
  const low = raw.toLowerCase();
  if (low.includes('pomfret') || low.includes('paplet') || raw.includes('पापलेट')) fishName = 'Silver Pomfret (Fresh Catch)';
  else if (low.includes('prawn') || low.includes('kolambi') || raw.includes('कोळंबी') || raw.includes('झींगा')) fishName = 'Tiger Prawns';
  else if (low.includes('bangda') || raw.includes('बांगडा')) fishName = 'Bangda Mackerel';
  else if (low.includes('crab') || low.includes('khekda') || raw.includes('खेकडा')) fishName = 'Fresh Mud Crab';
  else if (low.includes('bombil') || raw.includes('बोंबील')) fishName = 'Fresh Bombil';

  const img = matchProductImageByText(raw);
  pendingVoiceDraft = {
    name: fishName,
    price,
    qty,
    category: 'Fresh Seafood',
    desc: `Voice listed catch: "${raw}"`,
    image: img
  };

  const box = document.getElementById('voiceDraftPreview');
  box.style.display = 'block';
  box.innerHTML = `
    <strong style="color:var(--navy);font-size:15px;">📋 Draft Preview — Check before going live</strong>
    <div class="voice-draft-row">
      <img src="${pendingVoiceDraft.image}" alt="${pendingVoiceDraft.name}">
      <div>
        <div style="font-weight:700;color:var(--navy);">${pendingVoiceDraft.name}</div>
        <div style="font-size:13px;color:var(--gray-600);">Price: <strong>₹${pendingVoiceDraft.price}/kg</strong> · Available: <strong>${pendingVoiceDraft.qty} kg</strong></div>
        <div style="font-size:12px;color:var(--gray-500);margin-top:2px;">Vendor: Laxmi Fish Stall · Versova, Mumbai</div>
      </div>
    </div>
    <div style="display:flex;gap:10px;">
      <button class="btn btn-success btn-block" onclick="publishPendingVoiceDraft()">✓ Confirm &amp; Publish Live</button>
      <button class="review-listen" onclick="speakText('Draft ready: ${pendingVoiceDraft.name}, ${pendingVoiceDraft.qty} kilograms at ${pendingVoiceDraft.price} rupees per kilo.')">🔊 Listen</button>
    </div>
  `;
}

function publishPendingVoiceDraft() {
  if (!pendingVoiceDraft) return;
  const newProd = {
    id: Date.now(),
    name: pendingVoiceDraft.name,
    aliases: [pendingVoiceDraft.name.toLowerCase()],
    desc: pendingVoiceDraft.desc,
    category: pendingVoiceDraft.category,
    price: pendingVoiceDraft.price,
    unit: 'kg',
    image: pendingVoiceDraft.image,
    freshTag: 'Just Listed',
    vendor: document.getElementById('profOwnerName')?.value || 'Laxmi Bhoir',
    vendorId: 3,
    location: document.getElementById('profLocation')?.value || 'Versova, Mumbai',
    rating: 5.0,
    reviewsCount: 1,
    available: pendingVoiceDraft.qty,
    reviews: [{ author: 'Verified Dock Check', rating: 5, text: 'Freshly listed via Dariya Voice!' }]
  };
  PRODUCTS.unshift(newProd);
  sellerProducts.unshift(newProd);
  document.getElementById('voiceDraftPreview').style.display = 'none';
  document.getElementById('sellVoiceText').value = '';
  pendingVoiceDraft = null;
  renderTodaysCatch();
  renderShopProducts();
  renderSellerDashboard();
  showNotification(`${newProd.name} published live to Dariya Mart shop!`);
}

function publishManualListing() {
  const name = document.getElementById('manualFishName').value.trim();
  const cat = document.getElementById('manualFishCat').value;
  const price = parseInt(document.getElementById('manualFishPrice').value, 10);
  const qty = parseInt(document.getElementById('manualFishQty').value, 10) || 10;
  const desc = document.getElementById('manualFishDesc').value.trim() || 'Fresh catch straight from the dock.';

  if (!name || !price) {
    showNotification('Please enter fish name and price per kg.');
    return;
  }

  const newProd = {
    id: Date.now(),
    name,
    aliases: [name.toLowerCase()],
    desc,
    category: cat,
    price,
    unit: 'kg',
    image: matchProductImageByText(name),
    freshTag: 'New Catch',
    vendor: document.getElementById('profOwnerName')?.value || 'Laxmi Bhoir',
    vendorId: 3,
    location: document.getElementById('profLocation')?.value || 'Versova, Mumbai',
    rating: 5.0,
    reviewsCount: 1,
    available: qty,
    reviews: []
  };

  PRODUCTS.unshift(newProd);
  sellerProducts.unshift(newProd);
  document.getElementById('manualFishName').value = '';
  document.getElementById('manualFishPrice').value = '';
  document.getElementById('manualFishDesc').value = '';
  renderTodaysCatch();
  renderShopProducts();
  showSellTab('products');
  showNotification(`"${name}" published live at ₹${price}/kg!`);
}

function createSellerAuction() {
  const fish = document.getElementById('aucFishName').value.trim();
  const qty = parseInt(document.getElementById('aucQty').value, 10) || 25;
  const minBid = parseInt(document.getElementById('aucMinBid').value, 10) || 400;
  const dur = document.getElementById('aucDuration').value;
  if (!fish) {
    showNotification('Enter fish name for the auction.');
    return;
  }
  const secs = dur.includes('m') ? parseInt(dur, 10) * 60 : parseInt(dur, 10) * 3600;
  AUCTIONS.unshift({
    id: Date.now(),
    fish,
    qty,
    unit: 'kg',
    location: document.getElementById('profLocation')?.value || 'Versova',
    vendor: document.getElementById('profShopName')?.value || 'Laxmi Fish Stall',
    vendorId: 3,
    minBid,
    currentBid: 0,
    bids: 0,
    status: 'live',
    secondsLeft: secs,
    image: matchProductImageByText(fish)
  });
  renderAuctions();
  showNotification(`Live auction started for ${qty} kg ${fish} (min ₹${minBid}/kg)!`);
  navigateTo('auctions');
}

function postSellerJob() {
  const title = document.getElementById('jobPostTitle').value.trim();
  const pay = parseInt(document.getElementById('jobPostPay').value, 10) || 600;
  const shift = document.getElementById('jobPostShift').value.trim() || '6am to 1pm';
  const type = document.getElementById('jobPostType').value;
  if (!title) {
    showNotification('Please enter a job title.');
    return;
  }
  JOBS.unshift({
    id: Date.now(),
    title,
    type,
    jobType: 'Employment',
    company: document.getElementById('profShopName')?.value || 'Laxmi Fish Stall',
    location: document.getElementById('profLocation')?.value || 'Versova, Mumbai',
    pay,
    payUnit: 'per day',
    shift,
    req: 'Direct dock role — apply on Dariya Careers'
  });
  renderJobs('All');
  showNotification(`Job "${title}" posted to Dariya Careers!`);
  navigateTo('careers');
}

function saveSellerProfile() {
  const shopName = document.getElementById('profShopName').value.trim() || 'Laxmi Fish Stall';
  document.getElementById('sellerWelcome').textContent = `Welcome, ${shopName}.`;
  showNotification(`Shop profile updated for ${shopName}!`);
}

function renderSellerDashboard() {
  const grid = document.getElementById('sellerProductsGrid');
  if (grid) {
    const owned = [...sellerProducts, ...PRODUCTS.filter(p => p.vendorId === 3)];
    const unique = Array.from(new Map(owned.map(p => [p.id, p])).values());
    grid.innerHTML = unique.map(renderProductCard).join('');
  }
  const sOrders = document.getElementById('sellerOrdersList');
  if (sOrders) {
    if (orders.length === 0) {
      sOrders.innerHTML = `<div class="empty-state"><div class="empty-icon">📦</div><h3>No customer orders yet</h3><p>Orders placed by customers will appear here immediately.</p></div>`;
    } else {
      sOrders.innerHTML = orders.map(o => `
        <div class="order-card">
          <div class="order-header"><span class="order-id">Order #${o.id}</span><span class="order-status confirmed">New Order</span></div>
          <div style="font-size:14px;">Delivery to: ${o.address} · Total <strong>₹${o.total}</strong></div>
        </div>
      `).join('');
    }
  }
}

// ===== AUTH =====
function toggleAuthModal() { document.getElementById('authModal').classList.toggle('show'); }
function signIn() {
  toggleAuthModal();
  document.getElementById('authBtn').textContent = 'My Account';
  showNotification('Signed in successfully! Welcome to Dariya Mart.');
}

// ===== VOICE INPUT + COMPETITION DEMO SAMPLES =====
function initVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
}

function getSamplePhrasesForTarget(targetId) {
  if (targetId === 'sellVoiceText') {
    return [
      'Aaj mere paas 10 kilo Surmai hai, 500 rupaye kilo.',
      'आज माझ्याकडे 8 किलो पापलेट आहे, 620 रुपये किलो.'
    ];
  }
  if (targetId === 'chatInput') {
    return ['Can you do ₹590 per kg?', 'I want 3 kg for ₹580 per kg'];
  }
  if (targetId === 'addressInput') {
    return ['Worli Sea Face, Building 4, Mumbai', 'Dadar West, near Shivaji Park'];
  }
  if (targetId === 'jobAppNote') {
    return ['3 years fish cutting and cleaning experience'];
  }
  return ['Surmai', 'पापलेट (Pomfret)', 'कोळंबी (Prawns)', 'Crab'];
}

function applyVoiceTranscript(targetId, transcript) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.value = transcript;

  if (targetId === 'heroSearch') {
    const clean = transcript.replace(/\(.*?\)/g, '').trim();
    navigateTo('shop', 'All');
    document.getElementById('shopSearch').value = clean;
    filterProducts();
  } else if (targetId === 'shopSearch') {
    target.value = transcript.replace(/\(.*?\)/g, '').trim();
    filterProducts();
  } else if (targetId === 'sellVoiceText') {
    createVoiceListing();
  }
}

function startVoiceInput(targetId, evt) {
  activeVoiceTargetId = targetId;
  const indicator = document.getElementById('voiceIndicator');
  const preview = document.getElementById('voiceLivePreview');
  const chipsEl = document.getElementById('voiceDemoChips');
  const btn = evt?.currentTarget;

  const samples = getSamplePhrasesForTarget(targetId);
  chipsEl.innerHTML = samples.map(s => `
    <button class="quick-offer" onclick="simulateVoicePhrase('${s.replace(/'/g, "\\'")}')">🎤 "${s}"</button>
  `).join('');
  preview.textContent = recognition
    ? `Listening (${voiceLang})... Speak now or tap a sample phrase:`
    : 'Tap any sample voice phrase below to test speech input:';

  indicator.classList.add('show');
  if (btn) btn.classList.add('listening');

  if (!recognition) return;

  try {
    recognition.lang = voiceLang;
    recognition.onresult = (e) => {
      let transcript = '';
      for (let i = 0; i < e.results.length; i++) transcript += e.results[i][0].transcript;
      preview.textContent = `Heard: "${transcript}"`;
      applyVoiceTranscript(targetId, transcript);
    };
    recognition.onend = () => {
      indicator.classList.remove('show');
      if (btn) btn.classList.remove('listening');
    };
    recognition.onerror = () => {
      if (btn) btn.classList.remove('listening');
      preview.textContent = 'Mic unavailable — tap any sample voice phrase below:';
    };
    recognition.start();
  } catch (err) {
    if (btn) btn.classList.remove('listening');
  }
}

function simulateVoicePhrase(phrase) {
  if (activeVoiceTargetId) applyVoiceTranscript(activeVoiceTargetId, phrase);
  stopVoice();
  showNotification(`Voice captured: "${phrase}"`);
}

function stopVoice() {
  try { if (recognition) recognition.stop(); } catch (_) {}
  document.getElementById('voiceIndicator').classList.remove('show');
  document.querySelectorAll('.listening').forEach(el => el.classList.remove('listening'));
}

function setVoiceLang(lang) { voiceLang = lang; }

// ===== TEXT-TO-SPEECH & AUDIO PLAYBACK =====
function speakText(text) {
  if (!synth) {
    showNotification('Audio playback is not supported in this browser.');
    return;
  }
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.94;
  utterance.pitch = 1;
  const langMap = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN', gu: 'gu-IN', ur: 'ur-PK' };
  utterance.lang = langMap[currentLang] || 'en-IN';
  const pill = document.getElementById('listenStatusPill');
  if (pill) pill.style.display = 'inline-flex';
  utterance.onend = () => {
    if (!listenMode && pill) pill.style.display = 'none';
  };
  synth.speak(utterance);
}

function stopSpeaking() {
  if (synth) synth.cancel();
  if (!listenMode) {
    const pill = document.getElementById('listenStatusPill');
    if (pill) pill.style.display = 'none';
  }
}

function speakSection(text) { speakText(text); }

function speakShopSummary() {
  const names = PRODUCTS.slice(0, 5).map(p => `${p.name} at ${p.price} rupees per ${p.unit}`).join('. ');
  speakText(`Today on Dariya Mart shop: ${names}.`);
}

function toggleListenMode() {
  listenMode = !listenMode;
  const btn = document.getElementById('a11yBtn');
  const pill = document.getElementById('listenStatusPill');
  btn.classList.toggle('active', listenMode);
  pill.style.display = listenMode ? 'inline-flex' : 'none';

  if (listenMode) {
    showNotification('Listen mode ON — incoming messages, reviews, and notifications will be read aloud.');
    document.addEventListener('click', listenModeHandler);
  } else {
    showNotification('Listen mode OFF');
    if (synth) synth.cancel();
    document.removeEventListener('click', listenModeHandler);
  }
}

function listenModeHandler(e) {
  if (!listenMode) return;
  if (['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  const text = e.target.textContent?.trim();
  if (text && text.length > 2 && text.length < 400) speakText(text);
}

// ===== NOTIFICATIONS & AUDIO PLAYBACK =====
function showNotification(text) {
  notifications.unshift({ id: Date.now(), text, time: 'Just now' });
  if (notifications.length > 12) notifications.pop();
  renderNotificationsDrawer();

  const notif = document.getElementById('notification');
  document.getElementById('notificationText').textContent = text;
  notif.classList.add('show');

  if (listenMode) speakText(text);

  clearTimeout(window._notifTimer);
  window._notifTimer = setTimeout(() => notif.classList.remove('show'), 4500);
}

function renderNotificationsDrawer() {
  const countEl = document.getElementById('notifCount');
  const listEl = document.getElementById('notifDrawerList');
  if (countEl) countEl.textContent = notifications.length;
  if (!listEl) return;

  listEl.innerHTML = notifications.map(n => `
    <div class="notif-item">
      <div class="notif-item-text">
        ${n.text}
        <span class="notif-item-time">${n.time}</span>
      </div>
      <button class="review-listen" onclick="speakText('${n.text.replace(/'/g, "\\'")}')">🔊</button>
    </div>
  `).join('');
}

function playAllNotifications() {
  const all = notifications.map((n, i) => `Notification ${i + 1}: ${n.text}`).join('. ');
  speakText(all || 'You have no notifications.');
}

function toggleNotifDrawer(e) {
  e?.stopPropagation();
  document.getElementById('navLangDropdown').classList.remove('show');
  document.getElementById('notifDrawer').classList.toggle('show');
}

// ===== MULTI-LANGUAGE SWITCHING =====
function toggleNavLangMenu(e) {
  e?.stopPropagation();
  document.getElementById('notifDrawer').classList.remove('show');
  document.getElementById('navLangDropdown').classList.toggle('show');
}

function toggleLangPanel() {
  document.getElementById('langPanel').classList.toggle('show');
}

function switchLanguage(lang) {
  currentLang = lang;

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });

  const labels = { en: 'EN', hi: 'हिं', mr: 'मर', gu: 'ગુ', ur: 'اُر' };
  const labelText = labels[lang] || 'EN';
  document.getElementById('currentLangLabel').textContent = labelText;
  const navLabel = document.getElementById('navLangLabel');
  if (navLabel) navLabel.textContent = labelText;

  const translations = I18N[lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[key]) el.innerHTML = translations[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[key]) el.placeholder = translations[key];
  });

  document.documentElement.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('data-lang', lang);

  renderTodaysCatch();
  renderShopProducts();
  renderJobs('All');

  document.getElementById('langPanel').classList.remove('show');
  document.getElementById('navLangDropdown').classList.remove('show');

  const langNames = { en: 'English', hi: 'हिन्दी', mr: 'मराठी', gu: 'ગુજરાતી', ur: 'اردو' };
  showNotification(`Language switched to ${langNames[lang]}`);
}

// ===== SCROLL, MENU & OUTSIDE CLICKS =====
function initScrollListener() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
}

function toggleMobileMenu() { document.getElementById('navLinks').classList.toggle('show'); }

document.addEventListener('click', (e) => {
  if (!e.target.closest('.language-float')) document.getElementById('langPanel').classList.remove('show');
  if (!e.target.closest('.nav-lang-wrap')) document.getElementById('navLangDropdown').classList.remove('show');
  if (!e.target.closest('.notif-bell-wrap')) document.getElementById('notifDrawer').classList.remove('show');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('authModal').classList.remove('show');
    closeJobModal();
    stopVoice();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const el = document.getElementById('heroSearch') || document.getElementById('shopSearch');
    if (el) el.focus();
  }
});
