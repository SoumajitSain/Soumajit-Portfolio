export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ProjectItem {
  title: string;
  stack: string[];
  highlights: string[];
  repoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const portfolioData = {
  profile: {
    name: "Soumajit Sain",
    email: "sainsoumajit@gmail.com",
    phone: "9749715482",
    location: "Durgapur, West Bengal",
    github: "https://github.com/SoumajitSain",
    linkedin: "https://www.linkedin.com/in/soumajit-sain-834b10276",
    roleSummary:
      "Computer Science and Design undergraduate focused on Java, DSA, and OOP, with hands-on experience building applications and leading hackathon projects using Java, Android, React.js, Next.js, and Firebase.",
    bio:
      "I enjoy turning ideas into practical software—from Android apps and full-stack web platforms to data analytics and machine learning workflows. I focus on clean object-oriented design, strong algorithmic fundamentals, and reliable real-world problem solving.",
  },
  skillCategories: [
    {
      title: "Programming Languages",
      items: ["Java", "C", "Python", "SQL", "HTML", "CSS", "JavaScript"],
    },
    {
      title: "Core CS Concepts",
      items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating System"],
    },
    {
      title: "Frameworks & Technologies",
      items: ["Android (Java)", "React.js", "Next.js", "Node.js", "Express.js"],
    },
    {
      title: "Databases & Backend",
      items: ["MySQL", "Firebase Firestore", "MongoDB"],
    },
    {
      title: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Android Studio"],
    },
    {
      title: "Data Analytics & ML",
      items: ["NumPy", "Pandas", "Excel", "Tableau", "Scikit-learn", "TensorFlow/Keras"],
    },
  ] as SkillCategory[],
  projects: [
    {
      title: "JanMitra — Civic Complaint Reporting Platform",
      stack: ["Android (Java)", "Firebase Firestore", "Next.js", "React.js"],
      repoUrl: "https://github.com/SoumajitSain/JanMitra",
      highlights: [
        "Built an Android application with Firebase Firestore for submitting civic complaints and managing records.",
        "Developed a web-based admin panel to review complaints and track progress across resolution stages.",
        "Added support for photo, location, text, and voice-based complaint reporting.",
      ],
    },
    {
      title: "Personal Finance Tracker",
      stack: ["Java", "Android Studio", "SQL"],
      highlights: [
        "Created an Android finance app in Java and Android Studio to track income and expenses.",
        "Designed an SQL database schema to store and organize financial transaction history.",
        "Implemented balance and transaction management features for everyday financial tracking.",
      ],
    },
    {
      title: "Air Quality Analytics & AQI Prediction",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Excel"],
      repoUrl: "https://github.com/SoumajitSain/smart-air-quality-monitoring",
      highlights: [
        "Processed and analyzed air pollution datasets using Python, Pandas, and NumPy to uncover trends.",
        "Built a machine learning model with Scikit-learn to predict Air Quality Index (AQI) values.",
        "Designed an Excel dashboard to visualize pollution patterns and key insights.",
      ],
    },
    {
      title: "Sudh Vayu",
      stack: ["Software & Data", "Environmental Monitoring", "Git"],
      repoUrl: "https://github.com/SoumajitSain/Sudh_Vayu",
      highlights: [
        "Developed and maintained the Sudh Vayu repository on GitHub.",
        "Structured clean code and project assets for iterative development and collaboration.",
      ],
    },
  ] as ProjectItem[],
  experience: [
    {
      role: "Full-Stack Web Development Intern",
      organization: "Webskitters Academy, Sector V, Kolkata, West Bengal",
      period: "July 2026 – Aug 2026",
      highlights: [
        "Built a MERN Stack E-Commerce Management System with an admin dashboard for product and user management.",
        "Implemented authentication, authorization, CRUD operations, REST APIs, and responsive UI components.",
        "Integrated MongoDB for persistent data storage and role-based user/admin access control.",
      ],
    },
  ] as ExperienceItem[],
  education: {
    degree: "Bachelor of Technology in Computer Science and Design",
    institution: "DR. B.C. Roy Engineering College, Durgapur, West Bengal, 713206",
    period: "July 2023 – Present",
  },
  certifications: [
    {
      title: "Entrepreneurship Cum Skill Development Program",
      issuer: "MSME-TC / CTTC Bhubaneswar",
    },
    {
      title: "Web Development Internship",
      issuer: "Webskitters Academy",
    },
    {
      title: "160 Days of Problem Solving",
      issuer: "GeeksforGeeks",
    },
    {
      title: "Generative AI for All",
      issuer: "Physics Wallah & Microsoft",
    },
  ] as CertificationItem[],
};