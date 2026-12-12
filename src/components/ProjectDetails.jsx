import { useEffect } from 'react';
import { FaGithub } from 'react-icons/fa';
import { HiArrowLeft, HiArrowUpRight } from 'react-icons/hi2';
import { personalInfo } from '../data';
import IPhoneMockup from './IPhoneMockup';

export default function ProjectDetails({ project, details }) {
    const presentation = details.gallery?.presentation;
    const phoneGallery = project.device === 'iphone';
    const filtered = new URLSearchParams(window.location.search).has('filtered');
    const backUrl = './?work=' + project.slug + (filtered ? '&filtered=1' : '') + '#projects-title';

    useEffect(() => {
        const previous = document.title;
        document.title = `${details.name} | ${personalInfo.name}`;
        return () => { document.title = previous; };
    }, [details.name]);

    return (
        <article className="case-study" data-project={project.slug} aria-labelledby="case-title">
            <header className="case-intro">
                <div className="shell">
                    <a className="text-link case-back" href={backUrl}>
                        <HiArrowLeft aria-hidden="true" /> Back to projects
                    </a>
                    <div className="case-intro-grid">
                        <div className="case-intro-copy">
                            <p className="eyebrow">{details.type}</p>
                            <h1 id="case-title">{details.name}</h1>
                            <p className="case-subtitle">{details.heading}</p>
                            <p className="case-summary">{details.intro}</p>
                            {project.liveUrl && project.liveUrl !== '#' ? (
                                <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                                    Visit site <HiArrowUpRight aria-hidden="true" />
                                </a>
                            ) : (
                                <a className="button button-primary" href={project.githubUrl} target="_blank" rel="noreferrer">
                                    <FaGithub aria-hidden="true" /> View source <HiArrowUpRight aria-hidden="true" />
                                </a>
                            )}
                        </div>
                        <figure className={project.device === 'iphone' ? 'case-preview case-phone-preview' : 'case-preview'}>
                            {project.device === 'iphone' ? (
                                <IPhoneMockup><img src={project.image} alt={details.imageAlt ?? project.imageAlt} decoding="async" /></IPhoneMockup>
                            ) : (
                                <img src={project.image} alt={details.imageAlt ?? project.imageAlt} decoding="async" />
                            )}
                            <figcaption>{details.imageCaption}</figcaption>
                        </figure>
                    </div>
                </div>
            </header>
            <div className="shell case-body">
                <nav className="case-index" aria-label="On this page">
                    <a href="#workflow-title">How it works</a>
                    {details.gallery && <a href="#gallery-title">Screenshots</a>}
                    <a href="#architecture-title">System architecture</a>
                    <a href="#stack-title">Technologies</a>
                </nav>
                <section className="case-section" aria-labelledby="workflow-title">
                    <h2 id="workflow-title">How it works</h2>
                    <ol className="case-steps">
                        {details.workflow.map(([title, text]) => (
                            <li key={title}>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </li>
                        ))}
                    </ol>
                </section>
                {details.gallery && (
                    <section className="case-section case-screenshots" aria-labelledby="gallery-title">
                        <h2 id="gallery-title">{details.gallery.title}</h2>
                        <div className={phoneGallery ? 'case-gallery case-phone-gallery' : 'case-gallery'}>
                            {details.gallery.images.map(({ src, alt, caption }) => (
                                <figure key={src} className="case-preview">
                                    {phoneGallery ? (
                                        <a href={src} target="_blank" rel="noreferrer" aria-label={'Open full screenshot of ' + caption}>
                                            <img src={src} alt={alt} width="660" height="1335" loading="lazy" decoding="async" />
                                        </a>
                                    ) : (
                                        <img src={src} alt={alt} loading="lazy" decoding="async" />
                                    )}
                                    <figcaption>{caption}</figcaption>
                                </figure>
                            ))}
                        </div>
                        {presentation && (
                            <figure className="case-preview case-presentation">
                                <img src={presentation.src} alt={presentation.alt} width="480" height="270" loading="lazy" decoding="async" />
                                <figcaption>
                                    <span>{presentation.caption}</span>
                                    <a className="text-link" href={presentation.url} target="_blank" rel="noreferrer">
                                        View presentation <HiArrowUpRight aria-hidden="true" />
                                    </a>
                                </figcaption>
                            </figure>
                        )}
                    </section>
                )}
                {details.example && (
                    <section className="case-example" aria-labelledby="example-title">
                        <div>
                            <h2 id="example-title">{details.example.title}</h2>
                            <p>{details.example.text}</p>
                        </div>
                        <dl className="case-example-results">
                            {details.example.results.map(([value, label]) => (
                                <div key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}
                <section className="case-section" aria-labelledby="architecture-title">
                    <h2 id="architecture-title">System architecture</h2>
                    <dl className="case-architecture">
                        {details.architecture.map(([title, text]) => (
                            <div key={title}>
                                <dt>{title}</dt>
                                <dd>{text}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
                {details.note && (
                    <section className="case-scope" aria-labelledby="scope-title">
                        <h2 id="scope-title">{details.note.title}</h2>
                        <p>{details.note.text}</p>
                    </section>
                )}
                <section className="case-section case-stack" aria-labelledby="stack-title">
                    <h2 id="stack-title">Technologies</h2>
                    <ul className="project-tags">
                        {details.stack.map(technology => <li key={technology}>{technology}</li>)}
                    </ul>
                </section>
            </div>
        </article>
    );
}
