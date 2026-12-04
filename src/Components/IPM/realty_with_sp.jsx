import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  createContext,
  useContext,
} from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import DriveGallery from "./driveGallery";
import {
  sendContactEmail,
  whatsappMsgFreeLance,
} from "../../services/master.service";
import brandLogo from "../../assests/images/reality_sp_logo.jpeg";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Check,
  CircleCheck,
  Home,
  Handshake,
  Info,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";

/* ============================================================
   BRAND CONFIG  (edit these values for your company)
   ============================================================ */
const BRAND = {
  name: { en: "Realty with SP", hi: "Realty with SP" },
  short: "SP",
  phone: "+91 8839102688",
  whatsapp: "918817309010",
  email: "sptech1698@gmail.com",
  address: {
    en: "Indore, Madhya Pradesh 452010",
    hi: "विजय नगर, इंदौर, मध्य प्रदेश 452010",
  },
};

const COLORS = {
  primary: "#07182b",
  primaryLight: "#21476a",
  accent: "#e8b84f",
  light: "#f7f5f0",
  dark: "#1b1b1b",
  muted: "#6b6b6b",
  white: "#ffffff",
};

/* Replace these with your own property photos whenever you like */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
  flat1:
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  flat2:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  flat3:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
  land1:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  land2:
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  land3:
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
};

/* Property data: every text field has an English and Hindi value */
const PROPERTIES = [
  {
    id: 1,
    type: "Flat",
    img: IMAGES.flat1,
    title: { en: "3 BHK Luxury Apartment", hi: "3 BHK लग्जरी अपार्टमेंट" },
    location: { en: "Vijay Nagar, Indore", hi: "विजय नगर, इंदौर" },
    price: { en: "₹ 58 Lakh", hi: "₹ 58 लाख" },
    area: { en: "1,450 sq ft", hi: "1,450 वर्ग फुट" },
    beds: { en: "3 BHK", hi: "3 BHK" },
    badge: { en: "Ready to Move", hi: "तुरंत शिफ्ट करें" },
  },
  {
    id: 2,
    type: "Flat",
    img: IMAGES.flat2,
    title: { en: "2 BHK Modern Flat", hi: "2 BHK मॉडर्न फ्लैट" },
    location: { en: "Palasia, Indore", hi: "पलासिया, इंदौर" },
    price: { en: "₹ 42 Lakh", hi: "₹ 42 लाख" },
    area: { en: "1,100 sq ft", hi: "1,100 वर्ग फुट" },
    beds: { en: "2 BHK", hi: "2 BHK" },
    badge: { en: "New Launch", hi: "नई लॉन्चिंग" },
  },
  {
    id: 3,
    type: "Flat",
    img: IMAGES.flat3,
    title: { en: "4 BHK Premium Residence", hi: "4 BHK प्रीमियम निवास" },
    location: { en: "Scheme 54, Indore", hi: "स्कीम 54, इंदौर" },
    price: { en: "₹ 1.2 Cr", hi: "₹ 1.2 करोड़" },
    area: { en: "2,600 sq ft", hi: "2,600 वर्ग फुट" },
    beds: { en: "4 BHK", hi: "4 BHK" },
    badge: { en: "Premium", hi: "प्रीमियम" },
  },
  {
    id: 4,
    type: "Land",
    img: IMAGES.land1,
    title: {
      en: "Residential Plot, 1200 sq ft",
      hi: "आवासीय प्लॉट, 1200 वर्ग फुट",
    },
    location: { en: "Bypass Road, Indore", hi: "बायपास रोड, इंदौर" },
    price: { en: "₹ 35 Lakh", hi: "₹ 35 लाख" },
    area: { en: "1,200 sq ft", hi: "1,200 वर्ग फुट" },
    beds: { en: "Plot", hi: "प्लॉट" },
    badge: { en: "Clear Title", hi: "क्लियर टाइटल" },
  },
  {
    id: 5,
    type: "Land",
    img: IMAGES.land2,
    title: { en: "Farm Land near Ring Road", hi: "रिंग रोड के पास फार्म लैंड" },
    location: { en: "Ring Road, Indore", hi: "रिंग रोड, इंदौर" },
    price: { en: "₹ 2.4 Cr", hi: "₹ 2.4 करोड़" },
    area: { en: "2 Acre", hi: "2 एकड़" },
    beds: { en: "Agricultural", hi: "कृषि भूमि" },
    badge: { en: "Investment", hi: "निवेश" },
  },
  {
    id: 6,
    type: "Land",
    img: IMAGES.land3,
    title: {
      en: "Corner Plot in Gated Colony",
      hi: "गेटेड कॉलोनी में कॉर्नर प्लॉट",
    },
    location: { en: "Super Corridor, Indore", hi: "सुपर कॉरिडोर, इंदौर" },
    price: { en: "₹ 68 Lakh", hi: "₹ 68 लाख" },
    area: { en: "1,800 sq ft", hi: "1,800 वर्ग फुट" },
    beds: { en: "Plot", hi: "प्लॉट" },
    badge: { en: "Corner Plot", hi: "कॉर्नर प्लॉट" },
  },
];

/* ============================================================
   TRANSLATIONS (English = default, Hindi = toggle)
   ============================================================ */
