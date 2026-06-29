import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "../constants/data";
import { useActiveSection } from "../hooks/useActiveSection";
import { scrollToSection } from "../utils/scroll";
import "./Navigation.css";

const ids = NAV_ITEMS.map((n) => n.id);

/** Minimal floating trigger that morphs into a full animated overlay menu. */
export default function Navigation() {
    const [open, setOpen] = useState(false);
    const active = useActiveSection(ids);

    const go = (id: string) => {
        scrollToSection(id);
        setOpen(false);
    };

    return (
        <>
            <motion.button
                className="nav-trigger glass magnetic"
                onClick={() => setOpen((v) => !v)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Menu"
            >
                <span className={`bar ${open ? "x1" : ""}`} />
                <span className={`bar ${open ? "x2" : ""}`} />
            </motion.button>

            {/* Side dot rail for quick context */}
            <nav className="nav-rail">
                {NAV_ITEMS.map((n) => (
                    <button
                        key={n.id}
                        className={`rail-dot ${active === n.id ? "active" : ""}`}
                        onClick={() => go(n.id)}
                        aria-label={n.label}
                    />
                ))}
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="nav-overlay"
                        initial={{ clipPath: "circle(0% at 90% 8%)" }}
                        animate={{ clipPath: "circle(150% at 90% 8%)" }}
                        exit={{ clipPath: "circle(0% at 90% 8%)" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ul>
                            {NAV_ITEMS.map((n, i) => (
                                <motion.li
                                    key={n.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 + i * 0.06 }}
                                >
                                    <button onClick={() => go(n.id)}>
                                        <span className="idx">0{i + 1}</span>
                                        {n.label}
                                    </button>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
