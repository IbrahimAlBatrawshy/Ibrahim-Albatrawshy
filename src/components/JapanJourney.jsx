import { useEffect, useRef, useState } from 'react';
import { reducedMotionQuery } from '../motion';
import kyoto from '../assets/japan-kyoto.webp';
import kyotoPortrait from '../assets/japan-kyoto-portrait.webp';
import arashiyama from '../assets/japan-arashiyama.webp';
import arashiyamaPortrait from '../assets/japan-arashiyama-portrait.webp';
import kanazawa from '../assets/japan-kanazawa.webp';
import kanazawaPortrait from '../assets/japan-kanazawa-portrait.webp';
import hakone from '../assets/japan-hakone.webp';
import hakonePortrait from '../assets/japan-hakone-portrait.webp';
import kawaguchi from '../assets/japan-kawaguchi.webp';
import kawaguchiPortrait from '../assets/japan-kawaguchi-portrait.webp';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import HowIWork from './HowIWork';
import Contact from './Contact';
import './JapanJourney.css';

const stops = [
    { id: 'about', place: 'Kyoto', view: About, image: kyoto, portrait: kyotoPortrait },
    { id: 'experience', place: 'Arashiyama', view: Experience, image: arashiyama, portrait: arashiyamaPortrait },
    { id: 'skills', place: 'Kanazawa', view: Skills, image: kanazawa, portrait: kanazawaPortrait },
    { id: 'how-i-work', place: 'Hakone', view: HowIWork, image: hakone, portrait: hakonePortrait },
    { id: 'contact', place: 'Lake Kawaguchi', view: Contact, image: kawaguchi, portrait: kawaguchiPortrait },
];

export default function JapanJourney() {
    const landscape = useRef(null);
    const scene = useRef(null);
    const [nearJourney, setNearJourney] = useState(false);
    const [scenes, setScenes] = useState({ target: 0, displayed: 0, requested: [0], loaded: [] });

    function handleLandscapeLoad(index) {
        setScenes(current => {
            if (current.loaded.includes(index)) return current;

            const next = index + 1;
            const shouldPreload = current.target === index && next < stops.length && !current.requested.includes(next);
            return {
                ...current,
                displayed: current.target === index ? index : current.displayed,
                requested: shouldPreload ? [...current.requested, next] : current.requested,
                loaded: [...current.loaded, index],
            };
        });
    }

    useEffect(() => {
        const root = landscape.current;
        const stage = scene.current;
        const sections = [...root.querySelectorAll('.journey-stop')];
        const motion = matchMedia(reducedMotionQuery);
        let visible = false;
        let frame = 0;

        const artwork = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (!visible) return;
            setNearJourney(true);
            schedulePan();
        }, { rootMargin: '320px 0px' });
        artwork.observe(root);

        function panScene() {
            frame = 0;
            if (!visible || motion.matches) return;
            const bounds = root.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - window.innerHeight)));
            stage.style.setProperty('--journey-progress', progress.toFixed(4));
        }

        function schedulePan() {
            if (visible && !motion.matches && !frame) frame = requestAnimationFrame(panScene);
        }

        const echoes = new IntersectionObserver(entries => {
            for (const entry of entries) {
                entry.target.toggleAttribute('data-water-echo', entry.isIntersecting && !motion.matches);
            }
        }, { rootMargin: '-64px 0px -96px' });

        function syncEchoes() {
            echoes.disconnect();
            for (const section of sections) {
                section.removeAttribute('data-water-echo');
                if (!motion.matches) echoes.observe(section);
            }
            schedulePan();
        }

        let route;
        function observeRoute() {
            route?.disconnect();
            const height = window.innerHeight;
            const stopInset = Number.parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0;
            const focusLine = Math.min(Math.max(0, height - 2), Math.max(Math.round(height * .36), stopInset + 12));
            const bottomInset = Math.max(0, height - focusLine - 2);
            route = new IntersectionObserver(entries => {
                const visibleStop = entries.find(entry => entry.isIntersecting);
                if (!visibleStop) return;

                const index = sections.indexOf(visibleStop.target);
                setScenes(current => {
                    if (current.target === index) return current;

                    const requested = new Set([...current.requested, index]);
                    const isLoaded = current.loaded.includes(index);
                    if (isLoaded && index + 1 < stops.length) requested.add(index + 1);
                    return {
                        ...current,
                        target: index,
                        displayed: isLoaded ? index : current.displayed,
                        requested: [...requested],
                    };
                });
            }, { rootMargin: `-${focusLine}px 0px -${bottomInset}px` });
            sections.forEach(section => route.observe(section));
            schedulePan();
        }

        syncEchoes();
        observeRoute();
        motion.addEventListener('change', syncEchoes);
        window.addEventListener('resize', observeRoute, { passive: true });
        window.addEventListener('scroll', schedulePan, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            artwork.disconnect();
            echoes.disconnect();
            route.disconnect();
            motion.removeEventListener('change', syncEchoes);
            window.removeEventListener('resize', observeRoute);
            window.removeEventListener('scroll', schedulePan);
        };
    }, []);

    return (
        <div ref={landscape} className="landscape-section japan-journey" data-scene-ready={nearJourney ? '' : undefined}>
            <div ref={scene} className="journey-scene" aria-hidden="true">
                <div className="journey-camera">
                    {stops.map(({ id, image, portrait }, index) => (
                        <div className="journey-frame" key={id} data-scene={id} data-current={index === scenes.displayed ? '' : undefined}>
                            {nearJourney && scenes.requested.includes(index) && (
                                <picture>
                                    <source media="(max-width: 600px) and (orientation: portrait)" srcSet={portrait} />
                                    <img
                                        src={image}
                                        alt=""
                                        decoding="async"
                                        fetchPriority={index === scenes.target ? 'high' : 'low'}
                                        onLoad={event => {
                                            event.currentTarget.decode().catch(() => {}).then(() => handleLandscapeLoad(index));
                                        }}
                                    />
                                </picture>
                            )}
                        </div>
                    ))}
                </div>
                <div className="journey-grade" />
            </div>
            <div className="journey-chapters">
                {stops.map(({ id, place, view: Section }) => (
                    <div className="journey-stop" key={id} id={id}>
                        <div className="journey-content">
                            <p className="journey-location">{place}, Japan</p>
                            <Section />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
