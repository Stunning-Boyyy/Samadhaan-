// Samadhan Realistic Database & Data Constants - Production Realistic Edition

const CATEGORIES = [
    { id: 'electrical', name: 'Electrical Repairs', hiName: 'बिजली कार्य', mrName: 'वीज काम', icon: 'fa-bolt', count: 42, price: '₹149', desc: 'Switchboard, MCB, wiring, fuses & light fixtures' },
    { id: 'plumbing', name: 'Plumbing & Drainage', hiName: 'प्लंबिंग', mrName: 'प्लंबिंग काम', icon: 'fa-faucet', count: 38, price: '₹199', desc: 'Pipe leakages, taps, flush tanks & main valves' },
    { id: 'appliance', name: 'Appliance Repair', hiName: 'उपकरण मरम्मत', mrName: 'उपकरण दुरुस्ती', icon: 'fa-plug', count: 29, price: '₹249', desc: 'Washing machines, fridges & water heaters' },
    { id: 'fan', name: 'Ceiling Fan Service', hiName: 'पंखा मरम्मत', mrName: 'पंखा दुरुस्ती', icon: 'fa-fan', count: 51, price: '₹129', desc: 'Ceiling, table & exhaust fan winding/capacitors' },
    { id: 'motor', name: 'Water Motor Pump', hiName: 'पानी मोटर', mrName: 'पाणी मोटर', icon: 'fa-water', count: 22, price: '₹299', desc: 'Submersible & monoblock pump repairs & panel' },
    { id: 'solar', name: 'Solar Installation', hiName: 'सोलर पैनल', mrName: 'सोलर पॅनेल', icon: 'fa-solar-panel', count: 15, price: '₹499', desc: 'Rooftop solar panel maintenance & inverter check' },
    { id: 'painting', name: 'House Painting', hiName: 'पेंटिंग', mrName: 'रंगकाम', icon: 'fa-paint-roller', count: 31, price: '₹399', desc: 'Interior, exterior wall painting & moisture touchups' },
    { id: 'carpenter', name: 'Carpentry & Locks', hiName: 'बढ़ई', mrName: 'सुतार काम', icon: 'fa-hammer', count: 45, price: '₹199', desc: 'Wooden door repair, locks, windows & furniture' },
    { id: 'house-wiring', name: 'Complete House Wiring', hiName: 'हाउस वायरिंग', mrName: 'घर वायरिंग', icon: 'fa-network-wired', count: 18, price: '₹599', desc: 'Full home electrical wiring, earthing & DB box' },
    { id: 'renovation', name: 'Home Renovation', hiName: 'गृह नवीनीकरण', mrName: 'घर नूतनीकरण', icon: 'fa-home', count: 12, price: '₹999', desc: 'Tiling, plastering, masonry & bathroom remodelling' },
    { id: 'cleaning', name: 'Deep House Cleaning', hiName: 'सफाई सेवा', mrName: 'स्वच्छता सेवा', icon: 'fa-broom', count: 34, price: '₹299', desc: 'Kitchen degreasing, water tank & septic cleaning' },
    { id: 'ac-repair', name: 'AC Service & Repair', hiName: 'एसी मरम्मत', mrName: 'एसी दुरुस्ती', icon: 'fa-wind', count: 25, price: '₹349', desc: 'Split & window AC servicing, gas refill & cooling' },
    { id: 'ro-repair', name: 'RO Water Purifier', hiName: 'आरओ वाटर', mrName: 'आरओ दुरुस्ती', icon: 'fa-tint', count: 20, price: '₹199', desc: 'Filter replacement, membrane check & TDS setup' },
    { id: 'furniture', name: 'Furniture Assembly', hiName: 'फर्नीचर', mrName: 'फर्निचर', icon: 'fa-couch', count: 28, price: '₹249', desc: 'Bed fitting, wardrobe assembly & wood polish' },
    { id: 'welding', name: 'Iron Welding', hiName: 'वेल्डिंग', mrName: 'वेल्डिंग काम', icon: 'fa-fire-burner', count: 19, price: '₹349', desc: 'Main gate, window grill, railing & iron welding' },
    { id: 'gardening', name: 'Gardening & Soil', hiName: 'बागबानी', mrName: 'बागकाम', icon: 'fa-seedling', count: 16, price: '₹149', desc: 'Lawn trimming, plant pruning & soil treatment' },
    { id: 'computer', name: 'PC & Laptop Repair', hiName: 'कंप्यूटर रिपेयर', mrName: 'संगणक दुरुस्ती', icon: 'fa-desktop', count: 21, price: '₹299', desc: 'OS formatting, hardware upgrades & Wi-Fi setup' },
    { id: 'mobile', name: 'Mobile Screen & Port', hiName: 'मोबाइल रिपेयर', mrName: 'मोबाईल दुरुस्ती', icon: 'fa-mobile-screen-button', count: 35, price: '₹199', desc: 'Display replacement, battery & charging port fix' },
    { id: 'cctv', name: 'CCTV Security Setup', hiName: 'सीसीटीवी', mrName: 'सीसीटीव्ही', icon: 'fa-video', count: 14, price: '₹399', desc: 'IP Camera installation, DVR wiring & mobile live' }
];

