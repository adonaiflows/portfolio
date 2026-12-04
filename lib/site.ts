// Every fact on the site lives here. Text marked "verbatim" is copied word for word from
// Adonai's previous portfolio (adonairomero.onrender.com). Never invent testimonials,
// prices or stats: add a TODO instead.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const PERSON = {
  name: "Adonai Romero",
  shortName: "Adonai",
  role: "Web designer & full stack developer",
};

export const NAV = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#about", label: "About" },
];

// One offer, repeated everywhere: a free homepage mockup before any money changes hands.
// Confirmed by Adonai on 2026-12-01.
export const CTA = { href: "#contact", label: "Get a free mockup" };

// Contact form delivery (same EmailJS service the previous portfolio used; these are public client-side ids).
export const EMAILJS = {
  serviceId: "service_osm5jy4",
  templateId: "template_zb4rwa2",
  publicKey: "0CHTE3Yoa5hPJ5mgc",
  toName: "Adonai",
  toEmail: "adonai.devs@gmail.com",
};

export type Project = {
  slug: string;
  name: string;
  label: string;
  summary: string;
  built: string[];
  stack: string[];
  image: { src: string; alt: string };
  phone?: { src: string; alt: string };
  detail?: { src: string; alt: string };
  links: { href: string; label: string }[];
};

// Client work. Sacred Creations always leads the page.
export const PROJECTS: Project[] = [
  {
    slug: "sacred-creations",
    name: "Sacred Creations",
    label: "Client · Skincare brand · Albuquerque, NM",
    summary:
      "A one-product skincare brand selling Liquid Gold, a handmade frankincense face oil. The goal: make a single bottle feel worth $66 and make buying it effortless.",
    built: [
      "A custom Shopify theme for the live store, built around the brand's real product photography",
      "Drag-to-turn bottle viewer on the product page, so shoppers can see the label up close",
      "Buy and Add to cart buttons kept one tap away on every page, phone included",
    ],
    stack: ["Shopify Liquid", "Next.js", "Tailwind"],
    image: {
      src: "/work/sc-home-d.webp",
      alt: "Sacred Creations live store home page: two bottles of Liquid Gold oil on sandstone with the headline Deep hydration, made with intention",
    },
    phone: {
      src: "/work/sc-product-p.webp",
      alt: "Liquid Gold product page on a phone",
    },
    links: [{ href: "https://sacredcreations.shop", label: "Visit the live store" }],
  },
];

export type Concept = {
  slug: string;
  name: string;
  place: string;
  before: string; // what we saw on Nov 22, 2026 (Google Maps + their current site)
  after: string;
  image: { src: string; alt: string };
  phone: { src: string; alt: string };
  href?: string; // TODO: add each Vercel demo link once Adonai imports adonaiflows/prospect-demos
};

// Concept homepages for local businesses that are not clients. Order matters: Daily Rituals first,
// then the most current mockups (prospect-demos-mockups.vercel.app). Swap entries as new ones go live.
// "Before" facts come from Google Maps and each business's own site (checked Nov 22 and Dec 1, 2026).
const MOCKUPS = "https://prospect-demos-mockups.vercel.app";

export const CONCEPTS: Concept[] = [
  {
    slug: "daily-rituals",
    name: "Daily Rituals",
    place: "Café & gift shop · Albuquerque (Nob Hill)",
    before: "No website for a new café rated 4.9 on Google.",
    after: "Order-ahead coffee plus a separate gift-shop bag, in the café's real colors and photos.",
    image: { src: "/work/daily-rituals-d.webp", alt: "Daily Rituals concept home page with the headline A daily ritual, poured slow" },
    phone: { src: "/work/daily-rituals-order-p.webp", alt: "Daily Rituals concept order page on a phone" },
  },
  {
    slug: "castle-coffee",
    name: "Castle Coffee",
    place: "Three coffee shops · Albuquerque & Rio Rancho",
    before: "An old template site. Ordering lives on a separate page, and the homepage has no menu, no reviews and no clear order button.",
    after: "Order ahead for all three shops, with their 4.9-star Google rating up front.",
    image: { src: "/work/castle-coffee-d.webp", alt: "Castle Coffee concept home page with the headline Servant minded. Coffee inspired. Community focused." },
    phone: { src: "/work/castle-coffee-p.webp", alt: "Castle Coffee concept home page on a phone" },
    href: `${MOCKUPS}/castle-coffee/`,
  },
  {
    slug: "able-strength",
    name: "Able Strength Fitness",
    place: "Gym · Rio Rancho",
    before: "The class schedule is a Word file download, and the free trial just says “call us.”",
    after: "The free day pass and the class schedule on the first screen, one tap to claim.",
    image: { src: "/work/able-strength-d.webp", alt: "Able Strength concept home page with the headline Train with coaches who fight, lift and compete" },
    phone: { src: "/work/able-strength-p.webp", alt: "Able Strength concept home page on a phone" },
    href: `${MOCKUPS}/able-strength/`,
  },
  {
    slug: "raven-blues",
    name: "Raven Blues",
    place: "Coffeehouse · Old Town Albuquerque",
    before: "No website. The only link is Instagram, so tourists searching on their phones find nothing to tap.",
    after: "Hours, menu and order-ahead, steps from the plaza, on any phone.",
    image: { src: "/work/raven-blues-d.webp", alt: "Raven Blues concept home page with the headline Old Town coffee, worth the drive across town" },
    phone: { src: "/work/raven-blues-p.webp", alt: "Raven Blues concept home page on a phone" },
    href: `${MOCKUPS}/raven-blues/`,
  },
  {
    slug: "latte-corazon",
    name: "Latte Corazón",
    place: "Coffee stand · Rio Rancho",
    before: "A perfect 5.0 on Google, but the only “website” is a bare ordering page.",
    after: "Hours, favorite drinks and order-ahead that morning customers can actually find.",
    image: { src: "/work/latte-corazon-d.webp", alt: "Latte Corazón concept home page with the headline Small stand. Big-hearted coffee." },
    phone: { src: "/work/latte-corazon-p.webp", alt: "Latte Corazón concept home page on a phone" },
    href: `${MOCKUPS}/latte-corazon/`,
  },
];

