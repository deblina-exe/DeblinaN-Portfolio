import { motion } from "framer-motion";

interface Props {
    text: string;
    className?: string;
    delay?: number;
}

/** Reveals text character-by-character with a soft blur rise. */
export default function TypingText({ text, className = "", delay = 0 }: Props) {
    const chars = Array.from(text);
    return (
        <span className={className}>
            <span className="sr-only">{text}</span>
            {chars.map((c, i) => (
                <motion.span
                    key={i}
                    aria-hidden
                    style={{ display: "inline-block", whiteSpace: "pre" }}
                    initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: delay + i * 0.04, duration: 0.5 }}
                >
                    {c}
                </motion.span>
            ))}
        </span>
    );
}