const PROS = [
    {
        id: 'pro-1',
        name: 'Ramesh Kumar Sharma',
        village: 'Rampur Village (Satara District)',
        distance: '1.2 km away',
        rating: 4.9,
        reviewsCount: 128,
        experience: '8 Years Exp',
        certNo: 'ITI-EL-2018-9412',
        vehicleNo: 'MH 11 AT 4921',
        primarySkill: 'Electrical',
        allSkills: ['Electrical', 'Fan Repair', 'Water Motor', 'House Wiring'],
        badges: ['Locally Recommended', 'Identity Submitted', 'Certificate Verified', 'Admin Approved', 'Experienced Provider', 'Top Rated'],
        avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
        available: true,
        phone: '+91 98765 43210'
    },
    {
        id: 'pro-2',
        name: 'Suresh Patil',
        village: 'Khed Town (Sector 2)',
        distance: '2.5 km away',
        rating: 4.8,
        reviewsCount: 94,
        experience: '6 Years Exp',
        certNo: 'ITI-PL-2020-3184',
        vehicleNo: 'MH 12 CW 8829',
        primarySkill: 'Plumbing',
        allSkills: ['Plumbing', 'RO Repair', 'Water Motor'],
        badges: ['Locally Recommended', 'Identity Submitted', 'Certificate Verified', 'Admin Approved'],
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        available: true,
        phone: '+91 98123 45678'
    },
    {
        id: 'pro-3',
        name: 'Vikram Singh',
        village: 'Anand Nagar (Shirwal Block)',
        distance: '0.8 km away',
        rating: 4.9,
        reviewsCount: 156,
        experience: '10 Years Exp',
        certNo: 'ITI-AP-2016-1092',
        vehicleNo: 'MH 11 BK 7301',
        primarySkill: 'Appliance Repair',
        allSkills: ['Appliance Repair', 'AC Repair', 'Electrical', 'Fan Repair'],
        badges: ['Locally Recommended', 'Identity Submitted', 'Certificate Verified', 'Admin Approved', 'Experienced Provider', 'Top Rated'],
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        available: true,
        phone: '+91 97654 32109'
    },
    {
        id: 'pro-4',
        name: 'Manish Sutar',
        village: 'Baramati Rural Area',
        distance: '3.1 km away',
        rating: 4.7,
        reviewsCount: 72,
        experience: '5 Years Exp',
        certNo: 'ITI-CP-2021-5541',
        vehicleNo: 'MH 42 DF 1928',
        primarySkill: 'Carpenter',
        allSkills: ['Carpenter', 'Furniture', 'Welding'],
        badges: ['Locally Recommended', 'Identity Submitted', 'Experienced Provider'],
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
        available: true,
        phone: '+91 99887 76655'
    },
    {
        id: 'pro-5',
        name: 'Anil Yadav',
        village: 'Chakan Industrial Belt',
        distance: '1.9 km away',
        rating: 4.9,
        reviewsCount: 110,
        experience: '7 Years Exp',
        certNo: 'PMKVY-SOLAR-2019',
        vehicleNo: 'MH 14 EV 9012',
        primarySkill: 'Solar',
        allSkills: ['Solar', 'Water Motor', 'House Wiring', 'Electrical'],
        badges: ['Locally Recommended', 'Identity Submitted', 'Certificate Verified', 'Admin Approved', 'Top Rated'],
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        available: true,
        phone: '+91 98450 12345'
    },
    {
        id: 'pro-6',
        name: 'Prakash Painter',
        village: 'Wai Rural District',
        distance: '4.0 km away',
        rating: 4.8,
        reviewsCount: 88,
        experience: '9 Years Exp',
        certNo: 'NCS-PAINT-2017',
        vehicleNo: 'MH 11 CG 4019',
        primarySkill: 'Painting',
        allSkills: ['Painting', 'Home Renovation'],
        badges: ['Locally Recommended', 'Identity Submitted', 'Admin Approved'],
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        available: true,
        phone: '+91 97112 23344'
    }
];

