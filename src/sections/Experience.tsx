import SectionHeading from "../components/SectionHeading";
import Timeline from "../components/Timeline";
import { EXPERIENCE } from "../constants/data";

/** Animated vertical timeline of professional experience. */
export default function Experience() {
    return (
        <section id="experience">
            <SectionHeading eyebrow="Experience" title="Where the work happened" />
            <Timeline
                items={EXPERIENCE}
                keyOf={(e) => e.role + e.period}
                renderItem={(e) => (
                    <div className="glass card">
                        <div className="card-label gold">
                            {e.duration ? `${e.period} · ${e.duration}` : e.period}
                        </div>
                        <div className="card-value">{e.role}</div>
                        <p className="muted" style={{ marginBottom: "0.8rem" }}>{e.company}</p>
                        <ul style={{ paddingLeft: "1.1rem", color: "var(--muted)" }}>
                            {e.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                    </div>
                )}
            />
        </section>
    );
}
