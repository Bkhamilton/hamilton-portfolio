"use client";

import { useEffect, useRef } from "react";

export default function StarsBackground() {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const sky = canvas.current;
        const ctx = sky?.getContext("2d");
        if (!sky || !ctx) return;

        // Only rasterize on size changes. A stable seed keeps the sky in place.
        const draw = () => {
            const width = sky.clientWidth;
            const height = sky.clientHeight;
            if (!width || !height) return;
            const ratio = Math.min(window.devicePixelRatio, 2, Math.sqrt(5000000 / (width * height)));
            sky.width = Math.round(width * ratio);
            sky.height = Math.round(height * ratio);
            ctx.scale(ratio, ratio);
            let seed = 310;
            const random = () => {
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                return seed / 4294967296;
            };
            const count = Math.min(2600, Math.ceil(width * height / 1250));
            const colors = ["#edf7ff", "#bfdcff", "#fff1cf", "#a9caff"];
            for (let i = 0; i < count; i++) {
                const x = random() * width;
                const y = random() * height;
                const radius = 0.42 + Math.pow(random(), 6) * 1.15;
                ctx.fillStyle = colors[Math.floor(random() * colors.length)];
                ctx.globalAlpha = 0.25 + random() * 0.68;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fill();
                if (radius > 1.45) {
                    ctx.globalAlpha = 0.3;
                    ctx.fillRect(x - 4, y - 0.4, 8, 0.8);
                    ctx.fillRect(x - 0.4, y - 4, 0.8, 8);
                }
            }
        };

        const observer = new ResizeObserver(draw);
        observer.observe(sky);
        return () => observer.disconnect();
    }, []);

    return (
        <div aria-hidden="true" className="sky">
            <canvas ref={canvas} className="w-full h-full" />
            {Array.from({ length: 18 }, (_, i) => (
                <span key={i} className="glint" style={{
                    left: (i * 37 + 4) % 100 + "%",
                    top: (i * 53 + 11) % 100 + "%",
                    animationDelay: -i * 0.73 + "s",
                    animationDuration: 4 + i % 5 + "s",
                }} />
            ))}
        </div>
    );
}
