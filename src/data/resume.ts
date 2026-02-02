// Imports removed as they are unused in the data object


export const resumeData = {
    personalInfo: {
        name: "PRINCE SHARMA",
        tagline: "Software Engineer & Full Stack Developer",
        location: "Lucknow, India",
        email: "princesharmapg8@gmail.com",
        phone: "+91 6391538103",
        linkedin: "https://www.linkedin.com/in/prince-sharma-630a48299/",
        github: "https://github.com/prince63aj",
        about: "Passionate Software Engineer with a strong foundation in Web Development and problem-solving. Dedicated to writing clean, maintainable code and building user-centric applications.",
        avatar: "/images/profile.jpeg",
        resumeLink: "/Rohit_Yadav_Resume.pdf"
    },
    education: [
        {
            school: "Babu Banarasi Das University, Lucknow",
            degree: "Bachelor of Technology (CSE)",
            date: "Jul 2022 – May 2026",
            gpa: "80.1% (till 7th sem)",
            description: "Focus on Computer Science & Engineering. Consistent academic performer."
        },
        {
            school: "PG SENIOR SECONDARY SCHOOL",
            degree: "Intermediate (Class XII)",
            date: "2022",
            gpa: "76.4%",
            description: "Completed Intermediate Examination from U.P. Board with distinction in Mathematics and Physics.",
            certificate: "/12.jpg"
        },
        {
            school: "PG SENIOR SECONDARY SCHOOL",
            degree: "High School (Class X)",
            date: "2020",
            gpa: "78.6%",
            description: "Completed High School Examination from C.B.S.E Board with strong foundation in Science and Mathematics.",
            certificate: "/10.jpg"
        }
    ],
    experience: [
        {
    company: "GRASTECH",
    logo: "/images/companies/Grastech logo.png",
    title: "Machine Learning Intern",
    date: "Jun 2025 – Jul 2025",
    location: "Lucknow, Uttar Pradesh",
    type: "On-site",
    description: [
        "Completed a project-based summer training program on Machine Learning.",
        "Training was conducted at BBD University, Lucknow (UP).",
        "Gained hands-on exposure through project-oriented learning in Machine Learning.",
        "Successfully completed the program under an ISO 9001:2015 certified organization."
    ],
    certificate: "/images/companies/Grashtech certificate.jpeg"
}

    ],
    projects: [
        {
            title: "FreelanceFusion – Freelance Marketplace Platform",
            description: "Built a full-stack freelance marketplace with role-based access for clients and freelancers. Clients can post projects and hire talent, while freelancers can browse listings, send proposals, and manage profiles. Implemented secure authentication, protected APIs, and advanced search and filtering for better discoverability.",
            techStack: ["Python", "Flask", "MongoDB", "React (Vite)", "Clerk Authentication"],
            githublink: "https://github.com/prince63aj/freelancefusion",
            sitelink: "https://freelancefusion-app.onrender.com",
            image: "/images/projects/FreelanceFusion.jpeg"
        },
        {
            title: "FeedbackFilter – Sentiment Analysis Web App",
            description: "Developed a sentiment analysis application achieving 95% accuracy with support for CSV/Excel bulk uploads. Optimized file handling to reduce processing time by 40%, improved UX with smart review input, and integrated secure user authentication for scalable usage.",
            techStack: ["Python", "Flask", "React", "Tailwind CSS", "Clerk Authentication"],
            githublink: "https://github.com/prince63aj/sentiment-analyer-main",
            sitelink: "https://sentiment-analyzer-7m4c.onrender.com",
            image: "/images/projects/FeedbackFilter.jpeg"
        },
        {
            title: "RapidRider – Ride Booking Platform",
            description: "Created a real-time ride-booking platform enabling seamless rider–driver interaction. Implemented JWT-based dual-role authentication, OTP verification to reduce fraud, and optimized the ride-matching algorithm to achieve matches in under 30 seconds.",
            techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Google Maps API"],
            githublink: "https://github.com/prince63aj/RapidRider",
            sitelink: "https://rapidride-bb4g.onrender.com",
            image: "/images/projects/RapidRider.jpeg"
        },
        {
            title: "Secure Password Manager Web App",
            description: "Developed a full-stack password manager application to securely store and manage website credentials. Users can add site names, URLs, and passwords, with full support for editing, deleting, and updating entries. Focused on clean UI, efficient state management, and CRUD-based backend APIs.",
            techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
            githublink: "https://github.com/prince63aj/password_manager-main/tree/main/password_manager-main",
            sitelink: "https://password-manager-main-s8xq.onrender.com/",
            image: "/images/projects/Passwordmanager.jpeg"
        }

    ],
    skills: {
        categories: [
            {
                name: "Coding Languages",
                skills: ["Python", "Java", "JavaScript", "SQL", "C", "C++"]
            },
            {
                name: "Web Development",
                skills: ["React.js", "Next.js", "Node.js", "Express.js", "AngularJS", "MongoDB"]
            },
            {
                name: "Developer Tools",
                skills: ["VS Code", "Git", "GitHub", "Postman", "AWS", "GCP", "Firebase"]
            }
        ],
        proficiency: [
            { name: "JavaScript", level: 90 },
            { name: "React.js", level: 90 },
            { name: "Python", level: 80 },
            { name: "Java", level: 75 },
            { name: "Node.js", level: 75 },
            { name: "SQL/MongoDB", level: 80 }
        ]
    },
    achievements: [

        {
            title: "Oracle Certified Professional",
            description: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional, recognized by Oracle Corporation.",
            certificate: "/Oracle certificate.png"
        },

        {
           title: "Data Analytics Job Simulation",
           description:"Completed Deloitte’s Data Analytics Job Simulation, gaining hands-on experience in data analysis and forensic technology while solving real-world business problems.",
           certificate: "/Deloitte certificate.pdf"
        },

        {
           title: "Problem Solving (Intermediate) – HackerRank",
           description: "Earned HackerRank’s Problem Solving (Intermediate) certification by demonstrating strong data structures, algorithms, and logical problem-solving skills through timed coding assessments.",
           certificate: "/HackerRank Certificate.png"
        },


        {
            title: "Decode Java with DSA Course (June 2024)",
            description: "Completed Physics Wallah’s Decode Java with DSA program, building strong foundations in Java programming, data structures, and algorithmic problem-solving through structured coursework and practice.",
            certificate: "/pw.png"
        }

    ],
    events: [
           {
           title: "HackDUCS Participant",
           date: "19–20 April 2025",
           description: "Participated in HackDUCS during SANKALAN’25, the annual tech fest organized by the Department of Computer Science, University of Delhi.",
           link: "/images/events/cert.pdf",
         },

        {
            title: "1st Rank in Technical Event",
            date: "Feb 2025",
            description: "Secured 1st Rank in Future Tech event at Utkarsh'25, BBD University Annual Fest.",
            link:"/images/events/Technical.jpg"
        },
        {
            title: "Kalpathon Hackathon Participant",
            date: "12 April 2025",
            description: "Actively participated in Kalpathon, a coding-based hackathon conducted under Akhil Jyot 2025, representing BBD University and collaborating in a competitive problem-solving environment.",
            link: "/images/events/kalpathon.png"
        },

        {
    title: "SQL for Analyst: Query Your Way to Insights",
    date: "08 July 2025",
    description: "Completed the SQL for Analyst bootcamp, demonstrating practical skills in writing efficient SQL queries to analyze data and derive actionable insights through hands-on project work.",
    link: "/images/events/sql.png"
}

    ]
};
