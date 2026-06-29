import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { CERTIFICATIONS } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";

/** Certification placeholder cards. */
export default function Certifications() {
    return (
        <section id="certifications">
            <SectionHeading eyebrow="Credentials" title="Certifications" />
            <motion.div
                className="grid grid-3"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {CERTIFICATIONS.map((c, i) => (
                    <motion.div
                        key={i}
                        className="glass card"
                        variants={fadeUp}
                        whileHover={{ y: -6 }}
                    >
                        <div className="card-label gold">{c.year}</div>
                        <div className="card-value">{c.title}</div>
                        <p className="muted">{c.issuer}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
