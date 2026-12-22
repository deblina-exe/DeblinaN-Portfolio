/**
 * Central content store for the portfolio.
 * Every editable value (companies, links, copy) lives here so future
 * updates never require touching component logic.
 */

export const PROFILE = {
    name: "Deblina Nandy",
    short: "Deblina",
    title: "Software Development Engineer II",
    profession: "Full Stack Developer",
    experience: "3+ Years",
    tagline: "I engineer experiences, not just code.",
};

export const NAV_ITEMS = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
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
    { label: "Role", value: PROFILE.title },
    { label: "Profession", value: PROFILE.profession },
    { label: "Experience", value: PROFILE.experience },
    { label: "Focus", value: "Scalable, elegant systems" },
];

interface Skill {
    name: string;
    /** Key into the icon map in Skills.tsx. */
    icon: string;
    /** Proficiency from 0 to 1, drawn as a level bar. */
    level: number;
}

interface SkillCategory {
    name: string;
    skills: Skill[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        name: "Frontend",
        skills: [
            { name: "React", icon: "react", level: 0.95 },
            { name: "TypeScript", icon: "typescript", level: 0.9 },
            { name: "Next.js", icon: "nextjs", level: 0.85 },
            { name: "UI / UX", icon: "uiux", level: 0.8 },
        ],
    },
    {
        name: "Backend",
        skills: [
            { name: "Node.js", icon: "nodejs", level: 0.88 },
            { name: "Python", icon: "python", level: 0.8 },
            { name: "GraphQL", icon: "graphql", level: 0.75 },
            { name: "PostgreSQL", icon: "postgresql", level: 0.82 },
        ],
    },
    {
        name: "Platform",
        skills: [
            { name: "AWS", icon: "aws", level: 0.78 },
            { name: "Docker", icon: "docker", level: 0.76 },
            { name: "CI / CD", icon: "cicd", level: 0.72 },
            { name: "System Design", icon: "systemdesign", level: 0.84 },
        ],
    },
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
            "Developing and maintaining a packaging-line software platform used in medicine manufacturing, building multiple modules end to end.",
            "Building the frontend in React and backend services in Python with GraphQL APIs.",
            "Reviewing pull requests to maintain code quality and consistency across the team.",
            "Representing the team as a key speaker at manufacturing sites, presenting and demonstrating the application to stakeholders on location.",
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

interface Certification {
    title: string;
    issuer: string;
    type: "Certification" | "Course";
    /** Omit when the completion year isn't on hand; the type still shows. */
    year?: number;
}

export const CERTIFICATIONS: Certification[] = [
    {
        title: "AI, Data Science & Machine Learning using Python",
        issuer: "Ardent Computech Pvt. Ltd.",
        type: "Certification",
    },
    {
        title: "Application Security – Vulnerability Assessment",
        issuer: "NASSCOM FutureSkills · MeitY",
        type: "Certification",
    },
    {
        title: "'O' Level (IT)",
        issuer: "National Institute of Electronics & Information Technology",
        type: "Certification",
    },
    {
        title: "SDLC Overview (Software Development Life Cycle)",
        issuer: "Professional Enhancement",
        type: "Course",
    },
    {
        title: "Cyber Security Awareness Training",
        issuer: "Professional Enhancement",
        type: "Course",
        year: 2025,
    },
    {
        title: "Introduction to OpenAI & ChatGPT API for Developers",
        issuer: "Udemy",
        type: "Course",
    },
    {
        title: "Prompt Engineering for AI Bootcamp",
        issuer: "Udemy",
        type: "Course",
        year: 2024,
    },
    {
        title: "Using ChatGPT & Generative AI for Content Creation",
        issuer: "Udemy",
        type: "Course",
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
