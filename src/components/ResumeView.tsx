import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPrinter } from "react-icons/fi";
import {
    PROFILE, EXPERIENCE, PROJECTS, EDUCATION,
    SKILL_CATEGORIES, CERTIFICATIONS, ACHIEVEMENTS, CONTACTS, EMAIL,
} from "../constants/data";
import "./ResumeView.css";

/**
 * Printable résumé assembled live from the same content that drives the
 * portfolio. Opens as a light, paper-style overlay; "Print / Save as PDF"
 * uses the browser's native print dialog, which can save straight to PDF.
 */
export default function ResumeView({ onClose }: { onClose: () => void }) {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const main = document.querySelector("main");
        const navTrigger = document.querySelector(".nav-trigger");
        const navRail = document.querySelector(".nav-rail");
        const prevTitle = document.title;
        // Chrome's print dialog defaults the saved filename to the page title.
        document.title = `${PROFILE.name} — Résumé`;

        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.body.style.overflow = "hidden";
        main?.setAttribute("inert", "");
        navTrigger?.setAttribute("inert", "");
        navRail?.setAttribute("inert", "");
        window.addEventListener("keydown", onKey);
        closeRef.current?.focus();

        return () => {
            document.title = prevTitle;
            document.body.style.overflow = "";
            main?.removeAttribute("inert");
            navTrigger?.removeAttribute("inert");
            navRail?.removeAttribute("inert");
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose]);

    const linkedin = CONTACTS.find((c) => c.icon === "linkedin")?.href;
    const github = CONTACTS.find((c) => c.icon === "github")?.href;

    // Rendered into document.body (not inside <main class="app">, which has
    // its own stacking context) so the overlay sits above the cursor glow.
    return createPortal(
        <motion.div
            className="resume-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
        >
            <div className="resume-bar">
                <button ref={closeRef} className="resume-btn" onClick={onClose} aria-label="Close résumé">
                    <FiX /> Close
                </button>
                <button className="resume-btn resume-btn-primary" onClick={() => window.print()}>
                    <FiPrinter /> Print / Save as PDF
                </button>
            </div>

            <div className="resume-scroll">
                <article className="resume-paper">
                    <header className="r-header">
                        <h1>{PROFILE.name}</h1>
                        <p className="r-title">{PROFILE.title} · {PROFILE.profession}</p>
                        <p className="r-contact">
                            {EMAIL}
                            {linkedin && <> · <a href={linkedin}>LinkedIn</a></>}
                            {github && <> · <a href={github}>GitHub</a></>}
                        </p>
                    </header>

                    <section className="r-section">
                        <h2>Summary</h2>
                        <p>
                            {PROFILE.short} is a {PROFILE.title} with {PROFILE.experience} of
                            experience building scalable, full-stack systems — {PROFILE.tagline}
                        </p>
                    </section>

                    <section className="r-section">
                        <h2>Experience</h2>
                        {EXPERIENCE.map((e) => (
                            <div className="r-entry" key={e.role + e.period}>
                                <div className="r-entry-head">
                                    <span className="r-entry-title">{e.role} · {e.company}</span>
                                    <span className="r-entry-period">
                                        {e.duration ? `${e.period} · ${e.duration}` : e.period}
                                    </span>
                                </div>
                                <ul>
                                    {e.points.map((p) => <li key={p}>{p}</li>)}
                                </ul>
                            </div>
                        ))}
                    </section>

                    <section className="r-section">
                        <h2>Projects</h2>
                        {PROJECTS.map((p) => (
                            <div className="r-entry" key={p.title}>
                                <div className="r-entry-head">
                                    <span className="r-entry-title">{p.title}</span>
                                    <span className="r-entry-period">{p.stack.join(", ")}</span>
                                </div>
                                <p>{p.description}</p>
                            </div>
                        ))}
                    </section>

                    <section className="r-section">
                        <h2>Education</h2>
                        {EDUCATION.map((e) => (
                            <div className="r-entry" key={e.degree}>
                                <div className="r-entry-head">
                                    <span className="r-entry-title">{e.degree}</span>
                                    <span className="r-entry-period">{e.period}</span>
                                </div>
                                <p>{e.school}</p>
                            </div>
                        ))}
                    </section>

                    <section className="r-section">
                        <h2>Skills</h2>
                        {SKILL_CATEGORIES.map((cat) => (
                            <p key={cat.name} className="r-skill-row">
                                <strong>{cat.name}:</strong> {cat.skills.map((s) => s.name).join(", ")}
                            </p>
                        ))}
                    </section>

                    <section className="r-section">
                        <h2>Certifications</h2>
                        <ul>
                            {CERTIFICATIONS.map((c) => (
                                <li key={c.title}>
                                    {c.title} — {c.issuer}{c.year ? ` (${c.year})` : ""}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="r-section">
                        <h2>Achievements</h2>
                        <ul>
                            {ACHIEVEMENTS.map((a) => (
                                <li key={a.title}>{a.title} — {a.detail}</li>
                            ))}
                        </ul>
                    </section>
                </article>
            </div>
        </motion.div>,
        document.body,
    );
}

/** Wraps ResumeView in AnimatePresence so callers can mount/unmount it by a boolean. */
export function ResumeViewGate({ open, onClose }: { open: boolean; onClose: () => void }) {
    return (
        <AnimatePresence>
            {open && <ResumeView onClose={onClose} />}
        </AnimatePresence>
    );
}
