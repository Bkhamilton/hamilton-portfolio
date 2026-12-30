import React from 'react';
import Intro from '@/components/Intro/Intro';
import Services from '@/components/Services/Services';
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
                <Services />
                <MyStack />
                <MyWork />
                <Resume />
            </main>
        </>
    );
}
