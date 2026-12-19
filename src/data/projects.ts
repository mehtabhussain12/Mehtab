// Single source of truth for every project shown on the site.
// Anything marked `TODO:` is a placeholder Mehtab still needs to confirm.

export type MockKind = "school" | "pos" | "tracker" | "lms" | "games" | "quest";

export interface FeaturedProject {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  live?: string; // public URL
  liveLabel?: string;
  note?: string; // shown when there is no public link
  mock: MockKind;
  accent: string; // hex used for glow + mock tint
  aiBuilt?: boolean; // built with an AI-assisted workflow
  video?: string; // real screen recording / reel of the live product
  image?: string; // real screenshot of the live product
  gallery?: string[]; // extra real screenshots
}

export const featured: FeaturedProject[] = [
  {
    slug: "school-sahulat",
    name: "School Sahulat",
    tagline: "School & madrasa management SaaS",
    description:
      "Multi-tenant platform used by schools in Pakistan: admissions, attendance, fees, exams, ID cards and WhatsApp alerts to parents, plus Hifz tracking for madrasas. Runs on web, desktop and Android.",
    highlights: ["Multi-tenant SaaS", "WhatsApp parent alerts", "Web + Desktop + Android"],
    tech: ["React", "TypeScript", "Vite", "Firebase", "Electron", "Capacitor"],
    live: "https://schoolsahulat.com",
    liveLabel: "schoolsahulat.com",
    mock: "school",
    accent: "#e8c47c",
    aiBuilt: true,
    video: "/media/school-sahulat.mp4",
    image: "/media/school-sahulat-01.jpg",
    gallery: ["/media/school-sahulat-02.jpg", "/media/school-sahulat-03.jpg", "/media/school-sahulat-04.jpg"],
  },
  {
    slug: "ht-pos",
    name: "HT POS",
    tagline: "POS for battery & hardware shops",
    description:
      "Point-of-sale and inventory SaaS for battery and hardware shops in Pakistan, with offline sync, barcode printing, reports and WhatsApp alerts. Ships as a Windows desktop app with auto-updates.",
    highlights: ["Works offline", "Barcode printing", "Desktop auto-updates"],
    tech: ["Next.js", "TypeScript", "Supabase", "Electron", "Tailwind"],
    live: "https://hardware-pos-omega.vercel.app",
    liveLabel: "Open the app",
    mock: "pos",
    accent: "#34d399",
    aiBuilt: true,
    image: "/media/ht-pos-01.jpg",
  },
  {
    slug: "universal-pos",
    name: "Universal POS",
    tagline: "Retail point of sale, multi-branch",
    description:
      "Multi-tenant POS and inventory management for retail businesses: offline mode, barcode scanning, multi-branch stock and WhatsApp daily sales reports, installed as a PWA.",
    highlights: ["Multi-branch", "Offline sync", "Daily WhatsApp reports"],
    tech: ["Next.js", "Supabase", "PostgreSQL", "PWA"],
    note: "Demo on request", // TODO: add a public link if there is one
    mock: "pos",
    accent: "#ff7849",
  },
  {
    slug: "customer-tracker",
    name: "Customer Tracker",
    tagline: "Sales & installment CRM",
    description:
      "Tracks customers, sales and installment plans for shops that sell on credit: due dates, payments received, salesman records and printable reports.",
    highlights: ["Installment schedules", "Due-date tracking", "Printable reports"],
    tech: ["React", "TypeScript", "Supabase", "Tailwind"],
    note: "Client project, demo on request",
    mock: "tracker",
    accent: "#34d399",
    aiBuilt: true,
  },
  {
    slug: "learnify-lms",
    name: "Learnify Academy LMS",
    tagline: "Online learning platform",
    description:
      "Learning management system for Learnify Academy, where I also teach full stack web development: courses, lessons, students and progress.",
    highlights: ["Courses & lessons", "Student progress", "Role-based access"],
    tech: ["React", "TypeScript", "Supabase", "shadcn/ui"],
    note: "Private build",
    mock: "lms",
    accent: "#f2c14e",
  },
  {
    slug: "cube-games",
    name: "Cube Island & Cube Blasters",
    tagline: "3D browser games built with AI",
    description:
      "Two 3D browser games I designed and shipped with an AI-assisted workflow, published on itch.io and submitted to web game portals.",
    highlights: ["3D in the browser", "Built with AI agents", "Published on itch.io"],
    tech: ["Three.js", "JavaScript", "WebGL"],
    note: "itch.io link coming", // TODO: add the real itch.io page link
    mock: "games",
    accent: "#ff7849",
    aiBuilt: true,
  },
  {
    slug: "life-quest",
    name: "Life Quest",
    tagline: "Gamified habit tracker",
    description:
      "Turns daily habits into quests with XP, levels and streaks, so sticking to a routine feels like playing a game.",
    highlights: ["XP & levels", "Streaks", "Quest board"],
    tech: ["React", "TypeScript", "shadcn/ui", "Tailwind"],
    note: "Private build",
    mock: "quest",
    accent: "#e8c47c",
    aiBuilt: true,
  },
];

export type ArchiveCategory = "Websites" | "Web apps" | "UI clones" | "Practice";

export interface ArchiveProject {
  name: string;
  description: string;
  category: ArchiveCategory;
  tech: string[];
  live?: string;
  repo?: string;
  image?: string;
  video?: string;
}

const gh = (r: string) => `https://github.com/mehtabhussain12/${r}`;

