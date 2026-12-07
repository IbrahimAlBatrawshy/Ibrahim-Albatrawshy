import { useState } from 'react';
import { HiArrowRight, HiArrowUpRight } from 'react-icons/hi2';
import { projects } from '../data';

const filters = [
    { label: 'All', value: 'All' },
    { label: 'Web', value: 'Front and Backend (Full Stack)' },
    { label: 'Flutter', value: 'Flutter' },
    { label: 'Desktop', value: 'Desktop' },
];

const categoryLabels = {
    'Front and Backend (Full Stack)': 'Web application',
    Flutter: 'Mobile app',
    Desktop: 'Desktop app',
};

function ProjectCover({ project }) {
    const image = (
        <img src={project.image} alt={project.imageAlt ?? `${project.title} interface`} loading="lazy" decoding="async" />
    );
    if (!project.slug) return image;

    return (
        <a className="project-cover-link" href={`?project=${project.slug}`} aria-label={`Open details for ${project.title}`}>
            {image}
        </a>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState('All');
    const visibleProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter);

    return (
        <section className="section shell projects-section" aria-labelledby="projects-title">
            <div className="section-heading">
                <h2 id="projects-title">Selected work</h2>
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
                                <ProjectCover project={project} />
                            )}
                        </div>
                        <div className="project-copy">
                            <p className="eyebrow">{categoryLabels[project.category]}</p>
                            <h3>{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <ul className="project-tags" aria-label="Technologies">
                                {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                            </ul>
                            <div className="project-links">
                                {project.slug && (
                                    <a className="text-link project-details-link" href={`?project=${project.slug}`} aria-label={`View details for ${project.title}`}>
                                        View details <HiArrowRight aria-hidden="true" />
                                    </a>
                                )}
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
