// Single source for copy that appears on the page *and* in the chatbot prompt.

export const site = {
  name: "Ahmed Alsakkaf",
  role: "Software engineer & product designer",
  email: "ahmedalsaqqaf0@gmail.com",
  portfolio: "https://www.ahmedalsakkaf.com",
  cv: "https://www.ahmedalsakkaf.com/CV/AhmedAlsakkafCV.pdf",
  timeZone: "Asia/Karachi",
  city: "Islamabad",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-alsakkaf/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/AhmedAlsakkaf", icon: "github" },
  { label: "Behance", href: "https://www.behance.net/ahmedabdulka8", icon: "behance" },
  { label: "Instagram", href: "https://www.instagram.com/sakkasfk/", icon: "instagram" },
] as const;

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "why", label: "Why AveFold" },
  { id: "about", label: "About" },
  { id: "ask", label: "Ask me" },
] as const;

export const heroSteps = [
  "I understand requirements",
  "I design prototypes",
  "I develop the code",
  "I deploy and maintain",
];

export const whyAveFold = {
  lead:
    "I’m a full software engineer who wants to grow and learn with a small team. I learn fast, I care about quality, and my mix of UI/UX design, full-stack development and a software engineering degree makes me the right person for this role.",
  ownership:
    "I’ve worked with two companies, one of them fully remote, and my performance spoke for itself. I understand my tasks and duties without needing instructions. If I’m assigned a role, it means I own it.",
  highlight:
    "One highlighted project is Neptune, an EHSS platform I designed for CodeSwift as the company’s own product.",
  story: [
    { text: "My role there was UI/UX designer. ", strong: false },
    { text: "But the team was small, with no project manager, which meant no proper requirements. ", strong: true },
    { text: "My software engineering background let me design the system from scratch: I ran meetings with the client and did my own research to shape the product. ", strong: false },
    { text: "A designer who didn’t understand software and its deliverables couldn’t have done that.", strong: true },
  ],
};

export const stats = [
  { value: 15, suffix: "", label: "Projects delivered, from SaaS to e‑commerce" },
  { value: 2, suffix: "nd", label: "Of 32 final-year projects at COMSATS" },
  { value: 5, suffix: "", label: "Products designed for BangoPure, UK" },
  { value: 3, suffix: "", label: "Regions served: Europe, the US and the Gulf" },
];

export const experience = [
  { role: "UI/UX Designer", company: "CodeSwift", type: "On-site · Rawalpindi", period: "2026 — Now" },
  { role: "Product Designer", company: "BangoPure", type: "Remote · England, UK", period: "2026 — Now" },
  { role: "Full Stack Developer", company: "Fiverr", type: "Freelance · Remote", period: "2025 — 2026" },
  { role: "UI Designer", company: "InternnCraft", type: "Internship · Remote", period: "2024" },
  { role: "UI/UX & Frontend Developer", company: "Internee.pk", type: "Internship · Remote", period: "2024" },
];

export const education = {
  degree: "B.S. Software Engineering",
  school: "COMSATS University Islamabad",
  period: "2022 — 2026",
};

export const toolkit = [
  { area: "Design", items: "Figma, Figma Make, design systems, prototyping, user research, RTL & bilingual UI" },
  { area: "Engineering", items: "Next.js, React, Tailwind, Node, Express, MongoDB, REST APIs, Stripe, OAuth" },
  { area: "Process", items: "Requirements, system analysis, client meetings, agile delivery, handoff" },
];

export const quvoStory = {
  lead: "I co-founded Quvo, an online test platform for students preparing for TOEFL and IELTS.",
  body: [
    "It started with my own problem. Preparing for the TOEFL, I couldn’t find proper material, and what existed was expensive. So a friend and I built the platform ourselves, agile and scalable, from A to Z.",
    "Writing and Speaking are marked by AI, with feedback in minutes. Today real students and paying subscribers use it, and I’m proud it solves a real problem.",
  ],
  quote: "I aim to build software that makes people’s lives easier.",
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  year: string;
  url: string;
  domain: string;
  tint: string;
};

export const projects: Project[] = [
  {
    slug: "neptune",
    name: "Neptune",
    summary: "An enterprise EHSS platform that keeps people safe. Designed end to end across twelve modules, from incidents to audits.",
    role: "Product design",
    year: "2026",
    url: "https://www.neptunehs.com",
    domain: "neptunehs.com",
    tint: "#cfe9ee",
  },
  {
    slug: "quvo",
    name: "Quvo",
    summary: "My own TOEFL and IELTS prep platform. Full timed tests with AI feedback on Writing and Speaking in minutes.",
    role: "Co-founder · Brand, product, frontend",
    year: "2026",
    url: "https://quvoprep.com",
    domain: "quvoprep.com",
    tint: "#dbe1ff",
  },
  {
    slug: "jumanah",
    name: "Jumanah",
    summary: "Brand identity and a 50-page, Arabic-first website for a psychotherapist, designed right to left from the first sketch.",
    role: "Brand, UI/UX, frontend",
    year: "2026",
    url: "https://www.jumanah.space",
    domain: "jumanah.space",
    tint: "#d6efdf",
  },
  {
    slug: "codeswift",
    name: "CodeSwift",
    summary: "A full redesign for a software startup, shaped with the CEO in Figma in real time, then built in Next.js.",
    role: "UI/UX, frontend",
    year: "2026",
    url: "https://codeswift.org",
    domain: "codeswift.org",
    tint: "#e4dcfb",
  },
  {
    slug: "chenab",
    name: "Chenab Valley Rice",
    summary: "Full-stack e-commerce for a heritage rice brand: storefront, accounts, orders and one admin for everything.",
    role: "UI/UX, full-stack",
    year: "2026",
    url: "https://chenabchaawal.com",
    domain: "chenabchaawal.com",
    tint: "#ece2cc",
  },
];

export const chatSuggestions = [
  "What has Ahmed built?",
  "Can he design and code?",
  "Tell me about Neptune",
  "Why is he a fit for AveFold?",
];
