import { useEffect, useRef } from 'react';

const width = 104;
const height = 88;
const charcoal = '#252b35';

function ellipse(context, x, y, radiusX, radiusY, color, angle = 0) {
    context.fillStyle = color;
    context.beginPath();
    context.ellipse(x, y, radiusX, radiusY, angle, 0, Math.PI * 2);
    context.fill();
}

function drawLeg(context, x, y, phase, energy, color) {
    const lift = Math.max(0, Math.sin(phase)) * energy;
    const step = Math.cos(phase) * energy;
    const pawX = x + step * 9;
    const pawY = y + 15 - lift * 8;
    context.strokeStyle = color;
    context.lineWidth = 10;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(x, y);
    context.quadraticCurveTo(x - 2, y + 8, pawX, pawY);
    context.stroke();
    ellipse(context, pawX + 2, pawY, 6, 4.5, color);
}

function drawPanda(context, facing, phase, energy) {
    context.clearRect(0, 0, width, height);
    ellipse(context, 52, 79, 36, 5 - energy, '#151e2738');
    context.save();
    if (facing === -1) {
        context.translate(width, 0);
        context.scale(-1, 1);
    }
    context.translate(0, -Math.abs(Math.sin(phase)) * energy * 3);

    drawLeg(context, 33, 59, phase + Math.PI, energy, '#414651');
    drawLeg(context, 58, 59, phase, energy, '#414651');
    ellipse(context, 18, 48, 7, 6, charcoal, -.3);
    ellipse(context, 43, 51, 26, 18, '#e6dfcf', -.08);
    ellipse(context, 40, 46, 23, 13, '#fff7e9', -.12);
    ellipse(context, 57, 52, 13, 17, charcoal, -.24);
    drawLeg(context, 30, 60, phase, energy, charcoal);
    drawLeg(context, 60, 59, phase + Math.PI, energy, charcoal);

    ellipse(context, 57, 23, 8, 8, charcoal);
    ellipse(context, 82, 23, 7.5, 7.5, charcoal);
    ellipse(context, 57, 23, 4.5, 4.5, '#515565');
    ellipse(context, 83, 23, 4, 4, '#515565');
    ellipse(context, 70, 39, 20, 16, '#fff8eb', .14);
    ellipse(context, 65, 40, 6, 7, charcoal, .46);
    ellipse(context, 82, 40, 4, 5.5, charcoal, -.39);
    ellipse(context, 67, 38, 1.7, 1.9, '#fff');
    ellipse(context, 83, 38.5, 1.25, 1.6, '#fff');
    ellipse(context, 72, 48, 3, 1.6, '#e4a7a0');
    ellipse(context, 81, 46, 3.4, 2.15, charcoal);
    context.beginPath();
    context.strokeStyle = charcoal;
    context.lineWidth = 1.2;
    context.moveTo(81, 48);
    context.quadraticCurveTo(80, 51, 77, 50);
    context.stroke();
    context.restore();
}

export default function CursorPanda() {
    const canvas = useRef(null);

    useEffect(() => {
        const character = canvas.current;
        const context = character.getContext('2d');
        if (!context) return;

        const scale = Math.min(window.devicePixelRatio || 1, 2);
        character.width = Math.round(width * scale);
        character.height = Math.round(height * scale);
        context.scale(character.width / width, character.height / height);

        const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
        let frame = 0;
        let lastTime = 0;
        let x = 0;
        let y = 0;
        let targetX = 0;
        let targetY = 0;
        let facing = 1;
        let phase = 0;

        function update(time) {
            frame = 0;
            const elapsed = lastTime ? Math.min(time - lastTime, 32) : 16;
            lastTime = time;
            const dx = targetX - x;
            const dy = targetY - y;
            const distance = Math.hypot(dx, dy);
            const moving = distance > 1;
            const follow = 1 - Math.exp(-elapsed / 115);
            const speed = (distance * follow) / elapsed;

            if (Math.abs(dx) > 7) facing = Math.sign(dx);
            x = moving ? x + dx * follow : targetX;
            y = moving ? y + dy * follow : targetY;
            phase += elapsed * Math.min(.023, speed * .04);
            character.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            drawPanda(context, facing, phase, moving ? Math.min(1, speed * 2.4) : 0);

            if (moving) frame = requestAnimationFrame(update);
            else lastTime = 0;
        }

        function followPointer(event) {
            if (!motion.matches || event.pointerType !== 'mouse') return;

            targetX = Math.max(0, Math.min(window.innerWidth - width, event.clientX - width / 2));
            targetY = Math.max(0, Math.min(window.innerHeight - height, event.clientY + 12));
            if (character.hidden) {
                x = targetX;
                y = targetY;
                character.hidden = false;
            }
            if (!frame) frame = requestAnimationFrame(update);
        }

        function hide() {
            cancelAnimationFrame(frame);
            frame = 0;
            lastTime = 0;
            character.hidden = true;
        }

        function leaveWindow(event) {
            if (!event.relatedTarget) hide();
        }

        window.addEventListener('pointermove', followPointer, { passive: true });
        window.addEventListener('pointerout', leaveWindow);
        window.addEventListener('blur', hide);
        window.addEventListener('resize', hide);
        motion.addEventListener('change', hide);

        return () => {
            hide();
            window.removeEventListener('pointermove', followPointer);
            window.removeEventListener('pointerout', leaveWindow);
            window.removeEventListener('blur', hide);
            window.removeEventListener('resize', hide);
            motion.removeEventListener('change', hide);
        };
    }, []);

    return <canvas ref={canvas} className="cursor-panda" width={width} height={height} hidden aria-hidden="true" />;
}
