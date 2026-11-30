import type { ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Props {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    /** Renders a link instead of a button when set. */
    href?: string;
    download?: boolean;
    strength?: number;
}

/** Button (or link) that magnetically eases toward the cursor on hover. */
export default function MagneticButton({
    children,
    className = "",
    onClick,
    href,
    download,
    strength = 0.4,
}: Props) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 200, damping: 15 });
    const sy = useSpring(y, { stiffness: 200, damping: 15 });

    const move = (e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * strength);
        y.set((e.clientY - rect.top - rect.height / 2) * strength);
    };

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    const shared = {
        className: `btn magnetic ${className}`,
        style: { x: sx, y: sy },
        onMouseMove: move,
        onMouseLeave: reset,
        onClick,
        whileTap: { scale: 0.95 },
    };

    return href ? (
        <motion.a href={href} download={download} {...shared}>
            {children}
        </motion.a>
    ) : (
        <motion.button {...shared}>{children}</motion.button>
    );
}
