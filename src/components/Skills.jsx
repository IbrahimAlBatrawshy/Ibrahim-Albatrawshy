import { useState } from 'react';
import { skills } from '../data';

const categories = ['Mobile', 'Web Development', 'Desktop & Data', 'Languages', 'State Management', 'Tools & Backend'];

export default function Skills() {
    const [category, setCategory] = useState(categories[0]);

    return (
        <section id="skills" className="section shell split-section lined-section">
            <h2>Toolbox</h2>
            <div className="section-panel">
                <div className="filters skills-filters" role="group" aria-label="Filter skills">
                    {categories.map(item => (
                        <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
                            {item}
                        </button>
                    ))}
                </div>
                <ul className="skill-list" aria-label={category}>
                    {skills[category].map(skill => (
                        <li key={skill.name}>
                            <skill.icon aria-hidden="true" />
                            <span>{skill.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
