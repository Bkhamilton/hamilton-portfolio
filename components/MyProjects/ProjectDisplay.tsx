import projectData from "@/data/projectsData.json";

export default function ProjectDisplay({ projectName, fallback }: { projectName: string; fallback: string }) {
    const project = projectData.projects.find(item => item.title === projectName);
    if (!project) return <p>{fallback}</p>;

    const sections = [
        { heading: "Key features", items: project.keyFeatures },
        { heading: "Technical implementation", items: project.technicalImplementation },
    ];

    return (
        <div className="space-y-8 leading-relaxed text-slate-200">
            <p className="text-lg">{project.overview}</p>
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
            <section>
                <h2 className="mb-4 text-xl text-cyan-200">Why {project.title}?</h2>
                <p>{project.why}</p>
            </section>
        </div>
    );
}
