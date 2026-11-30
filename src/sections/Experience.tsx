import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { EXPERIENCE } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";

/** Animated vertical timeline of professional experience. */
export default function Experience() {
    return (
        <section id="experience">
            <SectionHeading eyebrow="Experience" title="Where the work happened" />
            <motion.div
                className="timeline"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {EXPERIENCE.map((e) => (
                    <motion.div key={e.role + e.period} className="timeline-item" variants={fadeUp}>
                        <div className="glass card">
                            <div className="card-label gold">
                                {e.duration ? `${e.period} · ${e.duration}` : e.period}
                            </div>
                            <div className="card-value">{e.role}</div>
                            <p className="muted" style={{ marginBottom: "0.8rem" }}>{e.company}</p>
                            <ul style={{ paddingLeft: "1.1rem", color: "var(--muted)" }}>
                                {e.points.map((p) => <li key={p}>{p}</li>)}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
