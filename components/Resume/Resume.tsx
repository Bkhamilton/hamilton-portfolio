import ShootingStars from "../Helpers/ShootingStars";
import "./Resume.css";

export default function Resume() {
    return (
        <section id="resume" className="relative flex min-h-[75svh] flex-col items-center justify-center overflow-hidden py-20 text-center">
            <h2>Resume</h2>
            <p className="my-6 text-slate-200">My experience, education and technical skills in one PDF.</p>
            <a href="/hamilton-resume.pdf" download className="action">Download resume ↓</a>
            <ShootingStars />
            <a className="relative z-10 mt-10 text-cyan-200" href="mailto:bkhamilton310@gmail.com">bkhamilton310@gmail.com</a>
            <a href="#intro" className="relative z-10 mt-8 p-3 text-sm">Back to top ↑</a>
        </section>
    );
}
