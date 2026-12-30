import Image from "next/image";
import Link from "next/link";
import { FiMonitor, FiGrid } from "react-icons/fi";
import projects from "@/data/projects.json";
import ProjectBox from "./ProjectBox";

const featured = ["TrackLifts", "Game Library", "Background Randomizer"] as const;

export function FeaturedProjects() {
    return (
        <section id="projects" className="py-14 md:py-20">
            <h2 className="mb-9">Featured projects</h2>
            <div className="grid gap-5 md:grid-cols-2">
                {featured.map(key => {
                    const item = projects[key];
                    const lead = key === "TrackLifts";
                    return (
                        <Link key={key} href={`/my-projects/${key.replace(/\s+/g, "-")}`}
                            className={`glass group grid overflow-hidden hover:border-cyan-200/70 ${lead ? "md:col-span-2 md:grid-cols-2" : ""}`}>
                            <div className="flex flex-col items-start p-7 lg:p-10">
                                <div className="flex items-center gap-3 text-sm text-cyan-200">
                                    {key === "Game Library" && <FiGrid aria-hidden size={21} />}
                                    {key === "Background Randomizer" && <FiMonitor aria-hidden size={21} />}
                                    {lead && <span className="h-2 w-2 rounded-full bg-emerald-300" />}
                                    {item.status}
                                </div>
                                <h3 className="mb-3 mt-4 text-3xl leading-tight sm:text-4xl">{item.title}</h3>
                                <p className="mb-5 leading-relaxed text-slate-200">{item.description}</p>
                                <ul className="mb-7 flex flex-wrap gap-2">
                                    {item.stack.map(tool => <li key={tool} className="rounded-full bg-white/10 px-3 py-1 text-sm">{tool}</li>)}
                                </ul>
                                <span className="mt-auto text-cyan-200 group-hover:underline">Read case study →</span>
                            </div>
                            {lead && (
                                <div className="flex h-64 items-start justify-center gap-4 overflow-hidden bg-gradient-to-tr from-sky-950 via-indigo-950 to-rose-400/30 px-5 pt-7 md:h-auto md:relative">
                                    {["workout", "recovery"].map((screen, i) => (
                                        <div key={screen} className={`w-[45%] max-w-48 md:h-0 ${i ? "translate-y-9" : ""}`}>
                                            <Image alt={i ? "TrackLifts muscle soreness map" : "TrackLifts workout log"}
                                                src={`/tracklifts/${screen}.jpg`} width={221} height={480}
                                                className="w-full rounded-[1.5rem] border-4 border-slate-900 shadow-xl" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}

export default function Projects() {
    return (
        <section id="more-projects" className="py-12">
            <h2 className="mb-7">More projects</h2>
            <ul className="glass divide-y divide-white/10">
                {Object.entries(projects).filter(([key]) => !featured.some(name => name === key)).map(([key, project]) => (
                    <ProjectBox key={key} slug={key.replace(/\s+/g, "-")} project={project} />
                ))}
            </ul>
        </section>
    );
}
