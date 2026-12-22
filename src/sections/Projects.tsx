import { FiGithub, FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import CardGrid from "../components/CardGrid";
import { PROJECTS } from "../constants/data";
import { fadeUp } from "../animations/variants";
import "./Projects.css";

const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
};
const reset = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "perspective(900px) rotateY(0) rotateX(0)";
};

/** Premium project cards with 3D tilt + glow borders. */
export default function Projects() {
    return (
        <section id="projects">
            <SectionHeading eyebrow="Projects" title="Selected work" />
            <CardGrid
                items={PROJECTS}
                keyOf={(p) => p.title}
                renderItem={(p) => (
                    <motion.div
                        className="project-card glass"
                        variants={fadeUp}
                        onMouseMove={tilt}
                        onMouseLeave={reset}
                    >
                        <div className="project-thumb" />
                        <h3>{p.title}</h3>
                        <p className="muted">{p.description}</p>
                        <div className="stack">
                            {p.stack.map((s) => <span key={s}>{s}</span>)}
                        </div>
                        <div className="project-links">
                            {p.github && (
                                <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /> Code</a>
                            )}
                            <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label="Live demo"><FiExternalLink /> Live</a>
                        </div>
                    </motion.div>
                )}
            />
        </section>
    );
}