const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      properties: "Properties",
      whyUs: "Why Us",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Trusted Since 2010 • Indore, MP",
      title1: "Find Your Perfect",
      land: "Land",
      and: "&",
      flat: "Flat",
      title2: "in Indore",
      tagline: "Your trusted partner for Land & Flats in Indore",
      desc: "Verified properties, transparent deals and end-to-end support from site visit to registry.",
      cta1: "Explore Properties",
      cta2: "Talk to an Expert",
      stat1: "Properties Sold",
      stat2: "Years Experience",
      stat3: "Happy Clients",
      featured: "Featured Listing",
      startingFrom: "Starting from",
    },
    about: {
      label: "About Us",
      title: "Building Trust Through Every Property",
      p1: "is a Madhya Pradesh based real estate and property management company, helping families and investors buy, sell and manage Land and Flats across Indore.",
      p2: "From legal verification to registry and post-sale management, we keep every step transparent and stress-free.",
      points: [
        "Legally verified land and flat listings",
        "Transparent pricing with no hidden charges",
        "Complete support for loans and registry",
      ],
    },
    properties: {
      label: "Our Listings",
      title: "Land & Flats Available in Indore",
      desc: "Hand-picked, verified properties in the most sought-after locations of Indore.",
      all: "All Properties",
      flats: "Flats",
      land: "Land / Plots",
      area: "Area",
      type: "Type",
      enquire: "Enquire",
    },
    why: {
      label: "Why Choose Us",
      title: "A Property Partner You Can Rely On",
      desc: "We combine local expertise with complete transparency to make every deal secure.",
      items: [
        {
          title: "Verified Titles",
          text: "Every plot and flat is checked for clear ownership, approvals and legal documents.",
        },
        {
          title: "Best Market Price",
          text: "Direct deals with owners and builders, so you get fair pricing with no hidden costs.",
        },
        {
          title: "End-to-End Support",
          text: "From site visits and bank loans to registry and property management after the sale.",
        },
        {
          title: "Smart Investments",
          text: "Expert advice on high-growth corridors like Ring Road, Bypass and Super Corridor.",
        },
      ],
    },
    contact: {
      label: "Contact Us",
      title: "Let's Find Your Property",
      desc: "Tell us what you are looking for and our team will get back to you within 24 hours.",
      visitTitle: "Visit or Call Us",
      visitDesc:
        "Our office is open Monday to Saturday, 10:00 AM to 7:00 PM. Walk-ins are always welcome.",
      name: "Your Name",
      phone: "Phone Number",
      email: "Email Address",
      lookingFlat: "I am looking for a Flat",
      lookingLand: "I am looking for Land / Plot",
      sell: "I want to sell my property",
      message: "Your requirement (budget, location, size...)",
      send: "Send Enquiry",
      sending: "Sending...",
      success: "Thank you! Our team will contact you shortly.",
      error:
        "We couldn't send your enquiry. Please try again or contact us directly.",
    },
    footer: {
      quick: "Quick Links",
      contact: "Contact",
      rights: "All rights reserved.",
    },
    whatsapp: "Chat on WhatsApp",
    menu: "Toggle menu",
    langLabel: "Change language",
  },
  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      properties: "प्रॉपर्टी",
      whyUs: "हम क्यों",
      contact: "संपर्क करें",
    },
    hero: {
      eyebrow: "2010 से भरोसेमंद • इंदौर, मध्य प्रदेश",
      title1: "इंदौर में अपना परफेक्ट",
      land: "प्लॉट / ज़मीन",
      and: "और",
      flat: "फ्लैट",
      title2: "खोजें",
      tagline: "इंदौर में ज़मीन और फ्लैट के लिए आपका भरोसेमंद साथी",
      desc: "सत्यापित प्रॉपर्टी, पारदर्शी सौदे और साइट विज़िट से रजिस्ट्री तक पूरा सहयोग।",
      cta1: "प्रॉपर्टी देखें",
      cta2: "विशेषज्ञ से बात करें",
      stat1: "प्रॉपर्टी बिक्री",
      stat2: "वर्षों का अनुभव",
      stat3: "संतुष्ट ग्राहक",
      featured: "फीचर्ड लिस्टिंग",
      startingFrom: "शुरुआती कीमत",
    },
    about: {
      label: "हमारे बारे में",
      title: "हर प्रॉपर्टी के साथ भरोसा बनाना",
      p1: "मध्य प्रदेश की एक रियल एस्टेट और प्रॉपर्टी मैनेजमेंट कंपनी है, जो इंदौर में परिवारों और निवेशकों को ज़मीन और फ्लैट खरीदने, बेचने और प्रबंधित करने में मदद करती है।",
      p2: "कानूनी सत्यापन से लेकर रजिस्ट्री और बिक्री के बाद के प्रबंधन तक, हम हर कदम को पारदर्शी और तनाव-मुक्त रखते हैं।",
      points: [
        "कानूनी रूप से सत्यापित ज़मीन और फ्लैट लिस्टिंग",
        "पारदर्शी कीमत, कोई छिपा शुल्क नहीं",
        "लोन और रजिस्ट्री में पूरा सहयोग",
      ],
    },
    properties: {
      label: "हमारी लिस्टिंग",
      title: "इंदौर में उपलब्ध ज़मीन और फ्लैट",
      desc: "इंदौर के सबसे मांग वाले इलाकों में सावधानी से चुनी गई सत्यापित प्रॉपर्टी।",
      all: "सभी प्रॉपर्टी",
      flats: "फ्लैट",
      land: "ज़मीन / प्लॉट",
      area: "क्षेत्रफल",
      type: "प्रकार",
      enquire: "पूछताछ करें",
    },
    why: {
      label: "हमें क्यों चुनें",
      title: "एक भरोसेमंद प्रॉपर्टी पार्टनर",
      desc: "हम स्थानीय विशेषज्ञता और पूरी पारदर्शिता को मिलाकर हर सौदे को सुरक्षित बनाते हैं।",
      items: [
        {
          title: "सत्यापित टाइटल",
          text: "हर प्लॉट और फ्लैट की स्पष्ट मालिकाना हक, मंज़ूरी और कानूनी दस्तावेज़ों की जांच की जाती है।",
        },
        {
          title: "सही बाज़ार भाव",
          text: "मालिकों और बिल्डरों से सीधा सौदा, ताकि आपको उचित कीमत मिले और कोई छिपा खर्च न हो।",
        },
        {
          title: "शुरू से अंत तक सहयोग",
          text: "साइट विज़िट और बैंक लोन से लेकर रजिस्ट्री और बिक्री के बाद प्रबंधन तक।",
        },
        {
          title: "स्मार्ट निवेश",
          text: "रिंग रोड, बायपास और सुपर कॉरिडोर जैसे तेज़ी से बढ़ते इलाकों में विशेषज्ञ सलाह।",
        },
      ],
    },
    contact: {
      label: "संपर्क करें",
      title: "आइए, आपकी प्रॉपर्टी खोजें",
      desc: "हमें बताएं आप क्या खोज रहे हैं, हमारी टीम 24 घंटे के भीतर आपसे संपर्क करेगी।",
      visitTitle: "ऑफिस आएं या कॉल करें",
      visitDesc:
        "हमारा ऑफिस सोमवार से शनिवार, सुबह 10:00 से शाम 7:00 बजे तक खुला है। वॉक-इन का हमेशा स्वागत है।",
      name: "आपका नाम",
      phone: "फ़ोन नंबर",
      email: "ईमेल पता",
      lookingFlat: "मैं फ्लैट खोज रहा/रही हूं",
      lookingLand: "मैं ज़मीन / प्लॉट खोज रहा/रही हूं",
      sell: "मैं अपनी प्रॉपर्टी बेचना चाहता/चाहती हूं",
      message: "आपकी आवश्यकता (बजट, स्थान, आकार...)",
      send: "पूछताछ भेजें",
      sending: "भेजा जा रहा है...",
      success: "धन्यवाद! हमारी टीम जल्द ही आपसे संपर्क करेगी।",
      error:
        "आपकी पूछताछ नहीं भेजी जा सकी। कृपया फिर से प्रयास करें या सीधे संपर्क करें।",
    },
    footer: {
      quick: "त्वरित लिंक",
      contact: "संपर्क",
      rights: "सर्वाधिकार सुरक्षित।",
    },
    whatsapp: "व्हाट्सऐप पर चैट करें",
    menu: "मेनू खोलें / बंद करें",
    langLabel: "भाषा बदलें",
  },
};

