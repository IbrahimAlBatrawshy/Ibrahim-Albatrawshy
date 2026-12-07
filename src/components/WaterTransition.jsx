import { useEffect, useRef } from 'react';
import cherryGrove from '../assets/cherry-grove.webp';
import { createWaterRenderer, dropFallSeconds } from './waterRenderer';

export default function WaterTransition() {
    const landscape = useRef(null);
    const canvas = useRef(null);
    const drop = useRef(null);

    useEffect(() => {
        const element = landscape.current;
        const output = canvas.current;
        const impact = drop.current;
        const motion = matchMedia('(prefers-reduced-motion: no-preference)');
        const image = new Image();
        let renderer;
        let initializing = false;
        let disposed = false;
        let frame = 0;
        let started = null;

        function draw(now) {
            frame = 0;
            if (!motion.matches) return;

            const bounds = element.getBoundingClientRect();
            const viewport = window.innerHeight;
            if (bounds.top >= viewport) {
                started = null;
                element.removeAttribute('data-rippling');
                return;
            }
            if (bounds.bottom <= 0) return;

            if (started === null && bounds.top <= viewport * 0.94 && bounds.top > -viewport * 0.35) {
                started = now;
                element.setAttribute('data-rippling', '');
            }
            const seconds = started === null ? 6 : (now - started) / 1000;
            const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - viewport)));
            const painted = renderer?.draw(seconds, progress, impact.offsetTop / Math.max(1, output.clientHeight));
            if (painted && !element.hasAttribute('data-water-renderer')) {
                element.setAttribute('data-water-renderer', '');
            }
            if (started !== null && seconds < dropFallSeconds + 4.8) schedule();
        }

        function schedule() {
            if (motion.matches && !frame) frame = requestAnimationFrame(draw);
        }

        async function syncMotion() {
            if (!motion.matches) {
                cancelAnimationFrame(frame);
                frame = 0;
                started = null;
                element.removeAttribute('data-rippling');
                element.removeAttribute('data-water-renderer');
                renderer?.destroy();
                renderer = undefined;
                return;
            }
            schedule();
            if (initializing || renderer) return;

            initializing = true;
            try {
                image.src = cherryGrove;
                await image.decode();
                if (disposed || !motion.matches) return;
                renderer = createWaterRenderer(output, image);
                schedule();
            } catch {
                element.removeAttribute('data-water-renderer');
            } finally {
                initializing = false;
            }
        }

        function handleContextLoss(event) {
            event.preventDefault();
            renderer = undefined;
            element.removeAttribute('data-water-renderer');
        }

        const size = new ResizeObserver(schedule);
        size.observe(element);
        size.observe(output);
        window.addEventListener('scroll', schedule, { passive: true });
        motion.addEventListener('change', syncMotion);
        output.addEventListener('webglcontextlost', handleContextLoss);
        output.addEventListener('webglcontextrestored', syncMotion);
        syncMotion();

        return () => {
            disposed = true;
            cancelAnimationFrame(frame);
            renderer?.destroy();
            size.disconnect();
            window.removeEventListener('scroll', schedule);
            motion.removeEventListener('change', syncMotion);
            output.removeEventListener('webglcontextlost', handleContextLoss);
            output.removeEventListener('webglcontextrestored', syncMotion);
        };
    }, []);

    return (
        <div ref={landscape} className="water-transition" style={{ '--water-fall-time': `${dropFallSeconds}s` }} aria-hidden="true">
            <div className="landscape-view water-backdrop">
                <div className="water-window"><canvas ref={canvas} /></div>
                <span className="water-ripples">
                    <span />
                    <span />
                    <span />
                </span>
            </div>
            <span className="water-drop" ref={drop} />
        </div>
    );
}
