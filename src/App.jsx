import { useMemo, useState } from "react";
import "./App.css";

/* ---------------- BRAND & SITE DATA ---------------- */
const SITE = {
  name: "STech AI",
  tagline: "Learn Today, Lead Tomorrow",
  phoneDisplay: "+91 98765 43210",
  phoneTel: "tel:+919876543210",
  whatsappNumber: "919876543210",
};

const whatsappLink = (text = "Hello STech AI, I would like to know more about your courses.") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;

const STATS = [
  { value: "5+ Tracks", label: "School to AI & Careers", icon: "GraduationCap" },
  { value: "16+ Skills", label: "Industry & Exam Programs", icon: "Laptop" },
  { value: "Live + Recorded", label: "Online, Offline & Hybrid", icon: "MonitorPlay" },
  { value: "100% Practical", label: "Projects & Job Support", icon: "Trophy" },
];

const HERO_TABS = [
  {
    id: "ai",
    label: "AI & Tech",
    badge: "Flagship Career Track",
    title: "Generative AI, Python & Data Analytics",
    subtitle: "Build real AI agents, dashboards and production web apps with mentor reviews.",
    modules: [
      { name: "Prompt & Agentic AI Workflows", tag: "Hands-on Labs" },
      { name: "Python, SQL & Power BI Dashboards", tag: "Portfolio Ready" },
      { name: "Full Stack MERN + Cloud Deploy", tag: "MNC Track" },
    ],
  },
  {
    id: "school",
    label: "School & Exams",
    badge: "Class 6–12 & Entrances",
    title: "Boards, JEE, NEET & CUET Coaching",
    subtitle: "Concept-first teaching, weekly mock tests and dedicated bilingual doubt clearing.",
    modules: [
      { name: "Class 6th–12th Science, Commerce & Arts", tag: "Foundation" },
      { name: "JEE · NEET · CUET Rank Booster", tag: "Test Series" },
      { name: "SSC, Banking & Railway Prep", tag: "Govt Exams" },
    ],
  },
  {
    id: "careers",
    label: "STech Careers",
    badge: "Placement & Freelancing",
    title: "Job Portal, Internships & Client Work",
    subtitle: "Resume workshops, mock interviews and verified employer openings in one place.",
    modules: [
      { name: "Verified Tech & Data Job Openings", tag: "Job Portal" },
      { name: "Freelance Portfolio & Client Proposals", tag: "Earn Early" },
      { name: "1-on-1 Interview & Resume Coaching", tag: "Career Cell" },
    ],
  },
];

const MARQUEE = [
  "Python",
  "Data Analytics",
  "Power BI",
  "Generative AI",
  "JEE",
  "NEET",
  "CUET",
  "AWS",
  "DevOps",
  "Cybersecurity",
  "Full Stack",
  "Tally Prime",
  "Digital Marketing",
  "UI/UX",
  "Machine Learning",
  "Class 6–12",
];

const DIVISIONS = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    text: "Generative AI, Prompt Engineering, Agentic AI and automation.",
    badge: "Most In-Demand",
    accentBg: "linear-gradient(135deg, #0b1633 0%, #1d4ed8 100%)",
    accentInk: "#f8fafc",
    highlights: ["Prompt Engineering & LLMs", "Agentic AI & No-Code Automation", "RAG & Python AI Apps"],
    filterCategory: "AI & Data",
  },
  {
    id: "it",
    title: "Programming & Software",
    text: "Python, Java, Full Stack, MERN and cloud-ready engineering.",
    badge: "Job-Oriented",
    accentBg: "linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)",
    accentInk: "#0a1229",
    highlights: ["Python & Java Foundations", "MERN Full Stack Web Apps", "Git, APIs & Cloud Deployment"],
    filterCategory: "Development",
  },
  {
    id: "school",
    title: "School Education",
    text: "Class 6th–12th coaching across Science, Commerce and Arts.",
    badge: "Boards + Foundation",
    accentBg: "linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)",
    accentInk: "#0a1229",
    highlights: ["CBSE / ICSE / State Boards", "Concept Clarity & Notes", "Regular Parent Progress Updates"],
    filterCategory: "School & Exams",
  },
  {
    id: "exams",
    title: "Competitive Exams",
    text: "JEE, NEET, CUET, CET, SSC, Banking and Railway prep.",
    badge: "Rank Focused",
    accentBg: "linear-gradient(135deg, #e0e7ff 0%, #f5f3ff 100%)",
    accentInk: "#0a1229",
    highlights: ["JEE, NEET & CUET Prep", "SSC, Banking & Railway", "Timed Mock Tests & Analysis"],
    filterCategory: "School & Exams",
  },
  {
    id: "freelance",
    title: "Freelancing & Entrepreneurship",
    text: "Earn with skills — portfolio, proposals and client work.",
    badge: "Independent Income",
    accentBg: "linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)",
    accentInk: "#0a1229",
    highlights: ["Client Acquisition & Pricing", "High-Converting Portfolio", "Real Freelance Project Delivery"],
    filterCategory: "All",
  },
];

