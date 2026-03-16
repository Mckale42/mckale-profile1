export type ServiceIconKey = "brain" | "code" | "layout" | "sparkles";
export type ArsenalIconKey =
  | "python"
  | "django"
  | "langchain"
  | "openai"
  | "robot-purple"
  | "robot-white"
  | "sparkles"
  | "react"
  | "next"
  | "typescript"
  | "tailwind"
  | "framer"
  | "node"
  | "express"
  | "supabase"
  | "postgres"
  | "mongodb";
export type AboutTagIconKey = "map-pin" | "graduation-cap";
export type SocialIconKey = "github" | "linkedin" | "instagram";

export const projects = [
  {
    id: 1,
    title: "Azure Cloud CRUD Platform",
    category: "C# / .NET / Azure SQL",
    summary: "Cloud-backed CRUD workflows with structured data design, clean UI thinking, and deployment-ready engineering.",
    image: "/projects/ethereal.png",
    accent: "from-[#5B8CFF]/30 via-[#8F5BFF]/10 to-transparent",
    objectPosition: "center center",
  },
  {
    id: 2,
    title: "Secure REST API Architecture",
    category: "ASP.NET Core / REST",
    summary: "Robust API design focused on maintainability, secure request flow, and practical system boundaries.",
    image: "/projects/lumina.png",
    accent: "from-[#56E0FF]/24 via-[#1A2233]/10 to-transparent",
    objectPosition: "center center",
  },
  {
    id: 3,
    title: "Enterprise App Design",
    category: "Software Architecture",
    summary: "Interface architecture for larger systems with attention to clarity, visual hierarchy, and scalable patterns.",
    image: "/projects/onyx.png",
    accent: "from-[#A38BFF]/20 via-[#1E1526]/12 to-transparent",
    objectPosition: "center top",
  },
  {
    id: 4,
    title: "Java Chat System Rework",
    category: "Java / JSON / CLI",
    summary: "A practical systems refactor centered on cleaner data flow, better structure, and more reliable interaction logic.",
    image: "/projects/synergy.png",
    accent: "from-[#4FD1C5]/18 via-[#15212B]/10 to-transparent",
    objectPosition: "center center",
  },
];

export const services = [
  {
    id: 1,
    title: "AI Engineering",
    description: "Building intelligent agents, RAG pipelines, and multi-agent systems using cutting-edge LLMs.",
    icon: "brain" as ServiceIconKey,
  },
  {
    id: 2,
    title: "Full Stack Development",
    description: "Developing robust, scalable web applications from database architecture to responsive frontends.",
    icon: "code" as ServiceIconKey,
  },
  {
    id: 3,
    title: "Frontend Architecture",
    description: "Crafting extremely performant, modern React and Next.js applications tailored for speed and SEO.",
    icon: "layout" as ServiceIconKey,
  },
  {
    id: 4,
    title: "UI/UX Engineering",
    description: "Bridging the gap between design and engineering with pixel-perfect, interactive user interfaces.",
    icon: "sparkles" as ServiceIconKey,
  },
];

export const arsenalRows = {
  row1: [
    { name: "Python", icon: "python" as ArsenalIconKey },
    { name: "Django", icon: "django" as ArsenalIconKey },
    { name: "LangChain", icon: "langchain" as ArsenalIconKey },
    { name: "OpenAI API", icon: "openai" as ArsenalIconKey },
    { name: "Google Gemini", icon: "robot-purple" as ArsenalIconKey },
    { name: "CrewAI", icon: "robot-white" as ArsenalIconKey },
    { name: "LangGraph", icon: "robot-white" as ArsenalIconKey },
    { name: "Antigravity", icon: "sparkles" as ArsenalIconKey },
  ],
  row2: [
    { name: "React.js", icon: "react" as ArsenalIconKey },
    { name: "Next.js", icon: "next" as ArsenalIconKey },
    { name: "TypeScript", icon: "typescript" as ArsenalIconKey },
    { name: "Tailwind CSS", icon: "tailwind" as ArsenalIconKey },
    { name: "Framer Motion", icon: "framer" as ArsenalIconKey },
    { name: "Node.js", icon: "node" as ArsenalIconKey },
    { name: "Express", icon: "express" as ArsenalIconKey },
    { name: "Supabase", icon: "supabase" as ArsenalIconKey },
    { name: "PostgreSQL", icon: "postgres" as ArsenalIconKey },
    { name: "MongoDB", icon: "mongodb" as ArsenalIconKey },
  ],
};

export const aboutContent = {
  title: "Building polished software systems with clarity and intent.",
  paragraphs: [
    "I'm Mckale Keanu Naidoo - a creative full-stack developer focused on cloud-backed products, clean architecture, and strong user experience.",
    "I work across C#, Java, JavaScript, SQL, ASP.NET Core, and Azure services, building practical systems that feel modern and dependable.",
    "I'm especially interested in the overlap between engineering structure and visual polish - software that works well, scales cleanly, and feels thoughtfully made.",
  ],
  tags: [
    { label: "Benoni, Johannesburg, South Africa", icon: "map-pin" as AboutTagIconKey },
    { label: "Bachelor of Computer and Application Development", icon: "graduation-cap" as AboutTagIconKey },
  ],
};

export const experience = {
  role: "Developer",
  company: "SOFTAA",
  dateRange: "Jan 2026 - Feb 2026",
  location: "South Africa",
  bullets: [
    "Contributed to developer workflows and implementation tasks in a live software environment.",
    "Collaborated on coding tasks with a focus on reliability, maintainability, and clean delivery.",
    "Applied practical full-stack engineering fundamentals under real delivery timelines.",
    "Continued building independent portfolio systems using Azure, C#, SQL, and modern frontend tooling.",
  ],
};

export const footerContent = {
  titleLine1: "Let's Build",
  titleLine2: "Something Together",
  description: "Open to full-stack development roles, cloud projects, freelance builds, and product collaborations.",
  email: "mckale876@icloud.com",
  copyrightName: "Mckale Keanu Naidoo",
  copyrightYear: 2026,
  resume: {
    href: "/resume.pdf",
    downloadName: "Mckale_Keanu_Naidoo_Resume.pdf",
  },
  socials: [
    { name: "GitHub", href: "https://github.com/mckalenaidoo", icon: "github" as SocialIconKey },
  ],
};

export const overlayContent = [
  {
    title: "Mckale Keanu Naidoo",
    body: "Creative Full-stack Developer.",
    align: "center" as const,
  },
  {
    title: "I build polished digital systems.",
    body: "Combining cloud-backed engineering, frontend craft, and practical product thinking into clear, reliable experiences.",
    align: "left" as const,
  },
  {
    title: "Bridging product, code, and design.",
    body: "Shaping responsive interfaces and structured software systems that feel modern, intentional, and production-ready.",
    align: "right" as const,
  },
];
