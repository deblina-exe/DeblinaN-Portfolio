import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import CardGrid from "../components/CardGrid";
import { ABOUT_FACTS, PROFILE } from "../constants/data";
import { fadeUp, viewport } from "../animations/variants";

/** Storytelling intro with animated fact cards. */
export default function About() {
    return (
        <section id="about">
            <SectionHeading eyebrow="About" title="A quiet kind of precision" />
            <motion.p
                className="muted"
                style={{ maxWidth: 640, fontSize: "1.15rem", marginBottom: "2.5rem" }}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
            >
                {PROFILE.short} is a {PROFILE.title} who builds systems the
                way an architect designs space — deliberate, balanced, and made to last.
                Three years deep, the work has been less about volume and more about
                intent: shipping things that feel inevitable.
            </motion.p>

            <CardGrid
                items={ABOUT_FACTS}
                keyOf={(f) => f.label}
                renderItem={(f) => (
                    <motion.div className="glass card" variants={fadeUp}>
                        <div className="card-label">{f.label}</div>
                        <div className="card-value">{f.value}</div>
                    </motion.div>
                )}
            />
        </section>
    );
}
