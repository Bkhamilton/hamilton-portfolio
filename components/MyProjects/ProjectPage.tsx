import { MotionToggle } from "../Helpers/Motion";
import Image from "next/image";
import Link from "next/link";
import ShootingStars from "../Helpers/ShootingStars";
import ProjectDisplay from "./ProjectDisplay";

interface Project {
    title: string;
    date: string;
    description: string;
    link: string;
    image: string;
}

export default function ProjectPage({ project }: { project: Project }) {
    const destination = project.link.startsWith("https://github.com/") ? "View on GitHub"
        : project.link.startsWith("https://apps.apple.com/") ? "View on the App Store" : "Visit website";
    return (
        <main className="relative mx-auto max-w-4xl px-5 py-8 md:px-14">
            <div className="flex items-center justify-between">
                <Link href="/#projects" className="inline-block py-4 text-cyan-200">← All projects</Link>
                <MotionToggle />
            </div>
            <article className="glass relative overflow-hidden p-6 sm:p-10">
                <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
                    <div>
                        <p className="text-sm text-cyan-200">{project.date}</p>
                        <h1 className="mt-2 text-4xl sm:text-5xl">{project.title}</h1>
                    </div>
                    {project.image ? (
                        <Image src={project.image} alt="" width={80} height={80}
                            className="h-20 w-20 rounded-xl object-cover" />
                    ) : (
                        <span aria-hidden="true" className="display rounded-xl bg-cyan-200/10 p-5 text-xl text-cyan-200">
                            {project.title.replace(/[^A-Z]/g, "").slice(0, 3) || project.title[0]}
                        </span>
                    )}
                </header>
                <ProjectDisplay projectName={project.title} fallback={project.description} />
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="action mt-8">
                    {destination} ↗
                </a>
                <ShootingStars />
            </article>
        </main>
    );
}
