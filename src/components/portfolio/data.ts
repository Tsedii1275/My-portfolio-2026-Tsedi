// Edit this file to replace placeholder content with real work.
export const profile = {
  name: "Tseday Teka",
  email: "tsediteka1@gmail.com",
  phone: "+251 944725108",
  cvUrl: "/Tseday_Teka_latest_CV.pdf",
  web3formsAccessKey: "f8d54fc4-5147-4d53-b9a0-a44ae9843c0e",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tseday-teka-a77981267/" },
    { label: "GitHub", href: "https://github.com/Tsedii1275" },
    { label: "Behance", href: "https://www.behance.net/tsediteka1" },
    { label: "Dribbble", href: "https://dribbble.com/Tsediii" },
  ],
};

export const nav = ["Home", "About", "Works", "Experience", "Skills", "Contact"] as const;

export type WorkGalleryItem = {
  src: string;
  label: string;
};

export type Work = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  hue: number;
  year: string;
  cover?: string;
  coverFit?: "cover" | "contain";
  coverAlign?: "top" | "center";
  galleryCols?: 2 | 3;
  gallery?: WorkGalleryItem[];
};

export const uiux: Work[] = [
  {
    title: "Church App",
    category: "Mobile Application",
    description: "An all-in-one church community mobile app bringing together news, events, books, audio sermons, worship, prayer requests, and donations in a welcoming interface.",
    tags: ["Figma", "Mobile UI/UX", "Prototyping", "User Flows"],
    hue: 128,
    year: "2025",
    cover: "/projects/church-app-cover.jpg",
    gallery: [
      { src: "/projects/church-app/login.png", label: "Login & Onboarding" },
      { src: "/projects/church-app/home.png", label: "Home Dashboard" },
      { src: "/projects/church-app/discover.png", label: "Discover" },
      { src: "/projects/church-app/discover-1.png", label: "Explore Categories" },
      { src: "/projects/church-app/news-1.png", label: "News Feed" },
      { src: "/projects/church-app/news-2.png", label: "Community News" },
      { src: "/projects/church-app/news-3.png", label: "Featured News" },
      { src: "/projects/church-app/news-detail.png", label: "News Detail" },
      { src: "/projects/church-app/events.png", label: "Events" },
      { src: "/projects/church-app/event-detail.png", label: "Event Detail" },
      { src: "/projects/church-app/books.png", label: "Books" },
      { src: "/projects/church-app/book-list.png", label: "Book List" },
      { src: "/projects/church-app/book-details.png", label: "Book Details" },
      { src: "/projects/church-app/music-page.png", label: "Music & Audio" },
    ],
  },
  {
    title: "UniMetrics",
    category: "Mobile Application",
    description: "A student-focused SGPA and CGPA calculator mobile app with portal integration, semester progress visualization, and course/credit grade management.",
    tags: ["Figma", "Mobile UI/UX", "Data Viz", "User Flows"],
    hue: 190,
    year: "2025",
    cover: "/projects/unimetrics-cover.png",
    coverFit: "contain",
    gallery: [
      { src: "/projects/unimetrics/introduction.png", label: "Introduction" },
      { src: "/projects/unimetrics/signup.png", label: "Sign Up" },
      { src: "/projects/unimetrics/home.png", label: "Home & Progress" },
      { src: "/projects/unimetrics/sgpa.png", label: "SGPA Calculator" },
      { src: "/projects/unimetrics/sgpa-add-1.png", label: "Add Course" },
      { src: "/projects/unimetrics/sgpa-add-2.png", label: "Grade Calculation" },
    ],
  },
  {
    title: "Kuncho",
    category: "Kids Entertainment Platform",
    description: "A local kids entertainment and learning platform featuring a playful landing experience, child-friendly login, and a parent dashboard for screen-time tracking, schedules, and child accounts.",
    tags: ["Figma", "Web UI/UX", "Parent Dashboard", "Illustration"],
    hue: 35,
    year: "2024",
    cover: "/projects/kuncho/landing-page.png",
    coverAlign: "top",
    galleryCols: 2,
    gallery: [
      { src: "/projects/kuncho/landing-page.png", label: "Landing Page" },
      { src: "/projects/kuncho/glass-login.png", label: "Glass Effect Login Page" },
      { src: "/projects/kuncho/parent-dashboard.jpg", label: "Parent Dashboard" },
    ],
  },
  {
    title: "SpareWork",
    category: "Service Marketplace & Delivery",
    description: "A multi-category service marketplace and delivery platform connecting businesses and households with providers across cleaning, helpers, rides, design, digital marketing, and career services.",
    tags: ["Figma", "Web UI/UX", "Marketplace", "Service Flows"],
    hue: 205,
    year: "2024",
    cover: "/projects/sparework/landing-page-alt.png",
    coverAlign: "top",
    galleryCols: 2,
    gallery: [
      { src: "/projects/sparework/landing-page-alt.png", label: "Landing Page" },
      { src: "/projects/sparework/get-service.png", label: "Get Service" },
      { src: "/projects/sparework/list-service.png", label: "List Your Service" },
      { src: "/projects/sparework/cleaning.png", label: "Cleaning Services" },
      { src: "/projects/sparework/helper.png", label: "Helpers" },
      { src: "/projects/sparework/ride.png", label: "Ride Services" },
      { src: "/projects/sparework/graphics-design.png", label: "Graphics & Design" },
      { src: "/projects/sparework/digital-marketing.png", label: "Digital Marketing" },
      { src: "/projects/sparework/career-advise.png", label: "Career Advice" },
      { src: "/projects/sparework/profile.png", label: "Profile Page" },
    ],
  },
  {
    title: "BEREA Church",
    category: "Ministry & Community Website",
    description: "A welcoming website for Berea International Evangelism and Bible Study Ministry featuring ministry programs, prayer and counseling services, media resources, and giving pathways.",
    tags: ["Figma", "Web UI/UX", "Ministry", "Responsive Design"],
    hue: 195,
    year: "2024",
    cover: "/projects/berea/home.png",
    coverAlign: "top",
    galleryCols: 2,
    gallery: [
      { src: "/projects/berea/home.png", label: "Home Page" },
      { src: "/projects/berea/service.jpg", label: "Prayer & Services" },
      { src: "/projects/berea/service-1.jpg", label: "Services Variant" },
    ],
  },
  {
    title: "HHS NGO",
    category: "Non-Profit & Community Web",
    description: "Web and mobile UI/UX design for Helping Hands Helping Smiles (HHHS), an NGO supporting children and individuals with autism and Down syndrome through events, donations, and volunteer programs.",
    tags: ["Figma", "Web & Mobile UI", "Non-Profit", "Responsive Design"],
    hue: 120,
    year: "2024",
    cover: "/projects/hhs/event-register.png",
    coverAlign: "top",
    galleryCols: 2,
    gallery: [
      { src: "/projects/hhs/event-register.png", label: "Home & Event Registration" },
      { src: "/projects/hhs/event-list.png", label: "Events Directory" },
      { src: "/projects/hhs/get-involved.png", label: "Get Involved" },
    ],
  },
  {
    title: "Zeilla",
    category: "Digital Asset Marketplace",
    description: "A creative asset marketplace for buying, discovering, and uploading fonts, icons, illustrations, patterns, and templates—complete with creator portfolios, filtering, and upload workflows.",
    tags: ["Figma", "Web UI/UX", "Marketplace", "Design System"],
    hue: 260,
    year: "2024",
    cover: "/projects/zeilla/update-home.png",
    coverAlign: "top",
    galleryCols: 2,
    gallery: [
      { src: "/projects/zeilla/update-home.png", label: "Home Marketplace" },
      { src: "/projects/zeilla/assets.png", label: "Assets Catalog" },
      { src: "/projects/zeilla/single-asset.png", label: "Single Asset Detail" },
      { src: "/projects/zeilla/portfolio.png", label: "Creator Portfolio" },
      { src: "/projects/zeilla/upload.png", label: "Upload Asset" },
    ],
  },
  {
    title: "Knudsen Consultancy",
    category: "Leadership & Coaching Web",
    description:
      "A creative leadership and consultancy landing page for Tanya Knudsen featuring value proposition cards, personal bio, service offerings, client testimonials, and contact pathways.",
    tags: ["Figma", "Web UI/UX", "Landing Page", "Consultancy"],
    hue: 150,
    year: "2024",
    cover: "/projects/knudsen/cover.jpg",
    coverAlign: "top",
    galleryCols: 2,
    gallery: [
      { src: "/projects/knudsen/landing-top.jpg", label: "Hero, Bio & Services" },
      { src: "/projects/knudsen/landing-bottom.jpg", label: "Testimonials, Clients & Contact" },
    ],
  },
];

