import { roles } from "@/data/experience";
import WorkExperience from "./WorkExperience";

export default function Experience() {
    return (
        <section id="experience" className="py-14 md:py-20">
            <h2 className="mb-9 text-balance">Professional experience</h2>
            <ol className="ml-2 space-y-5 border-l border-cyan-200/30 pl-6 md:pl-10">
                {roles.map(role => <WorkExperience key={role.slug} role={role} />)}
            </ol>
        </section>
    );
}
