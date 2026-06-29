import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./CursorGlow.css";

/** Dual-layer cursor: a precise dot + a soft glowing follower. */
export default function CursorGlow() {
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const glowX = useSpring(x, { stiffness: 120, damping: 18 });
    const glowY = useSpring(y, { stiffness: 120, damping: 18 });
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const move = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            const target = e.target as HTMLElement;
            setHovering(!!target.closest("a, button, .magnetic"));
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, [x, y]);

    return (
        <>
            <motion.div className="cursor-dot" style={{ left: x, top: y }} />
            <motion.div
                className="cursor-glow"
                style={{ left: glowX, top: glowY }}
                animate={{ scale: hovering ? 1.8 : 1, opacity: hovering ? 0.55 : 0.32 }}
            />
        </>
    );
}
