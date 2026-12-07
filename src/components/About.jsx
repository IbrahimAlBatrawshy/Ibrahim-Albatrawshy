import { personalInfo, education } from '../data';

export default function About() {
    return (
        <section id="about" className="section about-section">
            <div className="shell split-section">
                <h2>About <em>me</em></h2>
                <div className="section-panel">
                    <p className="about-intro">{personalInfo.about}</p>
                    <h3 className="eyebrow education-label">Education</h3>
                    {education.map(item => (
                        <div key={item.id} className="education-entry">
                            <h4>{item.degree}</h4>
                            <p>{item.institution}</p>
                            <p>{item.duration}</p>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
