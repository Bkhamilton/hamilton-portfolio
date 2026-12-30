import Experience from "./Experience/Experience";
import Projects, { FeaturedProjects } from "./Projects/Projects";

export default function MyWork() {
    return (
        <div id="my-work">
            <Experience />
            <FeaturedProjects />
            <Projects />
        </div>
    );
}
