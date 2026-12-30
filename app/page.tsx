import Journey from "@/components/Journey/Journey";
import Beyond from '@/components/Beyond/Beyond';
import Intro from '@/components/Intro/Intro';
import Image from 'next/image';
import MyStack from '@/components/MyStack/MyStack';
import Resume from '@/components/Resume/Resume';
import ParallaxEffects from '@/components/Helpers/ParallaxEffect';

import MyWork from "@/components/MyWork/MyWork";

export default function Home() {
    return (
        <>
            <Journey />
            <ParallaxEffects />
            <main className="relative mx-auto max-w-7xl px-5 md:px-16">
                <Intro />
                <MyWork />
                <section id="about-me" className="grid gap-8 py-14 lg:grid-cols-2">
                    <div>
                        <h2 className="mb-5">About me</h2>
                        <p className="text-lg leading-relaxed text-slate-200">
                            I’m Ben, a software developer and UMass Amherst graduate. At Carroll Enterprises,
                            I work on both sides of a release, from writing application code to deploying it
                            to production.
                        </p>
                        <p className="mt-4 leading-relaxed text-slate-200">
                            My first reporting work involved comparing planned and actual production at a
                            pharmaceutical company. These days I ask a similar question at the gym.
                            How did the workout I planned compare with what I actually lifted?
                            That’s the kind of detail I like turning into software.
                        </p>
                        <a className="mt-5 inline-block py-2 text-cyan-200" href="#beyond">
                            Beyond the code ↓
                        </a>
                        <a className="mt-6 block text-sm text-cyan-200" href="https://github.com/Bkhamilton">
                            GitHub contributions ↗
                            <Image unoptimized src="https://ghchart.rshah.org/76dbe8/Bkhamilton"
                                alt="" width={722} height={112} className="mt-3 h-auto w-full rounded bg-slate-100 p-2" />
                        </a>
                    </div>
                    <MyStack />
                </section>
                <Beyond />
                <Resume />
            </main>
        </>
    );
}
