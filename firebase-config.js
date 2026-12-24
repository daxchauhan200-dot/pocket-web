/**
 * PocketWeb — Shared Firebase & App Configuration
 * ==============================================
 * આ ફાઈલમાં તમારી Firebase અને AI API વિગતો છે.
 * નીચેની લાઈન નંબર 24 પર તમારી Gemini AI API Key મૂકી શકો છો.
 */

// 1) Firebase Configuration (Official PocketWeb Project)
window.firebaseConfig = {
  apiKey: "AIzaSyCqQiqSbOz2T7XKVP0ciay464mGBlhPhuQ",
  authDomain: "pocketweb-billing-software.firebaseapp.com",
  projectId: "pocketweb-billing-software",
  storageBucket: "pocketweb-billing-software.firebasestorage.app",
  messagingSenderId: "41225497097",
  appId: "1:41225497097:web:638935da85b92fda88a6d8",
  measurementId: "G-4LVMNQHDS8"
};

// 2) Gemini AI API Key (વેબસાઈટ અને એડમિન પેનલ બંનેમાં AI ચલાવવા માટે)
// 👉 અહીં નીચેના અવતરણ ચિહ્નો ("") ની અંદર તમારી Gemini API Key પેસ્ટ કરો:
// ઉદાહરણ: window.POCKETWEB_GEMINI_API_KEY = "AIzaSy...";
window.POCKETWEB_GEMINI_API_KEY = "";

// 3) Admin Email Whitelist (લોગિન કર્યા પછી એડમિન કંટ્રોલ માટે — તમે અહીં બીજા ઈમેલ પણ ઉમેરી શકો)
window.POCKETWEB_ADMIN_EMAILS = [
  "daxchauhan200@gmail.com"
];

