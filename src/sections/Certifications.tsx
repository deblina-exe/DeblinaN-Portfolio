import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import CardGrid from "../components/CardGrid";
import { CERTIFICATIONS } from "../constants/data";
import { fadeUp } from "../animations/variants";

/** Certification cards. */
export default function Certifications() {
    return (
        <section id="certifications">
            <SectionHeading eyebrow="Credentials" title="Certifications" />
            <CardGrid
                items={CERTIFICATIONS}
                keyOf={(c) => c.title}
                renderItem={(c) => (
                    <motion.div className="glass card" variants={fadeUp} whileHover={{ y: -6 }}>
                        <div className="card-label gold">
                            {c.year ? `${c.type} · ${c.year}` : c.type}
                        </div>
                        <div className="card-value">{c.title}</div>
                        <p className="muted">{c.issuer}</p>
                    </motion.div>
                )}
            />
        </section>
    );
}
