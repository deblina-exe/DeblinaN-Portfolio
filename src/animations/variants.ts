import type { Variants } from "framer-motion";

/** Shared Framer Motion variants reused across sections. */

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
};

export const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

/** Default viewport config for scroll-reveal sections. */
export const viewport = { once: true, amount: 0.25 };