export const SERVICES = [
  {
    title: "Websites for local businesses",
    body: "Spas, salons, studios and shops. Clear about what you offer, quick on any phone, and built so a visitor knows the next step in seconds.",
  },
  {
    title: "Online stores",
    body: "Shopify themes and product pages that let your photos sell, with a buy button that is never more than a thumb away.",
  },
  {
    title: "Booking & lead flows",
    body: "Book Now buttons wired to the booking tools you already use, plus short contact forms that land straight in your inbox.",
  },
  {
    title: "3D & interactive showcases",
    body: "Product turntables and 3D scenes that make people stop scrolling, built to load fast and fall back gracefully on older phones.",
  },
];

// The four skill cards from the previous portfolio, kept verbatim.
export const SKILLS = ["Full Stack Developer", "API Developer", "Database Management", "Deployment and Maintenance"];

export const PROCESS = [
  {
    title: "Free homepage mockup",
    body: "Tell me about your business. I design your new homepage with your real photos and details, and you see it before you spend anything.",
  },
  {
    title: "Design and build, in the open",
    body: "You get a live preview link from the first week and see every change as it happens, so there are no surprises at launch.",
  },
  {
    title: "Launch and care",
    body: "I handle the domain, hosting and launch, then keep the site fast, secure and up to date.",
  },
];
// Everything below is from Adonai's "Services and Investment" sheet (Sacred Creations Web Studio, uploaded PDF).
// Keep it in sync with that sheet; never round or invent prices.
export const PACKAGES = [
  {
    name: "Essential",
    price: "$1,333",
    note: "one-time",
    fit: "New and service businesses that need a sharp, credible presence.",
    points: [
      "Up to 5 pages",
      "Custom design on a proven layout system",
      "Editing of your copy",
      "Technical SEO and Google setup",
      "Contact form",
      "2 rounds of revisions",
      "3 weeks",
    ],
    payment: "50% to begin, 50% before launch",
    featured: false,
  },
  {
    name: "Signature",
    price: "$4,400",
    note: "one-time",
    fit: "Established businesses ready to stand out and grow leads.",
    points: [
      "Up to 10 pages",
      "Fully custom design",
      "One signature 3D scene",
      "Homepage copy written for you",
      "SEO plus conversion tracking",
      "Booking, email list and reviews",
      "3 rounds of revisions",
      "5 to 6 weeks",
    ],
    payment: "50% to begin, 25% at design approval, 25% before launch",
    featured: true,
  },
  {
    name: "Immersive",
    price: "From $9,500",
    note: "custom scope",
    fit: "Brands that want a website people talk about.",
    points: [
      "Custom scope",
      "Fully custom design and art direction",
      "Full 3D experience across the site",
      "All core copy written for you",
      "SEO, conversion tracking and keyword strategy",
      "E-commerce, booking and custom tools",
      "3 rounds of revisions per phase",
      "8 to 10 weeks",
    ],
    payment: "50% to begin, 25% at design approval, 25% before launch",
    featured: false,
  },
];

