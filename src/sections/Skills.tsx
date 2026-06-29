import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { SKILLS } from "../constants/data";
import { viewport } from "../animations/variants";
import "./Skills.css";

/** Interactive skill galaxy: floating glass orbs sized by proficiency. */
export default function Skills() {
    return (
        <section id="skills">
            <SectionHeading eyebrow="Skills" title="An orbit of capabilities" />
            <div className="orb-field">
                {SKILLS.map((s, i) => {
                    const size = 90 + s.level * 70;
                    return (
                        <motion.div
                            key={s.name}
                            className="orb glass magnetic"
                            style={{ width: size, height: size }}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={viewport}
                            transition={{ delay: i * 0.06, duration: 0.6 }}
                            whileHover={{ scale: 1.12, boxShadow: "0 0 40px rgba(28,138,94,0.5)" }}
                        >
                            <span>{s.name}</span>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
