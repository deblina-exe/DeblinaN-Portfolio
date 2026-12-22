import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../animations/variants";

interface TimelineProps<T> {
    items: T[];
    keyOf: (item: T) => string;
    renderItem: (item: T) => ReactNode;
}

/** Animated vertical timeline shell shared by Experience and Education. */
export default function Timeline<T>({ items, keyOf, renderItem }: TimelineProps<T>) {
    return (
        <motion.div
            className="timeline"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
        >
            {items.map((item) => (
                <motion.div key={keyOf(item)} className="timeline-item" variants={fadeUp}>
                    {renderItem(item)}
                </motion.div>
            ))}
        </motion.div>
    );
}
