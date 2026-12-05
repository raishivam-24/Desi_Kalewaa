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
    img: "/dishes/bread-chila.jpg",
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
    img: "/dishes/sabudana-bada.jpg",
    ingredients: "Sabudana, boiled potato, peanuts, green chili, oil",
    history: "Crisp fritters made from sago, golden outside and soft inside.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "aloo-gunda",
    name: "आलू गुंडा (Aloo Gunda)",
    img: "/dishes/aloo-gunda.jpg",
    ingredients: "Potato, gram flour, spices, oil",
    history: "A comforting spiced potato preparation, a household favorite across the region.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "urad-bada",
    name: "उड़द बड़ा (Urad Bada)",
    img: "/dishes/udad-bada.jpg",
    ingredients: "Urad dal, ginger, green chili, black pepper, oil",
    history: "Crispy fried urad dal fritters, best enjoyed hot with chutney.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "mirchi-bhajiya",
    name: "मिर्ची भजिया (Mirchi Bhajiya)",
    img: "/dishes/mirchi-bhajiya.jpg",
    ingredients: "Green chili, gram flour batter, spices, oil",
    history: "Green chilies coated in spiced gram-flour batter and fried golden.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "mangodi",
    name: "मंगोड़ी (Mangodi)",
    img: "/dishes/mangodi.jpg",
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
    img: "/dishes/dal-fara.jpg",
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
    img: "/dishes/dahi-bada.jpg",
    ingredients: "Urad dal bada, curd, spices, chutney",
    history: "Soft bada soaked in smooth, lightly spiced curd.",
    calories: "",
    price: "₹49",
    category: "Snacks",
  },
  {
    id: "gulgula",
    name: "गुलगुला (Gulgula)",
    img: "/dishes/gulgula.jpg",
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
    img: "/dishes/bhata-bhajiya.jpg",
    ingredients: "Brinjal, gram flour batter, spices, oil",
    history: "Brinjal slices dipped in spiced gram-flour batter and fried crisp.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "dhokla",
    name: "ढोकला (Dhokla)",
    img: "/dishes/chawal-dhokla.jpg",
    ingredients: "Rice batter, curd, mustard seeds, green chili, curry leaves",
    history: "Soft, spongy steamed rice dhokla finished with a tempering.",
    calories: "",
    price: "₹59",
    category: "Snacks",
  },
  {
    id: "chai",
    name: "चाय (Chai)",
    img: "/dishes/chai.jpg",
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
  mapLink: "https://maps.app.goo.gl/B6eWK91QKBo5UdYk9",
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
    img: "/dishes/chawal-dhokla.jpg",
  },
  {
    id: "fara-history",
    title: "फरा का इतिहास",
    excerpt: "छत्तीसगढ़ के पारंपरिक त्योहारों में फरा का क्या महत्व है, जानिए इसकी पूरी कहानी।",
    date: "2026-04-28",
    img: "/dishes/fara.jpg",
  },
  {
    id: "cg-food-traditions",
    title: "छत्तीसगढ़ी खानपान की परंपरा",
    excerpt: "सदियों पुरानी खानपान की परंपराएं जो आज भी छत्तीसगढ़ के घरों में जीवित हैं।",
    date: "2026-04-10",
    img: "/dishes/chila.jpg",
  },
  {
    id: "millet-based-food",
    title: "मिलेट आधारित भोजन",
    excerpt: "मोटे अनाज से बने पारंपरिक व्यंजन और उनके पोषण संबंधी फायदे।",
    date: "2026-03-22",
    img: "/dishes/sabudana-bada.jpg",
  },
];

export const GOOGLE_REVIEW = {
  rating: 4.9,
  count: 266,
  // opens the "write a review" box directly on the Google Maps profile
  writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJy2A0_AALKDoR_c2pekv1TKs",
  // opens the reviews tab of the Google Maps profile
  allReviewsUrl:
    "https://www.google.com/maps/place/Desi+Kalewaa/@22.0840659,82.1389027,776m/data=!3m1!1e3!4m18!1m9!3m8!1s0x3a280b00fc3460cb:0xab4cf54b7aa9cdfd!2sDesi+Kalewaa!8m2!3d22.0840659!4d82.1389027!9m1!1b1!16s%2Fg%2F11zx6w309g!3m7!1s0x3a280b00fc3460cb:0xab4cf54b7aa9cdfd!8m2!3d22.0840659!4d82.1389027!9m1!1b1!16s%2Fg%2F11zx6w309g",
};

export const REVIEWS = [
  {
    name: "Pradeep Singh",
    source: "Google",
    text: "Visited this place recently and had a fantastic experience. Every dish we ordered was fresh, tasty, and well-presented. Along with the great food, the aesthetic ambiance really sets the mood, and the accessible location makes it an easy choice to visit. Overall, spent a really good time here and highly recommend giving it a try!",
  },
  {
    name: "Adv Seema Verma",
    source: "Google",
    text: "Desi Kalewaa में खाना बहुत स्वादिष्ट लगा। छत्तीसगढ़ी खाने का authentic taste मिला। माहौल भी अच्छा है। 😊😋🍱",
  },
  {
    name: "Vivek Ekka",
    source: "Google",
    text: "The staff was fully cooperative and service was good and food was very good the desi Chhattisgarhi authentic taste",
  },
  {
    name: "harshit Mohite",
    tag: "Local Guide",
    source: "Google",
    text: "Great taste mujhe yaha ka Daal bada aur gulab jamaun bahut acha laga mujhe 😌",
  },
  {
    name: "Anurag Garg",
    source: "Google",
    text: "बहुत ही शानदार अनुभव रहा! खाना बेहद स्वादिष्ट था और उसकी क्वालिटी भी काफी अच्छी …",
  },
  {
    name: "Abhay Verma",
    source: "Google",
    text: "Good ambiance good test good staaff behaviour ovel 5 star place for cg food",
  },
  {
    name: "status Hub",
    source: "Google",
    text: "Good food good mood must visit in affordable price and best quality",
  },
  {
    name: "chandra kishore mahant",
    source: "Google",
    text: "Sabse aacha jgha nasta kr liye har time bilaspur me cg me",
  },
  {
    name: "Akanksha Bhagat",
    source: "Google",
    text: "Bahut hi mast h ye to pura majja gya",
  },
  {
    name: "Anjali Chandra",
    source: "Google",
    text: "Happy place 😁 happy food",
  },
];

export const CONTACT = {
   mapsLink: "https://maps.app.goo.gl/B6eWK91QKBo5UdYk9",
  mapsEmbed: "https://www.google.com/maps?q=22.0840659,82.1389027&z=17&output=embed",
  phone: "+91 6262529495 ",
  whatsapp: "+91 6262529495",
  email: "hello@desikalewaa.in",
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
};
