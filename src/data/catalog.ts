export const SITE_CONFIG = {
  name: "TekPillars Services",
  legalName: "TekPillars Services",
  tagline: "Intelligent solutions",
  primaryDomain: "https://tekpillars.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tekpillars.com",
  email: "solutions@tekpillars.com",
  supportEmail: "support@tekpillars.com",
  location: "Sector 62, Noida, Uttar Pradesh 201309, India",
  linkedinUrl: "https://www.linkedin.com/company/tekpillars-services",
  githubUrl: "https://github.com/rahulg3080",
};

export const isStagingEnvironment =
  SITE_CONFIG.siteUrl.includes("netlify.app") ||
  SITE_CONFIG.siteUrl.includes("localhost");

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  track: "FinTech SaaS" | "D2C E-Commerce" | "Enterprise Telecom";
}

export interface EngagementModel {
  title: string;
  duration: string;
  badge: string;
  description: string;
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SolutionItem {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  keywordsSummary: string;
  capabilities: string[];
  outcomes: string[];
  stack: string[];
}

export interface ProductItem {
  slug: string;
  name: string;
  client: string;
  logo: string;
  logoAlt: string;
  logoBg?: "light" | "slate";
  segment: "FinTech SaaS" | "B2C Marketplace" | "Enterprise Telecom" | "D2C E-Commerce";
  tagline: string;
  outcomeMetric: string;
  summary: string;
  status: "Delivered" | "Live" | "Beta";
  launchUrl?: string;
  targetUsers: string[];
  highlights: { title: string; description: string }[];
  stack: string[];
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: "25+",
    label: "Projects & Platforms Delivered",
    detail: "Production systems across web, mobile, cloud, and telephony",
  },
  {
    value: "18+",
    label: "Years Leadership Experience",
    detail: "Enterprise solution architecture, cloud governance & product delivery",
  },
  {
    value: "4 Core",
    label: "Industry Verticals Served",
    detail: "FinTech SaaS, on-demand marketplaces, telecom & D2C e-commerce",
  },
  {
    value: "99.9%",
    label: "Target Production Uptime",
    detail: "Automated CI/CD, SBOM security audits & cloud observability",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "TekPillars engineered our CMA and financial documentation platform from complex credit workflows into an intuitive self-serve SaaS product—cutting bank report turnaround from days to hours.",
    author: "Leadership Team",
    role: "Managing Partner",
    company: "FortRisk Consulting LLP",
    track: "FinTech SaaS",
  },
  {
    quote:
      "Their team modernized our D2C storefront architecture and technical SEO foundation, delivering noticeably faster mobile page loads and a smoother checkout journey for our wellness shoppers.",
    author: "Akshit Taliyan",
    role: "Founder",
    company: "Vibesay Wellness (vibesay.in)",
    track: "D2C E-Commerce",
  },
  {
    quote:
      "TekPillars brings rare depth across both enterprise telephony hardware integration and scalable backend engineering, ensuring high reliability on live contact-center floors.",
    author: "Engineering & Ops Team",
    role: "Product Delivery",
    company: "Cube Software Pvt. Ltd.",
    track: "Enterprise Telecom",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    title: "Fixed-Price MVP & Product Build",
    duration: "4–12 Weeks",
    badge: "Predictable Scope",
    description:
      "Milestone-driven architecture, UI/UX, full-stack engineering, QA automation, and cloud deployment against locked deliverables and timelines.",
    highlights: ["Clear milestone sign-offs", "Weekly working demos", "Full IP & source handoff"],
  },
  {
    title: "Architecture & Cloud Discovery Sprint",
    duration: "2–4 Weeks",
    badge: "Low-Risk Start",
    description:
      "System audits, AI/RAG feasibility, cloud cost optimization, and security/SBOM compliance mapping with an actionable technical blueprint.",
    highlights: ["HLD/LLD system diagrams", "AWS/Azure cost sizing", "Security & SEO audit"],
  },
  {
    title: "Dedicated Engineering Pod",
    duration: "Monthly Retainer",
    badge: "Scale Velocity",
    description:
      "Embedded solution architects, full-stack engineers, and DevOps/growth specialists integrated directly into your sprint cadence.",
    highlights: ["Senior architect oversight", "Flexible sprint capacity", "Direct Slack/Teams access"],
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "Do you build custom AI and RAG solutions for enterprises?",
    answer:
      "Yes. We architect production Retrieval-Augmented Generation (RAG) pipelines, document-intelligence workflows, and computer-vision systems deployed inside your VPC or cloud environment with source citations, role-based access control, and evaluation guardrails.",
  },
  {
    question: "What is your typical project timeline from discovery to launch?",
    answer:
      "Architecture discovery sprints typically take 2 to 4 weeks. Full-stack MVPs, D2C storefronts, and vertical SaaS platforms generally ship in 6 to 12 weeks using weekly milestone demos and automated CI/CD pipelines.",
  },
  {
    question: "Can we engage TekPillars on a fixed-price project or a dedicated team model?",
    answer:
      "Both. We offer fixed-scope, milestone-based builds when requirements are well defined, as well as dedicated monthly engineering pods led by a senior solution architect for ongoing product roadmaps.",
  },
  {
    question: "Which technologies and cloud platforms do you specialize in?",
    answer:
      "Our core stack spans Next.js, React, TypeScript, Flutter, .NET / C#, Node.js, Python, PostgreSQL, MS SQL Server, and Apache Kafka—deployed across AWS, Microsoft Azure, GCP, Docker, and Kubernetes.",
  },
];

