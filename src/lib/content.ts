// Single source for copy that appears on the page *and* in the chatbot prompt.
// ==phrase== marks a key phrase that gets the marker highlight on the page.

/** Copy without the highlight markers, for the chatbot prompt. */
export const plain = (text: string) => text.replace(/==/g, "");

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
    "AveFold is looking for a software engineer to build web experiences, prototypes and integrations for its clients. That’s ==already my everyday work==, and I want to do it with a small team that moves fast.",
  reasons: [
    {
      duty: "Build and maintain web experiences and prototypes",
      title: "I ship web experiences end to end",
      body: "From a 50-page Arabic-first site to an enterprise safety platform, I design in Figma and build in Next.js and React. ==15 projects delivered==, most of them live today.",
    },
    {
      duty: "Implement and troubleshoot integrations",
      title: "Integrations are where I’m comfortable",
      body: "Stripe payments, Google OAuth, JWT auth, REST APIs and AI. ==The assistant on this page runs on Gemini==, and Quvo marks writing and speaking with AI feedback.",
    },
    {
      duty: "Test and iterate on pilot features",
      title: "I test early and iterate with real people",
      body: "I get to a solid first version fast, then improve it in short feedback loops. Quvo went from my own problem to a product with ==paying subscribers== that way.",
    },
    {
      duty: "Work with the team and clients",
      title: "I don’t need a manual to start",
      body: "On Neptune there was no project manager, so I ran the client meetings, wrote the requirements and designed the system from scratch. ==If I’m given a role, I own it.==",
    },
  ],
};

export const stats = [
  { value: 15, suffix: "", label: "Projects delivered, from SaaS to e‑commerce" },
  { value: 2, suffix: "nd", label: "Of 32 final-year projects at COMSATS" },
  { value: 5, suffix: "", label: "Products designed for BangoPure, UK" },
  { value: 3, suffix: "", label: "Regions served: Europe, the US and the Gulf" },
];

export const experience = [
  { role: "UI/UX Designer", company: "CodeSwift", type: "On-site · Rawalpindi", period: "Feb — Dec 2026" },
  { role: "Product Designer", company: "BangoPure", type: "Remote · England, UK", period: "Mar — Sep 2026" },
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
    "Writing and Speaking are marked by AI, with ==feedback in minutes==. Today real students and paying subscribers use it, and I’m proud it solves a real problem.",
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
    slug: "peak",
    name: "Peak Construction",
    summary: "The first website for a mountain roofing company, shaped around how the business really runs so homeowners in snowy towns can find them.",
    role: "UI/UX design",
    year: "2026",
    url: "https://www.peakconstruction.net",
    domain: "peakconstruction.net",
    tint: "#dde5ea",
  },
  {
    slug: "elmolino",
    name: "El Molino Drywall",
    summary: "Branding and a 30-page website for a drywall company with no online presence, planned with an SEO specialist so new clients find them.",
    role: "Web design, branding",
    year: "2026",
    url: "https://www.elmolinodrywall.com",
    domain: "elmolinodrywall.com",
    tint: "#f1e6c4",
  },
];
