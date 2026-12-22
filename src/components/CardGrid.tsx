import { Fragment, type ReactNode } from "react";
import { motion } from "framer-motion";
import { stagger, viewport } from "../animations/variants";

interface CardGridProps<T> {
    items: T[];
    keyOf: (item: T) => string;
    /** Must return a `motion` element using the `fadeUp` variant, e.g. `<motion.div variants={fadeUp} className="glass card">`. */
    renderItem: (item: T) => ReactNode;
    columns?: 2 | 3;
}

/** Animated, staggered grid shell shared by About, Certifications and Achievements. */
export default function CardGrid<T>({ items, keyOf, renderItem, columns = 3 }: CardGridProps<T>) {
    return (
        <motion.div
            className={`grid grid-${columns}`}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
        >
            {items.map((item) => (
                <Fragment key={keyOf(item)}>{renderItem(item)}</Fragment>
            ))}
        </motion.div>
    );
}