// 4) Default Verified Business Details (From Business Card — NO age / NO school grade)
window.POCKETWEB_DEFAULTS = {
  brandName: "PocketWeb",
  tagline: "Custom Web Solutions",
  announcement: "🎉 નવા વ્યવસાય માટે આધુનિક વેબસાઈટ + ઇન્સ્ટોલેબલ એપ (PWA) + WhatsApp ઓર્ડર સિસ્ટમ — આજે જ ડેમો મેળવો!",
  heroTitle: "તમારા વ્યવસાયને આપો વિશ્વસનીય, ઝડપી અને ક્લાસિકલ ડિજિટલ ઓળખ",
  heroSubtitle: "મોબાઈલ અને કોમ્પ્યુટર બંને પર પરફેક્ટ ચાલતી પ્રોફેશનલ વેબસાઈટ, ઈ-કોમર્સ કેટલોગ, એડમિન પેનલ અને ઇન્સ્ટોલેબલ એપ (PWA) — સીધા WhatsApp ઓર્ડર અને Firebase સપોર્ટ સાથે.",
  founderName: "Dax Chauhan",
  founderRole: "Lead Web Developer",
  phones: ["8980370599", "9033002275", "8140585895"],
  whatsapp: "918980370599",
  email: "daxchauhan200@gmail.com",
  websiteUrl: "https://daxchauhan200-dot.github.io/pocket-web/",
  locationText: "Surat, Gujarat, India",
  services: [
    {
      id: "srv-multipage",
      icon: "🌐",
      title: "Professional Multi-Page Websites",
      titleGu: "પ્રોફેશનલ મલ્ટિ-પેજ વેબસાઈટ",
      desc: "વ્યવસાય, દુકાન, ઓફિસ કે બ્રાન્ડ માટે ઝડપી લોડ થતી, ક્લાસિકલ અને મોબાઈલ-ફ્રેન્ડલી વેબસાઈટ.",
      priceRange: "₹2,999 થી શરૂ"
    },
    {
      id: "srv-ecommerce",
      icon: "🛒",
      title: "E-Commerce & Admin Panels",
      titleGu: "ઈ-કોમર્સ અને એડમિન પેનલ",
      desc: "પ્રોડક્ટ કેટલોગ, ઓર્ડર મેનેજમેન્ટ, બિલિંગ સોફ્ટવેર, ગ્રાહક ખાતાવહી અને ફુલ-કંટ્રોલ એડમિન પેનલ.",
      priceRange: "₹5,999 થી શરૂ"
    },
    {
      id: "srv-frontend",
      icon: "⚡",
      title: "Modern HTML, CSS & JavaScript",
      titleGu: "આધુનિક HTML, CSS અને JavaScript",
      desc: "ક્લીન કોડ, ઓટો-રિસ્પોન્સિવ ડિઝાઇન, PWA (ઇન્સ્ટોલેબલ એપ) અને Firebase રિયલ-ટાઈમ કનેક્શન.",
      priceRange: "₹1,999 થી શરૂ"
    },
    {
      id: "srv-whatsapp",
      icon: "💬",
      title: "WhatsApp Order Integration",
      titleGu: "WhatsApp ઓર્ડર ઇન્ટિગ્રેશન",
      desc: "ગ્રાહક એક જ ક્લિકમાં પોતાનો ઓર્ડર, ક્વોટેશન કે ઈન્ક્વાયરી સીધા તમારા WhatsApp અને એડમિનમાં મોકલી શકે.",
      priceRange: "₹1,499 થી શરૂ"
    }
  ],
  packages: [
    {
      id: "pkg-starter",
      name: "Starter Business",
      price: "₹2,999",
      badge: "નવા બિઝનેસ માટે",
      features: [
        "5 થી 8 સેક્શનવાળી રિસ્પોન્સિવ વેબસાઈટ",
        "ક્લિકેબલ કૉલ, ઈમેલ અને WhatsApp બટન",
        "ક્લાસિકલ મોબાઈલ + ડેસ્કટોપ ડિઝાઇન",
        "ફાસ્ટ GitHub Pages હોસ્ટિંગ સેટઅપ",
        "7 દિવસ ફ્રી સપોર્ટ"
      ]
    },
    {
      id: "pkg-pro",
      name: "PocketWeb Pro + PWA App",
      price: "₹5,999",
      badge: "સૌથી લોકપ્રિય",
      popular: true,
      features: [
        "12 થી 20 ઇન્ટરેક્ટિવ પેજ (એક જ ફાસ્ટ એપમાં)",
        "વેબસાઈટમાંથી સીધી એપ ઇન્સ્ટોલ (manifest.json + SW)",
        "Firebase લાઈવ ઓર્ડર અને રિવ્યુ સિસ્ટમ",
        "સિક્રેટ એડમિન પેનલ + બિલિંગ સોફ્ટવેર",
        "30 દિવસ ફ્રી ટેકનિકલ સપોર્ટ"
      ]
    },
    {
      id: "pkg-ecom",
      name: "E-Commerce & Full Suite",
      price: "₹9,999",
      badge: "મોટા સ્ટોર માટે",
      features: [
        "સંપૂર્ણ પ્રોડક્ટ કેટલોગ અને કાર્ટ સિસ્ટમ",
        "Firebase Auth (Google + Email લોગિન)",
        "ઓટોમેટિક GST બિલિંગ, PDF અને લેજર",
        "AI આસિસ્ટન્ટ + પબ્લિક ડેટા API",
        "60 દિવસ પ્રાયોરિટી સપોર્ટ"
      ]
    }
  ],
  portfolio: [
    {
      id: "pf-1",
      title: "PocketWeb Official Platform",
      category: "Agency & PWA",
      summary: "ક્લાસિકલ થીમ, 16 ઇન્ટરેક્ટિવ પેજ, PWA એપ ઇન્સ્ટોલ અને Firebase લાઈવ ઓર્ડર સિસ્ટમ.",
      url: "https://daxchauhan200-dot.github.io/pocket-web/"
    },
    {
      id: "pf-2",
      title: "Jewelry Catalog & Wholesale Portal",
      category: "E-Commerce & Admin",
      summary: "રોયલ ડિઝાઇન, WhatsApp ઓર્ડર કાર્ટ, ઇમેજ અપલોડ અને લાઈવ એડમિન કંટ્રોલ સાથેનું ડિજિટલ કેટલોગ.",
      url: "#order"
    },
    {
      id: "pf-3",
      title: "Smart Billing & Client Ledger App",
      category: "Business Software",
      summary: "ઓટો ઇન્વોઇસ નંબર, GST/ડિસ્કાઉન્ટ ગણતરી, PDF પ્રિન્ટ અને WhatsApp બિલ શેરિંગ સોફ્ટવેર.",
      url: "#order"
    }
  ],
  reviews: [
    {
      id: "rev-1",
      name: "Rakesh Patel",
      business: "Wholesale Trader, Surat",
      rating: 5,
      comment: "વેબસાઈટ મોબાઈલમાં બિલકુલ એપ જેવી ચાલે છે અને ગ્રાહકો સીધા WhatsApp પર ઓર્ડર મોકલે છે.",
      status: "approved"
    },
    {
      id: "rev-2",
      name: "Neha Shah",
      business: "Boutique Owner",
      rating: 5,
      comment: "ક્લાસિકલ ડિઝાઇન બધા ગ્રાહકોને ખૂબ ગમી. એડમિન પેનલમાંથી બધું અપડેટ કરવું સાવ સહેલું છે.",
      status: "approved"
    },
    {
      id: "rev-3",
      name: "Maheshbhai Solanki",
      business: "Hardware & Enterprise",
      rating: 5,
      comment: "બિલિંગ અને ઓર્ડર બંને એક જ જગ્યાએ મળવાથી અમારો ઘણો સમય બચે છે. સપોર્ટ પણ ઝડપી છે.",
      status: "approved"
    }
  ],
  faqs: [
    {
      q: "શું આ વેબસાઈટ ફોનમાં એપ તરીકે ઇન્સ્ટોલ થઈ શકે છે?",
      a: "હા! વેબસાઈટમાં manifest.json અને Service Worker જોડેલું છે. Android/Chrome અને કોમ્પ્યુટર પરથી 'એપ ઇન્સ્ટોલ કરો' બટન દબાવીને સીધી ઇન્સ્ટોલ કરી શકાય છે."
    },
    {
      q: "ગ્રાહક ઓર્ડર કરે તો મને ક્યાં દેખાશે?",
      a: "ગ્રાહક વેબસાઈટ પરથી ઓર્ડર સબમિટ કરે એટલે તે તરત જ Firebase દ્વારા તમારા સિક્રેટ એડમિન પેનલ (અને ઇન્સ્ટોલ કરેલી એપ) માં લાઈવ દેખાશે."
    },
    {
      q: "વેબસાઈટ બનાવવા માટે કેટલો સમય લાગે છે?",
      a: "સામાન્ય બિઝનેસ વેબસાઈટ 3 થી 5 દિવસમાં, અને PWA એપ + એડમિન પેનલવાળો સંપૂર્ણ પ્રોજેક્ટ 7 થી 10 દિવસમાં તૈયાર થઈ જાય છે."
    },
    {
      q: "શું હું પાછળથી જાતે માહિતી અને પ્રોજેક્ટ્સ બદલી શકું?",
      a: "હા, એડમિન પેનલમાંથી તમે સર્વિસ, પોર્ટફોલિયો, રિવ્યુ, ઓર્ડર સ્ટેટસ, બિલિંગ અને સાઈટની ઘોષણાઓ જાતે જ બદલી શકો છો."
    }
  ]
};