const IT_CATEGORIES = [
  { slug: "python", title: "Python & Backend", short: "Core Python, automation scripts, APIs and scalable logic.", icon: "Code2", filter: "Development" },
  { slug: "data-analytics", title: "Data Analytics & BI", short: "Excel, SQL, Power BI dashboards and business storytelling.", icon: "BarChart3", filter: "AI & Data" },
  { slug: "full-stack", title: "Full Stack MERN", short: "React, Node.js, databases and production deployment.", icon: "Layers", filter: "Development" },
  { slug: "cloud-devops", title: "Cloud & AWS DevOps", short: "AWS architecture, CI/CD pipelines, Docker and Linux.", icon: "Cloud", filter: "Cloud" },
  { slug: "cybersecurity", title: "Cybersecurity", short: "Network security, ethical hacking and risk fundamentals.", icon: "ShieldCheck", filter: "Cloud" },
  { slug: "ui-ux", title: "UI/UX & Product Design", short: "Figma wireframes, design systems and interactive prototypes.", icon: "Sparkles", filter: "Development" },
  { slug: "tally-marketing", title: "Digital Marketing & Tally", short: "SEO, performance ads, Tally Prime and GST workflows.", icon: "Target", filter: "All" },
];

const COURSES = [
  {
    slug: "python-programming",
    title: "Python Programming Mastery",
    category: "Development",
    level: "Beginner to Pro",
    duration: "12 Weeks",
    mode: "Live + Recorded",
    summary: "Master Python syntax, OOP, automation, APIs and real-world problem solving from scratch.",
    skills: ["Python 3", "APIs", "Automation", "Mini Projects"],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics Pro",
    category: "AI & Data",
    level: "Job Ready",
    duration: "16 Weeks",
    mode: "Online / Offline",
    summary: "Clean, analyze and visualize business datasets using Excel, SQL, Python and Power BI.",
    skills: ["SQL", "Advanced Excel", "Pandas", "Case Studies"],
  },
  {
    slug: "power-bi",
    title: "Power BI & Business Intelligence",
    category: "AI & Data",
    level: "Practical Track",
    duration: "8 Weeks",
    mode: "Hybrid",
    summary: "Design executive DAX dashboards, data models and automated KPI reporting.",
    skills: ["Power BI", "DAX", "Data Modeling", "KPI Reports"],
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Web Development",
    category: "Development",
    level: "MNC Track",
    duration: "24 Weeks",
    mode: "Live + Mentor Review",
    summary: "Build modern React frontends, Node/Express APIs and deploy full-stack apps to the cloud.",
    skills: ["React", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    slug: "generative-ai",
    title: "Generative AI & Agentic Systems",
    category: "AI & Data",
    level: "Flagship AI",
    duration: "12 Weeks",
    mode: "Live + Labs",
    summary: "Create AI copilots, prompt workflows, RAG pipelines and automated business agents.",
    skills: ["Prompting", "AI Agents", "Workflows", "LLM Apps"],
  },
  {
    slug: "aws",
    title: "AWS Cloud & DevOps Foundations",
    category: "Cloud",
    level: "Cloud Track",
    duration: "12 Weeks",
    mode: "Online / Hybrid",
    summary: "Deploy, monitor and scale applications with AWS core services, Linux and CI/CD.",
    skills: ["AWS EC2/S3", "IAM", "Docker", "CI/CD"],
  },
];

const JOURNEY = [
  {
    step: "Learn",
    headline: "Build crystal-clear foundations",
    detail: "Structured lessons in English & Hindi with live faculty interaction and recorded revision anytime.",
  },
  {
    step: "Create",
    headline: "Turn concepts into real projects",
    detail: "Every module ends with a practical build — from dashboards and web apps to AI tools and test drills.",
  },
  {
    step: "Automate",
    headline: "Work smarter with modern AI",
    detail: "Integrate Generative AI and workflow automation into your coding, analytics or business tasks.",
  },
  {
    step: "Grow",
    headline: "Sharpen interviews & portfolio",
    detail: "Get mentor code reviews, resume polishing, mock interviews and guided doubt-clearing sessions.",
  },
  {
    step: "Succeed",
    headline: "Launch careers, ranks or clients",
    detail: "Step into tech roles via STech Careers, crack top exams or land high-value freelance projects.",
  },
];

const WHY = [
  { icon: "Users", title: "Expert mentors", text: "Learn from experienced trainers and subject specialists." },
  { icon: "MonitorPlay", title: "Live + recorded", text: "Online, offline and hybrid learning with class recordings." },
  { icon: "Workflow", title: "Project-based", text: "Real-world assignments and portfolio-grade projects." },
  { icon: "Target", title: "Career-focused", text: "Interview preparation, resume help and our job portal." },
  { icon: "Award", title: "Certification", text: "Course completion certificates on successful completion." },
  { icon: "Headphones", title: "Doubt support", text: "Dedicated doubt-clearing sessions and mentor guidance." },
];

const SERVICES = [
  { slug: "websites", title: "Custom Websites", icon: "Laptop" },
  { slug: "mobile-apps", title: "Mobile Apps", icon: "Rocket" },
  { slug: "ai-chatbots", title: "AI Chatbots", icon: "Cpu" },
  { slug: "automation", title: "Workflow Automation", icon: "Workflow" },
  { slug: "digital-marketing", title: "Digital Marketing", icon: "Target" },
  { slug: "ui-ux", title: "UI/UX Design", icon: "Layers" },
  { slug: "data-dashboards", title: "BI Dashboards", icon: "BarChart3" },
  { slug: "cloud-setup", title: "Cloud & DevOps", icon: "Cloud" },
];

/* ---------------- INLINE SVG ICON SYSTEM ---------------- */
function Icon({ name, size = 20, className = "" }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": "true",
  };

  switch (name) {
    case "ArrowRight":
      return (
        <svg {...props}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
    case "Sparkles":
      return (
        <svg {...props}>
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
      );
    case "Briefcase":
      return (
        <svg {...props}>
          <rect width="20" height="14" x="2" y="7" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case "Headphones":
      return (
        <svg {...props}>
          <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
        </svg>
      );
    case "CheckCircle2":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "Trophy":
      return (
        <svg {...props}>
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    case "Laptop":
      return (
        <svg {...props}>
          <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
        </svg>
      );
    case "GraduationCap":
      return (
        <svg {...props}>
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      );
    case "MonitorPlay":
      return (
        <svg {...props}>
          <rect width="20" height="14" x="2" y="3" rx="2" />
          <path d="M12 17v4" />
          <path d="M8 21h8" />
          <path d="m10 7 5 3-5 3z" />
        </svg>
      );
    case "Users":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "Workflow":
      return (
        <svg {...props}>
          <rect width="8" height="8" x="3" y="3" rx="2" />
          <path d="M7 11v4a2 2 0 0 0 2 2h4" />
          <rect width="8" height="8" x="13" y="13" rx="2" />
        </svg>
      );
    case "Target":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "Award":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "BadgeCheck":
      return (
        <svg {...props}>
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "Building2":
      return (
        <svg {...props}>
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      );
    case "Rocket":
      return (
        <svg {...props}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case "Code2":
      return (
        <svg {...props}>
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </svg>
      );
    case "BarChart3":
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="M18 17V9" />
          <path d="M13 17V5" />
          <path d="M8 17v-3" />
        </svg>
      );
    case "Layers":
      return (
        <svg {...props}>
          <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
          <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
          <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
        </svg>
      );
    case "Cloud":
      return (
        <svg {...props}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      );
    case "ShieldCheck":
      return (
        <svg {...props}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "Cpu":
      return (
        <svg {...props}>
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2" />
          <path d="M15 20v2" />
          <path d="M2 15h2" />
          <path d="M2 9h2" />
          <path d="M20 15h2" />
          <path d="M20 9h2" />
          <path d="M9 2v2" />
          <path d="M9 20v2" />
        </svg>
      );
    case "Search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case "Menu":
      return (
        <svg {...props}>
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      );
    case "X":
      return (
        <svg {...props}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case "Phone":
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "MessageCircle":
      return (
        <svg {...props}>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------------- REUSABLE UI COMPONENTS ---------------- */
function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div className={`section-heading ${align === "center" ? "center" : ""}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}

const PROGRAM_OPTIONS = [
  "Generative AI & Agentic Systems",
  "Python Programming Mastery",
  "Data Analytics Pro",
  "Power BI & Business Intelligence",
  "Full Stack Web Development",
  "AWS Cloud & DevOps Foundations",
  "Class 6–12 School Coaching",
  "JEE / NEET / CUET / Govt Exams",
  "Freelancing & Entrepreneurship",
  "STech Careers / Hiring Talent",
  "STech AI Business Services",
];

function EnquiryForm({ defaultTopic = "", source = "home", onSubmitted }) {
  const options = useMemo(() => {
    if (defaultTopic && !PROGRAM_OPTIONS.includes(defaultTopic)) {
      return [defaultTopic, ...PROGRAM_OPTIONS];
    }
    return PROGRAM_OPTIONS;
  }, [defaultTopic]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: defaultTopic || PROGRAM_OPTIONS[0],
    mode: "Hybrid",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
    if (onSubmitted) onSubmitted(form);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "1.75rem 0.5rem" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            margin: "0 auto",
            display: "grid",
            placeItems: "center",
            background: "#dcfce7",
            color: "#15803d",
          }}
        >
          <Icon name="CheckCircle2" size={28} />
        </div>
        <h3 style={{ marginTop: "1rem", fontSize: "1.35rem", fontWeight: 800 }}>
          Counselling Request Received!
        </h3>
        <p style={{ marginTop: "0.5rem", color: "var(--muted-foreground)", fontSize: "0.94rem" }}>
          Thank you, <strong>{form.name}</strong>. An STech AI academic counsellor will reach out on{" "}
          <strong>{form.phone}</strong> regarding <strong>{form.interest}</strong> ({form.mode} mode).
        </p>
        <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.65rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={whatsappLink(`Hi STech AI, I just submitted an enquiry for ${form.interest} (${form.mode}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <Icon name="MessageCircle" size={16} /> Continue on WhatsApp
          </a>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setSubmitted(false)}>
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div>
        <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Book your free counselling session</h3>
        <p style={{ marginTop: "0.25rem", fontSize: "0.86rem", color: "var(--muted-foreground)" }}>
          Get batch timings, syllabus breakdown and fee guidance ({source}).
        </p>
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor={`name-${source}`}>Full Name *</label>
          <input
            id={`name-${source}`}
            required
            className="field-input"
            placeholder="e.g. Aarav Sharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`phone-${source}`}>Phone / WhatsApp *</label>
          <input
            id={`phone-${source}`}
            required
            type="tel"
            className="field-input"
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor={`email-${source}`}>Email (Optional)</label>
          <input
            id={`email-${source}`}
            type="email"
            className="field-input"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`interest-${source}`}>Program / Goal</label>
          <select
            id={`interest-${source}`}
            className="field-select"
            value={form.interest}
            onChange={(e) => setForm({ ...form, interest: e.target.value })}
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="field-label">Preferred Learning Mode</span>
        <div className="mode-pills">
          {["Online", "Offline", "Hybrid"].map((mode) => (
            <button
              key={mode}
              type="button"
              className={`mode-pill ${form.mode === mode ? "active" : ""}`}
              onClick={() => setForm({ ...form, mode })}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor={`notes-${source}`}>Questions or Current Background</label>
        <textarea
          id={`notes-${source}`}
          rows={3}
          className="field-textarea"
          placeholder="Tell us your class, college year, or career goal..."
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
      </div>

      <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
        Get Free Career Guidance <Icon name="ArrowRight" size={18} />
      </button>
    </form>
  );
}

/* ---------------- MAIN APPLICATION ---------------- */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroTab, setHeroTab] = useState("ai");
  const [activeCategory, setActiveCategory] = useState("All");
  const [courseSearch, setCourseSearch] = useState("");
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [enquiryModal, setEnquiryModal] = useState({ open: false, topic: "", source: "modal" });
  const [selectedDivision, setSelectedDivision] = useState(null);

  const openEnquiry = (topic = "", source = "hero") => {
    setEnquiryModal({ open: true, topic, source });
  };

  const activeHeroData = HERO_TABS.find((t) => t.id === heroTab) || HERO_TABS[0];

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesCat = activeCategory === "All" || course.category === activeCategory;
      const q = courseSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, courseSearch]);

  const jumpToCategory = (category) => {
    setActiveCategory(category);
    const el = document.getElementById("courses");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="stech-app">
      {/* STICKY GLASS NAVBAR */}
      <header className="site-header">
        <div className="container-x nav-inner">
          <a href="#top" className="brand-link">
            <span className="brand-mark">ST</span>
            <span className="brand-text">
              <span className="brand-name">{SITE.name}</span>
              <span className="brand-tagline">{SITE.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#divisions" className="nav-link">Divisions</a>
            <a href="#it-tracks" className="nav-link">IT &amp; AI</a>
            <a href="#courses" className="nav-link">Courses</a>
            <a href="#why-us" className="nav-link">Why STech AI</a>
            <a href="#careers" className="nav-link">Careers</a>
            <a href="#counselling" className="nav-link">Counselling</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-gold btn-sm nav-cta-desktop"
              onClick={() => openEnquiry("", "navbar")}
            >
              <Icon name="Headphones" size={16} /> Talk to Counsellor
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            {[
              { label: "Divisions", href: "#divisions" },
              { label: "IT & AI Tracks", href: "#it-tracks" },
              { label: "Popular Courses", href: "#courses" },
              { label: "Why STech AI", href: "#why-us" },
              { label: "Careers & Services", href: "#careers" },
              { label: "Free Counselling", href: "#counselling" },
            ].map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-gold btn-sm"
              style={{ marginTop: "0.35rem", width: "100%" }}
              onClick={() => {
                setMobileMenuOpen(false);
                openEnquiry("", "mobile-menu");
              }}
            >
              <Icon name="Headphones" size={16} /> Talk to Counsellor
            </button>
          </div>
        )}
      </header>

      {/* SKILLS MARQUEE STRIP IMMEDIATELY AFTER NAVBAR */}
      <div className="top-marquee-strip" aria-label="Popular tracks and subjects">
        <div className="container-x top-marquee-inner">
          <span className="strip-label">
            <Icon name="Sparkles" size={12} /> Trending Tracks
          </span>
          <div className="marquee-viewport">
            <div className="marquee-track">
              {[...MARQUEE, ...MARQUEE].map((item, idx) => (
                <span key={idx} className="marquee-item">
                  {item} <span className="marquee-dot">◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="hero-section bg-hero">
        <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.6 }} aria-hidden="true" />
        <div className="hero-orb-1" aria-hidden="true" />
        <div className="hero-orb-2" aria-hidden="true" />

        <div className="container-x hero-grid">
          <div>
            <span className="eyebrow-pill">
              <Icon name="Sparkles" size={14} /> {SITE.tagline}
            </span>
            <h1 className="hero-title">
              Build Your Future with{" "}
              <span className="text-gradient-gold">Education, Technology</span> &amp; Artificial Intelligence
            </h1>
            <p className="hero-subtitle">
              From School Education to Professional IT Skills, AI Training and Career Opportunities – Everything You
              Need to Succeed Under One Platform.
            </p>

            <div className="hero-cta-row">
              <a href="#courses" className="btn btn-gold btn-lg">
                Explore Courses <Icon name="ArrowRight" size={18} />
              </a>
              <a href="#careers" className="btn btn-hero btn-lg">
                <Icon name="Briefcase" size={18} /> Explore Job Opportunities
              </a>
              <button type="button" className="btn btn-hero btn-lg" onClick={() => openEnquiry("", "hero")}>
                <Icon name="Headphones" size={18} /> Talk to Our Counsellor
              </button>
            </div>

            <div className="hero-trust-row">
              {["Online · Offline · Hybrid", "Class 6 to Career", "English & Hindi support"].map((t) => (
                <span key={t} className="hero-trust-item">
                  <span style={{ color: "var(--gold-light)", display: "inline-flex" }}>
                    <Icon name="CheckCircle2" size={16} />
                  </span>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Unique Interactive Learning Showcase */}
          <div className="hero-showcase-wrap">
            <div className="hero-showcase-glow" aria-hidden="true" />

            <div className="floating-badge top-right">
              <span className="floating-icon bg-gradient-primary">
                <Icon name="Laptop" size={20} />
              </span>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted-foreground)" }}>MNC-ready skills</div>
                <div style={{ fontSize: "0.86rem", fontWeight: 800 }}>IT &amp; AI Careers</div>
              </div>
            </div>

            <div className="hero-showcase-card">
              <div className="showcase-header">
                <div className="showcase-pill-group" role="tablist" aria-label="Learning pathways">
                  {HERO_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={heroTab === tab.id}
                      className={`showcase-tab ${heroTab === tab.id ? "active" : ""}`}
                      onClick={() => setHeroTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="showcase-stage">
                <div className="showcase-top-row">
                  <div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--gold-light)",
                      }}
                    >
                      <Icon name="Sparkles" size={12} /> {activeHeroData.badge}
                    </span>
                    <h2 style={{ marginTop: "0.4rem", fontSize: "1.22rem", fontWeight: 800, color: "#ffffff" }}>
                      {activeHeroData.title}
                    </h2>
                    <p style={{ marginTop: "0.35rem", fontSize: "0.84rem", color: "rgba(248,250,252,0.74)" }}>
                      {activeHeroData.subtitle}
                    </p>
                  </div>
                  <div className="showcase-orbit" aria-hidden="true">
                    <Icon name={heroTab === "school" ? "GraduationCap" : heroTab === "careers" ? "Briefcase" : "Cpu"} size={24} />
                  </div>
                </div>

                <div className="showcase-modules">
                  {activeHeroData.modules.map((m) => (
                    <div key={m.name} className="showcase-module-item">
                      <span style={{ fontWeight: 600 }}>{m.name}</span>
                      <span className="showcase-module-tag">{m.tag}</span>
                    </div>
                  ))}
                </div>

                <div className="showcase-footer-strip">
                  <span>Live + Recorded · English &amp; Hindi</span>
                  <button
                    type="button"
                    onClick={() => openEnquiry(activeHeroData.title, "hero-showcase")}
                    style={{
                      background: "transparent",
                      border: "none",
                      padding: 0,
                      color: "var(--gold-light)",
                      fontWeight: 700,
                      fontSize: "0.78rem",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem",
                    }}
                  >
                    Get Roadmap <Icon name="ArrowRight" size={13} />
                  </button>
                </div>
              </div>
            </div>

            <div className="floating-badge bottom-left">
              <span className="floating-icon bg-gradient-gold">
                <Icon name="Trophy" size={20} />
              </span>
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted-foreground)" }}>Exam prep</div>
                <div style={{ fontSize: "0.86rem", fontWeight: 800 }}>JEE · NEET · CUET</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="container-x stats-section">
        <div className="stats-grid">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card card-hover">
              <span className="stat-icon">
                <Icon name={s.icon} size={22} />
              </span>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DIVISIONS BENTO */}
      <section id="divisions" className="bg-gradient-sky section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow="One platform, every stage"
            title="Everything you need to learn, grow and lead"
            description="Choose your path — school, competitive exams, IT careers, artificial intelligence or freelancing."
          />

          <div className="divisions-grid">
            {DIVISIONS.map((d, i) => (
              <button
                key={d.id}
                type="button"
                className={`division-card card-hover ${i === 0 ? "featured" : ""}`}
                onClick={() => setSelectedDivision(d)}
              >
                <div className="division-visual" style={{ background: d.accentBg, color: d.accentInk }}>
                  <span
                    style={{
                      alignSelf: "flex-start",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      padding: "0.28rem 0.7rem",
                      borderRadius: 999,
                      background: i === 0 ? "rgba(255,255,255,0.14)" : "rgba(10,18,41,0.08)",
                    }}
                  >
                    {d.badge}
                  </span>
                  <div style={{ display: "grid", gap: "0.35rem", marginTop: "1rem" }}>
                    {d.highlights.map((h) => (
                      <div
                        key={h}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.45rem",
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          opacity: 0.92,
                        }}
                      >
                        <Icon name="CheckCircle2" size={14} /> {h}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="division-body">
                  <div>
                    <div className="division-title-row">
                      <span>{d.title}</span>
                      <span style={{ color: "var(--primary)", display: "inline-flex" }}>
                        <Icon name="ArrowRight" size={18} />
                      </span>
                    </div>
                    <p className="division-text">{d.text}</p>
                  </div>
                  <span className="division-cta">
                    View curriculum highlights <Icon name="ArrowRight" size={14} />
                  </span>
                </div>
              </button>
            ))}

            {/* STech Careers Portal Card */}
            <a href="#careers" className="portal-card bg-hero card-hover">
              <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} aria-hidden="true" />
              <div style={{ position: "relative" }}>
                <span
                  className="bg-gradient-gold"
                  style={{ width: 48, height: 48, borderRadius: 14, display: "grid", placeItems: "center" }}
                >
                  <Icon name="Briefcase" size={22} />
                </span>
                <h3 style={{ marginTop: "1.25rem", fontSize: "1.25rem", fontWeight: 800 }}>
                  STech Careers Job Portal
                </h3>
                <p style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "rgba(248,250,252,0.78)" }}>
                  Find jobs and internships, or hire skilled talent.
                </p>
              </div>
              <span
                style={{
                  position: "relative",
                  marginTop: "1.5rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  color: "var(--gold-light)",
                }}
              >
                Explore jobs <Icon name="ArrowRight" size={16} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* IT CATEGORIES */}
      <section id="it-tracks" className="container-x section-pad">
        <div className="section-split-header">
          <SectionHeading
            align="left"
            eyebrow="Professional IT & MNC careers"
            title="Industry-ready IT training"
            description="Structured tracks for students, freshers, working professionals and career changers."
          />
          <button type="button" className="btn btn-outline" onClick={() => jumpToCategory("All")}>
            All IT categories <Icon name="ArrowRight" size={16} />
          </button>
        </div>

        <div className="it-grid">
          {IT_CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="it-card card-hover"
              onClick={() => jumpToCategory(c.filter)}
            >
              <span className="it-icon-box">
                <Icon name={c.icon} size={20} />
              </span>
              <h3 style={{ fontSize: "1.02rem", fontWeight: 800 }}>{c.title}</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--muted-foreground)" }}>{c.short}</p>
            </button>
          ))}

          <button
            type="button"
            className="it-card bg-gradient-gold it-card-gold card-hover"
            onClick={() => jumpToCategory("AI & Data")}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "var(--navy)",
                color: "var(--gold-light)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Icon name="Cpu" size={20} />
            </span>
            <h3 style={{ fontSize: "1.02rem", fontWeight: 800, color: "var(--gold-foreground)" }}>
              AI &amp; Emerging Tech
            </h3>
            <p style={{ fontSize: "0.88rem", color: "rgba(11,19,43,0.82)" }}>
              Generative AI, Agentic AI, Prompt Engineering and more.
            </p>
          </button>
        </div>
      </section>

      {/* POPULAR COURSES WITH FILTER & SEARCH */}
      <section id="courses" className="bg-muted-section section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow="Most popular"
            title="Courses learners love"
            description="Hands-on programs with projects, assignments and career guidance."
          />

          <div className="course-toolbar">
            <div className="filter-pills" role="group" aria-label="Filter courses by track">
              {["All", "AI & Data", "Development", "Cloud"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="search-box">
              <span className="search-icon">
                <Icon name="Search" size={16} />
              </span>
              <input
                type="search"
                className="search-input"
                placeholder="Search Python, Power BI, AI..."
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                aria-label="Search courses"
              />
            </div>
          </div>

          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <article key={course.slug} className="course-card card-hover">
                <div>
                  <div className="course-meta-row">
                    <span className="course-badge">{course.level}</span>
                    <span className="course-duration">{course.duration} · {course.mode}</span>
                  </div>
                  <h3 style={{ marginTop: "0.95rem", fontSize: "1.15rem", fontWeight: 800 }}>
                    {course.title}
                  </h3>
                  <p style={{ marginTop: "0.45rem", fontSize: "0.88rem", color: "var(--muted-foreground)" }}>
                    {course.summary}
                  </p>
                  <div className="course-tags" style={{ marginTop: "1rem" }}>
                    {course.skills.map((skill) => (
                      <span key={skill} className="course-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="course-footer">
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--muted-foreground)" }}>
                    Certificate Included
                  </span>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => openEnquiry(course.title, "course-card")}
                  >
                    Enquire <Icon name="ArrowRight" size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--muted-foreground)" }}>
              <p>No courses matched "{courseSearch}". Try clearing your search or switching tracks.</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ marginTop: "0.85rem" }}
                onClick={() => {
                  setActiveCategory("All");
                  setCourseSearch("");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHY STECH AI & INTERACTIVE JOURNEY */}
      <section id="why-us" className="container-x section-pad">
        <div className="why-grid">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why STech AI"
              title="A premium learning experience, built for outcomes"
              description="We combine strong teaching, modern technology and career support so every learner can move forward with confidence."
            />

            <div className="journey-pills" role="tablist" aria-label="Learning journey steps">
              {JOURNEY.map((item, i) => (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={journeyIndex === i}
                  className={`journey-pill ${journeyIndex === i ? "active" : ""}`}
                  onClick={() => setJourneyIndex(i)}
                >
                  <span className="journey-num">{i + 1}</span>
                  {item.step}
                </button>
              ))}
            </div>

            <div className="journey-spotlight">
              <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--primary)" }}>
                Stage {journeyIndex + 1} · {JOURNEY[journeyIndex].step}
              </div>
              <h3 style={{ marginTop: "0.25rem", fontSize: "1.08rem", fontWeight: 800 }}>
                {JOURNEY[journeyIndex].headline}
              </h3>
              <p style={{ marginTop: "0.3rem", fontSize: "0.9rem", color: "var(--muted-foreground)" }}>
                {JOURNEY[journeyIndex].detail}
              </p>
            </div>
          </div>

          <div className="why-cards-grid">
            {WHY.map((item) => (
              <div key={item.title} className="why-card card-hover">
                <span style={{ color: "var(--primary)", display: "inline-flex" }}>
                  <Icon name={item.icon} size={26} />
                </span>
                <h3 style={{ marginTop: "0.75rem", fontSize: "1.02rem", fontWeight: 800 }}>{item.title}</h3>
                <p style={{ marginTop: "0.3rem", fontSize: "0.88rem", color: "var(--muted-foreground)" }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS + SERVICES */}
      <section id="careers" className="container-x ecosystem-grid">
        <div className="ecosystem-dark bg-hero">
          <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.5 }} aria-hidden="true" />
          <div style={{ position: "relative" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.74rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                color: "var(--gold-light)",
              }}
            >
              <Icon name="Briefcase" size={15} /> STech Careers
            </span>
            <h2 style={{ marginTop: "0.9rem", fontSize: "1.85rem", fontWeight: 800 }}>
              Your next job starts here
            </h2>
            <p style={{ marginTop: "0.7rem", color: "rgba(248,250,252,0.8)", fontSize: "0.96rem" }}>
              Create your profile, upload your resume, search by skills, location and experience, and track every
              application.
            </p>
            <ul className="check-grid">
              {["Developer & data roles", "Internships", "Freelance projects", "Verified employer posts"].map((t) => (
                <li key={t} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem" }}>
                  <span style={{ color: "var(--gold-light)", display: "inline-flex" }}>
                    <Icon name="BadgeCheck" size={16} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "1.85rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => openEnquiry("STech Careers / Hiring Talent", "jobs-portal")}
              >
                Search jobs
              </button>
              <button
                type="button"
                className="btn btn-hero"
                onClick={() => openEnquiry("STech Careers / Hiring Talent", "employers")}
              >
                <Icon name="Building2" size={16} /> Hire talent
              </button>
            </div>
          </div>
        </div>

        <div className="ecosystem-light">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.74rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "var(--primary)",
            }}
          >
            <Icon name="Rocket" size={15} /> STech AI Services
          </span>
          <h2 style={{ marginTop: "0.9rem", fontSize: "1.85rem", fontWeight: 800 }}>
            Technology solutions for businesses
          </h2>
          <p style={{ marginTop: "0.7rem", color: "var(--muted-foreground)", fontSize: "0.96rem" }}>
            Websites, apps, AI chatbots, automation and digital marketing — built by our technology team.
          </p>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <button
                key={s.slug}
                type="button"
                className="service-chip"
                onClick={() => openEnquiry(`STech AI Services (${s.title})`, "service-chip")}
              >
                <span style={{ color: "var(--primary)", display: "inline-flex", flexShrink: 0 }}>
                  <Icon name={s.icon} size={16} />
                </span>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {s.title}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ marginTop: "1.25rem" }}
            onClick={() => openEnquiry("STech AI Business Services", "all-services")}
          >
            Request a project quote <Icon name="ArrowRight" size={15} />
          </button>
        </div>
      </section>

      {/* FREE COUNSELLING + ENQUIRY FORM */}
      <section id="counselling" className="bg-gradient-sky section-pad">
        <div className="container-x enquiry-grid">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Free counselling"
              title="Get expert guidance for your career"
              description="Share your details and an STech AI counsellor will help you choose the right course, batch and learning mode."
            />
            <ul style={{ marginTop: "1.75rem", listStyle: "none", padding: 0, display: "grid", gap: "0.75rem" }}>
              {[
                "Personalised course recommendation",
                "Batch timings and learning modes",
                "Fee details and admission process",
                "Career path guidance",
              ].map((t) => (
                <li key={t} style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.94rem", fontWeight: 600 }}>
                  <span style={{ color: "var(--primary)", display: "inline-flex" }}>
                    <Icon name="GraduationCap" size={18} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <Icon name="MessageCircle" size={17} /> WhatsApp us
              </a>
              <a href={SITE.phoneTel} className="btn btn-outline">
                <Icon name="Phone" size={17} /> Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="enquiry-card">
            <EnquiryForm source="home" />
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="container-x">
        <div className="cta-band bg-hero">
          <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.45 }} aria-hidden="true" />
          <div className="cta-band-inner">
            <div style={{ maxWidth: 620 }}>
              <span className="eyebrow-pill">Ready to start?</span>
              <h2 style={{ marginTop: "0.85rem", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800 }}>
                Learn today with mentors, projects and AI-ready skills
              </h2>
              <p style={{ marginTop: "0.5rem", color: "rgba(248,250,252,0.78)", fontSize: "0.96rem" }}>
                Join online, offline or hybrid batches tailored for school students, graduates and working professionals.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <button type="button" className="btn btn-gold btn-lg" onClick={() => openEnquiry("", "cta-band")}>
                Book Free Demo <Icon name="ArrowRight" size={18} />
              </button>
              <a href="#courses" className="btn btn-hero btn-lg">
                View All Courses
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container-x">
          <div className="footer-grid">
            <div>
              <div className="brand-link">
                <span className="brand-mark">ST</span>
                <span className="brand-text">
                  <span className="brand-name">{SITE.name}</span>
                  <span className="brand-tagline">{SITE.tagline}</span>
                </span>
              </div>
              <p style={{ marginTop: "0.9rem", maxWidth: 340, fontSize: "0.88rem" }}>
                Education, Technology &amp; Artificial Intelligence — Class 6–12 coaching, JEE/NEET/CUET prep, IT job
                training and STech Careers.
              </p>
            </div>

            <div>
              <h3 style={{ color: "#ffffff", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                Programs
              </h3>
              <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.86rem" }}>
                <a href="#divisions">School &amp; Competitive Exams</a>
                <a href="#it-tracks">AI &amp; Emerging Tech</a>
                <a href="#courses">IT &amp; Software Courses</a>
                <a href="#careers">STech Careers Job Portal</a>
              </div>
            </div>

            <div>
              <h3 style={{ color: "#ffffff", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                Connect
              </h3>
              <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.86rem" }}>
                <a href={SITE.phoneTel}>{SITE.phoneDisplay}</a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp Counselling
                </a>
                <a href="#counselling">Book Free Session</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
            <span>Online · Offline · Hybrid Learning</span>
          </div>
        </div>
      </footer>

      {/* DIVISION QUICK-VIEW MODAL */}
      {selectedDivision && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedDivision.title}
          onClick={() => setSelectedDivision(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedDivision(null)}
            >
              <Icon name="X" size={18} />
            </button>
            <span className="section-eyebrow">{selectedDivision.badge}</span>
            <h3 style={{ marginTop: "0.85rem", fontSize: "1.45rem", fontWeight: 800 }}>
              {selectedDivision.title}
            </h3>
            <p style={{ marginTop: "0.45rem", color: "var(--muted-foreground)", fontSize: "0.94rem" }}>
              {selectedDivision.text}
            </p>
            <ul style={{ marginTop: "1.1rem", padding: 0, listStyle: "none", display: "grid", gap: "0.6rem" }}>
              {selectedDivision.highlights.map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontWeight: 600, fontSize: "0.92rem" }}>
                  <span style={{ color: "var(--primary)", display: "inline-flex" }}>
                    <Icon name="CheckCircle2" size={17} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const topic = selectedDivision.title;
                  setSelectedDivision(null);
                  openEnquiry(topic, "division-modal");
                }}
              >
                Enquire About This Track <Icon name="ArrowRight" size={16} />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  const cat = selectedDivision.filterCategory;
                  setSelectedDivision(null);
                  jumpToCategory(cat);
                }}
              >
                Browse Related Courses
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COUNSELLOR ENQUIRY MODAL */}
      {enquiryModal.open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Talk to Our Counsellor"
          onClick={() => setEnquiryModal({ open: false, topic: "", source: "modal" })}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setEnquiryModal({ open: false, topic: "", source: "modal" })}
            >
              <Icon name="X" size={18} />
            </button>
            <EnquiryForm
              defaultTopic={enquiryModal.topic}
              source={enquiryModal.source}
            />
          </div>
        </div>
      )}
    </div>
  );
}