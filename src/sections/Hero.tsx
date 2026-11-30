import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HERO_LINES, PROFILE } from "../constants/data";
import TypingText from "../components/TypingText";
import MagneticButton from "../components/MagneticButton";
import { scrollToSection } from "../utils/scroll";
import "./Hero.css";

const lineHidden = { opacity: 0, y: 60, filter: "blur(12px)" };
const lineShown = { opacity: 1, y: 0, filter: "blur(0px)" };

/**
 * Landing: large reveal typography, slow name reveal, animated CTA.
 * Animates in once `ready` is true, i.e. after the loading screen.
 */
export default function Hero({ ready }: { ready: boolean }) {
    const ref = useRef<HTMLElement>(null);
    // Track the hero's own scroll position so the parallax always starts from 0.
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

    return (
        <section id="hero" className="hero" ref={ref}>
            <motion.div className="hero-inner" style={{ y, opacity }}>
                <motion.span
                    className="eyebrow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: ready ? 1 : 0 }}
                    transition={{ delay: 0.4 }}
                >
                    {PROFILE.title} · {PROFILE.profession}
                </motion.span>

                <h1 className="hero-name">
                    <TypingText text={PROFILE.short} delay={0.5} play={ready} className="hero-name-text" />
                </h1>

                <h2 className="hero-title">
                    {HERO_LINES.map((line, i) => (
                        <motion.span
                            key={line}
                            className="hero-line"
                            initial={lineHidden}
                            animate={ready ? lineShown : lineHidden}
                            transition={{ delay: 0.3 + i * 0.25, duration: 0.9 }}
                        >
                            {line}
                        </motion.span>
                    ))}
                </h2>

                <p className="hero-sub">
                    Precision over noise — Software Development Engineer who
                    builds with intent. {PROFILE.tagline}
                </p>

                <div className="hero-cta">
                    <MagneticButton onClick={() => scrollToSection("projects")}>
                        View Work
                    </MagneticButton>
                    <MagneticButton
                        className="ghost"
                        onClick={() => scrollToSection("contact")}
                    >
                        Get in Touch
                    </MagneticButton>
                </div>
            </motion.div>

            <motion.div
                className="hero-scroll"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                scroll
            </motion.div>
        </section>
    );
}
