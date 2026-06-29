import { motion } from "framer-motion";
import { fadeUp, viewport } from "../animations/variants";

interface Props {
    eyebrow: string;
    title: string;
}

/** Consistent animated section header used across the site. */
export default function SectionHeading({ eyebrow, title }: Props) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
        >
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="section-title">{title}</h2>
        </motion.div>
    );
}