/* ============================================================
   LANGUAGE CONTEXT
   ============================================================ */
const LanguageContext = createContext({
  lang: "en",
  toggleLang: () => {},
  t: translations.en,
});

function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en"); // default: English

  const toggleLang = () => setLang((prev) => (prev === "en" ? "hi" : "en"));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, toggleLang, t: translations[lang] }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

const useLang = () => useContext(LanguageContext);

/* ============================================================
   GLOBAL STYLES & ANIMATIONS
   ============================================================ */
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Poppins', 'Noto Sans Devanagari', system-ui, sans-serif;
    color: ${COLORS.dark};
    background: ${COLORS.light};
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  img { max-width: 100%; display: block; }
  a { text-decoration: none; color: inherit; }
  button { font-family: inherit; cursor: pointer; border: none; }
  a:focus-visible, button:focus-visible {
    outline: 3px solid ${COLORS.accent};
    outline-offset: 3px;
  }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-18px); }
`;

const pulse = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
  70%  { box-shadow: 0 0 0 18px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
`;

const zoomSlow = keyframes`
  from { transform: scale(1.1); }
  to   { transform: scale(1); }
`;

/* ============================================================
   REUSABLE HELPERS
   ============================================================ */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

const RevealBox = styled.div`
  opacity: ${(p) => (p.$visible ? 1 : 0)};
  transform: ${(p) => (p.$visible ? "none" : "translateY(40px)")};
  transition:
    opacity 0.8s ease ${(p) => p.$delay}ms,
    transform 0.8s ease ${(p) => p.$delay}ms;
`;

function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <RevealBox ref={ref} $visible={visible} $delay={delay}>
      {children}
    </RevealBox>
  );
}

const Container = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 72px);
`;

const SectionTitle = styled.div`
  text-align: center;
  max-width: 780px;
  margin: 0 auto 64px;

  span {
    display: inline-block;
    color: #94702b;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-size: 0.72rem;
    margin-bottom: 16px;
    padding: 8px 14px;
    border: 1px solid rgba(232, 184, 79, 0.45);
    border-radius: 999px;
    background: rgba(232, 184, 79, 0.12);
  }
  h2 {
    font-size: clamp(2rem, 4.2vw, 3.1rem);
    color: ${COLORS.primary};
    font-weight: 800;
    line-height: 1.12;
    letter-spacing: -0.04em;
  }
  p {
    max-width: 620px;
    margin: 18px auto 0;
    color: ${COLORS.muted};
    line-height: 1.8;
    font-size: 1rem;
  }

  @media (max-width: 600px) {
    margin-bottom: 42px;
  }
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 14px 28px;
  border-radius: 14px;
  background: ${COLORS.accent};
  color: ${COLORS.primary};
  font-weight: 700;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background 0.3s ease;
  box-shadow: 0 12px 28px rgba(232, 184, 79, 0.25);

  &:hover {
    transform: translateY(-3px);
    background: #f0c967;
    box-shadow: 0 16px 34px rgba(232, 184, 79, 0.35);
  }
`;

const GhostBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 14px 28px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: ${COLORS.white};
  font-weight: 600;
  background: rgba(255, 255, 255, 0.08);
  transition:
    background 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease;

  &:hover {
    background: ${COLORS.white};
    color: ${COLORS.primary};
    border-color: ${COLORS.white};
  }
`;

/* ============================================================
   NAVBAR
   ============================================================ */
const NavWrap = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 76px;
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${(p) =>
    p.$scrolled ? "rgba(7, 24, 43, 0.97)" : "rgba(7, 24, 43, 0.3)"};
  backdrop-filter: blur(16px);
  border-bottom: 1px solid
    ${(p) => (p.$scrolled ? "rgba(232,184,79,.24)" : "rgba(255,255,255,.12)")};
  box-shadow: ${(p) => (p.$scrolled ? "0 12px 34px rgba(2,8,18,.22)" : "none")};
  transition:
    background 0.35s ease,
    box-shadow 0.35s ease,
    border-color 0.35s ease;

  @media (max-width: 480px) {
    height: 72px;
    padding: 0 14px;
  }

  @media (max-width: 360px) {
    padding: 0 10px;
  }
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  color: ${COLORS.white};
  font-weight: 800;
  font-size: clamp(0.78rem, 1.5vw, 1rem);
  line-height: 1.2;

  .mark {
    display: block;
    width: 65px;
    object-fit: contain;
    border-radius: 14px;
    border: 1px solid rgba(232, 184, 79, 0.5);
    background: #061225;
    padding: 3px;
    flex-shrink: 0;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  }
  .brand-copy {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .brand-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .brand-subtitle {
    color: ${COLORS.accent};
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }
  &:focus-visible {
    border-radius: 10px;
  }
  @media (max-width: 480px) {
    gap: 8px;
    max-width: 58vw;

    .mark {
      width: 65px;
    }

    .brand-subtitle {
      font-size: 0.52rem;
      letter-spacing: 0.8px;
    }
  }

  @media (max-width: 360px) {
    gap: 6px;
    max-width: 54vw;

    .mark {
      width: 40px;
      height: 40px;
    }

    .brand-name {
      font-size: 0.72rem;
    }

    .brand-subtitle {
      display: none;
    }
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.4vw, 32px);

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${COLORS.white};
    font-weight: 500;
    position: relative;
    font-size: 0.9rem;
    transition: color 0.25s ease;
  }
  svg {
    width: 16px;
    height: 16px;
    color: ${COLORS.accent};
    stroke-width: 1.8;
    transition: transform 0.25s ease;
  }
  a:hover {
    color: ${COLORS.accent};
  }
  a:hover svg {
    transform: translateY(-2px);
  }
  a::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -6px;
    width: 0;
    height: 2px;
    background: ${COLORS.accent};
    transition: width 0.3s ease;
  }
  a:hover::after {
    width: 100%;
  }

  @media (max-width: 1024px) {
    display: none;
  }
