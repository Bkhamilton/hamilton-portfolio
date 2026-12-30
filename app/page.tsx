import React from 'react';
import Intro from '@/components/Intro/Intro';
import Image from 'next/image';
import MyStack from '@/components/MyStack/MyStack';
import Resume from '@/components/Resume/Resume';
import ParallaxEffects from '@/components/Helpers/ParallaxEffect';

import MyWork from "@/components/MyWork/MyWork";

export default function Home() {
    return (
        <>
            <ParallaxEffects />
            <main className="relative mx-auto max-w-7xl px-5 md:px-16">
                <Intro />
                <MyWork />
                <section id="about-me" className="grid gap-8 py-14 lg:grid-cols-2">
                    <div>
                        <h2 className="mb-5">About me</h2>
                        <p className="leading-relaxed text-slate-200">
                            I study my lifting history between workouts, talk basketball on The Double Double
                            and spend a lot of time looking at telescope images. Each of those interests has
                            turned into a software project.
                        </p>
                        <p className="mt-4 leading-relaxed text-slate-200">
                            I studied Information and Computer Sciences at UMass Amherst.
                            My work since then has taken me from SQL Server reporting to mobile apps and production deployments.
                        </p>
                        <a className="mt-6 block text-sm text-cyan-200" href="https://github.com/Bkhamilton">
                            GitHub contributions ↗
                            <Image unoptimized src="https://ghchart.rshah.org/76dbe8/Bkhamilton"
                                alt="" width={722} height={112} className="mt-3 h-auto w-full rounded bg-slate-100 p-2" />
                        </a>
                    </div>
                    <MyStack />
                </section>
                <Resume />
            </main>
        </>
    );
}
