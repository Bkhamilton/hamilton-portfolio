import WorkExperience from "./WorkExperience";

export default function Experience() {
    return (
        <section id="experience">
            <h2 className="mb-8">Experience</h2>
            <div className="glass p-6 sm:p-8">
                <WorkExperience
                    companyName="Hamilton Development Studios"
                    jobTitle="Founder/iOS Developer"
                    startTime="Jan 2024"
                    endTime="Present"
                />
                <WorkExperience
                    companyName="SPI Pharma"
                    jobTitle="IT Intern"
                    startTime="Aug 2023"
                    endTime="Oct 2023"
                />
                <WorkExperience
                    companyName="Tatum Robotics"
                    jobTitle="Full Stack Consultant"
                    startTime="Jan 2023"
                    endTime="May 2023"
                />
            </div>
        </section>
    );
}
