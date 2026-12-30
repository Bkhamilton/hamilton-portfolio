import { MotionToggle } from "../Helpers/Motion";
import ShootingStars from "../Helpers/ShootingStars";
import Image from "next/image";
import { AiFillGithub, AiFillLinkedin, AiFillMail } from "react-icons/ai";

export default function Intro() {
    return (
        <section id="intro" className="flex min-h-[100svh] flex-col">
            <nav aria-label="Portfolio" className="flex flex-wrap items-center justify-center gap-x-6 py-6 text-sm md:justify-end">
                <a href="#about-me">Services</a>
                <a href="#my-stack">Stack</a>
                <a href="#my-work">Work</a>
                <a href="#resume">Resume</a>
                <MotionToggle />
            </nav>
            <div className="grid flex-1 items-center gap-8 py-8 md:grid-cols-[3fr_2fr]">
                <div className="glass p-6 sm:p-10">
                    <h1 className="text-5xl leading-none sm:text-6xl lg:text-8xl">Ben Hamilton</h1>
                    <p className="display mt-3 text-lg text-cyan-200 sm:text-2xl">Software Developer</p>
                    <p className="mt-5 max-w-md text-lg text-slate-200">
                        I build websites and mobile apps, from a workout tracker for lifters to a home for my NBA podcast.
                    </p>
                    <div className="my-6 flex flex-wrap items-center gap-2 text-3xl">
                        <a href="#projects" className="action mr-3">View projects ↓</a>
                        <ShootingStars />
                        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/benkhamilton/" className="p-2"><AiFillLinkedin /></a>
                        <a aria-label="GitHub" href="https://github.com/Bkhamilton" className="p-2"><AiFillGithub /></a>
                        <a aria-label="Email Ben" href="mailto:bkhamilton310@gmail.com" className="p-2"><AiFillMail /></a>
                    </div>
                    <a className="block border-t border-white/15 pt-4 text-sm" href="https://github.com/Bkhamilton">
                        GitHub contributions ↗
                        <Image unoptimized src="https://ghchart.rshah.org/76dbe8/Bkhamilton"
                            alt="" width={722} height={112} className="mt-3 h-auto w-full rounded bg-slate-100 p-2" />
                    </a>
                </div>
                <div className="portrait group relative mx-auto w-28 md:w-40 lg:w-56">
                    <Image src="/logo.png" alt="Ben Hamilton" width={224} height={224}
                        className="aspect-square rounded-full object-cover" />
                    <span aria-hidden="true" className="absolute top-full mt-5 w-full text-center opacity-0 transition-opacity group-hover:opacity-100">Hi there!</span>
                </div>
            </div>
            <a className="mx-auto py-6 text-sm tracking-widest" href="#about-me">Explore ↓</a>
        </section>
    );
}
