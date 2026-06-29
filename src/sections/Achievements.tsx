import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { ACHIEVEMENTS } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";

/** Achievement placeholder cards. */
export default function Achievements() {
    return (
        <section id="achievements">
            <SectionHeading eyebrow="Wins" title="Achievements" />
            <motion.div
                className="grid grid-3"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {ACHIEVEMENTS.map((a, i) => (
                    <motion.div
                        key={i}
                        className="glass card"
                        variants={fadeUp}
                        whileHover={{ y: -6 }}
                    >
                        <div className="card-value">{a.title}</div>
                        <p className="muted">{a.detail}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
