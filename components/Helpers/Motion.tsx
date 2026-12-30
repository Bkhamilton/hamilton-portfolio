"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const Motion = createContext({ enabled: true, toggle: () => {} });
const key = "portfolio-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
    const [enabled, setEnabled] = useState(true);

    useEffect(() => {
        // Only an explicit choice in this portfolio overrides the default.
        try {
            if (localStorage.getItem(key) === "off") setEnabled(false);
        } catch { /* Storage is optional. */ }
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
            className="rounded-full border border-cyan-200/40 px-4 py-2 text-sm text-cyan-200 hover:bg-cyan-200/10">
            {enabled ? "Pause motion" : "Enable motion"}
        </button>
    );
}
