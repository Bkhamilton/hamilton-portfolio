import Link from "next/link";

const skills = [
    ["Web & mobile", "C#, .NET, JavaScript, Angular, Ionic, DNN, IIS", "/experience/carroll-enterprises"],
    ["iOS development", "React Native, Expo, SQLite", "/my-projects/TrackLifts"],
    ["Data & reporting", "SQL Server, T-SQL, Tableau", "/experience/spi-pharma"],
    ["Web platforms", "React, Contentful, Gatsby", "/experience/tatum-robotics"],
    ["Desktop automation", "Python, PowerShell, libvips", "/my-projects/Background-Randomizer"],
];

export default function MyStack() {
    return (
        <section id="my-stack" className="glass px-6 py-7">
            <h2 className="mb-3 text-2xl">Technical skills</h2>
            <ul className="divide-y divide-white/10">
                {skills.map(([label, tools, href]) => (
                    <li key={label}>
                        <Link className="group block py-3" href={href}>
                            <h3 className="text-xl text-cyan-200 group-hover:underline">{label} →</h3>
                            <p className="text-sm leading-relaxed text-slate-200">{tools}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
