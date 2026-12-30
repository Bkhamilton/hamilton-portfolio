import React from 'react';

interface WorkExperienceProps {
    companyName: string;
    jobTitle: string;
    startTime: string;
    endTime: string;
}

const WorkExperience: React.FC<WorkExperienceProps> = ({ companyName, jobTitle, startTime, endTime }) => {
    return (
        <div className="relative border-l border-cyan-200/30 pl-6 pb-8 last:pb-0 before:absolute before:left-[-5px] before:top-2 before:h-2.5 before:w-2.5 before:rounded-full before:bg-cyan-200">
            <p className="text-cyan-200">{companyName}</p>
            <h3 className="text-2xl font-bold text-left">{jobTitle}</h3>
            <p className="text-sm opacity-75 text-left">{startTime} – {endTime}</p>
        </div>
    );
};

export default WorkExperience;
