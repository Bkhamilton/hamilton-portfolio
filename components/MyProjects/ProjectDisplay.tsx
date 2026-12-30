import Image from "next/image";
import projects from "@/data/projects.json";

type Project = (typeof projects)[keyof typeof projects];

export default function ProjectDisplay({ project }: { project: Project }) {
    const sections = [
        { heading: "How it works", items: project.keyFeatures },
        { heading: "Engineering decisions", items: project.technicalImplementation },
    ];
    return (
        <div className="space-y-8 leading-relaxed text-slate-200">
            {"stack" in project && (
                <p className="text-sm text-cyan-200">{project.status} · {project.stack.join(" · ")}</p>
            )}
            <p className="text-lg">{project.overview}</p>
            {project.title === "TrackLifts" && (
                <div className="grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-3">
                    {[["workout", "Logging a set"], ["data", "Training frequency"], ["recovery", "Estimated soreness"]].map(([file, title]) => (
                        <figure key={file}>
                            <Image className="rounded-2xl" src={`/tracklifts/${file}.jpg`} width={221} height={480} alt={title} />
                            <figcaption className="mt-2 text-center text-sm">{title}</figcaption>
                        </figure>
                    ))}
                </div>
            )}
            {sections.map(({ heading, items }) => (
                <section key={heading}>
                    <h2 className="mb-4 text-xl text-cyan-200">{heading}</h2>
                    <ul className="space-y-4">
                        {items.map(item => (
                            <li key={item.title}>
                                <strong className="block text-white">{item.title}</strong>
                                {item.description}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
            <p className="border-t border-white/15 pt-6">{project.why}</p>
        </div>
    );
}
