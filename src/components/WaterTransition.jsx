import { useEffect, useRef } from 'react';
import cherryGrove from '../assets/cherry-grove.webp';
import { desktopEffectsQuery, dropFallSeconds, reducedMotionQuery } from '../motion';

export default function WaterTransition() {
    const landscape = useRef(null);
    const canvas = useRef(null);
    const impactPoint = useRef(null);

    useEffect(() => {
        const element = landscape.current;
        const output = canvas.current;
        const impact = impactPoint.current;
        const motion = matchMedia(reducedMotionQuery);
        const desktop = matchMedia(desktopEffectsQuery);
        let renderer;
        let initializing = false;
        let disposed = false;
        let nearby = false;
        let frame = 0;
        let started = null;

        function draw(now) {
            frame = 0;
            const bounds = element.getBoundingClientRect();
            const viewport = window.innerHeight;
            if (bounds.top >= viewport || bounds.bottom <= 0) return;

            const seconds = started === null ? 6 : Math.max(0, now - started) / 1000;
            const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - viewport)));
            const painted = renderer.draw(seconds, progress, impact.offsetTop / Math.max(1, output.clientHeight));
            if (painted && !element.hasAttribute('data-water-renderer')) {
                element.setAttribute('data-water-renderer', '');
            }
            if (started !== null && seconds < dropFallSeconds + 3.6) schedule();
        }

        function schedule() {
            if (nearby && renderer && !frame) frame = requestAnimationFrame(draw);
        }

        async function syncRenderer() {
            if (motion.matches || !desktop.matches) {
                cancelAnimationFrame(frame);
                frame = 0;
                element.removeAttribute('data-water-renderer');
                renderer?.destroy();
                renderer = undefined;
                return;
            }
            if (!nearby || initializing || renderer) return;

            initializing = true;
            try {
                const image = new Image();
                image.src = cherryGrove;
                const [{ createWaterRenderer }] = await Promise.all([import('./waterRenderer'), image.decode()]);
                if (disposed || !nearby || motion.matches || !desktop.matches) return;
                renderer = createWaterRenderer(output, image);
                schedule();
            } catch {
                element.removeAttribute('data-water-renderer');
            } finally {
                initializing = false;
            }
        }

        function resetRipple() {
            started = null;
            element.removeAttribute('data-rippling');
        }

        function updatePreferences() {
            if (motion.matches) resetRipple();
            syncRenderer();
        }

        function handleContextLoss(event) {
            event.preventDefault();
            cancelAnimationFrame(frame);
            frame = 0;
            renderer = undefined;
            element.removeAttribute('data-water-renderer');
        }

        const visibility = new IntersectionObserver(([entry]) => {
            nearby = entry.isIntersecting;
            if (!nearby) return;
            element.setAttribute('data-landscape-ready', '');
            syncRenderer();
            schedule();
        }, { rootMargin: '240px 0px' });
        visibility.observe(element);

        const dropVisibility = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !motion.matches && started === null) {
                started = performance.now();
                element.setAttribute('data-rippling', '');
                schedule();
            } else if (entry.rootBounds && entry.boundingClientRect.top >= entry.rootBounds.bottom) {
                resetRipple();
            }
        });
        dropVisibility.observe(impact);

        const size = new ResizeObserver(schedule);
        size.observe(output);
        window.addEventListener('scroll', schedule, { passive: true });
        motion.addEventListener('change', updatePreferences);
        desktop.addEventListener('change', updatePreferences);
        output.addEventListener('webglcontextlost', handleContextLoss);
        output.addEventListener('webglcontextrestored', syncRenderer);

        return () => {
            disposed = true;
            cancelAnimationFrame(frame);
            renderer?.destroy();
            visibility.disconnect();
            dropVisibility.disconnect();
            size.disconnect();
            window.removeEventListener('scroll', schedule);
            motion.removeEventListener('change', updatePreferences);
            desktop.removeEventListener('change', updatePreferences);
            output.removeEventListener('webglcontextlost', handleContextLoss);
            output.removeEventListener('webglcontextrestored', syncRenderer);
        };
    }, []);

    return (
        <div ref={landscape} className="water-transition" style={{ '--water-fall-time': `${dropFallSeconds}s` }} aria-hidden="true">
            <div className="landscape-view">
                <div className="water-window"><canvas ref={canvas} /></div>
            </div>
            <div className="forest-mist" />
            <div className="water-impact" ref={impactPoint}>
                <span className="water-drop" />
                <span className="water-splash" />
                <span className="water-ripples">
                    <span />
                    <span />
                    <span />
                </span>
            </div>
        </div>
    );
}
