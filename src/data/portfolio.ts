export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "workflow" | "database" | "cloud";
  skills: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  date: string;
  summary: string;
  techStack: string[];
  contributions: string[];
  diagramType: "ecommerce-etl" | "data-quality";
  /**
   * Update these fields once your repository or deployment URL is ready.
   * Leave as null to display a safe placeholder state instead of a broken link.
   */
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  workMode: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  type: "certification" | "workshop";
}

export const PROFILE = {
  name: "Riya Harchandani",
  shortName: "RIYA HARCHANDANI",
  title: "Data Engineer",
  headline: "DATA ENGINEER | PYTHON | SQL | ETL PIPELINES",
  greeting: "HELLO, I'M RIYA",
  heroHeading: "Building Reliable Data Workflows & Turning Data Into Insights.",
  heroDescription:
    "Computer Science and Engineering professional with a background in software development, databases and data processing. Interested in building reliable ETL pipelines, working with structured data and improving data quality.",
  introSummary:
    "Computer Science and Engineering professional with experience in database concepts, data processing and backend systems. Experienced in Python, SQL, data warehousing and workflow orchestration. Interested in building reliable data workflows, improving data quality and solving practical data engineering problems.",
  location: "Indore, Madhya Pradesh, India",
  email: "riyaharchandani76@gmail.com",
  phoneRaw: "7607296897",
  phoneDisplay: "+91 7607296897",
  linkedin: "https://www.linkedin.com/in/riya-harchandani-09b5992b7",
  github: "https://github.com/riyaharchandani",
  resumePath: "/resume/RiyaHarchandani_DataEngineer_resume(3).pdf",
  resumeFileName: "RiyaHarchandani_DataEngineer_resume(3).pdf",
  photoPath: "/images/riya-profile.jpg",
  heroTech: [
    "Python",
    "SQL",
    "PostgreSQL",
    "Apache Airflow",
    "Pandas",
    "Docker",
  ],
} as const;

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm a Computer Science and Engineering graduate with a technical background in software development, databases and data processing.",
  "My experience includes developing web application features, integrating REST APIs, troubleshooting issues and working with reusable components.",
  "I'm interested in Data Engineering, particularly ETL workflows, data validation, relational databases and data processing. I enjoy understanding how data moves through systems and how reliable workflows can support better business decisions.",
  "I continuously work on improving my technical knowledge and building practical projects.",
];

export const ABOUT_HIGHLIGHTS = [
  {
    label: "Education",
    value: "B.Tech – Computer Science and Engineering",
    icon: "graduation" as const,
  },
  {
    label: "Technical Focus",
    value: "Python, SQL and Data Engineering",
    icon: "layers" as const,
  },
  {
    label: "Professional Experience",
    value: "Frontend Developer Intern – Simtrack Solutions",
    icon: "briefcase" as const,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming & Scripting",
    subtitle: "Core languages for automation, querying and backend logic.",
    icon: "code",
    skills: [
      "Python",
      "SQL",
      "Bash / Linux Shell Scripting",
      "JavaScript (Node.js)",
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering & ETL",
    subtitle:
      "Building structured ingestion, modeling and orchestration flows.",
    icon: "workflow",
    skills: [
      "ETL / ELT Pipelines",
      "Apache Airflow",
      "Data Modeling",
      "REST APIs",
      "JSON",
      "Parquet Formats",
    ],
  },
  {
    id: "databases",
    title: "Databases & Storage",
    subtitle: "Relational schemas, analytical stores and document databases.",
    icon: "database",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Data Warehousing Fundamentals",
      "Relational Databases",
      "NoSQL Databases",
    ],
  },
  {
    id: "cloud-tools",
    title: "Cloud & Development Tools",
    subtitle: "Containerization, cloud familiarity and version control.",
    icon: "cloud",
    skills: ["AWS", "Docker", "Git", "GitHub"],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    company: "Simtrack Solutions",
    duration: "March 2025 – September 2025",
    workMode: "Remote Internship",
    bullets: [
      "Built responsive web applications using React.js, JavaScript, HTML and CSS with a focus on usability and performance.",
      "Developed reusable UI components and followed modern frontend practices to keep interfaces clean and maintainable.",
      "Integrated frontend components with REST APIs to display and manage dynamic application data.",
      "Collaborated with team members to resolve UI bugs and improve the overall application experience using browser compatibility checks and responsive design principles.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ecommerce-etl-pipeline",
    number: "01",
    title: "E-Commerce Web Event & Transaction ETL Pipeline",
    date: "October 2026",
    summary:
      "An automated ETL pipeline designed to ingest, clean, transform and store raw e-commerce user activity data for analytical use.",
    techStack: ["Python", "Pandas", "PostgreSQL", "Apache Airflow", "Docker"],
    contributions: [
      "Developed an end-to-end automated ETL pipeline using Python and Pandas to ingest, clean and flatten raw JSON e-commerce user-activity logs.",
      "Designed normalized relational schemas in PostgreSQL for storing daily transaction metrics and optimizing analytical query performance.",
      "Automated daily data ingestion workflows and task dependencies using Apache Airflow running inside Docker containers.",
      "Improved reliable delivery of daily business metrics through logging and data type validations.",
    ],
    diagramType: "ecommerce-etl",
    // Replace with the real GitHub repository URL when published (e.g. 'https://github.com/riyaharchandani/<repo>')
    githubUrl: null,
    // Add a live deployment URL only when one exists
    liveUrl: null,
  },
  {
    id: "data-quality-monitoring",
    number: "02",
    title: "Automated Data Quality & Incident Monitoring System",
    date: "November 2026",
    summary:
      "An automated data quality monitoring system designed to validate incoming datasets, detect anomalies and maintain reliable data processing.",
    techStack: ["Python", "SQL", "Pandas", "PostgreSQL"],
    contributions: [
      "Developed an automated data validation framework to audit incoming datasets for null values, duplicate records and schema drift.",
      "Created an exception-handling mechanism that routes malformed rows to an error-log table without interrupting main pipeline execution.",
      "Wrote SQL queries and Python scripts to perform root-cause analysis (RCA) on anomalous data batches and track data health.",
      "Set up automated summary alerts to notify stakeholders of threshold breaches and pipeline failures.",
    ],
    diagramType: "data-quality",
    // Replace with the real GitHub repository URL when published (e.g. 'https://github.com/riyaharchandani/<repo>')
    githubUrl: null,
    // Add a live deployment URL only when one exists
    liveUrl: null,
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Dr. APJ Abdul Kalam Technical University",
    duration: "2022 – 2026",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Certified FullStack Developer",
    issuer: "Issued by D-evlopers",
    type: "certification",
  },
  {
    title: "Web Developer Workshop",
    issuer: "Softpro",
    type: "workshop",
  },
];
