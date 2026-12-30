import React from 'react';
import Service from './Service';
import { FaCode, FaMobileAlt, FaPaintBrush } from 'react-icons/fa';
import { BsDatabase, BsDatabaseFill } from "react-icons/bs";
import { MdMonitor } from "react-icons/md";

const Services = () => {
    return (
        <section id="about-me" className="py-16 md:py-24">
            <div className="text-center mb-8">
                <h2>My Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-6xl">
                <Service
                    title="Front End Development"
                    description="Responsive interfaces built with React and TypeScript."
                    icon={<FaCode />}
                />
                <Service
                    title="Back End Development"
                    description="APIs, database design and server-side business logic."
                    icon={<BsDatabaseFill />}
                />
                <Service
                    title="Web Development"
                    description="Complete sites for portfolios, businesses and podcasts."
                    icon={<MdMonitor />}
                />
                <Service
                    title="Mobile Development"
                    description="Creating mobile apps for iOS and Android."
                    icon={<FaMobileAlt />}
                />
                <Service
                    title="Content Management"
                    description="CMS integrations so teams can update their own sites."
                    icon={<BsDatabase />}
                />
                <Service
                    title="UI/UX Design"
                    description="User flows and layouts for desktop and mobile."
                    icon={<FaPaintBrush />}
                />
            </div>
        </section>
    );
};

export default Services;
