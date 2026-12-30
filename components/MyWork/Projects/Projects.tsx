import ProjectBox from "./ProjectBox";
import projects from "@/data/projects.json";

export default function Projects() {
    return (
        <section id="projects">
            <h2 className="mb-8">Projects</h2>
            <ul className="glass divide-y divide-white/10">
                {Object.entries(projects).map(([key, project]) => (
                    <ProjectBox key={key} slug={key.replace(/\s+/g, "-")} project={project} />
                ))}
            </ul>
        </section>
    );
}
