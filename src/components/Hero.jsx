import { useEffect, useRef, useState } from 'react';
import { HiArrowDown, HiArrowUpRight } from 'react-icons/hi2';
import { personalInfo } from '../data';
import forest from '../assets/forest-background.webp';
import forestMobile from '../assets/forest-mobile.webp';
import forestLoop from '../assets/forest-loop.mp4';
import portrait from '../assets/hero-portrait-cutout.webp';
import portraitMobile from '../assets/hero-portrait-cutout-mobile.webp';
import { desktopEffectsQuery, reducedMotionQuery } from '../motion';
import HeroRain from './HeroRain';

export default function Hero() {
    const [firstName, lastName] = personalInfo.name.split(' ');
    const stage = useRef(null);
    const landscape = useRef(null);
    const video = useRef(null);
    const actions = useRef(null);
    const socials = useRef(null);
    const [allowsMotion, setAllowsMotion] = useState(() => !matchMedia(reducedMotionQuery).matches);
    const [desktopEffects, setDesktopEffects] = useState(() => matchMedia(desktopEffectsQuery).matches);
    const [videoFailed, setVideoFailed] = useState(false);
    const showVideo = allowsMotion && desktopEffects && !videoFailed;

    useEffect(() => {
        const motion = matchMedia(reducedMotionQuery);
        const desktop = matchMedia(desktopEffectsQuery);
        const updatePreferences = () => {
            setAllowsMotion(!motion.matches);
            setDesktopEffects(desktop.matches);
        };
        motion.addEventListener('change', updatePreferences);
        desktop.addEventListener('change', updatePreferences);
        return () => {
            motion.removeEventListener('change', updatePreferences);
            desktop.removeEventListener('change', updatePreferences);
        };
    }, []);

    useEffect(() => {
        if (!allowsMotion || !desktopEffects) return;

        const root = stage.current;
        const scene = landscape.current;
        const glassElements = [actions.current, socials.current];
        const transparency = matchMedia('(prefers-reduced-transparency: reduce)');
        let instance;
        let loading = false;
        let visible = false;
        let disposed = false;

        function stopGlass() {
            root.removeAttribute('data-webgl-glass');
            instance?.destroy();
            instance = undefined;
        }

        async function updateGlass() {
            if (!visible || transparency.matches) {
                stopGlass();
                return;
            }
            if (instance || loading) return;

            loading = true;
            try {
                const [{ LiquidGlass }] = await Promise.all([
                    import('../vendor/liquidglass.mjs'),
                    scene.decode(),
                ]);
                if (disposed || !visible || transparency.matches) return;

                const glass = await LiquidGlass.init({
                    root,
                    glassElements,
                    defaults: {
                        refraction: 0.94,
                        blurAmount: 0.06,
                        chromAberration: 0.09,
                        edgeHighlight: 0.23,
                        specular: 0.26,
                        fresnel: 0.85,
                        cornerRadius: 28,
                        zRadius: 19,
                        brightness: -0.08,
                        shadowOpacity: 0.26,
                    },
                });
                if (disposed || !visible || transparency.matches) glass.destroy();
                else {
                    instance = glass;
                    root.setAttribute('data-webgl-glass', '');
                }
            } catch {
                stopGlass();
            } finally {
                loading = false;
            }
        }

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.intersectionRatio >= 0.12;
            updateGlass();
        }, { threshold: 0.12 });
        observer.observe(root);
        transparency.addEventListener('change', updateGlass);

        return () => {
            disposed = true;
            observer.disconnect();
            stopGlass();
            transparency.removeEventListener('change', updateGlass);
        };
    }, [allowsMotion, desktopEffects]);

    useEffect(() => {
        if (!showVideo) return;

        const background = video.current;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.intersectionRatio >= 0.12) background.play().catch(() => {});
            else background.pause();
        }, { threshold: 0.12 });
        observer.observe(stage.current);
        return () => observer.disconnect();
    }, [showVideo]);

    return (
        <section id="home" className="hero">
            <div className="hero-layout" ref={stage}>
                <picture className="hero-background">
                    <source media="(max-width: 768px)" srcSet={forestMobile} />
                    <img ref={landscape} className="hero-scene" src={forest} alt="" width="1672" height="941" fetchPriority="high" />
                </picture>
                {showVideo && (
                    <video
                        ref={video}
                        className="hero-scene hero-loop"
                        src={forestLoop}
                        poster={forest}
                        preload="none"
                        muted
                        loop
                        playsInline
                        tabIndex={-1}
                        aria-hidden="true"
                        onError={() => setVideoFailed(true)}
                    />
                )}
                <div className="hero-shade" aria-hidden="true" />
                <div className="hero-figure">
                    <picture className="hero-portrait">
                        <source media="(max-width: 768px)" srcSet={portraitMobile} />
                        <img src={portrait} alt={personalInfo.name} width="960" height="1280" fetchPriority="high" />
                    </picture>
                </div>
                {allowsMotion && <HeroRain lightweight={!desktopEffects} />}
                <div className="hero-haze" aria-hidden="true" />
                <div className="hero-copy">
                    <p className="eyebrow hero-role">Software engineer</p>
                    <h1>{firstName} <span>{lastName}</span></h1>
                    <p className="hero-description">{personalInfo.tagline}</p>
                </div>
                <div className="hero-actions" ref={actions}>
                    <a className="button button-primary" href="#projects">
                        View projects <HiArrowDown aria-hidden="true" />
                    </a>
                    <a className="button button-glass" href="#contact">
                        Get in touch <HiArrowUpRight aria-hidden="true" />
                    </a>
                </div>
                <div className="hero-socials" ref={socials}>
                    {personalInfo.socials.filter(social => social.label !== 'Email').map(social => (
                        <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                            <social.icon aria-hidden="true" /> {social.label}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
