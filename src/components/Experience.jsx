import { experience } from '../data';

export default function Experience() {
    return (
        <section id="experience" className="section shell split-section">
            <h2>Experience</h2>
            <div className="experience-list section-panel">
                {experience.map(item => (
                    <article key={item.id} className="experience-entry">
                        <p className="eyebrow">{item.duration}</p>
                        <h3>{item.role}</h3>
                        <p className="experience-company">{item.company}</p>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
