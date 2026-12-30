import Link from "next/link";
import type { Role } from "@/data/experience";

export default function WorkExperience({ role }: { role: Role }) {
    return (
        <li className="relative">
            <span aria-hidden="true" className="absolute -left-[31px] top-9 h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_16px_#5defff] md:-left-[47px]" />
            <Link href={`/experience/${role.slug}`} className="glass group grid gap-4 p-6 hover:border-cyan-200/70 md:grid-cols-[1fr_1.5fr] md:p-8">
                <div>
                    <p className="text-sm text-cyan-200">{role.dates}</p>
                    <h3 className="mt-2 text-2xl leading-tight">{role.company}</h3>
                    <p className="mt-1 text-slate-300">{role.title}</p>
                </div>
                <div>
                    <p className="leading-relaxed text-slate-200">{role.summary}</p>
                    <span className="mt-4 inline-block text-sm text-cyan-200 group-hover:underline">View experience →</span>
                </div>
            </Link>
        </li>
    );
}
