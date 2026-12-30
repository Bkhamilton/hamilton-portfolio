import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionToggle } from "@/components/Helpers/Motion";
import { roles } from "@/data/experience";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return roles.map(({ slug }) => ({ slug }));
}

async function getRole({ params }: Props) {
    const { slug } = await params;
    return roles.find(role => role.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
    const role = await getRole(props);
    return { title: `${role.company} | Ben Hamilton`, description: role.summary };
}

export default async function ExperiencePage(props: Props) {
    const role = await getRole(props);
    return (
        <main className="relative mx-auto max-w-4xl px-5 py-8 md:px-14">
            <nav className="mb-4 flex items-center justify-between gap-4">
                <Link href="/#experience" className="text-cyan-200">← Experience</Link>
                <MotionToggle />
            </nav>
            <article className="glass p-6 sm:p-10">
                <p className="text-sm text-cyan-200">{role.dates}</p>
                <h1 className="my-3 text-4xl leading-tight sm:text-5xl">{role.company}</h1>
                <p className="text-xl">{role.title}</p>
                <p className="my-6 text-lg leading-relaxed text-slate-200">{role.summary}</p>
                <ul className="mb-8 flex flex-wrap gap-2">
                    {role.stack.map(tool => <li className="rounded-full bg-cyan-200/10 px-3 py-1 text-sm text-cyan-100" key={tool}>{tool}</li>)}
                </ul>
                {role.work.map(([heading, body]) => (
                    <section key={heading} className="border-t border-white/15 py-6">
                        <h2 className="mb-3 text-xl text-cyan-200">{heading}</h2>
                        <p className="leading-relaxed text-slate-200">{body}</p>
                    </section>
                ))}
                {role.project && <Link href={role.project.href} className="action">Explore {role.project.name} →</Link>}
            </article>
        </main>
    );
}
