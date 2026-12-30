import { notFound } from "next/navigation";
import ProjectPage from "@/components/MyProjects/ProjectPage";
import projects from "@/data/projects.json";

type Props = { params: Promise<{ projectTitle: string }> };
const catalog = Object.entries(projects).map(([key, project]) => ({
    slug: key.replace(/\s+/g, "-"),
    project,
}));

export function generateStaticParams() {
    return catalog.map(({ slug }) => ({ projectTitle: slug }));
}

async function getProject({ params }: Props) {
    const { projectTitle } = await params;
    return catalog.find(entry => entry.slug === projectTitle)?.project ?? notFound();
}

export async function generateMetadata(props: Props) {
    const project = await getProject(props);
    return { title: `${project.title} | Ben Hamilton`, description: project.description };
}

export default async function ProjectDetails(props: Props) {
    return <ProjectPage project={await getProject(props)} />;
}