`;

const NavContact = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  background: ${COLORS.accent};
  color: ${COLORS.primary};
  font-size: 0.9rem;
  font-weight: 700;
  white-space: nowrap;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(232, 184, 79, 0.3);
  }
  svg {
    width: 16px;
    height: 16px;
    transition: transform 0.25s ease;
  }
  &:hover svg {
    transform: translate(2px, -2px);
  }

  @media (max-width: 1024px) {
    display: none;
  }
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const LangSwitch = styled.button`
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.3);

  .opt {
    padding: 6px 12px;
    border-radius: 50px;
    font-size: 0.8rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.85);
    transition:
      background 0.3s ease,
      color 0.3s ease;
    white-space: nowrap;
  }
  .opt.active {
    background: ${COLORS.accent};
    color: ${COLORS.primary};
  }
  &:focus-visible {
    outline: 2px solid ${COLORS.accent};
    outline-offset: 3px;
  }

  @media (max-width: 480px) {
    .opt {
      padding: 5px 7px;
      font-size: 0.72rem;
    }
  }

  @media (max-width: 360px) {
    padding: 3px;

    .opt {
      padding: 4px 5px;
      font-size: 0.68rem;
    }
  }
`;

const Burger = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(232, 184, 79, 0.35);
  border-radius: 12px;
  background: transparent;
  padding: 6px;
  color: ${COLORS.white};
  transition: background 0.25s ease, border-color 0.25s ease;

  svg {
    width: 22px;
    height: 22px;
    stroke-width: 1.8;
  }

  &:hover {
    background: rgba(232, 184, 79, 0.14);
    border-color: ${COLORS.accent};
  }

  @media (max-width: 1024px) {
    display: flex;
  }

  @media (max-width: 360px) {
    width: 38px;
    height: 38px;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 76px;
  left: 0;
  right: 0;
  background: rgba(7, 24, 43, 0.98);
  border-bottom: 1px solid rgba(232, 184, 79, 0.3);
  display: flex;
  flex-direction: column;
  padding: 24px 5%;
  gap: 20px;
  transform: ${(p) => (p.$open ? "translateY(0)" : "translateY(-120%)")};
  opacity: ${(p) => (p.$open ? 1 : 0)};
  visibility: ${(p) => (p.$open ? "visible" : "hidden")};
  pointer-events: ${(p) => (p.$open ? "auto" : "none")};
  transition:
    transform 0.35s ease,
    opacity 0.35s ease,
    visibility 0.35s ease;
  z-index: 99;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.25);

  a {
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${COLORS.white};
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 1rem;
    font-weight: 500;
    transition: color 0.2s ease, transform 0.2s ease;
  }
  a svg {
    width: 18px;
    height: 18px;
    color: ${COLORS.accent};
  }
  a:hover {
    transform: translateX(4px);
  }

  @media (min-width: 1025px) {
    display: none;
  }

  @media (max-width: 480px) {
    top: 72px;
  }
`;

const navKeys = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "properties", href: "#properties" },
  { key: "whyUs", href: "#why-us" },
  { key: "contact", href: "#contact" },
];

const navIcons = {
  home: Home,
  about: Info,
  properties: Building2,
  whyUs: ShieldCheck,
  contact: MessageCircle,
};

function LanguageSwitch() {
  const { lang, toggleLang, t } = useLang();
  return (
    <LangSwitch
      onClick={toggleLang}
      aria-label={t.langLabel}
      title={t.langLabel}
    >
      <span className={lang === "en" ? "opt active" : "opt"}>EN</span>
      <span className={lang === "hi" ? "opt active" : "opt"}>हिन्दी</span>
    </LangSwitch>
  );
}

function Navbar() {
  const { t, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <NavWrap $scrolled={scrolled}>
        <Logo href="#home" aria-label={`${BRAND.name[lang]} home`}>
          <img className="mark" src={brandLogo} alt="" />
          <span className="brand-copy">
            <span className="brand-name">{BRAND.name[lang]}</span>
            <span className="brand-subtitle">Real Estate · Indore</span>
          </span>
        </Logo>

        <NavLinks>
          {navKeys.map((item) => (
            <a key={item.href} href={item.href}>
              {React.createElement(navIcons[item.key], { "aria-hidden": true })}
              {t.nav[item.key]}
            </a>
          ))}
        </NavLinks>

        <NavContact href="#contact">
          {t.nav.contact}
          <ArrowUpRight aria-hidden="true" />
        </NavContact>

        <NavRight>
          <LanguageSwitch />
          <Burger
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={t.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Burger>
        </NavRight>
      </NavWrap>

      <MobileMenu id="mobile-navigation" $open={open} aria-hidden={!open}>
        {navKeys.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {React.createElement(navIcons[item.key], { "aria-hidden": true })}
            {t.nav[item.key]}
            <ArrowRight aria-hidden="true" />
          </a>
        ))}
      </MobileMenu>
    </>
  );
}

/* ============================================================
   HERO
   ============================================================ */
const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  color: ${COLORS.white};
  padding: 100px 0 64px;
`;

const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  background: url(${IMAGES.hero}) center / cover no-repeat;
  animation: ${zoomSlow} 12s ease-out forwards;
  z-index: 0;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(
        ellipse at 82% 28%,
        rgba(232, 184, 79, 0.18),
        transparent 34%
      ),
      linear-gradient(
        105deg,
        rgba(7, 24, 43, 0.96) 0%,
        rgba(7, 24, 43, 0.78) 52%,
        rgba(7, 24, 43, 0.32) 100%
      );
  }
`;

