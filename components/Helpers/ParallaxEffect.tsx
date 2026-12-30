import Image from "next/image";
import type { Ref } from "react";

// Time is measured in Journey stops (0 = Earth, 2 = the belt, 6 = sunrise).
// Far objects cross several sections. Near rocks pass quickly in the margins.
const tracks = [
    { photo: "station", start: -0.6, end: 1.25, x: 6, dx: 43, y: 32, rise: 48, tilt: -20, turn: 30, size: 146, light: .84 },
    { photo: "astronaut", start: 0.06, end: 1.45, x: 96, dx: -16, y: 94, rise: 121, tilt: -42, turn: 105, size: 84, light: .83 },
    { photo: "ida", start: 1.1, end: 3.65, x: 97, dx: -11, y: 92, rise: 106, tilt: 16, turn: -90, size: 94, light: .67 },
    { photo: "gaspra", start: 1.65, end: 2.7, x: 2, dx: 12, y: 101, rise: 113, tilt: 30, turn: 145, size: 155, light: .8 },
    { photo: "ida", start: 2.4, end: 4.35, x: 17, dx: -15, y: 85, rise: 90, tilt: 130, turn: 62, size: 60, light: .52 },
    { photo: "hubble", start: 3.15, end: 5.55, x: 96, dx: -18, y: 96, rise: 108, tilt: -15, turn: -44, size: 130, light: .84 },
    { photo: "discovery", start: 4.65, end: 6.6, x: 2, dx: 29, y: 100, rise: 89, tilt: -63, turn: 46, size: 136, light: .87 },
];

export function positionFlybys(layer: HTMLDivElement, step: number) {
    tracks.forEach((track, index) => {
        const node = layer.children[index] as HTMLElement;
        const t = (step - track.start) / (track.end - track.start);
        if (t <= 0 || t >= 1) {
            node.style.opacity = "0";
            return;
        }
        const x = track.x + track.dx * t;
        const y = track.y - track.rise * t;
        const angle = track.tilt + track.turn * t;
        node.style.opacity = String(track.light * Math.min(1, t * 5, (1 - t) * 5));
        node.style.transform = `translate3d(${x}vw, ${y}vh, 0) translate(-50%, -50%) rotate(${angle}deg)`;
    });
}

export default function ParallaxEffects({ ref }: { ref: Ref<HTMLDivElement> }) {
    return (
        <div ref={ref} aria-hidden="true" className="flybys">
            {tracks.map(({ photo, size, start }) => (
                <Image key={start} className="absolute left-0 top-0 opacity-0"
                    src={photo === "astronaut" ? "/space/astronaut.webp" : `/orbit/${photo}.webp`}
                    alt="" width={size} height={size} loading="eager"
                    style={{ width: `min(${size}px, ${size / 11}vw)`, height: "auto" }} />
            ))}
        </div>
    );
}