// 5) Shared Helper: Translate Firebase Auth error codes into clear Gujarati
window.pocketWebAuthError = function (err) {
  const code = (err && err.code) ? err.code : "";
  const map = {
    "auth/unauthorized-domain": "આ ડોમેન Firebase માં મંજૂર નથી! Firebase Console → Authentication → Settings → Authorized Domains માં તમારું GitHub ડોમેન (daxchauhan200-dot.github.io) ઉમેરો.",
    "auth/operation-not-allowed": "આ લોગિન પદ્ધતિ Firebase Console માં ચાલુ નથી. Authentication → Sign-in method માં Google અને Email/Password ચાલુ કરો.",
    "auth/invalid-credential": "ઈમેલ અથવા પાસવર્ડ ખોટો છે. ફરી તપાસીને પ્રયત્ન કરો.",
    "auth/wrong-password": "પાસવર્ડ ખોટો છે. 'પાસવર્ડ ભૂલી ગયા?' નો ઉપયોગ કરી શકો છો.",
    "auth/user-not-found": "આ ઈમેલનું એકાઉન્ટ મળ્યું નથી. પહેલા 'નવું એકાઉન્ટ બનાવો' પસંદ કરો.",
    "auth/email-already-in-use": "આ ઈમેલથી એકાઉન્ટ પહેલેથી બનેલું છે. સીધું લોગિન કરો.",
    "auth/weak-password": "પાસવર્ડ ઓછામાં ઓછા 6 અક્ષરોનો રાખો.",
    "auth/popup-blocked": "બ્રાઉઝરે પોપ-અપ બ્લોક કર્યું છે. પોપ-અપ Allow કરો અથવા Redirect લોગિન આપોઆપ ચાલશે.",
    "auth/network-request-failed": "ઇન્ટરનેટ કનેક્શન તપાસો અને ફરી પ્રયત્ન કરો.",
    "auth/requires-recent-login": "પાસવર્ડ બદલવા માટે પહેલા લોગઆઉટ કરીને ફરી લોગિન કરો."
  };
  return map[code] || ("લોગિન ભૂલ: " + (err && err.message ? err.message : code || "અજ્ઞાત ભૂલ"));
};

// 6) Public Read-Only Data API Helper
window.PocketWebAPI = {
  getPublicData: function () {
    let custom = {};
    try {
      custom = JSON.parse(localStorage.getItem("pocketweb_site_cache") || "{}");
    } catch (e) {}
    const base = Object.assign({}, window.POCKETWEB_DEFAULTS, custom);
    return {
      apiVersion: "1.0",
      brand: base.brandName,
      tagline: base.tagline,
      leadDeveloper: base.founderName,
      role: base.founderRole,
      contact: {
        phones: base.phones,
        whatsapp: base.whatsapp,
        email: base.email,
        website: base.websiteUrl,
        location: base.locationText
      },
      services: base.services || window.POCKETWEB_DEFAULTS.services,
      packages: base.packages || window.POCKETWEB_DEFAULTS.packages,
      portfolio: base.portfolio || window.POCKETWEB_DEFAULTS.portfolio,
      updatedAt: new Date().toISOString()
    };
  }
};
