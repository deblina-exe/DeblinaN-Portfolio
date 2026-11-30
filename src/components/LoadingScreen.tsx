import { useEffect, useEffectEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "../constants/data";
import "./LoadingScreen.css";

/** Soft animated loading screen with an SVG monogram path draw. */
export default function LoadingScreen({ onDone }: { onDone: () => void }) {
    const [show, setShow] = useState(true);

    const finish = useEffectEvent(() => {
        setShow(false);
        onDone();
    });

    // Run the timer once. Reading onDone through an Effect Event means a new
    // onDone from a re-rendering parent can't restart it and fire it twice.
    useEffect(() => {
        const t = setTimeout(() => finish(), 2200);
        return () => clearTimeout(t);
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="loader"
                    exit={{ opacity: 0, filter: "blur(20px)" }}
                    transition={{ duration: 0.8 }}
                >
                    <svg viewBox="0 0 100 100" className="loader-mark">
                        <motion.circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="var(--green-glow)"
                            strokeWidth="1.2"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.6, ease: "easeInOut" }}
                        />
                    </svg>
                    <motion.span
                        className="loader-name"
                        initial={{ opacity: 0, letterSpacing: "0.6em" }}
                        animate={{ opacity: 1, letterSpacing: "0.3em" }}
                        transition={{ duration: 1.4 }}
                    >
                        {PROFILE.short.toUpperCase()}
                    </motion.span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