const Blob = styled.div`
  position: absolute;
  width: ${(p) => p.$size}px;
  height: ${(p) => p.$size}px;
  border-radius: 50%;
  background: ${COLORS.accent};
  opacity: 0.12;
  filter: blur(4px);
  top: ${(p) => p.$top};
  left: ${(p) => p.$left};
  animation: ${float} ${(p) => p.$speed}s ease-in-out infinite;
  z-index: 1;
  pointer-events: none;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  padding-top: 90px;
  max-width: 740px;
  animation: ${fadeUp} 1s ease both;

  .eyebrow {
    display: inline-flex;
    align-items: center;
    padding: 9px 16px;
    border-radius: 999px;
    background: rgba(232, 184, 79, 0.14);
    border: 1px solid rgba(232, 184, 79, 0.38);
    color: #ffe2a0;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 1.2px;
    margin-bottom: 24px;
  }
  h1 {
    max-width: 760px;
    font-size: clamp(2.7rem, 6.4vw, 5.2rem);
    line-height: 1.04;
    font-weight: 800;
    letter-spacing: -0.055em;
    margin-bottom: 22px;
  }
  h1 span {
    color: ${COLORS.accent};
  }
  p {
    font-size: clamp(1rem, 2vw, 1.15rem);
    line-height: 1.7;
    opacity: 0.9;
    margin-bottom: 30px;
    max-width: 580px;
  }
  .cta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  @media (max-width: 600px) {
    padding-top: 70px;

    .eyebrow {
      font-size: 0.68rem;
      letter-spacing: 0.7px;
      padding: 8px 12px;
    }

    h1 {
      font-size: clamp(2.25rem, 11vw, 3.6rem);
    }
  }
`;

const HeroStats = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  gap: clamp(20px, 4vw, 48px);
  margin-top: 44px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.24);
  animation: ${fadeUp} 1.2s ease both;
  animation-delay: 0.3s;

  div strong {
    display: block;
    font-size: 2rem;
    color: ${COLORS.accent};
    font-weight: 800;
  }
  div span {
    font-size: 0.9rem;
    opacity: 0.85;
  }

  @media (max-width: 600px) {
    gap: 22px;
    flex-wrap: wrap;
    strong {
      font-size: 1.5rem;
    }
  }
