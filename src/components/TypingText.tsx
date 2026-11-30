import { motion } from "framer-motion";

interface Props {
    text: string;
    className?: string;
    delay?: number;
    /** Keeps the text hidden until true. */
    play?: boolean;
}

const hidden = { opacity: 0, y: 14, filter: "blur(8px)" };
const shown = { opacity: 1, y: 0, filter: "blur(0px)" };

/** Reveals text character-by-character with a soft blur rise. */
export default function TypingText({ text, className = "", delay = 0, play = true }: Props) {
    const chars = Array.from(text);
    return (
        <span className={className}>
            <span className="sr-only">{text}</span>
            {chars.map((c, i) => (
                <motion.span
                    key={i}
                    aria-hidden
                    style={{ display: "inline-block", whiteSpace: "pre" }}
                    initial={hidden}
                    animate={play ? shown : hidden}
                    transition={{ delay: delay + i * 0.04, duration: 0.5 }}
                >
                    {c}
                </motion.span>
            ))}
        </span>
    );
}