const FEATURES = [
    { title: 'Nearby Service Discovery', icon: 'fa-compass', desc: 'Find verified local experts within 1 to 5 km instantly.' },
    { title: 'GPS Live Tracking', icon: 'fa-location-dot', desc: 'Track your assigned technician on a live interactive map.' },
    { title: 'Book Appointment', icon: 'fa-calendar-check', desc: 'Schedule instant visits or pick convenient time slots.' },
    { title: 'One Visit Booking', icon: 'fa-sliders', desc: 'Get multiple home repairs solved by 1 multi-skilled expert.' },
    { title: 'Multiple Skills in One Visit', icon: 'fa-screwdriver-wrench', desc: 'Save up to 40% on travel charges & waiting time.' },
    { title: 'Verified Profiles', icon: 'fa-user-check', desc: 'Aadhaar, address & local reference background checks.' },
    { title: 'Ratings & Reviews', icon: 'fa-star', desc: 'Transparent feedback from real neighbours in your village.' },
    { title: 'Emergency Request', icon: 'fa-truck-medical', desc: 'Priority 15-minute dispatch for water leaks & short circuits.' },
    { title: 'AI Photo & Chat Diagnosis', icon: 'fa-camera-retro', desc: 'Upload a photo of broken item for instant AI fault analysis.' },
    { title: 'Transparent Pricing', icon: 'fa-receipt', desc: 'Standardized village rate card — no hidden overcharging.' },
    { title: 'Digital Payments', icon: 'fa-qrcode', desc: 'Pay safely via Google Pay, PhonePe, Paytm or Cash.' },
    { title: 'Call Support', icon: 'fa-headset', desc: 'Direct toll-free helpline 1800-123-7262 in regional languages.' },
    { title: 'Project Quotations', icon: 'fa-file-invoice-dollar', desc: 'Free advance estimates for house rewiring & solar work.' },
    { title: 'Availability Status', icon: 'fa-circle-check', desc: 'Live green indicator showing available nearby workers.' },
    { title: '10+ Regional Languages', icon: 'fa-language', desc: 'Native voice & audio assistance in your village dialect.' },
    { title: 'Real-time Notifications', icon: 'fa-bell', desc: 'SMS & app alerts when worker leaves and arrives.' },
    { title: 'Save Favourite Professionals', icon: 'fa-heart', desc: 'Rebook your trusted local technician with 1 tap.' }
];

const TRUST_BADGES = [
    { title: 'Locally Recommended', icon: 'fa-users', color: '#FF5A36', desc: 'Endorsed by respected local village members or sarpanch.' },
    { title: 'Identity Submitted', icon: 'fa-id-card', color: '#0D2B5B', desc: 'Aadhaar and official local address proof verified.' },
    { title: 'Certificate Verified', icon: 'fa-certificate', color: '#059669', desc: 'ITI diploma or government skill certification checked.' },
    { title: 'Admin Approved', icon: 'fa-shield-check', color: '#2563EB', desc: 'In-person interview and background safety verification.' },
    { title: 'Experienced Provider', icon: 'fa-award', color: '#D97706', desc: 'Over 5+ years of verified hands-on local work experience.' },
    { title: 'Top Rated', icon: 'fa-crown', color: '#7C3AED', desc: 'Consistently rated 4.8+ stars across 50+ completed jobs.' }
];

