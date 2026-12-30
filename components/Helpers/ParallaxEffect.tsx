"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import Image from "next/image";
import { useMotion } from "./Motion";

// Keep distinct vertical tracks in the open sky beside the content.
// The station moves across the viewport and recedes in the last third.
const objects = [
    { name: "uranus", x: 2, y: 77, rise: 46, size: 35, opacity: 0.6, spin: 32 },
    { name: "asteroid", x: 23, y: 142, rise: 125, size: 50, opacity: 0.8, spin: 32 },
    { name: "neptune", x: 59, y: 44, rise: 29, size: 65, opacity: 0.8 },
    { name: "mars", x: 95, y: 48, rise: 43, size: 35, opacity: 0.75, spin: 50 },
    { name: "astronaut", x: 92, y: 96, rise: 73, size: 75, opacity: 0.9, spin: 70 },
    { name: "moon", x: 5, y: 110, rise: 125, size: 65, opacity: 0.55 },
    { name: "space_station", x: 7, y: 82, rise: 66, size: 55, opacity: 0.9 },
];

export default function ParallaxEffects() {
    const layer = useRef<HTMLDivElement>(null);

    const enabled = useMotion();

    useEffect(() => {
        // Browsers without scroll timelines use the same paths on scroll.
        if (CSS.supports("animation-timeline: scroll(root block)")) return;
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
                const x = station ? 82 * progress : 0;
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
            {objects.map(({ name, size, x, y, opacity, spin, rise }) => (
                <div key={name} className="sky-object" style={{
                    width: size, left: x + "%", top: y + "%", opacity,
                    "--travel": -rise + "vh",
                    "--cross": name === "space_station" ? "82vw" : "0vw",
                    "--end-scale": name === "space_station" ? 35 / 55 : 1,
                } as CSSProperties}>
                    <Image src={`/space/${name}.webp`} alt="" loading="eager" width={size} height={size}
                        style={{ animation: spin ? `orbit ${spin}s linear infinite` : undefined }} />
                </div>
            ))}
        </div>
    );
}
