import { useEffect, useRef } from 'react';

export default function HeroRain({ lightweight }) {
    const canvas = useRef(null);

    useEffect(() => {
        const surface = canvas.current;
        const context = surface.getContext('2d');
        if (!context) return;

        let drops = [];
        let width = 0;
        let height = 0;
        let frame = 0;
        let previousTime = 0;

        function resize() {
            width = surface.clientWidth;
            height = surface.clientHeight;
            const scale = lightweight ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.3, 1600 / Math.max(1, width));
            surface.width = Math.round(width * scale);
            surface.height = Math.round(height * scale);
            context.setTransform(scale, 0, 0, scale, 0, 0);
            context.strokeStyle = '#d5ecdf';
            context.lineCap = 'round';
            const density = lightweight ? 11000 : 5700;
            drops = Array.from({ length: Math.min(190, Math.round(width * height / density)) }, () => ({
                x: Math.random() * (width + 80),
                y: Math.random() * height,
                depth: Math.random(),
            }));
        }

        function draw(time) {
            frame = requestAnimationFrame(draw);
            if (lightweight && previousTime && time - previousTime < 31) return;

            const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16;
            previousTime = time;
            context.clearRect(0, 0, width, height);

            for (const drop of drops) {
                const travel = elapsed * (0.35 + drop.depth * 0.74);
                const length = 9 + drop.depth * 25;
                drop.y += travel;
                drop.x -= travel * 0.20;
                if (drop.y > height + length || drop.x < -10) {
                    drop.y = -length;
                    drop.x = Math.random() * (width + 90);
                }

                context.globalAlpha = 0.10 + drop.depth * 0.24;
                context.lineWidth = 0.45 + drop.depth * 0.59;
                context.beginPath();
                context.moveTo(drop.x, drop.y);
                context.lineTo(drop.x + length * 0.20, drop.y - length);
                context.stroke();
            }
        }

        const size = new ResizeObserver(resize);
        size.observe(surface);
        const visibility = new IntersectionObserver(([entry]) => {
            if (entry.intersectionRatio >= 0.12) {
                if (!frame) frame = requestAnimationFrame(draw);
            } else {
                cancelAnimationFrame(frame);
                frame = 0;
                previousTime = 0;
            }
        }, { threshold: 0.12 });
        visibility.observe(surface);
        resize();

        return () => {
            cancelAnimationFrame(frame);
            size.disconnect();
            visibility.disconnect();
        };
    }, [lightweight]);

    return <canvas ref={canvas} className="hero-rain" data-dynamic="" aria-hidden="true" />;
}
