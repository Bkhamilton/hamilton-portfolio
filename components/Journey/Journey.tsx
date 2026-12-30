"use client";

import { useEffect, useRef, useState } from "react";
import ParallaxEffects, { positionFlybys } from "../Helpers/ParallaxEffect";
import { useMotion } from "../Helpers/Motion";
import styles from "./Journey.module.css";

const stops = [
    { id: "intro", label: "Introduction", scene: "earth" },
    { id: "experience", label: "Experience", scene: "mars" },
    { id: "projects", label: "Featured projects", scene: "belt" },
    { id: "more-projects", label: "More projects", scene: "jupiter" },
    { id: "about-me", label: "About & skills", scene: "aurora" },
    { id: "beyond", label: "Beyond the code", scene: "nebula" },
    { id: "resume", label: "Resume & contact", scene: "sunrise" },
];

function Ship() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 36" width="22" height="33">
            <path fill="#57dfff" d="M9 10 12 0l3 10z" />
            <path fill="#62a9dc" d="M9 12 2 10v8l7 7h6l7-7v-8l-7 2z" />
            <path fill="#e0f7ff" d="M8 8h8l1 12q0 9-5 15-5-6-5-15z" />
            <path fill="#86b2d6" d="M12 8h4l1 12q0 9-5 15z" />
            <circle cx="12" cy="20" r="3.3" fill="#102a50" stroke="#56eaff" />
        </svg>
    );
}

// A stable scattering of rocks that reuses the existing optimized artwork.
function Belt() {
    return Array.from({ length: 32 }, (_, i) => (
        <i key={i} style={{
            left: (i * 31) % 101 + "%",
            top: (i * 17) % 35 + "%",
            width: 8 + (i * 13) % 33,
            opacity: 0.32 + (i % 5) / 8,
            transform: `translateY(${(i * 31) % 101 * 0.48}vh) rotate(${i * 83}deg)`,
        }} />
    ));
}

export default function Journey() {
    const [active, setActive] = useState(0);
    const [open, setOpen] = useState(false);
    const route = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const ship = useRef<HTMLDivElement>(null);
    const flybys = useRef<HTMLDivElement>(null);
    const motion = useMotion();

    useEffect(() => {
        const sections = stops.map(stop => document.getElementById(stop.id)!);
        const last = sections.length - 1;
        let positions: number[] = [];
        let frame = 0;
        let previous = -1;

        function update() {
            frame = 0;
            const y = Math.max(0, window.scrollY);
            // The next stop becomes current as its heading enters the reading area.
            const marker = y + window.innerHeight * 0.3;
            let index = 0;
            while (index < last && positions[index + 1] <= marker) index++;
            if (index !== previous) {
                previous = index;
                setActive(index);
            }
            if (!ship.current || !route.current) return;
            let step = index;
            if (motion) {
                step = 0;
                while (step < last && y >= positions[step + 1]) step++;
                if (step < last) {
                    step += (y - positions[step]) / (positions[step + 1] - positions[step]);
                }
            }
            if (flybys.current) positionFlybys(flybys.current, step);
            ship.current.style.transform = `translateY(${100 * step / last}%)`;
            route.current.style.setProperty("--progress", String(step / last));
        }

        function schedule() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        function measure() {
            const bottom = document.documentElement.scrollHeight - window.innerHeight;
            const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            positions = sections.map((section, i) => i === last ? bottom :
                Math.max(0, section.getBoundingClientRect().top + window.scrollY - padding));
            schedule();
        }

        const observer = new ResizeObserver(measure);
        sections.forEach(section => observer.observe(section));
        window.addEventListener("resize", measure);
        window.addEventListener("scroll", schedule, { passive: true });
        measure();
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measure);
            window.removeEventListener("scroll", schedule);
            cancelAnimationFrame(frame);
        };
    }, [motion]);

    useEffect(() => {
        if (!open) return;
        function dismiss(event: PointerEvent) {
            if (!route.current?.contains(event.target as Node)) setOpen(false);
        }
        document.addEventListener("pointerdown", dismiss);
        return () => document.removeEventListener("pointerdown", dismiss);
    }, [open]);

    return (
        <>
            <div className={styles.sky} aria-hidden="true">
                {stops.map(({ scene }, i) => (
                    <div key={scene} className={styles[scene]} data-visible={active === i}>
                        {scene === "belt" && <Belt />}
                    </div>
                ))}
            </div>
            <ParallaxEffects ref={flybys} />
            <div ref={route} role="navigation" aria-label="Section navigation" className={styles.route}
                onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
                }}
                onKeyDown={event => {
                    if (open && event.key === "Escape") {
                        setOpen(false);
                        trigger.current?.focus();
                    }
                }}>
                <button type="button" ref={trigger} className={styles.trigger}
                    aria-expanded={open} aria-controls="journey-links" onClick={() => setOpen(!open)}>
                    <Ship />
                    {stops[active].label}
                    <span>Sections {open ? "×" : "⌃"}</span>
                </button>
                <div className={styles.links} id="journey-links" data-open={open}>
                    <div className={styles.track} aria-hidden="true">
                        <div ref={ship}><Ship /></div>
                    </div>
                    {stops.map(({ id, label, scene }, index) => (
                        <a key={id} href={`#${id}`} aria-label={label} aria-current={active === index ? "location" : undefined}
                            onClick={() => setOpen(false)}>
                            <span className={styles.world} data-world={scene} aria-hidden="true" />
                            <span className={styles.label}>{label}</span>
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}
