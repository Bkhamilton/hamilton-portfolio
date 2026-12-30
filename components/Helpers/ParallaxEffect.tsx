"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useMotion } from "./Motion";

// Original vertical tracks, scaled to page progress so every object enters
// even on short pages. Only the station crosses the sky horizontally.
const objects = [
    { name: "uranus", x: 10, y: 66, rise: 40, size: 35, opacity: 0.6, spin: 32 },
    { name: "asteroid", x: 30, y: 142, rise: 125, size: 50, opacity: 0.8, spin: 32 },
    { name: "neptune", x: 37, y: 52, rise: 19, size: 65, opacity: 0.8 },
    { name: "mars", x: 94, y: 30, rise: 27, size: 35, opacity: 0.75, spin: 50 },
    { name: "astronaut", x: 70, y: 100, rise: 72, size: 75, opacity: 0.9, spin: 70 },
    { name: "moon", x: 30, y: 110, rise: 125, size: 65, opacity: 0.55 },
    { name: "space_station", x: 15, y: 50, rise: 30, size: 55, opacity: 0.9 },
];

export default function ParallaxEffects() {
    const layer = useRef<HTMLDivElement>(null);

    const enabled = useMotion();

    useEffect(() => {
        const nodes = Array.from(layer.current!.children) as HTMLElement[];
        if (!enabled) {
            nodes.forEach(node => node.style.removeProperty("transform"));
            return;
        }
        let frame = 0;
        let range = 1;
        const update = () => {
            frame = 0;
            const progress = Math.min(1, Math.max(0, window.scrollY / range));
            nodes.forEach((node, index) => {
                const { name, rise } = objects[index];
                const station = name === "space_station";
                const x = station ? 75 * progress : 0;
                // The station recedes from 55px to 35px in the last third.
                const scale = station ? 1 - Math.max(0, progress * 3 - 2) * 20 / 55 : 1;
                node.style.transform = `translate3d(${x}vw, ${-rise * progress}vh, 0) scale(${scale})`;
            });
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const measure = () => {
            range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            schedule();
        };
        const observer = new ResizeObserver(measure);
        observer.observe(document.body);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", measure);
        measure();
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measure);
            window.removeEventListener("scroll", schedule);
            cancelAnimationFrame(frame);
        };
    }, [enabled]);

    return (
        <div ref={layer} aria-hidden="true" className="planets">
            {objects.map(({ name, size, x, y, opacity, spin }) => (
                <div key={name} className="absolute" style={{ width: size, left: x + "%", top: y + "%", opacity }}>
                    <Image src={`/space/${name}.webp`} alt="" width={size} height={size}
                        style={{ animation: spin ? `orbit ${spin}s linear infinite` : undefined }} />
                </div>
            ))}
        </div>
    );
}
