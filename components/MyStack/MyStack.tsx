import React from 'react';
import TechStackBox from './TechStackBox';

const MyStack = () => {
    return (
        <section id="my-stack" className="py-16 md:py-24">
            <h2 className="mb-8 text-center">My Tech Stack</h2>
            <div className="glass divide-y divide-white/10 px-5 md:px-8">
                <TechStackBox
                    type="Front End"
                    technologies={["JavaScript", "TypeScript", "React", "React Native", "Next.js", "Tailwind", "CSS", "HTML", "Swift", "SwiftUI"]}
                />
                <TechStackBox
                    type="Back End"
                    technologies={["Node.js", "Express", "GraphQL", ".NET", "Django", "Python"]}
                />
                <TechStackBox
                    type="Database"
                    technologies={["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Contentful CMS", "Supabase"]}
                />
                <TechStackBox
                    type="Tools"
                    technologies={["Git", "AWS", "Tableau"]}
                />
            </div>
        </section>
    );
};

export default MyStack;