`;

const FloatingCard = styled.div`
  position: absolute;
  z-index: 2;
  right: 8%;
  bottom: 14%;
  background: rgba(255, 255, 255, 0.96);
  color: ${COLORS.dark};
  padding: 22px 24px;
  border: 1px solid rgba(232, 184, 79, 0.55);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  animation: ${float} 5s ease-in-out infinite;
  min-width: 220px;

  small {
    color: ${COLORS.muted};
    font-size: 0.8rem;
  }
  strong {
    display: block;
    color: ${COLORS.primary};
    font-size: 1.1rem;
    margin-top: 4px;
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

function Hero() {
  const { t, lang } = useLang();
  return (
    <HeroSection id="home">
      <HeroBg />
      <Blob $size={240} $top="10%" $left="-60px" $speed={9} />
      <Blob $size={160} $top="70%" $left="45%" $speed={7} />
      <Container style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <HeroContent>
          <span className="eyebrow">{t.hero.eyebrow}</span>
          <h1>
            {t.hero.title1} <span>{t.hero.land}</span> {t.hero.and}{" "}
            <span>{t.hero.flat}</span> {t.hero.title2}
          </h1>
          <p>
            {t.hero.tagline}. {t.hero.desc}
          </p>
          <div className="cta">
            <PrimaryBtn href="#properties">{t.hero.cta1}</PrimaryBtn>
            <GhostBtn href="#contact">{t.hero.cta2}</GhostBtn>
          </div>
        </HeroContent>

        <HeroStats>
          <div>
            <strong>500+</strong>
            <span>{t.hero.stat1}</span>
          </div>
          <div>
            <strong>12+</strong>
            <span>{t.hero.stat2}</span>
          </div>
          <div>
            <strong>98%</strong>
            <span>{t.hero.stat3}</span>
          </div>
        </HeroStats>
      </Container>

      <FloatingCard>
        <small>{t.hero.featured}</small>
        <strong>
          {PROPERTIES[0].beds[lang]} • {PROPERTIES[0].location[lang]}
        </strong>
        <small>
          {t.hero.startingFrom} {PROPERTIES[0].price[lang]}
        </small>
      </FloatingCard>
    </HeroSection>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
const AboutSection = styled.section`
  padding: clamp(76px, 9vw, 124px) 0;
  background:
    radial-gradient(
      circle at 8% 18%,
      rgba(232, 184, 79, 0.1),
      transparent 22rem
    ),
    linear-gradient(180deg, #fbfaf6 0%, ${COLORS.light} 100%);
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(36px, 6vw, 80px);
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const AboutImages = styled.div`
  position: relative;
  height: clamp(330px, 38vw, 470px);

  .main {
    position: absolute;
    left: 0;
    top: 0;
    width: 78%;
    height: 80%;
    border-radius: 28px;
    background: url(${IMAGES.flat2}) center / cover;
    box-shadow: 0 28px 70px rgba(7, 24, 43, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.75);
  }
  .sub {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 52%;
    height: 52%;
    border-radius: 24px;
    background: url(${IMAGES.land2}) center / cover;
    border: 7px solid ${COLORS.light};
    box-shadow: 0 24px 60px rgba(7, 24, 43, 0.18);
    animation: ${float} 6s ease-in-out infinite;
  }

  @media (max-width: 600px) {
    height: 340px;
  }
`;

const AboutText = styled.div`
  .label {
    color: ${COLORS.accent};
    font-weight: 600;
    letter-spacing: 2px;
    font-size: 0.85rem;
    text-transform: uppercase;
  }
  h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    color: ${COLORS.primary};
    font-weight: 800;
    margin: 12px 0 18px;
    line-height: 1.12;
    letter-spacing: -0.045em;
  }
  p {
    color: ${COLORS.muted};
    line-height: 1.8;
    margin-bottom: 14px;
  }
  .points {
    margin-top: 24px;
    display: grid;
    gap: 14px;
  }
  .point {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    font-weight: 500;
  }
  .point svg {
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: ${COLORS.primary};
    color: ${COLORS.accent};
    display: grid;
    place-items: center;
    padding: 6px;
  }
`;

function About() {
  const { t, lang } = useLang();
  return (
    <AboutSection id="about">
      <Container>
        <AboutGrid>
          <Reveal>
            <AboutImages>
              <div className="main" />
              <div className="sub" />
            </AboutImages>
          </Reveal>

          <Reveal delay={200}>
            <AboutText>
              <span className="label">{t.about.label}</span>
              <h2>{t.about.title}</h2>
              <p>
                {lang === "en"
                  ? `${BRAND.name.en} ${t.about.p1}`
                  : `${BRAND.name.hi} ${t.about.p1}`}
              </p>
              <p>{t.about.p2}</p>
              <div className="points">
                {t.about.points.map((pt) => (
                  <div className="point" key={pt}>
                    <Check aria-hidden="true" />
                    {pt}
                  </div>
                ))}
              </div>
            </AboutText>
          </Reveal>
        </AboutGrid>
      </Container>
    </AboutSection>
  );
}

/* ============================================================
   PROPERTIES (Land & Flat with filter)
   ============================================================ */
const PropertiesSection = styled.section`
  padding: clamp(76px, 9vw, 124px) 0;
  background: ${COLORS.white};
`;

const FilterBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 38px;
  flex-wrap: wrap;
`;

const FilterBtn = styled.button`
  padding: 12px 28px;
  border-radius: 50px;
  font-weight: 600;
  background: ${(p) => (p.$active ? COLORS.primary : COLORS.light)};
  color: ${(p) => (p.$active ? COLORS.white : COLORS.primary)};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const PropertyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  background: ${COLORS.white};
  border: 1px solid rgba(7, 24, 43, 0.08);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 34px rgba(7, 24, 43, 0.07);
  transition:
    transform 0.35s ease,
    box-shadow 0.35s ease,
    border-color 0.35s ease;
  animation: ${fadeIn} 0.6s ease both;

  &:hover {
    transform: translateY(-7px);
    border-color: rgba(232, 184, 79, 0.6);
    box-shadow: 0 24px 54px rgba(7, 24, 43, 0.14);
  }
  &:hover .thumb {
    transform: scale(1.08);
  }
`;

const Thumb = styled.div`
  position: relative;
  height: clamp(210px, 21vw, 260px);
  overflow: hidden;

  .thumb {
    width: 100%;
    height: 100%;
    background: url(${(p) => p.$img}) center / cover;
    transition: transform 0.6s ease;
  }
  .badge {
    position: absolute;
    top: 16px;
    left: 16px;
    padding: 6px 14px;
    border-radius: 50px;
    background: ${(p) =>
      p.$type === "Land" ? "rgba(7,24,43,.9)" : COLORS.accent};
    color: ${(p) => (p.$type === "Land" ? COLORS.white : COLORS.primary)};
    font-size: 0.78rem;
    font-weight: 700;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16);
  }
`;

const CardBody = styled.div`
  padding: 24px 24px 26px;

  h3 {
    font-size: 1.12rem;
    color: ${COLORS.primary};
    margin-bottom: 6px;
    line-height: 1.35;
  }
  .loc {
    display: flex;
    align-items: center;
    gap: 6px;
    color: ${COLORS.muted};
    font-size: 0.92rem;
    margin-bottom: 16px;
  }
  .loc svg {
    width: 15px;
    height: 15px;
    color: ${COLORS.primaryLight};
    flex-shrink: 0;
  }
  .meta {
    display: flex;
    justify-content: space-between;
    padding: 14px 0;
    border-top: 1px solid rgba(7, 24, 43, 0.08);
    border-bottom: 1px solid rgba(7, 24, 43, 0.08);
    font-size: 0.9rem;
    color: ${COLORS.muted};
    margin-bottom: 16px;
  }
  .meta strong {
    display: block;
    color: ${COLORS.dark};
  }
  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .price {
    font-size: 1.3rem;
    font-weight: 800;
    color: ${COLORS.primary};
  }
  .enquire {
    padding: 10px 16px;
    border-radius: 12px;
    background: ${COLORS.primary};
    color: ${COLORS.white};
    font-weight: 600;
    font-size: 0.9rem;
    transition:
      background 0.25s ease,
      transform 0.25s ease;
  }
  .enquire:hover {
    background: ${COLORS.accent};
    color: ${COLORS.primary};
    transform: translateY(-1px);
  }
`;

function PropertyCard({ item }) {
  const { t, lang } = useLang();
  return (
    <Card>
      <Thumb $img={item.img} $type={item.type}>
        <div className="thumb" />
        <span className="badge">{item.badge[lang]}</span>
      </Thumb>
      <CardBody>
        <h3>{item.title[lang]}</h3>
        <div className="loc">
          <MapPin aria-hidden="true" />
          {item.location[lang]}
        </div>
        <div className="meta">
          <div>
            {t.properties.area}
            <strong>{item.area[lang]}</strong>
          </div>
          <div>
            {t.properties.type}
            <strong>{item.beds[lang]}</strong>
          </div>
        </div>
        <div className="bottom">
          <span className="price">{item.price[lang]}</span>
          <a className="enquire" href="#contact">
            {t.properties.enquire}
          </a>
        </div>
      </CardBody>
    </Card>
  );
}

function Properties() {
  const { t } = useLang();
  const [filter, setFilter] = useState("All");
  const list =
    filter === "All" ? PROPERTIES : PROPERTIES.filter((p) => p.type === filter);

  const filters = [
    { value: "All", label: t.properties.all },
    { value: "Flat", label: t.properties.flats },
    { value: "Land", label: t.properties.land },
  ];

  return (
    <PropertiesSection id="properties">
      <Container>
        <Reveal>
          <SectionTitle>
            <span>{t.properties.label}</span>
            <h2>{t.properties.title}</h2>
            <p>{t.properties.desc}</p>
          </SectionTitle>
        </Reveal>

        <FilterBar>
          {filters.map((f) => (
            <FilterBtn
              key={f.value}
              $active={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </FilterBtn>
          ))}
        </FilterBar>

        <PropertyGrid>
          {list.map((item) => (
            <PropertyCard key={item.id} item={item} />
          ))}
        </PropertyGrid>
      </Container>
    </PropertiesSection>
  );
}

/* ============================================================
   WHY CHOOSE US
   ============================================================ */
const WhySection = styled.section`
  padding: clamp(76px, 9vw, 124px) 0;
  background:
    radial-gradient(
      circle at 90% 8%,
      rgba(232, 184, 79, 0.13),
      transparent 25rem
    ),
    linear-gradient(135deg, #07182b 0%, #0d2944 58%, #07182b 100%);
  color: ${COLORS.white};
  position: relative;
  overflow: hidden;

  .sec-title h2 {
    color: ${COLORS.white};
  }
  .sec-title p {
    color: rgba(255, 255, 255, 0.75);
  }
  .sec-title span {
    color: ${COLORS.accent};
  }
`;

const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const WhyCard = styled.div`
  padding: 30px 24px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  transition:
    transform 0.35s ease,
    background 0.35s ease,
    border-color 0.35s ease;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(232, 184, 79, 0.5);
  }
  .icon {
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    border-radius: 16px;
    background: rgba(232, 184, 79, 0.14);
    color: ${COLORS.accent};
    margin-bottom: 20px;
  }
  .icon svg {
    width: 25px;
    height: 25px;
    stroke-width: 1.7;
  }
  h4 {
    font-size: 1.1rem;
    margin-bottom: 10px;
  }
  p {
    font-size: 0.92rem;
    line-height: 1.7;
    opacity: 0.85;
  }
`;

const whyIcons = [ShieldCheck, Banknote, Handshake, TrendingUp];

function WhyUs() {
  const { t } = useLang();
  return (
    <WhySection id="why-us">
      <Container>
        <Reveal>
          <SectionTitle className="sec-title">
            <span>{t.why.label}</span>
            <h2>{t.why.title}</h2>
            <p>{t.why.desc}</p>
          </SectionTitle>
        </Reveal>

        <WhyGrid>
          {t.why.items.map((w, i) => (
            <Reveal key={w.title} delay={i * 120}>
              <WhyCard>
                <div className="icon">
                  {React.createElement(whyIcons[i], { "aria-hidden": true })}
                </div>
                <h4>{w.title}</h4>
                <p>{w.text}</p>
              </WhyCard>
            </Reveal>
          ))}
        </WhyGrid>
      </Container>
    </WhySection>
  );
}

/* ============================================================
   CONTACT
   ============================================================ */
const ContactSection = styled.section`
  padding: clamp(76px, 9vw, 124px) 0;
  background:
    radial-gradient(
      circle at 4% 92%,
      rgba(232, 184, 79, 0.11),
      transparent 22rem
    ),
    ${COLORS.light};
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(28px, 5vw, 64px);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled.div`
  h3 {
    font-size: 1.6rem;
    color: ${COLORS.primary};
    margin-bottom: 18px;
  }
  p {
    color: ${COLORS.muted};
    line-height: 1.8;
    margin-bottom: 28px;
  }
  .row {
    display: flex;
    gap: 14px;
    align-items: center;
    margin-bottom: 14px;
    padding: 14px;
    border: 1px solid rgba(7, 24, 43, 0.07);
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.66);
    font-weight: 500;
  }
  .row svg {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: ${COLORS.primary};
    color: ${COLORS.accent};
    padding: 14px;
    flex-shrink: 0;
  }
`;

const FormCard = styled.div`
  background: ${COLORS.white};
  padding: clamp(24px, 4vw, 42px);
  border: 1px solid rgba(7, 24, 43, 0.08);
  border-radius: 26px;
  box-shadow: 0 24px 60px rgba(7, 24, 43, 0.09);

  form {
    display: grid;
    gap: 16px;
  }
  input,
  select,
  textarea {
    width: 100%;
    padding: 14px 16px;
    border-radius: 13px;
    border: 1px solid rgba(7, 24, 43, 0.13);
    font-family: inherit;
    font-size: 0.95rem;
    outline: none;
    background: ${COLORS.white};
    transition:
      border-color 0.3s ease,
      box-shadow 0.3s ease;
  }
  input:focus,
  select:focus,
  textarea:focus {
    border-color: ${COLORS.primary};
    box-shadow: 0 0 0 4px rgba(232, 184, 79, 0.2);
  }
  textarea {
    resize: vertical;
    min-height: 110px;
  }
  .two {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  button {
    padding: 15px;
    border-radius: 13px;
    background: ${COLORS.accent};
    color: ${COLORS.primary};
    font-weight: 700;
    font-size: 1rem;
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(224, 165, 38, 0.4);
  }
  .success {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;
    color: ${COLORS.primaryLight};
    font-weight: 600;
    animation: ${fadeUp} 0.6s ease both;
  }
  .success svg {
    width: 22px;
    height: 22px;
    color: #21865b;
    flex-shrink: 0;
  }
  .error {
    color: #b42318;
    font-weight: 600;
  }
  button:disabled {
    cursor: wait;
    opacity: 0.7;
  }

  @media (max-width: 560px) {
    padding: 26px;
    .two {
      grid-template-columns: 1fr;
    }
  }
`;

function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Flat",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    setError("");
    setSending(true);
    try {
      await sendContactEmail(form);
      const msg = whatsappMsgFreeLance(form);
      const whatsappURL = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`;
      window.open(whatsappURL, "_blank", "noopener,noreferrer");
      setForm({ name: "", phone: "", email: "", service: "Flat", message: "" });
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    } catch (submitError) {
      console.error("Failed to send property enquiry:", submitError);
      setError(t.contact.error);
    } finally {
      setSending(false);
    }
  };

  return (
    <ContactSection id="contact">
      <Container>
        <Reveal>
          <SectionTitle>
            <span>{t.contact.label}</span>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.desc}</p>
          </SectionTitle>
        </Reveal>

        <ContactGrid>
          <Reveal>
            <ContactInfo>
              <h3>{t.contact.visitTitle}</h3>
              <p>{t.contact.visitDesc}</p>
              <div className="row">
                <Phone aria-hidden="true" />
                {BRAND.phone}
              </div>
              <div className="row">
                <Mail aria-hidden="true" />
                {BRAND.email}
              </div>
              <div className="row">
                <MapPin aria-hidden="true" />
                {BRAND.address[t.lang === "hi" ? "hi" : "en"]}
              </div>
            </ContactInfo>
          </Reveal>

          <Reveal delay={200}>
            <FormCard>
              {sent ? (
                <p className="success">
                  <CircleCheck aria-hidden="true" />
                  {t.contact.success}
                </p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="two">
                    <input
                      name="name"
                      placeholder={t.contact.name}
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <input
                      name="phone"
                      type="tel"
                      placeholder={t.contact.phone}
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <input
                    name="email"
                    type="email"
                    placeholder={t.contact.email}
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="Flat">{t.contact.lookingFlat}</option>
                    <option value="Land">{t.contact.lookingLand}</option>
                    <option value="Sell">{t.contact.sell}</option>
                  </select>
                  <textarea
                    name="message"
                    placeholder={t.contact.message}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                  {error && (
                    <p className="error" role="alert">
                      {error}
                    </p>
                  )}
                  <button type="submit" disabled={sending}>
                    {sending ? t.contact.sending : t.contact.send}
                  </button>
                </form>
              )}
            </FormCard>
          </Reveal>
        </ContactGrid>
      </Container>
    </ContactSection>
  );
}

