import { useState } from "react";
import { FiLinkedin, FiGithub, FiInstagram, FiMail, FiDownload, FiCopy, FiCheck, FiFileText } from "react-icons/fi";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";
import { ResumeViewGate } from "../components/ResumeView";
import { CONTACTS, EMAIL, RESUME_URL } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";
import "./Contact.css";

const ICONS: Record<string, React.ReactNode> = {
    linkedin: <FiLinkedin />,
    github: <FiGithub />,
    instagram: <FiInstagram />,
    mail: <FiMail />,
};

/** Contact section with animated social icons, copyable email + resume download. */
export default function Contact() {
    const [copied, setCopied] = useState(false);
    const [resumeOpen, setResumeOpen] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable: the address is still shown to copy by hand.
        }
    };

    return (
        <section id="contact" className="contact">
            <SectionHeading eyebrow="Contact" title="Let's build something rare" />
            <motion.div
                className="contact-icons"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {CONTACTS.map((c) => (
                    <motion.a
                        key={c.label}
                        href={c.href}
                        target={c.icon === "mail" ? undefined : "_blank"}
                        rel={c.icon === "mail" ? undefined : "noopener noreferrer"}
                        className="contact-icon glass magnetic"
                        variants={fadeUp}
                        whileHover={{ y: -8, boxShadow: "0 0 30px rgba(28,138,94,0.5)" }}
                        aria-label={c.label}
                    >
                        {ICONS[c.icon]}
                        <span>{c.label}</span>
                    </motion.a>
                ))}
            </motion.div>
            <motion.div
                className="contact-email"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button type="button" onClick={copyEmail} aria-live="polite">
                    {copied ? <FiCheck /> : <FiCopy />}
                    {copied ? "Copied" : "Copy"}
                </button>
            </motion.div>
            <div className="resume-actions">
                {RESUME_URL ? (
                    <>
                        <MagneticButton href={RESUME_URL} download>
                            <FiDownload style={{ verticalAlign: "-2px", marginRight: 8 }} />
                            Download Résumé
                        </MagneticButton>
                        <MagneticButton className="ghost" onClick={() => setResumeOpen(true)}>
                            <FiFileText style={{ verticalAlign: "-2px", marginRight: 8 }} />
                            Preview Résumé
                        </MagneticButton>
                    </>
                ) : (
                    <MagneticButton onClick={() => setResumeOpen(true)}>
                        <FiFileText style={{ verticalAlign: "-2px", marginRight: 8 }} />
                        View / Print Résumé
                    </MagneticButton>
                )}
            </div>

            <ResumeViewGate open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </section>
    );
}
