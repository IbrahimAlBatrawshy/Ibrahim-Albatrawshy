import { useLayoutEffect, useRef, useState } from 'react';
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from 'react-icons/hi2';
import { projects } from '../data';
import { desktopEffectsQuery, reducedMotionQuery } from '../motion';
import IPhoneMockup from './IPhoneMockup';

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

function tiltDevice(event) {
    if (event.pointerType !== 'mouse' || !matchMedia(desktopEffectsQuery).matches || matchMedia(reducedMotionQuery).matches) return;
    const stage = event.currentTarget;
    const { left, top, width, height } = stage.getBoundingClientRect();
    stage.style.setProperty('--device-tilt-x', `${(0.5 - (event.clientY - top) / height) * 10}deg`);
    stage.style.setProperty('--device-tilt-y', `${((event.clientX - left) / width - 0.5) * 14}deg`);
}

function resetDeviceTilt(event) {
    event.currentTarget.style.removeProperty('--device-tilt-x');
    event.currentTarget.style.removeProperty('--device-tilt-y');
}

function ProjectCover({ project, active, detailsUrl }) {
    const device = project.device ?? 'laptop';
    const Cover = project.slug && !project.video ? 'a' : 'div';
    const link = Cover === 'a' ? {
        href: detailsUrl,
        'aria-label': 'Open details for ' + project.title,
    } : {};
    const preview = project.video ? (
        <video src={project.video} poster={project.image} controls playsInline preload="none" aria-label={project.title} />
    ) : (
        <img src={project.image} alt={project.imageAlt ?? (project.title + ' interface')} loading={active ? 'eager' : 'lazy'} decoding="async" draggable="false" />
    );

    return (
        <Cover className="project-media" data-device={device} onPointerMove={active ? tiltDevice : undefined} onPointerLeave={resetDeviceTilt} {...link}>
            {project.secondaryImage && (
                <div className="project-companion" aria-hidden="true">
                    <IPhoneMockup>
                        <img src={project.secondaryImage} alt="" loading={active ? 'eager' : 'lazy'} decoding="async" draggable="false" />
                    </IPhoneMockup>
                </div>
            )}
            <div className="project-device">
                {device === 'iphone' ? <IPhoneMockup>{preview}</IPhoneMockup> : <div className="project-screen">{preview}</div>}
            </div>
        </Cover>
    );
}

function ProjectSlide({ project, position, total, active, filtered }) {
    const [screen, setScreen] = useState('Explore');
    const detailsUrl = '?project=' + project.slug + (filtered ? '&filtered=1' : '');
    return (
        <article className="project" data-screen={project.secondaryImage ? screen : undefined} aria-roledescription="slide" aria-label={position + ' of ' + total} inert={!active}>
            <ProjectCover project={project} active={active} detailsUrl={detailsUrl} />
            {project.secondaryImage && (
                <div className="screen-picker" role="group" aria-label="App preview">
                    {['Explore', 'Events'].map(label => (
                        <button type="button" key={label} aria-pressed={screen === label} onClick={() => setScreen(label)}>{label}</button>
                    ))}
                </div>
            )}
            <div className="project-copy">
                <p className="eyebrow">{categoryLabels[project.category]}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-tags" aria-label="Technologies">
                    {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="project-links">
                    {project.slug && (
                        <a className="text-link project-details-link" href={detailsUrl} aria-label={'View details for ' + project.title}>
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

function ProjectCarousel({ items, initialIndex, filtered }) {
    const track = useRef(null);
    const [current, setCurrent] = useState(initialIndex);
    const last = items.length - 1;

    useLayoutEffect(() => {
        const carousel = track.current;
        carousel.scrollLeft = carousel.children[initialIndex].offsetLeft - carousel.firstElementChild.offsetLeft;
    }, [initialIndex]);

    function goTo(index) {
        if (index < 0 || index > last) return;
        const carousel = track.current;
        carousel.scrollTo({
            left: carousel.children[index].offsetLeft - carousel.firstElementChild.offsetLeft,
            behavior: matchMedia(reducedMotionQuery).matches ? 'instant' : 'smooth',
        });
    }

    function handleScroll(event) {
        const { scrollLeft, children } = event.currentTarget;
        if (last < 1) return;
        const slideStep = children[1].offsetLeft - children[0].offsetLeft;
        if (slideStep) setCurrent(Math.max(0, Math.min(last, Math.round(scrollLeft / slideStep))));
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
                    <div className="project-progress" aria-hidden="true">
                        {items.map((item, index) => <span key={item.id} data-active={index === current || undefined} />)}
                    </div>
                    <div className="project-arrows" role="group" aria-label="Carousel controls">
                        <button type="button" aria-label="Previous project" aria-disabled={current === 0} onClick={() => goTo(current - 1)}><HiArrowLeft aria-hidden="true" /></button>
                        <button type="button" aria-label="Next project" aria-disabled={current === last} onClick={() => goTo(current + 1)}><HiArrowRight aria-hidden="true" /></button>
                    </div>
                </div>
            )}
            <p className="sr-only" aria-live="polite" aria-atomic="true">{current + 1} of {items.length}. {items[current].title}</p>
            <div className="project-list" data-multiple={last > 0 || undefined} ref={track} role="group" aria-label="Project slides" tabIndex={last > 0 ? 0 : undefined} onScroll={handleScroll} onKeyDown={handleKeyDown}>
                {items.map((project, index) => (
                    <ProjectSlide key={project.id} project={project} position={index + 1} total={items.length} active={index === current} filtered={filtered} />
                ))}
            </div>
            {last > 0 && (
                <div className="project-pagination" role="group" aria-label="Jump to a project">
                    {items.map((project, index) => (
                        <button key={project.id} className="project-page" type="button"
                            aria-label={'Show ' + project.title}
                            aria-current={index === current ? 'true' : undefined}
                            onClick={() => goTo(index)}>
                            <span className="project-page-preview" aria-hidden="true"><img src={project.image} alt="" loading="lazy" decoding="async" /></span>
                            <span>{project.shortTitle ?? project.title}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Projects() {
    const [selection, setSelection] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        const selected = projects.find(item => item.slug === params.get('work'));
        return { filter: params.has('filtered') && selected ? selected.category : 'All', selected };
    });
    const { filter, selected } = selection;
    const visibleProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter);

    return (
        <section className="section shell projects-section" aria-labelledby="projects-title">
            <div className="projects-heading">
                <h2 id="projects-title">Selected <em>work</em></h2>
                <div className="filters" role="group" aria-label="Filter projects">
                    {filters.map(({ label, value }) => (
                        <button key={value} type="button" aria-pressed={filter === value} onClick={() => {
                            if (filter !== value) setSelection({ filter: value });
                        }}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <ProjectCarousel key={filter} items={visibleProjects} filtered={filter !== 'All'} initialIndex={Math.max(0, visibleProjects.indexOf(selected))} />
        </section>
    );
}
