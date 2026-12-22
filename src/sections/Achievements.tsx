import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import CardGrid from "../components/CardGrid";
import { ACHIEVEMENTS } from "../constants/data";
import { fadeUp } from "../animations/variants";

/** Achievement cards. */
export default function Achievements() {
    return (
        <section id="achievements">
            <SectionHeading eyebrow="Wins" title="Achievements" />
            <CardGrid
                items={ACHIEVEMENTS}
                keyOf={(a) => a.title}
                renderItem={(a) => (
                    <motion.div className="glass card" variants={fadeUp} whileHover={{ y: -6 }}>
                        <div className="card-value">{a.title}</div>
                        <p className="muted">{a.detail}</p>
                    </motion.div>
                )}
            />
        </section>
    );
}