export type GraphicWork = {
  title: string;
  kind: string;
  image: string;
  span: string;
  hue: number;
  fit?: "cover" | "contain";
  align?: "top" | "center";
  backdrop?: string;
  description?: string;
  tags?: string[];
  year?: string;
  galleryCols?: 2 | 3;
  gallery?: WorkGalleryItem[];
};

export const graphic: GraphicWork[] = [
  {
    title: "Hebron Coffee",
    kind: "Brand Identity",
    image: "/projects/graphic/hebron/1.png",
    span: "md:col-span-2 md:row-span-2",
    hue: 30,
    fit: "contain",
    backdrop: "#D6D6D6",
    year: "2025",
    description:
      "Complete brand identity and guidelines manual for Hebron Coffee — combining a stylized coffee-bean emblem, English and Amharic typography, warm roast palette, social content, promotional flyers, and packaging mockups.",
    tags: ["Brand Guidelines", "Logo Design", "Typography", "Packaging", "Marketing"],
    galleryCols: 2,
    gallery: [
      { src: "/projects/graphic/hebron/1.png", label: "Cover — Brand Guidelines Manual" },
      { src: "/projects/graphic/hebron/2.png", label: "Table of Contents" },
      { src: "/projects/graphic/hebron/3.png", label: "About Hebron Coffee Shop" },
      { src: "/projects/graphic/hebron/4.png", label: "Logo Overview" },
      { src: "/projects/graphic/hebron/5.png", label: "The Logo — English & Amharic" },
      { src: "/projects/graphic/hebron/6.png", label: "Logo Proportion & Grid" },
      { src: "/projects/graphic/hebron/7.png", label: "Brand Patterns" },
      { src: "/projects/graphic/hebron/8.png", label: "Color Palette Overview" },
      { src: "/projects/graphic/hebron/9.png", label: "Primary Color Palette" },
      { src: "/projects/graphic/hebron/10.png", label: "Typography Overview" },
      { src: "/projects/graphic/hebron/11.png", label: "Typography — Geometric Sans & Fantuwua" },
      { src: "/projects/graphic/hebron/12.png", label: "Mockups Overview" },
      { src: "/projects/graphic/hebron/13.png", label: "Social Media & Menu Mockups" },
      { src: "/projects/graphic/hebron/14.png", label: "Stationery & Woven Identity" },
      { src: "/projects/graphic/hebron/15.png", label: "Promotional Flyers & Posters" },
      { src: "/projects/graphic/hebron/16.png", label: "Merchandise & Print Collaterals" },
      { src: "/projects/graphic/hebron/17.png", label: "Takeaway Cup Packaging" },
      { src: "/projects/graphic/hebron/18.png", label: "Closing & Contact" },
    ],
  },
  {
    title: "Asnakech Worku — Lady with Krar",
    kind: "Pop Art Poster",
    image: "/projects/graphic/asnakech-worku.jpg",
    span: "md:row-span-2",
    hue: 48,
    align: "top",
  },
  {
    title: "HAFW Fashion Week",
    kind: "Event Poster",
    image: "/projects/graphic/hafw-fashion-week.jpg",
    span: "md:row-span-2",
    hue: 35,
    align: "top",
  },
  {
    title: "Tokyo Street Grid",
    kind: "Editorial Composition",
    image: "/projects/graphic/tokyo-street-grid.jpg",
    span: "md:col-span-2",
    hue: 200,
  },
  {
    title: "African Beauty",
    kind: "Editorial Poster",
    image: "/projects/graphic/african-beauty.jpg",
    span: "md:row-span-2",
    hue: 85,
    align: "top",
  },
  {
    title: "Apologetics Event",
    kind: "Event Marketing",
    image: "/projects/graphic/apologetics-event.jpg",
    span: "md:row-span-2",
    hue: 42,
    align: "top",
  },
  {
    title: "King Jah — Haile Selassie I",
    kind: "Editorial Cover",
    image: "/projects/graphic/king-jah.png",
    span: "",
    hue: 15,
  },
  {
    title: "Afri Podcast — Mulu Tsega",
    kind: "Social Media",
    image: "/projects/graphic/afri-podcast.jpg",
    span: "",
    hue: 320,
    align: "top",
  },
];

