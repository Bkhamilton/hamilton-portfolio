import { MotionProvider } from "@/components/Helpers/Motion";
import ShootingStars from "@/components/Helpers/ShootingStars";
import type { Metadata } from "next";
import { Geist, Orbitron, Rajdhani } from "next/font/google";
import StarsBackground from "@/components/Helpers/StarsBackground";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const orbitron = Orbitron({ weight: "500", variable: "--font-orbitron", subsets: ["latin"] });
const rajdhani = Rajdhani({ weight: "600", variable: "--font-rajdhani", subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Ben Hamilton | Software Developer",
    description: "Explore Ben Hamilton’s web and mobile projects, technical skills and experience.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={`${sans.variable} ${orbitron.variable} ${rajdhani.variable} antialiased`}>
                <StarsBackground />
                <a className="email-rail" href="mailto:bkhamilton310@gmail.com">bkhamilton310@gmail.com</a>
                <MotionProvider>{children}</MotionProvider>
                <ShootingStars />
            </body>
        </html>
    );
}