/* ============================================================
   FOOTER + FLOATING WHATSAPP
   ============================================================ */
const FooterWrap = styled.footer`
  background:
    radial-gradient(
      circle at 82% 0%,
      rgba(232, 184, 79, 0.13),
      transparent 24rem
    ),
    #061225;
  color: rgba(255, 255, 255, 0.75);
  padding: 60px 0 24px;

  .cols {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 0.8fr) minmax(0, 1fr);
    gap: clamp(24px, 5vw, 60px);
    margin-bottom: 40px;
  }
  .cols > div {
    animation: ${fadeUp} 0.7s ease both;
  }
  .cols > div:nth-child(2) {
    animation-delay: 0.12s;
  }
  .cols > div:nth-child(3) {
    animation-delay: 0.24s;
  }
  h5 {
    color: ${COLORS.white};
    margin-bottom: 16px;
    font-size: 1rem;
    letter-spacing: 0.02em;
  }
  .footer-brand {
    display: flex;
    align-items: flex-start;
    gap: 16px;
  }
  .footer-logo {
    width: 76px;
    height: 76px;
    flex-shrink: 0;
    object-fit: cover;
    border-radius: 16px;
    transition: transform 0.3s ease;
  }
  .footer-brand:hover .footer-logo {
    transform: translateY(-4px) rotate(-2deg);
  }
  .footer-brand h5 {
    margin-bottom: 8px;
  }
  .footer-link,
  .footer-address {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 10px;
    transition:
      color 0.3s ease,
      transform 0.3s ease;
  }
  .footer-link svg,
  .footer-address svg,
  .footer-heading svg {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
    color: ${COLORS.accent};
    transition: transform 0.3s ease;
  }
  .footer-heading {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .footer-link:hover {
    color: ${COLORS.accent};
    transform: translateX(3px);
  }
  .footer-link:hover svg {
    transform: scale(1.12);
  }
  .footer-address span {
    line-height: 1.5;
  }
  .footer-contact .footer-link {
    margin-bottom: 14px;
  }
  .copy {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 20px;
    text-align: center;
    font-size: 0.88rem;
  }

  @media (max-width: 760px) {
    .cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .cols > div:first-child {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 480px) {
    .cols {
      grid-template-columns: 1fr;
      gap: 26px;
    }

    .cols > div:first-child {
      grid-column: auto;
    }
  }
`;

