import Link from "next/link";

type Props = {
    slug: string;
    project: { title: string; description: string; date: string; link: string };
};

export default function ProjectBox({ slug, project }: Props) {
    return (
        <li className="flex items-center justify-between gap-3 px-5 py-4 sm:px-7">
            <Link className="flex-1" href={`/my-projects/${slug}`}>
                <div className="flex flex-wrap items-baseline gap-x-4">
                    <h3 className="text-2xl">{project.title} →</h3>
                    <span className="text-xs text-cyan-200">{project.date}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{project.description}</p>
            </Link>
            <a href={project.link} target="_blank" rel="noopener noreferrer"
                className="p-3 text-xl text-cyan-200" aria-label={`Visit ${project.title} in a new tab`}>↗</a>
        </li>
    );
}
