"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// Start position and total travel are percentages of the viewport.
const objects = [
    { src: "/space/uranus.webp", x: 10, y: 66, dx: -5, dy: -19, size: 35, opacity: 0.55, spin: 32 },
    { src: "/space/asteroid.webp", x: 28, y: 112, dx: 24, dy: -92, size: 50, opacity: 0.8, spin: 32 },
    { src: "/space/neptune.webp", x: 43, y: 14, dx: -8, dy: -11, size: 65, opacity: 0.8 },
    { src: "/space/mars.webp", x: 95, y: 30, dx: -6, dy: -18, size: 35, opacity: 0.7, spin: 50 },
    { src: "/space/astronaut.webp", x: 73, y: 96, dx: 14, dy: -64, size: 75, opacity: 0.9, spin: 70 },
    { src: "/space/moon.webp", x: 30, y: 108, dx: -21, dy: -78, size: 65, opacity: 0.5 },
    { src: "/space/space_station.webp", x: 4, y: 50, dx: 88, dy: -29, size: 55, opacity: 0.85, shrink: 0.36 },
];

export default function ParallaxEffects() {
    const layer = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const nodes = Array.from(layer.current!.children) as HTMLElement[];
        const motion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
        let frame = 0;
        let range = 1;
        const update = () => {
            frame = 0;
            const progress = Math.min(1, Math.max(0, window.scrollY / range));
            nodes.forEach((node, index) => {
                const { dx, dy, shrink = 0 } = objects[index];
                node.style.transform = `translate3d(${dx * progress}vw, ${dy * progress}vh, 0) scale(${1 - shrink * progress})`;
            });
        };
        const schedule = () => {
            if (motion.matches && !frame) frame = requestAnimationFrame(update);
        };
        const measure = () => {
            range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            schedule();
        };
        const configure = () => {
            window.removeEventListener("scroll", schedule);
            cancelAnimationFrame(frame);
            frame = 0;
            if (motion.matches) {
                window.addEventListener("scroll", schedule, { passive: true });
                measure();
            } else {
                nodes.forEach(node => node.style.removeProperty("transform"));
            }
        };

        const observer = new ResizeObserver(measure);
        observer.observe(document.body);
        motion.addEventListener("change", configure);
        window.addEventListener("resize", measure);
        configure();
        return () => {
            observer.disconnect();
            motion.removeEventListener("change", configure);
            window.removeEventListener("resize", measure);
            window.removeEventListener("scroll", schedule);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={layer} aria-hidden="true" className="planets hidden md:block">
            {objects.map(({ src, size, x, y, opacity, spin }) => (
                <div key={src} className="absolute" style={{ left: x + "%", top: y + "%", opacity }}>
                    <Image src={src} alt="" width={size} height={size}
                        style={{ animation: spin ? `orbit ${spin}s linear infinite` : undefined }} />
                </div>
            ))}
        </div>
    );
}
