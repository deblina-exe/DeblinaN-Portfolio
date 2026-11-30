/**
 * Central content store for the portfolio.
 * Every editable value (companies, links, copy) lives here so future
 * updates never require touching component logic.
 */

export const PROFILE = {
    name: "Deblina Nandy",
    short: "Deblina",
    age: 23,
    title: "Software Development Engineer II",
    profession: "Full Stack Developer",
    experience: "3+ Years",
    tagline: "I engineer experiences, not just code.",
};

export const NAV_ITEMS = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "personality", label: "Ethos" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Credentials" },
    { id: "achievements", label: "Wins" },
    { id: "contact", label: "Contact" },
];

export const HERO_LINES = ["Software.", "Logic.", "Elegance."];

export const ABOUT_FACTS = [
    { label: "Name", value: PROFILE.name },
    { label: "Age", value: String(PROFILE.age) },
    { label: "Role", value: PROFILE.title },
    { label: "Profession", value: PROFILE.profession },
    { label: "Experience", value: PROFILE.experience },
    { label: "Focus", value: "Scalable, elegant systems" },
];

export const PERSONALITY_QUOTES = [
    "I believe honesty and kindness can coexist.",
    "I value clarity more than unnecessary complexity.",
    "I speak when conversations are meaningful.",
    "I don't fit into the labels of introvert or extrovert.",
    "I choose authenticity over attention.",
    "I value respect more than admiration.",
    "I believe confidence doesn't need to be loud.",
    "I don't chase validation. I build value.",
    "I prefer meaningful conversations over crowded rooms.",
    "My work speaks before I do.",
];

export const SKILLS = [
    { name: "React", level: 0.95 },
    { name: "TypeScript", level: 0.9 },
    { name: "Node.js", level: 0.88 },
    { name: "Next.js", level: 0.85 },
    { name: "Python", level: 0.8 },
    { name: "AWS", level: 0.78 },
    { name: "GraphQL", level: 0.75 },
    { name: "PostgreSQL", level: 0.82 },
    { name: "Docker", level: 0.76 },
    { name: "System Design", level: 0.84 },
    { name: "UI / UX", level: 0.8 },
    { name: "CI / CD", level: 0.72 },
];

interface Job {
    role: string;
    company: string;
    period: string;
    /** Shown after the period; leave out when the period already ends in "Present". */
    duration?: string;
    points: string[];
}

export const EXPERIENCE: Job[] = [
    {
        role: "Software Development Engineer II",
        company: "Bayer",
        period: "2026 – Present",
        points: [
            "Architecting scalable full-stack systems end to end.",
            "Leading interface engineering with a focus on performance.",
            "Mentoring engineers and shaping technical direction.",
        ],
    },
    {
        role: "Asst. System Engineer",
        company: "Tata Consultancy Services",
        period: "2023 – 2025",
        duration: "2 Years",
        points: [
            "Contributed to the design, development, and enhancement of enterprise insurance applications across Health, Motor, Fire, and Marine lines of business.",
            "Implemented system enhancements including new field incorporations, premium calculation modules, policy issuance workflows, and commission structure revisions.",
            "Worked on customer and surveyor portals, improving UX with new functionality, fixing validation logic, and ensuring regulatory compliance.",
            "Developed error logging and exception handling frameworks for reliable monitoring and faster resolution of production issues.",
            "Enhanced security through request-response encryption, login validation improvements, and role-based access controls.",
            "Optimized performance in large-scale data uploads and complex policy processing workflows.",
            "Collaborated with cross-functional teams for seamless integration of policy documents, rate revisions, and digital renewal processes.",
        ],
    },
];

interface Project {
    title: string;
    description: string;
    stack: string[];
    /** Public repository link; the "Code" link is hidden when left out. */
    github?: string;
    demo: string;
}

export const PROJECTS: Project[] = [
    {
        title: "Incorvia Finance",
        description:
            "A premium full-stack finance platform crafted for scale, speed and seamless experience.",
        stack: ["React", "Node.js", "PostgreSQL", "Python Flask"],
        demo: "https://incorviafinance.com/",
    },
    {
        title: "Naiyo24 Pvt. Ltd.",
        description:
            "Full-stack product engineered for performance, clarity and refined motion.",
        stack: ["React", "Node.js", "PostgreSQL", "Python Flask"],
        demo: "https://naiyo24.com/",
    },
    {
        title: "V-Wings",
        description:
            "Scalable platform built end to end with a focus on speed and elegance.",
        stack: ["React", "Node.js", "PostgreSQL", "Python FastAPI"],
        demo: "https://vwings247.com/",
    },
];

export const EDUCATION = [
    {
        degree: "Master of Computer Applications",
        school: "Sastra University",
        period: "MCA · 2024 – 2026",
    },
    {
        degree: "Bachelor of Science — Computer Science",
        school: "University of Calcutta",
        period: "B.Sc · 2020 – 2023",
    },
];

export const CERTIFICATIONS = [
    {
        title: "AI, Data Science & Machine Learning using Python",
        issuer: "Ardent Computech Pvt. Ltd.",
        year: "Certification",
    },
    {
        title: "Application Security – Vulnerability Assessment",
        issuer: "NASSCOM FutureSkills · MeitY",
        year: "Certification",
    },
    {
        title: "'O' Level (IT)",
        issuer: "National Institute of Electronics & Information Technology",
        year: "Certification",
    },
    {
        title: "SDLC Overview (Software Development Life Cycle)",
        issuer: "Professional Enhancement",
        year: "Course",
    },
    {
        title: "Cyber Security Awareness Training",
        issuer: "Professional Enhancement",
        year: "2025",
    },
    {
        title: "Introduction to OpenAI & ChatGPT API for Developers",
        issuer: "Udemy",
        year: "Course",
    },
    {
        title: "Prompt Engineering for AI Bootcamp",
        issuer: "Udemy",
        year: "2024",
    },
    {
        title: "Using ChatGPT & Generative AI for Content Creation",
        issuer: "Udemy",
        year: "Course",
    },
];

export const ACHIEVEMENTS = [
    { title: "On the SPOT Award", detail: "Awarded at TCS · 2024 & 2025." },
    { title: "Special Initiative Award", detail: "Awarded at TCS · 2024." },
    { title: "Xcelerate Warrior Award", detail: "Awarded at TCS · 2024." },
];

export const EMAIL = "deblinanandy2003@gmail.com";

export const CONTACTS = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/deblina-nandy-26a623221", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/deblina-exe", icon: "github" },
    { label: "Instagram", href: "https://www.instagram.com/shadesofdeblina", icon: "instagram" },
    { label: "Email", href: `mailto:${EMAIL}`, icon: "mail" },
];

/** Path to the résumé PDF in /public (e.g. "/resume.pdf"). The download button is hidden while empty. */
export const RESUME_URL = "";
