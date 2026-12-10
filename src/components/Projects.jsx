import { useRef, useState } from 'react';
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from 'react-icons/hi2';
import { projects } from '../data';
import { reducedMotionQuery } from '../motion';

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

const formatPosition = position => String(position).padStart(2, '0');

function ProjectCover({ project }) {
    const image = (
        <img src={project.image} alt={project.imageAlt ?? (project.title + ' interface')} loading="lazy" decoding="async" />
    );
    if (!project.slug) return image;

    return (
        <a className="project-cover-link" href={'?project=' + project.slug} aria-label={'Open details for ' + project.title}>
            {image}
        </a>
    );
}

function ProjectSlide({ project, position, total, active }) {
    return (
        <article className="project" aria-roledescription="slide" aria-label={position + ' of ' + total} inert={!active}>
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
                        <a className="text-link project-details-link" href={'?project=' + project.slug} aria-label={'View details for ' + project.title}>
                            View details <HiArrowRight aria-hidden="true" />
                        </a>
                    )}
                    {project.liveUrl && project.liveUrl !== '#' && (
                        <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={'Visit ' + project.title}>
                            Visit site <HiArrowUpRight aria-hidden="true" />
                        </a>
                    )}
                    {project.githubUrl && (
                        <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={project.title + ' on GitHub'}>
                            GitHub <HiArrowUpRight aria-hidden="true" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

function ProjectCarousel({ items }) {
    const track = useRef(null);
    const [current, setCurrent] = useState(0);
    const last = items.length - 1;

    function goTo(index) {
        if (index < 0 || index > last) return;
        const carousel = track.current;
        carousel.scrollTo({
            left: carousel.clientWidth * index,
            behavior: matchMedia(reducedMotionQuery).matches ? 'instant' : 'smooth',
        });
    }

    function handleScroll(event) {
        const { scrollLeft, clientWidth } = event.currentTarget;
        if (clientWidth) setCurrent(Math.max(0, Math.min(last, Math.round(scrollLeft / clientWidth))));
    }

    function handleKeyDown(event) {
        if (event.target !== event.currentTarget) return;
        const destinations = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last };
        if (!Object.hasOwn(destinations, event.key)) return;
        event.preventDefault();
        goTo(destinations[event.key]);
    }

    return (
        <div className="project-carousel" role="region" aria-roledescription="carousel" aria-label="Projects">
            {last > 0 && (
                <div className="project-toolbar">
                    <span className="project-position" aria-hidden="true">
                        <strong>{formatPosition(current + 1)}</strong> / {formatPosition(items.length)}
                    </span>
                    <div className="project-pagination" role="group" aria-label="Jump to a project">
                        {items.map((project, index) => (
                            <button
                                key={project.id}
                                className="project-page"
                                type="button"
                                aria-label={'Show ' + project.title}
                                aria-current={index === current ? 'true' : undefined}
                                onClick={() => goTo(index)}
                            />
                        ))}
                    </div>
                    <div className="project-arrows" role="group" aria-label="Carousel controls">
                        <button type="button" aria-label="Previous project" aria-disabled={current === 0} onClick={() => goTo(current - 1)}><HiArrowLeft aria-hidden="true" /></button>
                        <button type="button" aria-label="Next project" aria-disabled={current === last} onClick={() => goTo(current + 1)}><HiArrowRight aria-hidden="true" /></button>
                    </div>
                </div>
            )}
            <p className="sr-only" aria-live="polite" aria-atomic="true">{current + 1} of {items.length}. {items[current].title}</p>
            <div className="project-list" ref={track} role="group" aria-label="Project slides" tabIndex={last > 0 ? 0 : undefined} onScroll={handleScroll} onKeyDown={handleKeyDown}>
                {items.map((project, index) => (
                    <ProjectSlide key={project.id} project={project} position={index + 1} total={items.length} active={index === current} />
                ))}
            </div>
        </div>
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
                        <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <ProjectCarousel key={filter} items={visibleProjects} />
        </section>
    );
}
