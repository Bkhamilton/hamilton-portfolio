import Experience from "./Experience/Experience";
import Projects from "./Projects/Projects";

export default function MyWork() {
    return (
        <div id="my-work" className="grid items-start gap-12 py-16 lg:grid-cols-[2fr_3fr] md:py-24">
            <Experience />
            <Projects />
        </div>
    );
}