const WhatsAppBtn = styled.a`
  position: fixed;
  right: 20px;
  bottom: 60px;
  z-index: 200;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #25d366;
  color: ${COLORS.white};
  display: grid;
  place-items: center;
  font-size: 1.7rem;
  animation: ${pulse} 2s infinite;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1) rotate(-5deg);
  }
`;

function Footer() {
  const { t, lang } = useLang();
  const navLinks = navKeys.map((n) => ({
    label: t.nav[n.key],
    href: n.href,
    Icon: navIcons[n.key],
  }));

  return (
    <>
      <FooterWrap>
        <Container>
          <div className="cols">
            <div className="footer-brand">
              <img className="footer-logo" src={brandLogo} alt="" />
              <div>
                <h5>{BRAND.name[lang]}</h5>
                <p>{t.hero.tagline}.</p>
              </div>
            </div>
            <div>
              <h5 className="footer-heading">
                <Home aria-hidden="true" />
                {t.footer.quick}
              </h5>
              {navLinks.map((n) => (
                <a className="footer-link" key={n.href} href={n.href}>
                  <n.Icon aria-hidden="true" />
                  {n.label}
                </a>
              ))}
            </div>
            <div className="footer-contact">
              <h5 className="footer-heading">
                <MessageCircle aria-hidden="true" />
                {t.footer.contact}
              </h5>
              <a
                className="footer-link"
                href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
              >
                <Phone aria-hidden="true" />
                {BRAND.phone}
              </a>
              <a className="footer-link" href={`mailto:${BRAND.email}`}>
                <Mail aria-hidden="true" />
                {BRAND.email}
              </a>
              <div className="footer-address">
                <MapPin aria-hidden="true" />
                <span>{BRAND.address[lang]}</span>
              </div>
            </div>
          </div>
          <div className="copy">
            © {new Date().getFullYear()} {BRAND.name[lang]} · Indore.{" "}
            {t.footer.rights}
          </div>
        </Container>
      </FooterWrap>

      <WhatsAppBtn
        href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
          "Hello RealtyWithSP! 👋\n\nI am interested in your property services. 🏡\n\nPlease share available properties, pricing details, and site visit information.\n\nThank you!",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with RealtyWithSP on WhatsApp"
        title="Enquire on WhatsApp"
      >
      
        <svg
    xmlns="http://www.w3.org/2000/svg"
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.14 0C5.64 0 .35 5.29.35 11.79c0 2.08.54 4.11 1.57 5.91L.25 24l6.45-1.69a11.8 11.8 0 0 0 5.44 1.31h.01c6.5 0 11.79-5.29 11.79-11.79a11.7 11.7 0 0 0-3.42-8.35ZM12.15 21.6a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.83 1 1.02-3.73-.23-.38a9.8 9.8 0 1 1 8.4 4.69Zm5.38-7.34c-.29-.15-1.71-.84-1.98-.94-.27-.1-.46-.15-.65.15-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.43-.87-.77-1.46-1.72-1.63-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.56-.89-2.14-.23-.56-.47-.48-.65-.49h-.56c-.19 0-.51.07-.78.36-.27.29-1.02 1-1.02 2.43s1.05 2.82 1.2 3.01c.15.19 2.06 3.14 4.99 4.4.7.3 1.25.49 1.68.63.71.23 1.35.2 1.86.12.57-.09 1.71-.7 1.95-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.34Z" />
  </svg>
      </WhatsAppBtn>
    </>
  );
}

/* ============================================================
   MAIN LANDING PAGE  (import this into your router)
   English is the default; the navbar toggle switches to Hindi.
   ============================================================ */
function LandingPageContent() {
  return (
    <>
      <GlobalStyle />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Properties />
        {/* <DriveGallery /> */}
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function LandingPage() {
  return (
    <LanguageProvider>
      <LandingPageContent />
    </LanguageProvider>
  );
}