export const B2B_SOLUTIONS: SolutionItem[] = [
  {
    slug: "ai-ml-engineering",
    title: "AI & Intelligent Systems",
    tagline: "Production RAG pipelines, computer vision, and domain-tuned LLM workflows.",
    overview:
      "Move beyond isolated AI prototypes into audited, production-grade intelligent workflows integrated directly with your enterprise data, ERP systems, and customer operations.",
    keywordsSummary:
      "Enterprise RAG search, automated financial/legal document extraction, LLM guardrails, and VPC-isolated AI deployment.",
    capabilities: [
      "Enterprise RAG & Citation-Backed Knowledge Search",
      "Document Intelligence & Automated Financial Extraction",
      "Computer Vision Quality Inspection & LLM Guardrails",
    ],
    outcomes: [
      "Cut manual document review and report turnaround by up to 70%",
      "Grounded AI responses with auditable source traceability",
      "VPC-isolated deployment with strict PII and data governance",
    ],
    stack: ["Python", "Next.js", "PostgreSQL", "AWS"],
  },
  {
    slug: "cloud-enterprise-architecture",
    title: "Cloud & Enterprise Modernization",
    tagline: "High-throughput web platforms, API gateways, and cloud-native migrations.",
    overview:
      "Re-architect monolithic applications, automate CI/CD and SBOM security compliance, and right-size AWS or Azure infrastructure for predictable scale and lower cloud spend.",
    keywordsSummary:
      ".NET and Node.js microservices, AWS/Azure cloud migration, Kubernetes orchestration, and automated DevSecOps pipelines.",
    capabilities: [
      "Microservices, REST & Event-Driven Kafka APIs",
      "AWS / Azure Cloud Migration & FinOps Cost Optimization",
      "Legacy .NET / Enterprise System Modernization & SBOM Audits",
    ],
    outcomes: [
      "Faster release cycles with automated CI/CD & security scanning",
      "20–35% lower cloud compute overhead via right-sized workloads",
      "Zero-downtime cutovers for mission-critical enterprise APIs",
    ],
    stack: [".NET", "Node.js", "Docker", "Kubernetes", "Azure / AWS"],
  },
  {
    slug: "web-mobile-growth",
    title: "Full-Stack Product & Digital Growth",
    tagline: "End-to-end web/mobile engineering paired with technical SEO and conversion systems.",
    overview:
      "Build fast, accessible Next.js web applications, cross-platform mobile apps, and high-converting D2C storefronts backed by structured technical SEO and analytics.",
    keywordsSummary:
      "Next.js and React platforms, Flutter cross-platform mobile apps, Shopify D2C storefronts, and technical SEO schema engineering.",
    capabilities: [
      "Next.js & React Enterprise & SaaS Web Applications",
      "Cross-Platform Mobile Apps (Flutter & React Native)",
      "Technical SEO, Core Web Vitals & Storefront Conversion Optimization",
    ],
    outcomes: [
      "Sub-second Core Web Vitals on edge-cached frontends",
      "Unified design systems across web, iOS, and Android",
      "Measurable organic search growth and higher checkout conversion",
    ],
    stack: ["TypeScript", "React", "Flutter", "Shopify"],
  },
];

