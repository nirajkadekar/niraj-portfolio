// ─────────────────────────────────────────────────────────────
// All the text on the site lives in this file.
// To add a project, copy one block in `projects` and edit it.
// Put new images in /public/images and refer to them as "/images/name.jpg".
// ─────────────────────────────────────────────────────────────

export type Lens = "build" | "measure" | "grow";
/** What the page is showing: one side of the work, or everything (the default). */
export type Focus = Lens | "all";

export const lensInfo: Record<Focus, { label: string; verb: string; line: string }> = {
  all: {
    label: "All",
    verb: "I work across all of it",
    line: "Analytics, software, marketing and day-to-day operations.",
  },
  build: {
    label: "Build",
    verb: "I build",
    line: "Web apps, AI tools and small systems that real people use.",
  },
  measure: {
    label: "Measure",
    verb: "I measure",
    line: "Tracking what users do, setting the right KPIs and reading the numbers honestly.",
  },
  grow: {
    label: "Grow",
    verb: "I grow",
    line: "Ad campaigns, SEO and social plans that bring in leads.",
  },
};

export const profile = {
  name: "Niraj Kadekar",
  fullName: "Niraj Shashikant Kadekar",
  location: "Pune, India",
  email: "nirajskadekar@gmail.com",
  phone: "+91 7249381948",
  linkedin: "https://www.linkedin.com/in/niraj-kadekar-602142253",
  // Add your GitHub profile link here, e.g. "https://github.com/yourname". Leave "" to hide it.
  github: "https://github.com/nirajkadekar",
  photo: "/images/niraj.jpg",
  intro:
    "Entry-level candidate and Computer Science & IT graduate (July 2026) from PCCOE&R, Pune, with intern-level experience across analytics, software, marketing and operations. I've helped build a café's ordering system, co-authored a paper on an AI resume tool, and run ad campaigns for real clients. I like work where the code, the data and the customer all meet.",
  status: "Fresher · Open to entry-level analyst, developer and marketing roles",
  cvs: [
    { label: "Main CV (tech & analytics)", file: "/cv/Niraj_Kadekar_CV.pdf" },
    { label: "Marketing CV", file: "/cv/Niraj_Kadekar_CV_Marketing.pdf" },
  ],
};

// The contact form sends messages to your email through FormSubmit (formsubmit.co), no account needed.
// The FIRST message sends you an activation email: open it and click "Activate Form" once.
export const contactEndpoint = "https://formsubmit.co/ajax/nirajskadekar@gmail.com";