export type WebDevWork = {
  title: string;
  type: string;
  description: string;
  stack: string[];
  live: string;
  repo?: string;
  cover?: string;
  hue: number;
};

export const webdev: WebDevWork[] = [
  {
    title: "Dr. Fekede Agwar Debel",
    type: "Portfolio Website",
    description:
      "Official portfolio and medical profile for Ethiopian cardiothoracic surgeon and academic physician Dr. Fekede Agwar Debel, highlighting surgical expertise, research, media, and humanitarian work.",
    stack: ["React", "TypeScript", "TanStack Start", "Node.js", "Tailwind CSS", "shadcn/ui"],
    live: "https://drfekede-agwar.vercel.app/",
    repo: "https://github.com/Tsedii1275/Dr.Fekede-Agwar",
    cover: "/projects/web/dr-fekede-agwar.png",
    hue: 8,
  },
  {
    title: "Jebena Buna",
    type: "Responsive Website",
    description:
      "Amharic-language specialty Ethiopian coffee house website celebrating traditional brewing craft, menu offerings, customer reviews, and direct ordering.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    live: "https://jebena-buna.vercel.app/",
    repo: "https://github.com/Tsedii1275/Jebena-Buna",
    cover: "/projects/web/jebena-buna.png",
    hue: 32,
  },
  {
    title: "Nomino",
    type: "Web Application",
    description:
      "AI-powered business and channel name generator that turns an idea description into creative brand name suggestions with instant availability checks.",
    stack: ["Next.js", "React", "Node.js", "REST API", "Tailwind CSS", "AI Generation"],
    live: "https://nomino-flame.vercel.app/",
    cover: "/projects/web/nomino.png",
    hue: 210,
  },
  {
    title: "Tesfa Works",
    type: "Full-Stack Web Platform",
    description:
      "Ethiopian business directory and ecosystem platform connecting talent with verified companies across industries alongside job and internship opportunities.",
    stack: ["Next.js", "React", "Node.js", "Express.js", "REST API", "PostgreSQL", "Tailwind CSS"],
    live: "https://tesfa-works.vercel.app/en",
    cover: "/projects/web/tesfa-works.png",
    hue: 145,
  },
];

