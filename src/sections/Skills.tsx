import type { IconType } from "react-icons";
import {
    SiReact, SiTypescript, SiNextdotjs, SiNodedotjs, SiPython,
    SiGraphql, SiPostgresql, SiDocker,
} from "react-icons/si";
import { FiCloud, FiRefreshCw, FiLayout, FiCpu } from "react-icons/fi";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { SKILL_CATEGORIES } from "../constants/data";
import { fadeUp, stagger, viewport } from "../animations/variants";
import "./Skills.css";

const ICONS: Record<string, IconType> = {
    react: SiReact,
    typescript: SiTypescript,
    nextjs: SiNextdotjs,
    nodejs: SiNodedotjs,
    python: SiPython,
    graphql: SiGraphql,
    postgresql: SiPostgresql,
    docker: SiDocker,
    aws: FiCloud,
    cicd: FiRefreshCw,
    uiux: FiLayout,
    systemdesign: FiCpu,
};

/** Compact, categorized skill grid with level bars instead of loose floating orbs. */
export default function Skills() {
    return (
        <section id="skills">
            <SectionHeading eyebrow="Skills" title="What I build with" />
            <div className="skill-categories">
                {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.name} className="skill-category">
                        <h3 className="skill-category-name">{cat.name}</h3>
                        <motion.div
                            className="skill-list"
                            variants={stagger}
                            initial="hidden"
                            whileInView="visible"
                            viewport={viewport}
                        >
                            {cat.skills.map((s) => {
                                const Icon = ICONS[s.icon];
                                return (
                                    <motion.div key={s.name} className="skill-row glass" variants={fadeUp}>
                                        <Icon className="skill-icon" aria-hidden />
                                        <span className="skill-name">{s.name}</span>
                                        <div className="skill-bar" role="img" aria-label={`${s.name} proficiency ${Math.round(s.level * 100)}%`}>
                                            <motion.div
                                                className="skill-bar-fill"
                                                initial={{ scaleX: 0 }}
                                                whileInView={{ scaleX: s.level }}
                                                viewport={viewport}
                                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>
                ))}
            </div>
        </section>
    );
}