export type Project = {
  id: string;
  title: string;
  summary: string;
  lenses: Lens[];
  context: string; // where / when
  year: string;
  role: string;
  stack: string[];
  cover?: string;
  visual?: "pos" | "campaign"; // drawn illustration instead of a photo
  gallery: { src: string; caption: string }[];
  about?: string; // what it is, for projects people can't try themselves
  problem: string;
  how?: { title: string; text: string }[]; // step-by-step walkthrough
  built?: { title: string; text: string }[]; // technical choices
  next?: string; // what isn't finished yet
  did: string[];
  outcome: string[];
  links: { label: string; href: string; note?: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "resgenie",
    title: "ResGenie",
    summary: "An AI resume builder and analyser that scores resumes for ATS and suggests fixes.",
    lenses: ["build", "measure"],
    context: "Final-year B.E. project, PCCOE&R",
    year: "2025–26",
    role: "Frontend & UI, testing, research paper",
    stack: ["React", "Node.js", "Express", "SQLite", "LLM APIs"],
    cover: "/images/rg-results.jpg",
    featured: true,
    gallery: [
      { src: "/images/rg-results.jpg", caption: "Analysis results: ATS score, formatting and relevance" },
      { src: "/images/rg-keywords.jpg", caption: "Recommendations plus matched and missing keywords" },
      { src: "/images/rg-sections.jpg", caption: "Section-by-section scores with written feedback" },
      { src: "/images/rg-architecture.png", caption: "How the builder, analyser and storage fit together" },
      { src: "/images/rg-chart.jpg", caption: "Parsing effectiveness compared with older approaches" },
    ],
    problem:
      "Students spend hours on resumes and still don't know if they'll get past automated screening. Most tools only give templates, not feedback.",
    did: [
      "Built the frontend: the resume builder forms, live preview and the analysis results screens",
      "Tested the system on 300+ anonymised resumes from engineering, IT and management",
      "Co-wrote the research paper, CVision, presented at ICCUBEA 2026",
    ],
    outcome: [
      "98% parsing effectiveness, against 72–91% for rule-based, keyword and context-aware tools",
      "88% of resumes improved in clarity and tone",
      "81% accuracy in spotting missing sections",
    ],
    links: [{ label: "Live demo", href: "https://resgenie-frontend.onrender.com/", note: "Free hosting, may take a minute to wake up" }],
  },
  {
    id: "client-campaigns",
    title: "Lead campaigns for clients",
    summary: "Google and Meta ad campaigns, SEO and analytics for three small-business clients.",
    lenses: ["grow", "measure"],
    context: "Ekavex Solutions",
    year: "2026",
    role: "Campaign setup, daily optimisation, analytics",
    stack: ["Google Ads", "Meta Ads", "Google Analytics 4", "SEO"],
    visual: "campaign",
    gallery: [],
    problem:
      "Small businesses wanted steady leads from ads without wasting budget, and they wanted to see where results came from.",
    did: [
      "Set up and ran Google and Meta ad campaigns for three clients, including an award-winning interior design studio",
      "Checked live campaigns regularly and adjusted them based on what the data showed",
      "Used Google Analytics to track customer behaviour and which sources brought leads",
      "Did SEO analysis and optimised resource pages for better search visibility",
    ],
    outcome: [
      "One client's campaign averaged about 40 leads a day",
      "The same campaign passed 20,000 views",
    ],
    links: [],
  },
  {
    id: "chatpata-royale",
    title: "Chatpata Royale",
    summary: "A full digital marketing plan and website for a made-up premium healthy street-food brand.",
    lenses: ["grow", "measure", "build"],
    context: "Capstone, BITSoM × Masai",
    year: "2026",
    role: "Website, SEO, Google Ads plan, analytics and reputation strategy",
    stack: ["Website build", "SEO audit", "Google Ads", "Meta Ads", "GA4", "Looker Studio"],
    cover: "/images/cr-hero.jpg",
    gallery: [
      { src: "/images/cr-hero.jpg", caption: "The brand website I built" },
      { src: "/images/cr-menu.jpg", caption: "Filterable menu with calories and protein on every dish" },
    ],
    problem:
      "Launch a new 'healthy street food on wheels' brand in Indian metros, from positioning all the way to measurement.",
    did: [
      "Built the brand website and landing page, then changed it to drive more traffic",
      "Researched competitors like EatFit, Haldiram's and Chaayos, and built audience segments and personas",
      "Ran an SEO audit, did keyword research and planned Google Ads campaigns with bidding strategies",
      "Owned analytics: KPI targets (CTR, CPC, CPA, ROAS), 12 tracked conversion events and a dashboard design",
      "Wrote the reputation plan: stakeholder map, an 8-step review response process and an escalation matrix",
    ],
    outcome: [
      "A complete plan covering the website, SEO, paid ads, social, reputation and analytics",
    ],
    links: [{ label: "Visit the website", href: "https://chatpata-royal-web.lovable.app/" }],
  },
  {
    id: "my-society",
    title: "My Society",
    summary: "A maintenance app for a housing society: monthly bills for every flat, receipts for residents and a dashboard for the committee.",
    lenses: ["build"],
    context: "Personal project",
    year: "2026",
    role: "Design, development and deployment",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Razorpay API", "Vercel"],
    cover: "/images/ms-cover.jpg",
    featured: true,
    gallery: [
      { src: "/images/ms-dashboard.jpg", caption: "Committee dashboard: flats, members and the month's collection" },
      { src: "/images/ms-home.jpg", caption: "Resident home page, with the name hidden for privacy" },
      { src: "/images/ms-bills.jpg", caption: "Creating a month's bills for every flat in one step" },
    ],
    about:
      "My Society is a web app that a housing society uses to run its monthly maintenance. It has two sides: the committee manages flats, people and bills, and residents sign in to see what their flat owes and what has been paid. It works in any browser and can be installed on a phone like an app.",
    problem:
      "A society committee has to bill every flat each month, track who has paid and give receipts. Residents need one place to see what they owe.",
    did: [
      "Committee side: add flats and members, set the monthly amount, create a month's bills for all flats in one step and see what is collected or pending",
      "Resident side: phone-number sign-in, this month's bill, past bills and receipts, a guided tour, and light or dark themes",
      "Database design, access rules and the Razorpay payment flow",
      "Made it installable on phones and packaged it as an Android app",
    ],
    outcome: [
      "Live on the web, with separate sign-ins for residents and the committee",
      "Billing every flat for the month takes one click",
    ],
    how: [
      { title: "The committee adds flats and people", text: "Each flat can have up to three people: owner, family or tenant. The committee creates every account, so strangers can't sign up." },
      { title: "Residents sign in", text: "They use their mobile number and a temporary password, then choose their own password the first time." },
      { title: "The committee creates the month's bills", text: "One click bills every active flat, using the society's standard amount or a special amount for that flat." },
      { title: "Residents see what they owe", text: "The home page shows this month's amount and due date. Past bills and receipt details are on their own page." },
      { title: "A payment is confirmed", text: "The payment flow opens Razorpay for UPI, card or net banking. The bill turns to paid only when Razorpay confirms it to the server." },
      { title: "The committee tracks collection", text: "The dashboard shows how much is collected, how much is pending and how many flats have paid." },
    ],
    built: [
      { title: "Private by design", text: "Access rules sit in the database itself, so a resident can only read their own flat's bills and payments." },
      { title: "No double billing", text: "A flat can have only one bill per month, so creating bills twice never makes duplicates." },
      { title: "Payments that can't be faked", text: "The browser can't mark a bill as paid. Only a signed message from Razorpay can, and repeat messages are ignored." },
      { title: "Accurate money and dates", text: "Amounts are stored in whole paise to avoid rounding errors, and due dates always follow Indian time." },
    ],
    next: "Online payments are written but not switched on yet, as the Razorpay account still has to be connected. Late fees, cash payments, notices and PDF receipts are planned.",
    links: [
      { label: "Open my-society-eta.vercel.app", href: "https://my-society-eta.vercel.app", note: "Sign-in only, as accounts are created by the committee. The code is private; I'm happy to walk through it." },
    ],
  },
  {
    id: "bread-chapter",
    title: "The Bread Chapter café system",
    summary: "A custom POS for a café that I helped build as part of a team: table orders, kitchen tickets, card payments, inventory and a sales dashboard.",
    lenses: ["build", "measure"],
    context: "Ekavex Solutions",
    year: "2026",
    role: "Helped build it as part of the team",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker", "Pine Labs Android"],
    visual: "pos",
    gallery: [],
    problem:
      "The café needed one system for the floor, the kitchen and the owner, instead of paper tickets and separate apps.",
    did: [
      "Helped build the order flow for waiters: pick a table, build the order and send it to the kitchen as a KOT",
      "Helped with the payment layer for the Pine Labs Android POS terminal, ready to switch on once live merchant credentials are issued",
      "Contributed to the custom inventory module, covering every basic stock detail",
      "Contributed to the owner's dashboard, used to see sales and judge how the business is doing",
    ],
    outcome: [
      "A fully custom system built around how this café actually works",
      "Floor, kitchen and owner all work from the same live data",
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/ekavex/TheBreadChapter", note: "The live server is switched off for now" },
    ],
  },
  {
    id: "border-surveillance",
    title: "Border surveillance system",
    summary: "A Raspberry Pi camera that spots people near a fence and alerts a control room.",
    lenses: ["build"],
    context: "Final-year diploma project, Pimpri Chinchwad Polytechnic",
    year: "2023",
    role: "Team of 4, guided by Prof. S. S. Jogdand",
    stack: ["Python", "Raspberry Pi", "Pi Camera", "Viola–Jones detection"],
    cover: "/images/bs-hardware.jpg",
    gallery: [
      { src: "/images/bs-hardware.jpg", caption: "The Raspberry Pi and camera module" },
      { src: "/images/bs-diagram.png", caption: "Block diagram: camera to Pi to cloud to alert" },
    ],
    problem:
      "Watching long fences by hand is tiring, and older IR or Arduino systems raise alarms for animals and objects too.",
    did: [
      "Built the detection logic in Python with the Viola–Jones algorithm, so alerts fire only when a person is seen",
      "Ran it on a Raspberry Pi with a Pi Camera, sending alerts and snapshots to the control room",
    ],
    outcome: ["Fewer false alarms than IR-sensor systems, because animals and objects don't trigger alerts"],
    links: [],
  },
];