export const CARE_PLANS = [
  {
    name: "Essential Care",
    price: "$99",
    points: ["Hosting, SSL and backups", "Security and software updates", "Uptime monitoring", "30 minutes of content updates a month", "Quarterly performance report", "Reply within 2 business days"],
  },
  {
    name: "Growth Care",
    price: "$249",
    points: ["Everything in Essential Care", "2 hours of content updates a month", "Monthly performance report", "SEO and Google Business upkeep", "Reply within 1 business day"],
  },
  {
    name: "Partner Care",
    price: "$499",
    points: ["Everything in Growth Care", "5 hours of content updates a month", "A new page or landing page every month", "Quarterly strategy call", "Same-business-day replies"],
  },
];

export const CARE_NOTES = [
  "Care Plans start on launch day with a 3-month minimum, then run month to month. Work beyond your plan hours is $95 an hour, always approved by you first.",
  "Sites not on a Care Plan are handed off to client-managed hosting at launch.",
];

export const ADD_ONS = [
  { name: "Additional page", price: "$350" },
  { name: "Custom 3D scene or product model", price: "From $1,200" },
  { name: "Professional copywriting, per page", price: "$250" },
  { name: "Logo refresh and brand guide", price: "$950" },
  { name: "Online store setup (up to 25 products)", price: "From $1,500" },
  { name: "Google Business Profile setup and optimization", price: "$300" },
  { name: "Rush delivery (timeline cut by up to half)", price: "+25% of project fee" },
];

export const PAYMENT_NOTE = "Your project is scheduled once the deposit clears. Bank transfer, card and check accepted.";

// From Adonai's "Online Store Services and Investment" sheet (uploaded 2026-12-03).
export const STORE_PACKAGES = [
  {
    name: "Store Starter",
    price: "$2,400",
    note: "one-time",
    fit: "Shops getting their products online the right way.",
    points: [
      "Up to 30 products loaded for you",
      "Custom-styled storefront on a proven layout",
      "Secure checkout with cards, Apple Pay and Google Pay",
      "Shipping rates and tax rules set up",
      "Discount codes",
      "Technical SEO and Google setup",
      "One live training session",
      "2 rounds of revisions",
      "3 to 4 weeks",
    ],
    payment: "50% to begin, 50% before launch",
    featured: false,
  },
  {
    name: "Store Signature",
    price: "$5,800",
    note: "one-time",
    fit: "Growing shops ready to sell more to the customers they have.",
    points: [
      "Up to 100 products loaded for you",
      "Fully custom storefront design",
      "One 3D product feature on the homepage",
      "Shipping label printing and local pickup",
      "Email list, abandoned-cart emails and reviews",
      "Google Shopping listings and sales tracking",
      "Two recorded training sessions",
      "3 rounds of revisions",
      "6 to 8 weeks",
    ],
    payment: "50% to begin, 25% at design approval, 25% before launch",
    featured: true,
  },
  {
    name: "Store Immersive",
    price: "From $9,500",
    note: "custom scope",
    fit: "Brands that want a store people talk about.",
    points: [
      "Everything in Store Signature",
      "Your full catalog loaded for you",
      "Fully custom design and art direction",
      "3D product viewer on product pages",
      "Multiple carriers and international shipping",
      "Gift cards and bundles",
      "Keyword strategy",
      "Team training and a written playbook",
      "3 rounds of revisions per phase",
      "10 to 12 weeks",
    ],
    payment: "50% to begin, 25% at design approval, 25% before launch",
    featured: false,
  },
];

export const STORE_CARE_PLANS = [
  {
    name: "Store Essential",
    price: "$149",
    points: ["Hosting, security, backups and monitoring", "Monthly checkout and order-flow testing", "2 hours a month (about 12 new listings)", "Promotions and banners on request", "Quarterly performance and sales report", "Reply within 2 business days"],
  },
  {
    name: "Store Growth",
    price: "$299",
    points: ["Everything in Store Essential", "Weekly checkout testing", "4 hours a month (about 25 new listings)", "Promotions and banners included", "One email campaign a month", "SEO upkeep and a monthly report", "Reply within 1 business day"],
  },
  {
    name: "Store Partner",
    price: "$549",
    points: ["Everything in Store Growth", "8 hours a month (about 50 new listings)", "Two email campaigns a month", "Monthly report with recommendations", "Quarterly strategy call", "Same-business-day replies"],
  },
];

export const STORE_CARE_NOTES = [
  "A new listing is a product with your photos and details supplied: I write the description, set the price and publish it. Plan on about six listings an hour.",
  "Care Plans start on launch day with a 3-month minimum, then run month to month. Work beyond your plan hours is $95 an hour, always approved by you first.",
  "Billed to you directly by their providers: your store platform subscription, domain, payment processing fees and any paid apps. I set them up in your name.",
];

