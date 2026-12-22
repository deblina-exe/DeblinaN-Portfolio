import SectionHeading from "../components/SectionHeading";
import Timeline from "../components/Timeline";
import { EDUCATION } from "../constants/data";

/** Elegant academic timeline. */
export default function Education() {
    return (
        <section id="education">
            <SectionHeading eyebrow="Education" title="Foundations" />
            <Timeline
                items={EDUCATION}
                keyOf={(e) => e.degree}
                renderItem={(e) => (
                    <div className="glass card">
                        <div className="card-label gold">{e.period}</div>
                        <div className="card-value">{e.degree}</div>
                        <p className="muted">{e.school}</p>
                    </div>
                )}
            />
        </section>
    );
}