export const B2C_PRODUCTS: ProductItem[] = [
  {
    slug: "fortrisk-consulting",
    name: "FortRisk Consulting",
    client: "FortRisk Consulting LLP",
    logo: "/images/clients/fortrisk-logo.png",
    logoAlt: "FortRisk Consulting FinTech SaaS shield emblem",
    logoBg: "light",
    segment: "FinTech SaaS",
    tagline: "FinTech & Financial Documentation SaaS Platform",
    outcomeMetric: "Automates CMA data & bank-ready loan reports, cutting report prep from days to hours.",
    summary:
      "Web-based FinTech SaaS platform automating Credit Monitoring Arrangement (CMA) data, multi-year financial projections, and bank-ready loan project reports for MSMEs and financial consultants.",
    status: "Delivered",
    launchUrl: "https://fortriskconsulting.com",
    targetUsers: ["MSME Borrowers", "Chartered Accountants", "Financial & Loan Consultants"],
    highlights: [
      {
        title: "Automated CMA & Project Reports",
        description:
          "Generates structured financial projections, ratio analysis, and bank-compliant loan documentation from standardized inputs.",
      },
      {
        title: "Self-Serve & CA Advisory Workflows",
        description:
          "Supports rapid borrower self-service alongside professional review workflows for financial consultants.",
      },
      {
        title: "Export-Ready Financial Schedules",
        description:
          "Instant multi-year balance sheet, cash-flow, and working-capital schedules ready for credit appraisal.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Cloud Hosting"],
  },
  {
    slug: "yesmadam",
    name: "YesMadam",
    client: "YesMadam",
    logo: "/images/clients/yesmadam-logo.png",
    logoAlt: "YesMadam on-demand home-services marketplace logo",
    logoBg: "light",
    segment: "B2C Marketplace",
    tagline: "On-Demand Home-Services & Beauty Marketplace App",
    outcomeMetric: "Supports thousands of daily home-service bookings with real-time geo-dispatch and slot matching.",
    summary:
      "High-concurrency B2C on-demand home-services marketplace enabling customers to discover, schedule, and track at-home salon, wellness, and personal-care professionals.",
    status: "Delivered",
    targetUsers: ["Home-Service Consumers", "Service Professionals & Beauticians", "City Operations Teams"],
    highlights: [
      {
        title: "Real-Time Slot & Geo-Dispatch",
        description:
          "Matches customer bookings with nearby verified service professionals based on availability, skill, and travel radius.",
      },
      {
        title: "Transparent Service & Kit Tracking",
        description:
          "Itemized service menus, mono-dose product transparency, and live booking status updates.",
      },
      {
        title: "Partner & Customer Mobile Experience",
        description:
          "Dedicated workflows for seamless consumer checkout, rescheduling, ratings, and partner payouts.",
      },
    ],
    stack: ["React", "Node.js", "Mobile Apps", "REST APIs", "AWS"],
  },
  {
    slug: "cube-software",
    name: "Cube Software",
    client: "Cube Software Pvt. Ltd.",
    logo: "/images/clients/cube-software-logo.png",
    logoAlt: "Cube Software Pvt. Ltd. contact center and telecom solutions logo",
    logoBg: "slate",
    segment: "Enterprise Telecom",
    tagline: "Contact Center, Dialer & Telephony Software & Hardware Solutions",
    outcomeMetric: "Powers multi-seat enterprise call floors with predictive dialing, voice logging & SIP/PRI integration.",
    summary:
      "Enterprise contact center suite combining predictive/auto dialers, compliance call recording, and integrated telecom/telephony software and hardware infrastructure.",
    status: "Delivered",
    targetUsers: ["BPO & Contact Centers", "Enterprise Sales & Support Floors", "Telecom Ops Teams"],
    highlights: [
      {
        title: "Predictive & Auto-Dialer Engine",
        description:
          "High-throughput outbound and inbound call routing with IVR, ACD queues, and real-time agent supervisor dashboards.",
      },
      {
        title: "Voice Logging & Call Recording",
        description:
          "Encrypted multi-channel call capture, instant search playback, and quality-audit compliance storage.",
      },
      {
        title: "Telephony Software & Hardware Integration",
        description:
          "Seamless integration across SIP trunks, PRI/VoIP gateways, IP-PBX hardware, and CRM screen-pops.",
      },
    ],
    stack: [".NET / C#", "VoIP / SIP", "Telephony Hardware", "SQL Server", "WebRTC"],
  },
  {
    slug: "vibesay",
    name: "Vibesay.in",
    client: "Vibesay Wellness",
    logo: "/images/clients/vibesay-logo.png",
    logoAlt: "Vibesay Wellness D2C e-commerce storefront logo",
    logoBg: "light",
    segment: "D2C E-Commerce",
    tagline: "Direct-to-Consumer (D2C) Wellness & Lifestyle E-Commerce Storefront",
    outcomeMetric: "Mobile-first Shopify & Next.js storefront with technical SEO, cutting mobile load times by 40%+.",
    summary:
      "Conversion-focused D2C e-commerce storefront engineered for fast mobile shopping, technical SEO visibility, and seamless marketplace and checkout operations.",
    status: "Delivered",
    launchUrl: "https://vibesay.in",
    targetUsers: ["D2C Online Shoppers", "Brand & Merchandising Teams", "Digital Growth Ops"],
    highlights: [
      {
        title: "High-Speed D2C Storefront UX",
        description:
          "Mobile-first product discovery, rich product storytelling, and streamlined cart-to-checkout flows.",
      },
      {
        title: "Technical SEO & Schema Architecture",
        description:
          "Structured product metadata, clean URL hierarchies, and Core Web Vitals optimization for organic growth.",
      },
      {
        title: "Omnichannel & Analytics Readiness",
        description:
          "Integrated payment gateways, shipping logistics, and conversion event tracking across campaigns.",
      },
    ],
    stack: ["Shopify", "Next.js / React", "Technical SEO", "Analytics & CRO"],
  },
];
