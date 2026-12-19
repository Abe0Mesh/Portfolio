// All site content lives here. Anything in [square brackets] is a placeholder
// that still needs real info before the site goes live.
// Content below comes from the resume and the READMEs in your public GitHub repos.
// The phone number is intentionally left out, because this page is public and
// scrapers harvest numbers.

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  summary: string;
  role?: string;
  tech: string[];
  links?: ProjectLink[];
};

export type ExperienceEntry = {
  title: string;
  org: string;
  dates: string;
  points: string[];
};

export const profile = {
  name: "Abraham Meshesha",
  tagline: "B.S. in Computer Science · Gonzaga University ('28)",
  subtagline: "ColorStack & NSBE · Seattle, WA",
  seeking: "Software engineering internships",
  posterStatus: "REMOTE OR ON-SITE",
  bounty: "1,000,000,000",
  about:
    "I'm a Computer Science junior at Gonzaga University focused on full-stack product engineering, backend APIs, and AI developer tools. Whether shipping an iOS app to the App Store, building live crowdsourced web apps for students, or researching LLM code filtering, I like taking software from early idea to production.",
  links: [
    { label: "Resume", href: "/resume.pdf" },
    { label: "GitHub", href: "https://github.com/Abe0Mesh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abemeshesha" },
    { label: "Email", href: "mailto:abe.meshesha@gmail.com" },
  ],
};

export const projects: Project[] = [
  {
    name: "Yenesow",
    summary:
      "An iOS contact reminder app on the Apple App Store that helps people stay connected with their friends.",
    role: "Bridged native Swift APNs modules in React Native to schedule background push notifications, and built Node.js and Express REST APIs with PostgreSQL, JWT token rotation, and AWS Bedrock AI to secure user logs and generate personalized outreach messages. Containerized backend microservices with Docker on AWS ECS (Fargate), configuring CI/CD pipelines and ALB health checks to block faulty deployments from reaching live users.",
    tech: [
      "TypeScript",
      "React Native",
      "Swift",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "AWS Bedrock",
      "AWS ECS (Fargate)",
      "Docker",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/yenesow/id6760930535",
      },
    ],
  },
  {
    name: "Jan's Line",
    summary:
      "A web app that uses crowdsourced check-ins to render live bar wait times.",
    role: "Built the full-stack web app in Next.js, React, TypeScript, and Tailwind CSS, backed by Node.js and Express REST APIs with PostgreSQL on Amazon RDS. Engineered a TypeScript time-decay algorithm with median outlier rejection to eliminate false wait reports, verified with Vitest suites and backed by connection pooling to sustain concurrent requests during peak hours.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "AWS RDS",
      "Vitest",
    ],
    links: [
      { label: "Live Site", href: "https://jansline.abemeshesha.com" },
      { label: "GitHub", href: "https://github.com/Abe0Mesh/Jans-Line" },
    ],
  },
  {
    name: "Plant Health Monitor",
    summary:
      "A full-stack system that collects plant sensor data, stores it in a cloud PostgreSQL database, and shows live readings on a dashboard.",
    role: "Built the end-to-end pipeline: Arduino C++ firmware streams serial sensor readings into a Java Spring Boot REST API, which persists time-series records in PostgreSQL on AWS RDS and serves live polling updates to a React dashboard.",
    tech: [
      "Arduino",
      "C++",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "AWS RDS",
      "React",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Abe0Mesh/Plant-Health-Monitoring-System",
      },
    ],
  },
];

export const moreProjects: Project[] = [
  {
    name: "AbePL",
    summary:
      "A dynamically typed programming language and AST interpreter built from scratch in Java, featuring a lexical scanner, recursive-descent parser, lexical scoping, closures, and first-class functions, with edge cases and error handling validated via JUnit 5.",
    tech: [
      "Java",
      "Recursive-Descent Parser",
      "AST Interpreter",
      "JUnit 5",
      "Maven",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Abe0Mesh/AbePL" }],
  },
  {
    name: "CheaperToHurt",
    summary:
      "An interactive D3.js data story and US choropleth map analyzing how emergency room and ambulance costs impact household budgets across all 50 states using US Census ACS and Federal Reserve CPI data.",
    tech: ["JavaScript", "D3.js", "TopoJSON", "Python", "Vercel"],
    links: [
      { label: "Live Site", href: "https://cheapertohurt.abemeshesha.com" },
      { label: "GitHub", href: "https://github.com/Abe0Mesh/CheaperToHurt" },
    ],
  },
  {
    name: "Tobour",
    summary:
      "A 2D top-down RPG in Java where you explore a tile map, talk to NPCs, and fight slimes with weapons and a health system.",
    tech: ["Java", "Maven"],
    links: [{ label: "GitHub", href: "https://github.com/Abe0Mesh/Tobour" }],
  },
];

export const education: ExperienceEntry = {
  title: "B.S. in Computer Science",
  org: "Gonzaga University",
  dates: "Expected May 2028",
  points: [
    "GPA: 3.5",
    "Active member of ColorStack and the National Society of Black Engineers (NSBE)",
  ],
};

export const experience: ExperienceEntry[] = [
  {
    title: "Computer Science Teaching Assistant",
    org: "Gonzaga University",
    dates: "Aug 2026 – Present",
    points: [
      "Taught students how to write and debug Python code using Object-Oriented Programming (OOP) and Linux shell commands to build independent problem-solving skills.",
      "Coordinated weekly with the course professor, identifying recurring student programming errors to design new assignments and target core conceptual weaknesses.",
    ],
  },
  {
    title: "AI Research Assistant",
    org: "University of Hawaii Hilo",
    dates: "Jun 2026 – Jul 2026",
    points: [
      "Engineered an interactive web code editor using Flask, JavaScript, HTML, CSS, and REST APIs to capture user behavior and track AI suggestion acceptance.",
      "Developed a Python AI coding assistant with GPT-4, Claude 3, and Llama 3 APIs, adapting suggestion timing to user acceptance to reduce time spent editing or deleting AI code.",
      "Collaborated with engineers in an Agile workflow using Git, CI/CD, Linux, and Docker, incorporating supervisor code reviews to eliminate bugs and improve suggestion filtering.",
    ],
  },
];
