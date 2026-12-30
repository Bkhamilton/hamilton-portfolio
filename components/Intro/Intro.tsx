import Link from "next/link";
import { MotionToggle } from "../Helpers/Motion";
import ShootingStars from "../Helpers/ShootingStars";
import Image from "next/image";
import { AiFillGithub, AiFillLinkedin, AiFillMail } from "react-icons/ai";

export default function Intro() {
    return (
        <section id="intro" className="flex min-h-[100svh] flex-col">
            <nav aria-label="Portfolio" className="flex flex-wrap items-center justify-center gap-x-6 py-6 text-sm md:justify-end">
                <a href="#experience">Experience</a>
                <a href="#projects">Projects</a>
                <a href="#about-me">About</a>
                <a href="#beyond">Beyond the code</a>
                <a href="#resume">Resume</a>
                <MotionToggle />
            </nav>
            <div className="grid flex-1 items-center gap-8 py-8 md:grid-cols-[3fr_2fr]">
                <div className="glass p-6 sm:p-10">
                    <h1 className="text-5xl leading-none sm:text-6xl lg:text-7xl">Ben Hamilton</h1>
                    <p className="display mt-3 text-lg text-cyan-200 sm:text-2xl">Software Developer</p>
                    <p className="mt-5 max-w-md text-lg text-slate-200">
                        I build web and mobile software at Carroll Enterprises using C#, .NET and Angular.
                        My lifting habit led me to build TrackLifts, now on the App Store.
                    </p>
                    <div className="my-6 flex flex-wrap items-center gap-2 text-3xl max-sm:[&>a:first-child]:basis-full max-sm:[&>a:first-child]:text-center">
                        <a href="#projects" className="action mr-3">View projects ↓</a>
                        <ShootingStars />
                        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/benkhamilton/" className="p-2"><AiFillLinkedin /></a>
                        <a aria-label="GitHub" href="https://github.com/Bkhamilton" className="p-2"><AiFillGithub /></a>
                        <a aria-label="Email Ben" href="mailto:bkhamilton310@gmail.com" className="p-2"><AiFillMail /></a>
                    </div>
                    <Link href="/experience/carroll-enterprises" className="block border-t border-white/15 pt-5 text-cyan-200">
                        My work at Carroll Enterprises →
                    </Link>
                </div>
                <div className="portrait group relative mx-auto w-28 md:w-40 lg:w-56">
                    <Image src="/logo.png" alt="Hamilton Development Studios" width={224} height={224}
                        className="aspect-square rounded-full object-cover" />
                    <span aria-hidden="true" className="absolute top-full mt-5 w-full text-center opacity-0 transition-opacity group-hover:opacity-100">Hi there!</span>
                </div>
            </div>
            <a className="mx-auto py-6 text-sm tracking-widest" href="#experience">Explore ↓</a>
        </section>
    );
}
