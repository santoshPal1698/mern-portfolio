import React, { useState, useEffect, useRef, useMemo, createContext, useContext } from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import DriveGallery from "./driveGallery";
import { sendContactEmail, whatsappMsgFreeLance } from "../../services/master.service";

/* ============================================================
   BRAND CONFIG  (edit these values for your company)
   ============================================================ */
const BRAND = {
  name: { en: "Indore Property Management", hi: "इंदौर प्रॉपर्टी मैनेजमेंट" },
  short: "IPM",
  phone: "+91 8839102688",
  whatsapp: "918817309010",
  email: "info@indorepropertymanagement.com",
  address: { en: "Vijay Nagar, Indore, Madhya Pradesh 452010", hi: "विजय नगर, इंदौर, मध्य प्रदेश 452010" },
};

const COLORS = {
  primary: "#0f3d2e",
  primaryLight: "#1d6b52",
  accent: "#e0a526",
  light: "#f7f5f0",
  dark: "#1b1b1b",
  muted: "#6b6b6b",
  white: "#ffffff",
};

/* Replace these with your own property photos whenever you like */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
  flat1: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  flat2: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  flat3: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
  land1: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  land2: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  land3: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
};

/* Property data: every text field has an English and Hindi value */
const PROPERTIES = [
  {
    id: 1, type: "Flat", img: IMAGES.flat1,
    title: { en: "3 BHK Luxury Apartment", hi: "3 BHK लग्जरी अपार्टमेंट" },
    location: { en: "Vijay Nagar, Indore", hi: "विजय नगर, इंदौर" },
    price: { en: "₹ 58 Lakh", hi: "₹ 58 लाख" },
    area: { en: "1,450 sq ft", hi: "1,450 वर्ग फुट" },
    beds: { en: "3 BHK", hi: "3 BHK" },
    badge: { en: "Ready to Move", hi: "तुरंत शिफ्ट करें" },
  },
  {
    id: 2, type: "Flat", img: IMAGES.flat2,
    title: { en: "2 BHK Modern Flat", hi: "2 BHK मॉडर्न फ्लैट" },
    location: { en: "Palasia, Indore", hi: "पलासिया, इंदौर" },
    price: { en: "₹ 42 Lakh", hi: "₹ 42 लाख" },
    area: { en: "1,100 sq ft", hi: "1,100 वर्ग फुट" },
    beds: { en: "2 BHK", hi: "2 BHK" },
    badge: { en: "New Launch", hi: "नई लॉन्चिंग" },
  },
  {
    id: 3, type: "Flat", img: IMAGES.flat3,
    title: { en: "4 BHK Premium Residence", hi: "4 BHK प्रीमियम निवास" },
    location: { en: "Scheme 54, Indore", hi: "स्कीम 54, इंदौर" },
    price: { en: "₹ 1.2 Cr", hi: "₹ 1.2 करोड़" },
    area: { en: "2,600 sq ft", hi: "2,600 वर्ग फुट" },
    beds: { en: "4 BHK", hi: "4 BHK" },
    badge: { en: "Premium", hi: "प्रीमियम" },
  },
  {
    id: 4, type: "Land", img: IMAGES.land1,
    title: { en: "Residential Plot, 1200 sq ft", hi: "आवासीय प्लॉट, 1200 वर्ग फुट" },
    location: { en: "Bypass Road, Indore", hi: "बायपास रोड, इंदौर" },
    price: { en: "₹ 35 Lakh", hi: "₹ 35 लाख" },
    area: { en: "1,200 sq ft", hi: "1,200 वर्ग फुट" },
    beds: { en: "Plot", hi: "प्लॉट" },
    badge: { en: "Clear Title", hi: "क्लियर टाइटल" },
  },
  {
    id: 5, type: "Land", img: IMAGES.land2,
    title: { en: "Farm Land near Ring Road", hi: "रिंग रोड के पास फार्म लैंड" },
    location: { en: "Ring Road, Indore", hi: "रिंग रोड, इंदौर" },
    price: { en: "₹ 2.4 Cr", hi: "₹ 2.4 करोड़" },
    area: { en: "2 Acre", hi: "2 एकड़" },
    beds: { en: "Agricultural", hi: "कृषि भूमि" },
    badge: { en: "Investment", hi: "निवेश" },
  },
  {
    id: 6, type: "Land", img: IMAGES.land3,
    title: { en: "Corner Plot in Gated Colony", hi: "गेटेड कॉलोनी में कॉर्नर प्लॉट" },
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
    nav: { home: "Home", about: "About", properties: "Properties", whyUs: "Why Us", contact: "Contact" },
    hero: {
      eyebrow: "🏡 Trusted Since 2010 • Indore, MP",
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
        { title: "Verified Titles", text: "Every plot and flat is checked for clear ownership, approvals and legal documents." },
        { title: "Best Market Price", text: "Direct deals with owners and builders, so you get fair pricing with no hidden costs." },
        { title: "End-to-End Support", text: "From site visits and bank loans to registry and property management after the sale." },
        { title: "Smart Investments", text: "Expert advice on high-growth corridors like Ring Road, Bypass and Super Corridor." },
      ],
    },
    contact: {
      label: "Contact Us",
      title: "Let's Find Your Property",
      desc: "Tell us what you are looking for and our team will get back to you within 24 hours.",
      visitTitle: "Visit or Call Us",
      visitDesc: "Our office is open Monday to Saturday, 10:00 AM to 7:00 PM. Walk-ins are always welcome.",
      name: "Your Name",
      phone: "Phone Number",
      email: "Email Address",
      lookingFlat: "I am looking for a Flat",
      lookingLand: "I am looking for Land / Plot",
      sell: "I want to sell my property",
      message: "Your requirement (budget, location, size...)",
      send: "Send Enquiry",
      success: "✅ Thank you! Our team will contact you shortly.",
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
    nav: { home: "होम", about: "हमारे बारे में", properties: "प्रॉपर्टी", whyUs: "हम क्यों", contact: "संपर्क करें" },
    hero: {
      eyebrow: "🏡 2010 से भरोसेमंद • इंदौर, मध्य प्रदेश",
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
        { title: "सत्यापित टाइटल", text: "हर प्लॉट और फ्लैट की स्पष्ट मालिकाना हक, मंज़ूरी और कानूनी दस्तावेज़ों की जांच की जाती है।" },
        { title: "सही बाज़ार भाव", text: "मालिकों और बिल्डरों से सीधा सौदा, ताकि आपको उचित कीमत मिले और कोई छिपा खर्च न हो।" },
        { title: "शुरू से अंत तक सहयोग", text: "साइट विज़िट और बैंक लोन से लेकर रजिस्ट्री और बिक्री के बाद प्रबंधन तक।" },
        { title: "स्मार्ट निवेश", text: "रिंग रोड, बायपास और सुपर कॉरिडोर जैसे तेज़ी से बढ़ते इलाकों में विशेषज्ञ सलाह।" },
      ],
    },
    contact: {
      label: "संपर्क करें",
      title: "आइए, आपकी प्रॉपर्टी खोजें",
      desc: "हमें बताएं आप क्या खोज रहे हैं, हमारी टीम 24 घंटे के भीतर आपसे संपर्क करेगी।",
      visitTitle: "ऑफिस आएं या कॉल करें",
      visitDesc: "हमारा ऑफिस सोमवार से शनिवार, सुबह 10:00 से शाम 7:00 बजे तक खुला है। वॉक-इन का हमेशा स्वागत है।",
      name: "आपका नाम",
      phone: "फ़ोन नंबर",
      email: "ईमेल पता",
      lookingFlat: "मैं फ्लैट खोज रहा/रही हूं",
      lookingLand: "मैं ज़मीन / प्लॉट खोज रहा/रही हूं",
      sell: "मैं अपनी प्रॉपर्टी बेचना चाहता/चाहती हूं",
      message: "आपकी आवश्यकता (बजट, स्थान, आकार...)",
      send: "पूछताछ भेजें",
      success: "✅ धन्यवाद! हमारी टीम जल्द ही आपसे संपर्क करेगी।",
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
const LanguageContext = createContext({ lang: "en", toggleLang: () => {}, t: translations.en });

function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en"); // default: English

  const toggleLang = () => setLang((prev) => (prev === "en" ? "hi" : "en"));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, toggleLang, t: translations[lang] }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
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
    background: ${COLORS.white};
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  img { max-width: 100%; display: block; }
  a { text-decoration: none; color: inherit; }
  button { font-family: inherit; cursor: pointer; border: none; }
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
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

const RevealBox = styled.div`
  opacity: ${(p) => (p.$visible ? 1 : 0)};
  transform: ${(p) => (p.$visible ? "none" : "translateY(40px)")};
  transition: opacity 0.8s ease ${(p) => p.$delay}ms,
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 5%;
`;

const SectionTitle = styled.div`
  text-align: center;
  margin-bottom: 56px;

  span {
    display: inline-block;
    color: ${COLORS.accent};
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-size: 0.85rem;
    margin-bottom: 12px;
  }
  h2 {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    color: ${COLORS.primary};
    font-weight: 800;
    line-height: 1.2;
  }
  p {
    max-width: 620px;
    margin: 14px auto 0;
    color: ${COLORS.muted};
    line-height: 1.7;
  }
`;

const PrimaryBtn = styled.a`
  display: inline-block;
  padding: 14px 32px;
  border-radius: 50px;
  background: ${COLORS.accent};
  color: ${COLORS.primary};
  font-weight: 700;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 8px 24px rgba(224, 165, 38, 0.35);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(224, 165, 38, 0.5);
  }
`;

const GhostBtn = styled.a`
  display: inline-block;
  padding: 14px 32px;
  border-radius: 50px;
  border: 2px solid ${COLORS.white};
  color: ${COLORS.white};
  font-weight: 600;
  transition: background 0.3s ease, color 0.3s ease;

  &:hover {
    background: ${COLORS.white};
    color: ${COLORS.primary};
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
  background: ${(p) => (p.$scrolled ? "rgba(15, 61, 46, 0.97)" : "transparent")};
  backdrop-filter: ${(p) => (p.$scrolled ? "blur(10px)" : "none")};
  box-shadow: ${(p) => (p.$scrolled ? "0 4px 20px rgba(0,0,0,0.15)" : "none")};
  transition: all 0.4s ease;
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${COLORS.white};
  font-weight: 800;
  font-size: 1.1rem;

  .mark {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: ${COLORS.accent};
    color: ${COLORS.primary};
    display: grid;
    place-items: center;
    font-weight: 800;
    flex-shrink: 0;
  }
  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 32px;

  a {
    color: ${COLORS.white};
    font-weight: 500;
    position: relative;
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

  @media (max-width: 900px) {
    display: none;
  }
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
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
    transition: background 0.3s ease, color 0.3s ease;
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
`;

const Burger = styled.button`
  display: none;
  flex-direction: column;
  gap: 5px;
  background: transparent;
  padding: 6px;

  span {
    width: 26px;
    height: 3px;
    background: ${COLORS.white};
    border-radius: 2px;
  }

  @media (max-width: 900px) {
    display: flex;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 76px;
  left: 0;
  right: 0;
  background: ${COLORS.primary};
  display: flex;
  flex-direction: column;
  padding: 24px 5%;
  gap: 20px;
  transform: ${(p) => (p.$open ? "translateY(0)" : "translateY(-120%)")};
  opacity: ${(p) => (p.$open ? 1 : 0)};
  transition: transform 0.4s ease, opacity 0.4s ease;
  z-index: 99;

  a {
    color: ${COLORS.white};
    font-size: 1.1rem;
    font-weight: 500;
  }
`;

const navKeys = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "properties", href: "#properties" },
  { key: "whyUs", href: "#why-us" },
  { key: "contact", href: "#contact" },
];

