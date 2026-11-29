/* ═══════════════════════════════════════════
   ALL CONTENT — Desi Kalewaa
   Replace placeholder branch/dish data with real data when available
═══════════════════════════════════════════ */

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Menu", id: "menu" },
  { label: "Branches", id: "branches" },
  // { label: "Franchise", id: "franchise" },
  { label: "Gallery", id: "gallery" },
  { label: "Blog", id: "blog" },
  { label: "Certificates", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export const TAGLINES = [
  "छत्तीसगढ़ के स्वाद की असली पहचान",
  "माटी की खुशबू, परंपरा का स्वाद",
];

export const HERO_DISHES = [
  { name: "चीला", img: "/dishes/chila.jpg" },
  { name: "फरा", img: "/dishes/fara.jpg" },
  { name: "अंगाकर रोटी", img: "/dishes/angakar-roti.jpg" },
  { name: "ठेठरी-खुरमी", img: "/dishes/khurmi.jpg" },
  { name: "बोरे बासी", img: "/dishes/bore-basi.jpg" },
  { name: "देसी चावल", img: "/dishes/dehrori.jpg" },
];

export const ABOUT = {
  story:
    "Desi Kalewaa was born from a simple idea — to bring the authentic taste of Chhattisgarh's villages to every table. What started as a small kitchen rooted in tradition has grown into a movement to preserve and celebrate Chhattisgarhi food culture.",
  purpose:
    "Our purpose is to promote Chhattisgarhi culture through food, keeping traditional recipes alive for the next generation while supporting local farmers and producers.",
  vision: "छत्तीसगढ़ी भोजन को राष्ट्रीय स्तर पर पहचान दिलाना।",
  mission: "हर शहर में पारंपरिक CG स्वाद पहुंचाना।",
};

export const DISHES = [
  {
    id: "chila",
    name: "चीला (Chila)",
    img: "/dishes/chila.jpg",
    ingredients: "Rice batter, urad dal, ginger, green chili, oil",
    history:
      "A savory pancake similar to dosa, Chila is a staple breakfast across Chhattisgarhi households, often paired with chutney.",
    calories: "",
    price: "₹49",
    category: "Breakfast",
  },
  {
    id: "bread-chila",
    name: "ब्रेड चीला (Bread Chila)",
    img: "/dishes/placeholder.svg",
    ingredients: "Bread, gram flour batter, spices, oil",
    history: "A quick, crispy take on the classic chila, made with bread.",
    calories: "",
    price: "₹49",
    category: "Breakfast",
  },
  {
    id: "poha",
    name: "पोहा (Poha)",
    img: "/dishes/placeholder.svg",
    ingredients: "Flattened rice, onion, mustard seeds, curry leaves, peanuts, turmeric",
    history: "A light, comforting breakfast favourite, served hot.",
    calories: "",
    price: "₹49",
    category: "Breakfast",
  },
  {
    id: "sabudana-bada",
    name: "साबूदाना बड़ा (Sabudana Bada)",
    img: "/dishes/placeholder.svg",
    ingredients: "Sabudana, boiled potato, peanuts, green chili, oil",
    history: "Crisp fritters made from sago, golden outside and soft inside.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "aloo-gunda",
    name: "आलू गुंडा (Aloo Gunda)",
    img: "/dishes/aloo-gonda.jpg",
    ingredients: "Potato, gram flour, spices, oil",
    history: "A comforting spiced potato preparation, a household favorite across the region.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "urad-bada",
    name: "उड़द बड़ा (Urad Bada)",
    img: "/dishes/placeholder.svg",
    ingredients: "Urad dal, ginger, green chili, black pepper, oil",
    history: "Crispy fried urad dal fritters, best enjoyed hot with chutney.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "mirchi-bhajiya",
    name: "मिर्ची भजिया (Mirchi Bhajiya)",
    img: "/dishes/placeholder.svg",
    ingredients: "Green chili, gram flour batter, spices, oil",
    history: "Green chilies coated in spiced gram-flour batter and fried golden.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "mangodi",
    name: "मंगोड़ी (Mangodi)",
    img: "/dishes/placeholder.svg",
    ingredients: "Moong dal, ginger, green chili, oil",
    history: "Soft and crunchy moong dal fritters, a classic tea-time snack.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "fara",
    name: "फरा (Fara)",
    img: "/dishes/fara.jpg",
    ingredients: "Rice flour, urad dal, mustard seeds, curry leaves, ghee",
    history:
      "A steamed rice-flour dumpling traditionally made during festivals, Fara represents the simplicity and purity of Chhattisgarhi home cooking.",
    calories: "",
    price: "₹49",
    category: "Snacks",
  },
  {
    id: "dal-fara",
    name: "दाल फरा (Dal Fara)",
    img: "/dishes/placeholder.svg",
    ingredients: "Rice flour, lentils, spices, tempering",
    history: "Chhattisgarhi rice-flour fara served with a flavourful dal.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "dahi-kachori",
    name: "दही कचौरी (Dahi Kachori)",
    img: "/dishes/placeholder.svg",
    ingredients: "Crisp kachori, curd, chutneys, sev, spices",
    history: "Crisp kachori topped with chilled curd and tangy chutneys.",
    calories: "",
    price: "₹49",
    category: "Snacks",
  },
  {
    id: "dahi-bada",
    name: "दही बड़ा (Dahi Bada)",
    img: "/dishes/placeholder.svg",
    ingredients: "Urad dal bada, curd, spices, chutney",
    history: "Soft bada soaked in smooth, lightly spiced curd.",
    calories: "",
    price: "₹49",
    category: "Snacks",
  },
  {
    id: "gulgula",
    name: "गुलगुला (Gulgula)",
    img: "/dishes/placeholder.svg",
    ingredients: "Wheat flour, jaggery, fennel seeds, oil",
    history: "Soft, sweet fritters, a traditional treat.",
    calories: "",
    price: "₹59",
    category: "Sweets",
  },
  {
    id: "gulab-jamun",
    name: "गुलाब जामुन (Gulab Jamun)",
    img: "/dishes/placeholder.svg",
    ingredients: "Khoya, sugar syrup, cardamom",
    history: "Soft milk-solid dumplings soaked in cardamom-scented syrup.",
    calories: "",
    price: "₹29",
    category: "Sweets",
  },
  {
    id: "bhata-bhajiya",
    name: "भटा भजिया (Bhata Bhajiya)",
    img: "/dishes/placeholder.svg",
    ingredients: "Brinjal, gram flour batter, spices, oil",
    history: "Brinjal slices dipped in spiced gram-flour batter and fried crisp.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "dhokla",
    name: "ढोकला (Dhokla)",
    img: "/dishes/placeholder.svg",
    ingredients: "Gram flour, curd, mustard seeds, green chili, curry leaves",
    history: "Soft, spongy steamed gram-flour snack finished with a tempering.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "chai",
    name: "चाय (Chai)",
    img: "/dishes/placeholder.svg",
    ingredients: "Tea leaves, milk, sugar, ginger, cardamom",
    history: "Freshly brewed hot tea.",
    calories: "",
    price: "₹29",
    category: "Beverages",
  },
];

/* ── BRANCHES — placeholder structure, replace with real data ── */
export const BRANCHES = Array.from({ length: 1 }, (_, i) => ({
  id: `branch-${i + 1}`,
  name: `Desi Kalewaa - Branch ${i + 1}`,
  city: "Bilaspur",
  address: "Bilaspur, Chhattisgarh - PIN",
  timing: "10:00 AM - 10:00 PM",
  phone: "+91 6262529495",
  parking: "Available",
  mapLink: "",
}));

export const FRANCHISE_REASONS = [
  {
    icon: "🏆",
    title: "Established Brand",
    desc: "Join a recognized name in authentic Chhattisgarhi cuisine with a proven customer base.",
  },
  {
    icon: "🎓",
    title: "Training Support",
    desc: "Comprehensive training for kitchen staff and management to maintain our standards.",
  },
  {
    icon: "📣",
    title: "Marketing Support",
    desc: "Brand-level marketing campaigns and local launch support for every new outlet.",
  },
  {
    icon: "📋",
    title: "Standardized Menu",
    desc: "A consistent, quality-controlled menu and supply chain across all branches.",
  },
];

export const FRANCHISE_PROCESS = [
  { step: "01", title: "Inquiry", desc: "Submit your interest through our franchise form." },
  { step: "02", title: "Discussion", desc: "Our team connects with you to discuss investment and location." },
  { step: "03", title: "Agreement", desc: "Finalize terms and sign the franchise agreement." },
  { step: "04", title: "Setup", desc: "Outlet setup with training and supply chain onboarding." },
  { step: "05", title: "Launch", desc: "Grand opening with marketing and operational support." },
];

export const GALLERY_CATEGORIES = ["Restaurant", "Food", "Customers", "Events"];

export const GALLERY_IMAGES = [
];

export const BLOG_POSTS = [
  {
    id: "bore-basi-benefits",
    title: "बोरे बासी के फायदे",
    excerpt: "जानिए कैसे यह पारंपरिक फर्मेंटेड चावल का व्यंजन सेहत के लिए फायदेमंद है।",
    date: "2026-05-12",
    img: "/blog/bore-basi-benefits.jpg",
  },
  {
    id: "fara-history",
    title: "फरा का इतिहास",
    excerpt: "छत्तीसगढ़ के पारंपरिक त्योहारों में फरा का क्या महत्व है, जानिए इसकी पूरी कहानी।",
    date: "2026-04-28",
    img: "/blog/fara-history.jpg",
  },
  {
    id: "cg-food-traditions",
    title: "छत्तीसगढ़ी खानपान की परंपरा",
    excerpt: "सदियों पुरानी खानपान की परंपराएं जो आज भी छत्तीसगढ़ के घरों में जीवित हैं।",
    date: "2026-04-10",
    img: "/blog/cg-food-traditions.jpg",
  },
  {
    id: "millet-based-food",
    title: "मिलेट आधारित भोजन",
    excerpt: "मोटे अनाज से बने पारंपरिक व्यंजन और उनके पोषण संबंधी फायदे।",
    date: "2026-03-22",
    img: "/blog/millet-based-food.jpg",
  },
];

export const REVIEWS = [
  // populate with { name, rating, text, source: "Google" | "Video", videoUrl? }
];

export const CONTACT = {
  phone: "+91 6262529495 ",
  whatsapp: "+91 6262529495",
  email: "hello@desikalewaa.in",
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
};
