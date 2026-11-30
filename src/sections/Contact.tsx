import { FiLinkedin, FiGithub, FiInstagram, FiMail, FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";
import { CONTACTS, RESUME_URL } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";
import "./Contact.css";

const ICONS: Record<string, React.ReactNode> = {
    linkedin: <FiLinkedin />,
    github: <FiGithub />,
    instagram: <FiInstagram />,
    mail: <FiMail />,
};

/** Contact section with animated social icons + resume download. */
export default function Contact() {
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
            {RESUME_URL && (
                <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
                    <MagneticButton href={RESUME_URL} download>
                        <FiDownload style={{ verticalAlign: "-2px", marginRight: 8 }} />
                        Download Résumé
                    </MagneticButton>
                </div>
            )}
        </section>
    );
}
