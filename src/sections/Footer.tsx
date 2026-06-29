import { PROFILE } from "../constants/data";

/** Minimal premium footer. */
export default function Footer() {
    return (
        <footer
            style={{
                textAlign: "center",
                padding: "3rem 1.5rem",
                color: "var(--muted)",
                fontFamily: "var(--font-head)",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
            }}
        >
            <span className="gold">{PROFILE.short}</span> — crafted with intent ·{" "}
            {new Date().getFullYear()}
        </footer>
    );
}
