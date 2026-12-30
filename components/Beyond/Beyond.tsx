"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { IoBarbell, IoBasketball, IoDice, IoGameController, IoTelescope } from "react-icons/io5";
import styles from "./Beyond.module.css";

const interests = [
    {
        name: "Astronomy", icon: IoTelescope, color: "#8be9ff", x: 50, y: 10,
        title: "A telescope image is bigger than my desktop.",
        story: "When I download a huge mosaic of the night sky, fitting it all on one screen hides the little galaxies I want to see. So I wrote a Windows tool that picks a different patch of sky for each monitor, sized to that display.",
        project: "Background Randomizer", slug: "Background-Randomizer",
    },
    {
        name: "Basketball", icon: IoBasketball, color: "#ffb480", x: 85, y: 37,
        title: "My other favorite place to talk numbers.",
        story: "I co-host The Double Double, an NBA podcast. Give me a draft class and I’ll happily spend an evening building a big board. I built the podcast website too, so the show has a home outside the recording session.",
        project: "The Double Double", slug: "Double-Double-Website",
    },
    {
        name: "Lifting", icon: IoBarbell, color: "#ff99b6", x: 72, y: 81,
        title: "What did I lift last time?",
        story: "That’s the question I want answered between sets. A week later, I’m looking for patterns in how often I train each muscle group. I built TrackLifts to give me both views of the same workout history, then published it on the App Store.",
        project: "TrackLifts", slug: "TrackLifts",
    },
    {
        name: "Game design", icon: IoGameController, color: "#b6a2ff", x: 28, y: 81,
        title: "What makes a puzzle hard?",
        story: "A friend and I built a collection of mobile games. One of my favorite problems in it is grading Sudoku boards. Two puzzles can have the same number of empty squares and need completely different solving techniques.",
        project: "Game Library", slug: "Game-Library",
    },
    {
        name: "Probability", icon: IoDice, color: "#85edc5", x: 15, y: 37,
        title: "How much of a winning streak is luck?",
        story: "I use simulations to test whether a strategy in a game I’m building is too powerful or just had a good run. I’m drawn to the same uncertainty in basketball, where I’ve explored using past results to predict NBA games.",
        project: "NBA Analysis", slug: "NBA-Analysis",
    },
];

export default function Beyond() {
    const [selected, select] = useState(0);
    const current = interests[selected];

    return (
        <section id="beyond" aria-labelledby="beyond-title" className="py-12 md:py-20">
            <h2 id="beyond-title">Beyond the code</h2>
            <p className="mb-7 mt-3 text-slate-300">Pick an interest to see what I built around it.</p>
            <div className={styles.scene} style={{ "--accent": current.color } as CSSProperties}>
                <div className={styles.map} role="radiogroup" aria-label="Interests">
                    <div aria-hidden="true" className={styles.orbit} />
                    <div aria-hidden="true" className={styles.planet}>
                        <div className={styles.sphere} />
                    </div>
                    {interests.map(({ name, icon: Icon, color, x, y, project }, index) => (
                        <label key={name} className={styles.choice}
                            style={{ left: x + "%", top: y + "%", "--tint": color } as CSSProperties}>
                            <input type="radio" name="interest" value={name} className="sr-only"
                                checked={selected === index} onChange={() => select(index)}
                                aria-controls="interest-story" />
                            <span className={styles.badge}><Icon aria-hidden="true" /></span>
                            <span className={styles.label}>{name}</span>
                            <span aria-hidden="true" className={styles.preview}>{project}</span>
                        </label>
                    ))}
                </div>
                <div id="interest-story" className={styles.story} aria-live="polite" aria-atomic="true">
                    <p className={styles.category}>0{selected + 1} / 05 &nbsp; · &nbsp; {current.name}</p>
                    <h3 className="mt-4 text-3xl leading-tight sm:text-4xl">{current.title}</h3>
                    <p className="mb-6 mt-4 leading-relaxed text-slate-200">{current.story}</p>
                    <Link href={`/my-projects/${current.slug}`} className={styles.link}>
                        Explore {current.project} →
                    </Link>
                </div>
            </div>
        </section>
    );
}
