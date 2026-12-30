import React from 'react';

interface ServiceProps {
    title: string;
    description: string;
    icon: React.ReactNode; // Icon can be a React component or an element
}

const Service: React.FC<ServiceProps> = ({ title, description, icon }) => {
    return (
        <div className="glass p-6">
            <div aria-hidden="true" className="text-cyan-200 text-3xl mb-4">{icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-base text-gray-200">{description}</p>
        </div>
    );
};

export default Service;