export const archive: ArchiveProject[] = [
  { name: "MARSH Tech", description: "Business website for an IT services company.", category: "Websites", tech: ["Next.js", "TypeScript", "Tailwind"], live: "https://itsmarshtech-com.vercel.app", repo: gh("itsmarshtech.com"), image: "/media/marsh-tech.jpg" },
  { name: "Lassi Lab", description: "Brand website for a lassi shop.", category: "Websites", tech: ["React", "Vite", "TypeScript"], live: "https://lassilab.vercel.app", repo: gh("newproject"), image: "/media/lassi-lab-01.jpg", video: "/media/lassi-lab.mp4" },
  { name: "Asfahan Portfolio", description: "Portfolio for a video editor: showreel, edits, services.", category: "Websites", tech: ["HTML", "CSS", "JavaScript"], live: "https://asfahan-portfolio.vercel.app", repo: gh("asfahan-portfolio"), image: "/media/asfahan-01.jpg" },
  { name: "Art Commissions", description: "Gallery, price sheet and contact page for an artist.", category: "Websites", tech: ["HTML", "CSS"], live: "https://benigotmilk.vercel.app" },
  { name: "School Website", description: "Landing site for a school.", category: "Websites", tech: ["React", "Vite", "Tailwind"], live: "https://school-umber-ten.vercel.app", repo: gh("School"), image: "/media/school-website.jpg" },
  { name: "FASCO", description: "Fashion store front end.", category: "Websites", tech: ["React"], live: "https://fasco-35cu.vercel.app", repo: gh("FASCO"), image: "/media/fasco.jpg" },
  { name: "Candleaf", description: "Candle shop storefront.", category: "Websites", tech: ["React", "Vite", "Tailwind"], live: "https://candleaf-jet.vercel.app", repo: gh("Candleaf") },
  { name: "Positivus", description: "Digital marketing agency landing page.", category: "Websites", tech: ["HTML", "CSS"], live: "https://mehtabhussain12.github.io/Positivus/", repo: gh("Positivus") },
  { name: "Parallax", description: "Parallax scrolling experiment in pure HTML and CSS.", category: "Websites", tech: ["HTML", "CSS"], live: "https://mehtabhussain12.github.io/Parallax/", repo: gh("Parallax") },
  { name: "eCommerce Shop", description: "Shop website with product listing and cart.", category: "Websites", tech: ["React"], live: "https://e-commerce-shop-website.vercel.app", repo: gh("eCommerce-Shop-Website") },
  { name: "Admin Dashboard", description: "Admin dashboard with Firebase data.", category: "Web apps", tech: ["React", "Vite", "Firebase"], repo: gh("admin-dashboard") },
  { name: "OLX Marketplace", description: "Marketplace with Firebase login and ad posting.", category: "Web apps", tech: ["JavaScript", "Firebase"], live: "https://olx-auth-self.vercel.app", repo: gh("olx-auth"), image: "/media/olx.jpg" },
  { name: "Chat App", description: "Real-time chat with registration and login.", category: "Web apps", tech: ["JavaScript", "Firebase"], repo: gh("chat-app") },
  { name: "Todo App", description: "To-do app with user accounts on Firestore.", category: "Web apps", tech: ["JavaScript", "Firebase"], repo: gh("Todo-app") },
  { name: "Quiz App (TS)", description: "Quiz with name entry, 10 questions and scoring.", category: "Web apps", tech: ["TypeScript"], live: "https://quiz-app-using-ts.vercel.app", repo: gh("quiz-app-using-ts") },
  { name: "ChicBoutique", description: "Product cards rendered live from an API.", category: "Web apps", tech: ["JavaScript", "Fetch API"], live: "https://mehtabhussain12.github.io/dynamic-cards-using-api/", repo: gh("dynamic-cards-using-api") },
  { name: "Real-Time Cities", description: "Add and list cities in real time.", category: "Web apps", tech: ["JavaScript", "Firebase"], repo: gh("Real-Time-Cities") },
  { name: "Express Server", description: "First backend: Express serving static pages.", category: "Web apps", tech: ["Node.js", "Express"], repo: gh("1st-Day-of-Backend-") },
  { name: "Instagram UI", description: "Instagram interface clone.", category: "UI clones", tech: ["React", "Tailwind"], live: "https://instagram-ui-clone-olive.vercel.app", repo: gh("Instagram-UI-Clone") },
  { name: "Facebook Clone", description: "Facebook home, login and sign-up pages.", category: "UI clones", tech: ["HTML", "CSS", "JavaScript"], live: "https://mehtabhussain12.github.io/facebook-clone/", repo: gh("facebook-clone") },
  { name: "OLX Clone", description: "OLX homepage with product detail pages.", category: "UI clones", tech: ["HTML", "CSS", "JavaScript"], repo: gh("olx-clone") },
  { name: "Saylani Login", description: "Login page UI.", category: "UI clones", tech: ["HTML", "CSS"], repo: gh("Saylani-login-page") },
  { name: "Expense Tracker", description: "Daily expense tracker.", category: "Practice", tech: ["JavaScript"], repo: gh("Expense-Tracker") },
  { name: "Bill Calculator", description: "Bill calculator.", category: "Practice", tech: ["JavaScript"], repo: gh("Bill-Calculator") },
  { name: "Todo (React)", description: "To-do list in React.", category: "Practice", tech: ["React", "Vite"], repo: gh("todo-react") },
  { name: "JS Practice", description: "20 chapters of JavaScript exercises.", category: "Practice", tech: ["JavaScript"], repo: gh("20-Chapters") },
];