const FAQS = [
    {
        q: 'How do I book a local service professional on Samadhan?',
        a: 'Simply select your required service category, enter your village or town name (or tap "Detect via GPS"), pick a nearby verified professional or request quick match, and select your preferred time slot.'
    },
    {
        q: 'How does the AI Photo Upload Diagnosis feature work?',
        a: 'Simply snap or upload a photo of your broken appliance, leaking tap, or damaged switchboard in the search box or AI chatbot. Samadhan AI Computer Vision analyzes the fault, estimates repair cost, and matches the correct pro!'
    },
    {
        q: 'How are service professionals verified for safety?',
        a: 'Every partner undergoes multi-tier verification: Aadhaar identity check, local address validation, ITI/Government skill certificates (if applicable), Sarpanch/Local person recommendation, and admin interview.'
    },
    {
        q: 'How does One Visit Booking work?',
        a: 'If you have multiple problems (e.g. a leaking tap, a broken ceiling fan, and a switchboard repair), our AI matches you with a multi-skilled local expert who can resolve all three tasks in a single visit. This saves extra travel fees and cuts your overall bill.'
    },
    {
        q: 'Is Partner Registration live right now?',
        a: 'We are currently accepting pre-registration applications for skilled technicians across Satara, Pune, Solapur, and Kolhapur rural districts. All applications undergo 24-hour background verification before live activation.'
    },
    {
        q: 'What if the work completed is incomplete or unsatisfactory?',
        a: 'All work booked through Samadhan comes with a 7-day Service Guarantee. If an issue recurs or is unsatisfactory, notify us via 1800-123-7262 or Samadhan AI, and a top-rated pro will revisit for free.'
    }
];

const TESTIMONIALS = [
    {
        name: 'Sunita Patil',
        role: 'Homemaker',
        location: 'Khed Town',
        text: 'I uploaded a photo of my leaking tap in the AI chat, and Samadhan AI immediately identified the worn washer, gave a ₹199 estimate, and booked Suresh ji in Marathi language!',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
    },
    {
        name: 'Mahesh Deshmukh',
        role: 'Shop Owner',
        location: 'Rampur Village',
        text: 'Finding a certified electrician in our village used to take days. Through Samadhan, I got a verified pro in 20 minutes with upfront clear pricing.',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80'
    },
    {
        name: 'Priya Sharma',
        role: 'Teacher',
        location: 'Shirwal District',
        text: 'The Trust Badges feature gave me complete peace of mind. Knowing the professional was identity verified and locally recommended made me feel totally safe.',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'
    }
];

const LANGUAGES = {
    en: {
        name: 'English',
        headline: 'Samadhan Your Trusted Local Service Network',
        subheading: 'Find skilled local helpers, certified professionals, and trusted service providers near you for household repairs, electrical work, plumbing, appliance repairs, home projects, and much more.',
        findServicesBtn: 'Find Services',
        partnerBtn: 'Partner Application Portal',
        searchCategoryPlaceholder: 'Choose Service Category',
        searchLocationPlaceholder: 'Enter Village / Town / Pincode',
        gpsBtnText: 'Detect GPS',
        searchBtnText: 'Search Local Pros',
        uploadPhotoText: '📷 Upload Photo of Problem for AI Diagnosis'
    },
    hi: {
        name: 'हिंदी',
        headline: 'समाधान आपका भरोसेमंद स्थानीय सेवा नेटवर्क',
        subheading: 'घरेलू मरम्मत, बिजली कार्य, प्लंबिंग, उपकरण मरम्मत, और गृह परियोजनाओं के लिए अपने पास कुशल स्थानीय सहायकों और प्रमाणित पेशेवरों को खोजें।',
        findServicesBtn: 'सेवाएं खोजें',
        partnerBtn: 'पार्टनर आवेदन पोर्टल',
        searchCategoryPlaceholder: 'सेवा श्रेणी चुनें',
        searchLocationPlaceholder: 'गाँव / कस्बा / पिनकोड दर्ज करें',
        gpsBtnText: 'GPS खोजें',
        searchBtnText: 'कारीगर खोजें',
        uploadPhotoText: '📷 समस्या की फोटो अपलोड करें (AI जांच के लिए)'
    },
    mr: {
        name: 'मराठी',
        headline: 'समाधान आपला विश्वासू स्थानिक सेवा नेटवर्क',
        subheading: 'घरगुती दुरुस्ती, वीज काम, प्लंबिंग, उपकरण दुरुस्ती आणि घरगुती प्रकल्पांसाठी तुमच्या जवळील कुशल स्थानिक मदतनीस आणि प्रमाणित व्यावसायिक शोधा.',
        findServicesBtn: 'सेवा शोधा',
        partnerBtn: 'पार्टनर अर्ज पोर्टल',
        searchCategoryPlaceholder: 'सेवा प्रकार निवडा',
        searchLocationPlaceholder: 'गाव / शहर / पिनकोड टाका',
        gpsBtnText: 'GPS शोधा',
        searchBtnText: 'कारागीर शोधा',
        uploadPhotoText: '📷 समस्येचा फोटो अपलोड करा (AI तपासणीसाठी)'
    }
};