export const experience = [
  {
    when: "Jul – Dec 2026",
    title: "Associate",
    org: "Ekavex Solutions",
    points: [
      "Ran Google and Meta campaigns for clients; one averaged about 40 leads a day",
      "Handled project coordination, QA checks, landing pages and sales support",
      "Helped build the café POS system with KOT routing, Pine Labs payments and inventory",
    ],
    lenses: ["build", "grow", "measure"] as Lens[],
  },
  {
    when: "2025",
    title: "SEO & social media intern",
    org: "Internzvalley",
    points: ["SEO, social media and Google Analytics on live work"],
    lenses: ["grow"] as Lens[],
  },
  {
    when: "2024 – 25",
    title: "Design & marketing lead",
    org: "Technovate 2025, PCCOE&R",
    points: ["Led design and social media promotion for the college tech fest"],
    lenses: ["grow"] as Lens[],
  },
  {
    when: "2023 – 24",
    title: "Software development intern",
    org: "SoftAim Solution Pvt. Ltd.",
    points: ["Java, Python, HTML, CSS and JavaScript on development tasks"],
    lenses: ["build"] as Lens[],
  },
];

export const skills: Record<Lens, string[]> = {
  build: ["React", "Next.js", "JavaScript", "TypeScript", "HTML & CSS", "Python", "Java", "C / C++", "PHP", "MySQL", "PostgreSQL", "Git & GitHub"],
  measure: ["Google Analytics 4", "KPI design (CTR, CPC, CPA, ROAS)", "Funnel analysis", "Dashboards", "Data visualisation", "Business analytics"],
  grow: ["Google Ads", "Meta Ads", "SEO", "Social media strategy", "Competitor research", "Audience personas", "Email marketing", "Content strategy"],
};

export const operations = ["Project coordination", "QA checks", "UI/UX reviews", "Sales support"];

export const education = [
  { title: "B.E., Computer Science & IT", place: "PCCOE&R, Pune", when: "2023 – 2026", score: "CGPA 7.79" },
  { title: "Digital Marketing with Applied AI", place: "BITSoM × Masai", when: "2025 – 2026", score: "CGPA 7.00 · Certificate of Excellence" },
  { title: "Diploma in Computer Science", place: "Pimpri Chinchwad Polytechnic", when: "2020 – 2023", score: "87.18%" },
];

export const research = {
  title: "CVision – Where Resume Meets the Opportunity",
  venue: "Presented at ICCUBEA 2026",
  summary:
    "An AI framework that parses, scores and improves resumes using NLP and large language models. Tested on 300+ resumes with 98% parsing effectiveness.",
  authors: "A. Nemade, N. Padalkar, N. Kadekar, P. Deshmukh, with Dr S. Nikam, Dr N. S. Jagtap and Dr S. Chobe",
  link: "", // add the IEEE / DOI link here when it's online
};
