"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const Motion = createContext({ enabled: false, toggle: () => {} });
const key = "portfolio-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const followSystem = () => setEnabled(!preference.matches);
        followSystem();
        try {
            const saved = localStorage.getItem(key);
            if (saved !== null) setEnabled(saved === "on");
        } catch { /* Storage is optional. */ }
        preference.addEventListener("change", followSystem);
        return () => preference.removeEventListener("change", followSystem);
    }, []);

    useEffect(() => {
        document.documentElement.dataset.motion = enabled ? "on" : "off";
    }, [enabled]);

    function toggle() {
        setEnabled(!enabled);
        try {
            localStorage.setItem(key, enabled ? "off" : "on");
        } catch { /* Still allow the change in this tab. */ }
    }

    return <Motion.Provider value={{ enabled, toggle }}>{children}</Motion.Provider>;
}

export function useMotion() {
    return useContext(Motion).enabled;
}

export function MotionToggle() {
    const { enabled, toggle } = useContext(Motion);
    return (
        <button type="button" aria-label="Sky motion" aria-pressed={enabled} onClick={toggle}
            className="py-3 text-sm text-cyan-200 hover:text-white">
            Motion {enabled ? "on" : "off"}
        </button>
    );
}
