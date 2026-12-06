import { useState } from 'react';
import { HiArrowUpRight } from 'react-icons/hi2';
import { projects } from '../data';

const filters = [
    { label: 'All', value: 'All' },
    { label: 'Web', value: 'Front and Backend (Full Stack)' },
    { label: 'Flutter', value: 'Flutter' },
];

export default function Projects() {
    const [filter, setFilter] = useState('All');
    const visibleProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter);

    return (
        <section id="projects" className="section shell">
            <div className="section-heading">
                <h2>Selected work</h2>
                <div className="filters" role="group" aria-label="Filter projects">
                    {filters.map(({ label, value }) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={filter === value}
                            onClick={() => setFilter(value)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="project-list">
                {visibleProjects.map(project => (
                    <article key={project.id} className="project">
                        <div className="project-media" data-project={project.id}>
                            {project.video ? (
                                <video src={project.video} poster={project.image} controls playsInline preload="none" aria-label={project.title} />
                            ) : (
                                <img src={project.image} alt={`${project.title} interface`} loading="lazy" decoding="async" />
                            )}
                        </div>
                        <div className="project-copy">
                            <p className="eyebrow">{project.category === 'Flutter' ? 'Mobile app' : 'Web application'}</p>
                            <h3>{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <ul className="project-tags" aria-label="Technologies">
                                {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                            </ul>
                            <div className="project-links">
                                {project.liveUrl && project.liveUrl !== '#' && (
                                    <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>
                                        Visit site <HiArrowUpRight aria-hidden="true" />
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
                                        GitHub <HiArrowUpRight aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
