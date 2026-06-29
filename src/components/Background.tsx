import { useEffect, useRef } from "react";
import "./Background.css";

/**
 * Lightweight interactive background: floating particles + constellation
 * lines drawn on a canvas, layered over morphing gradients and a grid.
 * Particles drift gently toward the cursor for subtle parallax.
 */
export default function Background() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d")!;
        let raf = 0;
        let w = (canvas.width = window.innerWidth);
        let h = (canvas.height = window.innerHeight);
        const mouse = { x: w / 2, y: h / 2 };

        const count = Math.min(70, Math.floor(w / 22));
        const dots = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            r: Math.random() * 1.8 + 0.6,
        }));

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        const onMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            dots.forEach((d, i) => {
                d.x += d.vx + (mouse.x - w / 2) * 0.00002;
                d.y += d.vy + (mouse.y - h / 2) * 0.00002;
                if (d.x < 0 || d.x > w) d.vx *= -1;
                if (d.y < 0 || d.y > h) d.vy *= -1;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(127,220,177,0.6)";
                ctx.fill();
                for (let j = i + 1; j < dots.length; j++) {
                    const o = dots[j];
                    const dist = Math.hypot(d.x - o.x, d.y - o.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(d.x, d.y);
                        ctx.lineTo(o.x, o.y);
                        ctx.strokeStyle = `rgba(28,138,94,${0.12 * (1 - dist / 130)})`;
                        ctx.stroke();
                    }
                }
            });
            raf = requestAnimationFrame(draw);
        };

        draw();
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMove);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
        };
    }, []);

    return (
        <div className="bg-layer">
            <div className="bg-gradient" />
            <div className="bg-grid" />
            <canvas ref={canvasRef} className="bg-canvas" />
        </div>
    );
}