function LanguageSwitch() {
  const { lang, toggleLang, t } = useLang();
  return (
    <LangSwitch onClick={toggleLang} aria-label={t.langLabel} title={t.langLabel}>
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
        <Logo href="#home">
          <span className="mark">{BRAND.short}</span>
          {BRAND.name[lang]}
        </Logo>

        <NavLinks>
          {navKeys.map((item) => (
            <a key={item.href} href={item.href}>
              {t.nav[item.key]}
            </a>
          ))}
        </NavLinks>

        <NavRight>
          <LanguageSwitch />
          <Burger onClick={() => setOpen((o) => !o)} aria-label={t.menu}>
            <span />
            <span />
            <span />
          </Burger>
        </NavRight>
      </NavWrap>

      <MobileMenu $open={open}>
        {navKeys.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {t.nav[item.key]}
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
  display: flex;
  align-items: center;
  overflow: hidden;
  color: ${COLORS.white};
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
    background: linear-gradient(
      120deg,
      rgba(15, 61, 46, 0.92) 0%,
      rgba(15, 61, 46, 0.6) 55%,
      rgba(15, 61, 46, 0.3) 100%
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
  max-width: 720px;
  animation: ${fadeUp} 1s ease both;

  .eyebrow {
    display: inline-block;
    padding: 8px 18px;
    border-radius: 50px;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.25);
    font-size: 0.85rem;
    letter-spacing: 1px;
    margin-bottom: 20px;
  }
  h1 {
    font-size: clamp(2.2rem, 6vw, 4rem);
    line-height: 1.15;
    font-weight: 800;
    margin-bottom: 20px;
  }
  h1 span {
    color: ${COLORS.accent};
  }
  p {
    font-size: clamp(1rem, 2vw, 1.15rem);
    line-height: 1.7;
    opacity: 0.9;
    margin-bottom: 36px;
    max-width: 560px;
  }
  .cta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }
`;

const HeroStats = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  gap: 40px;
  margin-top: 56px;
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
  background: rgba(255, 255, 255, 0.95);
  color: ${COLORS.dark};
  padding: 18px 22px;
  border-radius: 16px;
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
            {t.hero.title1} <span>{t.hero.land}</span> {t.hero.and} <span>{t.hero.flat}</span> {t.hero.title2}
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
          <div><strong>500+</strong><span>{t.hero.stat1}</span></div>
          <div><strong>12+</strong><span>{t.hero.stat2}</span></div>
          <div><strong>98%</strong><span>{t.hero.stat3}</span></div>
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
  padding: 110px 0;
  background: ${COLORS.light};
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const AboutImages = styled.div`
  position: relative;
  height: 460px;

  .main {
    position: absolute;
    left: 0;
    top: 0;
    width: 78%;
    height: 80%;
    border-radius: 24px;
    background: url(${IMAGES.flat2}) center / cover;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  }
  .sub {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 52%;
    height: 52%;
    border-radius: 20px;
    background: url(${IMAGES.land2}) center / cover;
    border: 6px solid ${COLORS.light};
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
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
    font-size: clamp(1.8rem, 4vw, 2.5rem);
    color: ${COLORS.primary};
    font-weight: 800;
    margin: 12px 0 18px;
    line-height: 1.2;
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
  .point i {
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: ${COLORS.primary};
    color: ${COLORS.accent};
    display: grid;
    place-items: center;
    font-style: normal;
    font-size: 0.85rem;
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
                {lang === "en" ? `${BRAND.name.en} ${t.about.p1}` : `${BRAND.name.hi} ${t.about.p1}`}
              </p>
              <p>{t.about.p2}</p>
              <div className="points">
                {t.about.points.map((pt) => (
                  <div className="point" key={pt}>
                    <i>✓</i> {pt}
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
  padding: 110px 0;
  background: ${COLORS.white};
`;

const FilterBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 44px;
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
  gap: 30px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  background: ${COLORS.white};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  animation: ${fadeIn} 0.6s ease both;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 22px 44px rgba(0, 0, 0, 0.15);
  }
  &:hover .thumb {
    transform: scale(1.08);
  }
`;

const Thumb = styled.div`
  position: relative;
  height: 230px;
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
    background: ${(p) => (p.$type === "Land" ? COLORS.primary : COLORS.accent)};
    color: ${(p) => (p.$type === "Land" ? COLORS.white : COLORS.primary)};
    font-size: 0.78rem;
    font-weight: 700;
  }
`;

const CardBody = styled.div`
  padding: 22px 22px 26px;

  h3 {
    font-size: 1.15rem;
    color: ${COLORS.primary};
    margin-bottom: 6px;
  }
  .loc {
    color: ${COLORS.muted};
    font-size: 0.92rem;
    margin-bottom: 16px;
  }
  .meta {
    display: flex;
    justify-content: space-between;
    padding: 14px 0;
    border-top: 1px solid #eee;
    border-bottom: 1px solid #eee;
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
    color: ${COLORS.primaryLight};
  }
  .enquire {
    padding: 10px 18px;
    border-radius: 50px;
    background: ${COLORS.primary};
    color: ${COLORS.white};
    font-weight: 600;
    font-size: 0.9rem;
    transition: background 0.3s ease;
  }
  .enquire:hover {
    background: ${COLORS.accent};
    color: ${COLORS.primary};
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
        <div className="loc">📍 {item.location[lang]}</div>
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
          <a className="enquire" href="#contact">{t.properties.enquire}</a>
        </div>
      </CardBody>
    </Card>
  );
}

function Properties() {
  const { t } = useLang();
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? PROPERTIES : PROPERTIES.filter((p) => p.type === filter);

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
            <FilterBtn key={f.value} $active={filter === f.value} onClick={() => setFilter(f.value)}>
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
  padding: 110px 0;
  background: ${COLORS.primary};
  color: ${COLORS.white};
  position: relative;
  overflow: hidden;

  .sec-title h2 { color: ${COLORS.white}; }
  .sec-title p { color: rgba(255, 255, 255, 0.75); }
  .sec-title span { color: ${COLORS.accent}; }
`;

const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 26px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const WhyCard = styled.div`
  padding: 34px 26px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: transform 0.4s ease, background 0.4s ease;
  height: 100%;

  &:hover {
    transform: translateY(-6px);
    background: rgba(255, 255, 255, 0.12);
  }
  .icon {
    font-size: 2.2rem;
    margin-bottom: 18px;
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

const whyIcons = ["🛡️", "💰", "🤝", "📈"];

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
                <div className="icon">{whyIcons[i]}</div>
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
  padding: 110px 0;
  background: ${COLORS.light};
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 50px;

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
    margin-bottom: 18px;
    font-weight: 500;
  }
  .row i {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: ${COLORS.primary};
    display: grid;
    place-items: center;
    font-style: normal;
    font-size: 1.2rem;
    flex-shrink: 0;
  }
`;

const FormCard = styled.div`
  background: ${COLORS.white};
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);

  form {
    display: grid;
    gap: 16px;
  }
  input,
  select,
  textarea {
    width: 100%;
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid #e3e3e3;
    font-family: inherit;
    font-size: 0.95rem;
    outline: none;
    background: ${COLORS.white};
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
  }
  input:focus,
  select:focus,
  textarea:focus {
    border-color: ${COLORS.primary};
    box-shadow: 0 0 0 4px rgba(15, 61, 46, 0.12);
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
    border-radius: 12px;
    background: ${COLORS.accent};
    color: ${COLORS.primary};
    font-weight: 700;
    font-size: 1rem;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(224, 165, 38, 0.4);
  }
  .success {
    text-align: center;
    color: ${COLORS.primaryLight};
    font-weight: 600;
    animation: ${fadeUp} 0.6s ease both;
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
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "Flat", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmitold = (e) => {
    e.preventDefault();
    // TODO: send `form` to your backend / API here
    setSent(true);
    setForm({ name: "", phone: "", email: "", service: "Flat", message: "" });
  };

    const handleSubmit = async() => {
      if (!form.name || !form.email || !form.message) return;
      const msg = whatsappMsgFreeLance(form);
      const emailResult = await sendContactEmail(form);
      console.log("Email sent result:", emailResult);
      const phoneNumber = "918839102688";
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;
      window.open(whatsappURL, "_blank");
      // Reset form
      setForm({ name: "", phone: "", email: "", service: "Flat", message: "" });
      setSent(true);
      setTimeout(() => setSent(false), 4000);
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
              <div className="row"><i>📞</i> {BRAND.phone}</div>
              <div className="row"><i>✉️</i> {BRAND.email}</div>
              <div className="row"><i>📍</i> {BRAND.address[t.lang === "hi" ? "hi" : "en"]}</div>
            </ContactInfo>
          </Reveal>

          <Reveal delay={200}>
            <FormCard>
              {sent ? (
                <p className="success">{t.contact.success}</p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="two">
                    <input name="name" placeholder={t.contact.name} value={form.name} onChange={handleChange} required />
                    <input name="phone" placeholder={t.contact.phone} value={form.phone} onChange={handleChange} required />
                  </div>
                    <input name="email" type="email" placeholder={t.contact.email} value={form.email} onChange={handleChange} required />
                  <select name="service" value={form.service} onChange={handleChange}>
                    <option value="Flat">{t.contact.lookingFlat}</option>
                    <option value="Land">{t.contact.lookingLand}</option>
                    <option value="Sell">{t.contact.sell}</option>
                  </select>
                  <textarea name="message" placeholder={t.contact.message} value={form.message} onChange={handleChange} />
                  <button type="submit">{t.contact.send}</button>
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
  background: #0a2a20;
  color: rgba(255, 255, 255, 0.75);
  padding: 60px 0 24px;

  .cols {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 40px;
    margin-bottom: 40px;
  }
  h5 {
    color: ${COLORS.white};
    margin-bottom: 16px;
    font-size: 1rem;
  }
  a {
    display: block;
    margin-bottom: 10px;
    transition: color 0.3s ease;
  }
  a:hover {
    color: ${COLORS.accent};
  }
  .copy {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 20px;
    text-align: center;
    font-size: 0.88rem;
  }

  @media (max-width: 760px) {
    .cols {
      grid-template-columns: 1fr;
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
    transform: scale(1.1);
  }
`;

function Footer() {
  const { t, lang } = useLang();
  const navLinks = navKeys.map((n) => ({ label: t.nav[n.key], href: n.href }));

  return (
    <>
      <FooterWrap>
        <Container>
          <div className="cols">
            <div>
              <h5>{BRAND.name[lang]}</h5>
              <p>{t.hero.tagline}.</p>
            </div>
            <div>
              <h5>{t.footer.quick}</h5>
              {navLinks.map((n) => (
                <a key={n.href} href={n.href}>{n.label}</a>
              ))}
            </div>
            <div>
              <h5>{t.footer.contact}</h5>
              <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`}>{BRAND.phone}</a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <span>{BRAND.address[lang]}</span>
            </div>
          </div>
          <div className="copy">
            © {new Date().getFullYear()} {BRAND.name[lang]} Pvt. Ltd. {t.footer.rights}
          </div>
        </Container>
      </FooterWrap>

      <WhatsAppBtn
        href={`https://wa.me/${BRAND.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label={t.whatsapp}
        title={t.whatsapp}
      >
        💬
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