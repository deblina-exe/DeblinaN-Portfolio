import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { PERSONALITY_QUOTES } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";

/** Animated quote cards communicating quiet confidence. */
export default function Personality() {
    return (
        <section id="personality">
            <SectionHeading eyebrow="Ethos" title="Confidence, without the volume" />
            <motion.div
                className="grid grid-2"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {PERSONALITY_QUOTES.map((q) => (
                    <motion.blockquote
                        key={q}
                        className="glass card"
                        variants={fadeUp}
                        whileHover={{ y: -6, boxShadow: "0 30px 70px rgba(28,138,94,0.25)" }}
                        style={{ fontSize: "1.15rem", fontFamily: "var(--font-display)" }}
                    >
                        <span className="gold" style={{ fontSize: "2rem" }}>“</span>
                        {q}
                    </motion.blockquote>
                ))}
            </motion.div>
        </section>
    );
}
