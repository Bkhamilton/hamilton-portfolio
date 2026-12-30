export type Role = {
    slug: string;
    company: string;
    title: string;
    dates: string;
    summary: string;
    stack: string[];
    work: [string, string][];
    project?: { href: string; name: string };
};

export const roles: Role[] = [
    {
        slug: "carroll-enterprises",
        company: "Carroll Enterprises",
        title: "Software Developer",
        dates: "Dec 2025 – Present",
        summary: "I work on the company’s mobile app, run the Health website and manage releases to test and production for another site.",
        stack: ["C#", ".NET", "JavaScript", "Angular", "Ionic", "DNN", "IIS"],
        work: [
            ["Application development", "Most of my day-to-day development is in C#, with JavaScript also in the mix. My work spans the mobile app and web applications, using .NET, Angular and Ionic."],
            ["Website ownership and releases", "I’m responsible for the day-to-day operation of the Health site. For a separate website, I manage deployments to both the test environment and production."],
            ["Platform upgrades", "I’m upgrading DNN across company websites and have migrated sites from HTTP to HTTPS. This work takes me beyond application code into website administration in IIS."],
        ],
    },
    {
        slug: "hamilton-development-studios",
        company: "Hamilton Development Studios",
        title: "Founder & iOS Developer",
        dates: "Jan 2024 – Present",
        summary: "I built TrackLifts and published it on the App Store. The app helps lifters record sets, compare workouts and plan their next session.",
        stack: ["React Native", "Expo", "SQLite"],
        work: [
            ["From the gym to the App Store", "I designed the workout log, built the iOS app and took it through release."],
            ["Keeping workouts available offline", "I used SQLite to store training history on the device. Lifters can record a set and review previous sessions even when the gym has poor reception."],
            ["Turning a log into feedback", "I built charts for workout frequency and muscle group breakdowns, plus a body map that estimates soreness from recent training. The map gives lifters a starting point for deciding what to train next."],
        ],
        project: { href: "/my-projects/TrackLifts", name: "TrackLifts" },
    },
    {
        slug: "spi-pharma",
        company: "SPI Pharma",
        title: "Software Intern",
        dates: "Aug 2023 – Oct 2023",
        summary: "I brought production data from SQL Server and Excel into a shared warehouse so teams could compare planned and actual manufacturing activity.",
        stack: ["SQL Server", "T-SQL", "Excel", "Tableau"],
        work: [
            ["Consolidating production records", "Production plans and results lived in different systems. I helped bring planned, actual and pending work into a production data warehouse so the records could be compared together."],
            ["Maintaining the reporting database", "I worked on the stored procedures, triggers, tables and queries behind the reporting workflow. Scheduled jobs refreshed data overnight for the next reporting cycle."],
            ["Reporting by fiscal period", "I built Tableau dashboards and worksheets to explore production metrics. The company’s fiscal year began in September, so I mapped calendar dates to the corresponding fiscal periods for reporting."],
        ],
    },
    {
        slug: "tatum-robotics",
        company: "Tatum Robotics",
        title: "Full Stack Consultant",
        dates: "Jan 2023 – May 2023",
        summary: "I rebuilt the company website from a supplied design and connected it to a content management system and an email service.",
        stack: ["React", "Gatsby", "Contentful"],
        work: [
            ["Implementing a client design", "I translated the client’s design package into a React and Gatsby site to replace the previous website."],
            ["Separating content from layout", "I integrated Contentful so the team could manage site content independently of the React components that displayed it."],
            ["Connecting visitors to the team", "I integrated a third-party email API for two different visitor actions. People could subscribe to the monthly newsletter or send a message directly to the company."],
        ],
    },
];
