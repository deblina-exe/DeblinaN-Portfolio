import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { EDUCATION } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";

/** Elegant academic timeline. */
export default function Education() {
    return (
        <section id="education">
            <SectionHeading eyebrow="Education" title="Foundations" />
            <motion.div
                className="timeline"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {EDUCATION.map((e) => (
                    <motion.div key={e.degree} className="timeline-item" variants={fadeUp}>
                        <div className="glass card">
                            <div className="card-label gold">{e.period}</div>
                            <div className="card-value">{e.degree}</div>
                            <p className="muted">{e.school}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
