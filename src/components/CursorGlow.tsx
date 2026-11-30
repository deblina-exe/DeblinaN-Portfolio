import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./CursorGlow.css";

/** Dual-layer cursor: a precise dot + a soft glowing follower. */
export default function CursorGlow() {
    // Start well off-screen so nothing shows before the pointer first moves.
    const x = useMotionValue(-400);
    const y = useMotionValue(-400);
    const glowX = useSpring(x, { stiffness: 120, damping: 18 });
    const glowY = useSpring(y, { stiffness: 120, damping: 18 });
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        let moved = false;
        const move = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            if (!moved) {
                // Appear at the pointer rather than gliding in from off-screen.
                glowX.jump(e.clientX);
                glowY.jump(e.clientY);
                moved = true;
            }
            const target = e.target as HTMLElement;
            setHovering(!!target.closest("a, button, .magnetic"));
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, [x, y, glowX, glowY]);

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