export const STORE_ADD_ONS = [
  { name: "Bulk product loading, per listing (minimum 25)", price: "$8" },
  { name: "3D product viewer, per product", price: "$175" },
  { name: "Email flows: welcome, abandoned cart, post-purchase", price: "$450" },
  { name: "Google Shopping and Merchant Center setup", price: "$300" },
  { name: "Wholesale ordering portal", price: "From $900" },
  { name: "Additional page", price: "$350" },
  { name: "Multi-vendor marketplace (other sellers list on your site)", price: "Custom quote" },
];

// Answers to the usual objections. Confirmed by Adonai on 2026-12-01.
export const FAQ = [
  {
    q: "What does a website cost?",
    a: "Websites start at $1,333 and online stores at $2,400; every package is listed under Pricing. Essential and Store Starter are paid half to begin and half before launch; every other package is 50% to begin, 25% at design approval and 25% before launch. The homepage mockup is free either way.",
  },
  {
    q: "Is the mockup really free?",
    a: "Yes. If you don't love it, you walk away and owe nothing.",
  },
  {
    q: "How long does it take?",
    a: "Your mockup comes first. After you say yes, you get a live preview link and watch the site come together, so you always know where things stand.",
  },
  {
    q: "Can customers order or book online?",
    a: "Yes. That's the point of most sites I build: order-ahead with pickup times for cafés, and Book Now buttons wired to the booking tool you already use.",
  },
  {
    q: "Do I own the site?",
    a: "Yes. Your domain and your site are yours.",
  },
  {
    q: "What do you need from me?",
    a: "A short conversation, your logo if you have one, and any photos you like. I can work from what's already on your Google listing to start.",
  },
];

// Verbatim from the previous portfolio.
export const TESTIMONIALS = [
  {
    quote:
      "Working with Adonai is always such a pleasure, he quickly accomplishes any given tasks efficiently. He navigates spontaneous tasks with ease and delivers a beautiful outcome. He adds a unique atmosphere to anywhere he works that makes him a very valuable addition to any project/team.",
    name: "Kaylee",
    role: "CEO of Adonai & Kaylee | Holistic Wellness",
    photo: "/people/kaylee.webp",
  },
  {
    quote:
      "Adonai is a dedicated and creative individual who consistently demonstrated excellent communication and collaboration skills. His ability to translate conceptual ideas into functional solutions, as seen in his innovative yoga app capstone project, truly sets him apart.",
    name: "Travis Peck",
    role: "Instructor at Coding Temple",
    photo: "/people/travis.webp",
  },
];

// Verbatim from the previous portfolio.
export const OVERVIEW =
  "In the dynamic realm of software development, my expertise in Python, React.js, and building RESTful APIs fuels innovation. With meticulous debugging skills honed through hands-on experience, I swiftly navigate challenges across the full stack. Versatile and collaborative, I facilitate cohesive teamwork, driving the realization of robust, scalable software solutions that exceed expectations.";

// Web work timeline. Coding Temple and Adonai & Kaylee lines are verbatim from the previous portfolio.
export const EXPERIENCE = [
  {
    title: "Homepage mockups for local businesses",
    company: "Daily Rituals, Castle Coffee, Able Strength, Raven Blues, Latte Corazón and more",
    dates: "November 2026 – Present",
    points: [
      "Checked each business on Google Maps and on its current site, then built a homepage that fixes what was costing them customers.",
      "Order-ahead for cafés and coffee stands; free-trial and booking paths for gyms and spas.",
    ],
  },
  {
    title: "Concept redesign",
    company: "Yes Organic Boutique & Spa",
    dates: "October 2026 – November 2026",
    points: [
      "Multi-page Next.js site with a 3D hero, a Book Now chooser for the spa and nail boutique, and a 97-product shop page.",
    ],
  },
  {
    title: "Website & Shopify theme",
    company: "Sacred Creations",
    dates: "October 2026 – Present",
    points: [
      "Designed and built the Liquid Gold store around the brand's own photography, with a drag-to-turn bottle viewer.",
      "Custom Shopify theme that runs the live store at sacredcreations.shop.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Coding Temple",
    dates: "February 2024 – Present",
    points: [
      "Developed and maintained robust, scalable web applications utilizing a full stack of technologies including HTML, Python, React, and Flask.",
      "Created dynamic and responsive UIs using React, focusing on enhancing user engagement and interaction, while implementing server-side logic and routing using Flask, ensuring smooth data flow and efficient request handling.",
    ],
  },
  {
    title: "Facilitator | CEO",
    company: "Adonai & Kaylee | Holistic Wellness",
    dates: "July 2022 – Present",
    points: ["Enhanced our digital presence through website development, optimizing user experience and operations."],
  },
];

// From the previous portfolio's tech grid, plus the tools used on the client work above.
export const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Three.js",
  "Tailwind CSS",
  "Shopify Liquid",
  "Node.js",
  "Python",
  "Flask",
  "MongoDB",
  "HTML",
  "CSS",
  "Swift",
  "Git",
];