export const experience = [
  { company: "Dashen Bank", period: "2026 — Present", role: "Process Automation / Enterprise Architecture", points: ["Business process analysis", "BPMN 2.0 process mapping", "Complaint Management System workflow automation using Flowable", "Workflow requirements and process improvement"] },
  { company: "Freelance", period: "2023 — Present", role: "Full-Stack Developer & Creative Designer", points: ["Responsive websites and web applications using React, Next.js, TypeScript, and Tailwind CSS", "UI/UX design, wireframing, and interactive prototypes", "Workflow automation and CRM integrations using Zapier and HubSpot", "AI model training, prompt evaluation, and response quality refinement", "Brand identity systems, visual guidelines, and marketing graphics"] },
  { company: "BM Technology", period: "2024 — 2025", role: "UI/UX Designer", points: ["Financial platform redesign", "Figma component libraries and design systems", "ERP interfaces for finance, HR, inventory and project tracking"] },
  { company: "Y-Tech", period: "2023 — 2024", role: "UI/UX Designer & Graphic Designer", points: ["Marketing websites", "Presentation materials", "Digital interface design"] },
  { company: "RDX Company", period: "2023", role: "UI/UX Designer", points: ["Legacy web portal modernization", "Reusable Figma design systems", "Interface design and prototyping"] },
];

export const skills = [
  { group: "Frontend", items: ["React.js", "JavaScript", "HTML", "CSS", "jQuery", "Tailwind CSS", "shadcn/ui"] },
  { group: "Backend", items: ["Java", "Spring Boot", "Node.js", "Express.js", "NestJS", "Prisma", "REST API Integration", "JWT Auth", "MySQL", "PostgreSQL", "Redis", "Docker"] },
  { group: "UI/UX & Design", items: ["Figma", "Sketch", "Canva", "Framer", "InVision", "Wireframing", "Prototyping", "Interaction Design"] },
  { group: "Automation & Workflow", items: ["Zapier", "HubSpot", "BPMN 2.0", "Flowable", "Process Mapping", "Workflow Design", "Requirements Documentation"] },
  { group: "Testing & Other", items: ["AI Model Training", "Jest", "Google Analytics", "Process Improvement"] },
];
