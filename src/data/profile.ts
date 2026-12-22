import type { StaticImageData } from "next/image";
import fixmaDashboard from "@/assets/image.png";
import camnoiJournal from "@/assets/journal.png";
import schoolSystem from "@/assets/school-system.png";
import tstorekh from "@/assets/tstorekh.png";
import postStore from "@/assets/post-store.png";

// Single source of truth for Nam Tola's portfolio and CV content.
export const profile = {
  name: "Nam Tola",
  role: "Full-Stack Developer",
  openToWork: true,
  tagline:
    "Full-Stack Developer & IT Specialist Turning complex problems into clean, scalable digital solutions. Passionate about modern software engineering, AI-driven innovation, and building the future of technology.",
  location: "Khan Pursenchey, Phnom Penh",
  email: "namtola4444@gmail.com",
  phone: "+855 887991349",
  website: "https://namtola.vercel.app",
  websiteLabel: "namtola.vercel.app",
  about: [
    "Software Engineer | Full-Stack Developer | IT Specialist I am a results-driven Information Technology professional focused on building modern, high-performance web applications and scalable software systems. With a strong foundation in full-stack development and a passion for emerging technologies like AI, I bridge the gap between complex backend architecture and intuitive user experiences. Always learning, innovating, and ready to solve the next big technical challenge.",
    "Outside of coding, I enjoy researching the tech field, digital designing in Figma, listening to tech podcasts, learning new tools and techniques, and participating in youth and leadership events.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/it-tola" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nam-tola-927300388/" },
    { label: "Telegram", href: "https://t.me/tola_nam" },
    { label: "Website", href: "https://namtola.vercel.app" },
  ],
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Journey", href: "/#journey" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  year: string;
  role: string;
  tags: string[];
  highlights: string[];
  image?: StaticImageData;
  live?: string;
  demoLabel?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "camnoi-journal",
    title: "CAMNOI Journal Platform",
    year: "2026",
    role: "Web Application",
    summary:
      "Academic research publishing platform for discovering research, exploring journals, and sharing scholarly work.",
    description:
      "CAMNOI is an academic journal platform inspired by Cambodia's heritage, connecting researchers with publications, journals, and conferences.",
    tags: ["Research", "Publishing", "Web App"],
    highlights: [
      "Explore academic research by papers, authors, topics, and keywords.",
      "Browse journals and conference information.",
      "Provide a platform for researchers to publish and share their work.",
    ],
    image: camnoiJournal,
    live: "https://camnoi.vercel.app",
    demoLabel: "Live demo",
  },
  {
    slug: "loan-origination-system",
    title: "Loan Origination System",
    year: "2026",
    role: "UI/UX Design Concept",
    summary:
      "A commercial loan origination dashboard concept for tracking applications, underwriting, approvals, and disbursements.",
    description:
      "A Figma design concept for a commercial loan origination system, with a dashboard for loan application activity, underwriting status, approval trends, and disbursement reporting.",
    tags: ["Figma", "UI/UX Design", "Fintech"],
    highlights: [
      "Designed an overview dashboard for loan application and disbursement activity.",
      "Organized workflows for applications, customer records, underwriting, approvals, and loan offers.",
      "Presented application status and portfolio trends through summary metrics and charts.",
    ],
    image: fixmaDashboard,
    live: "https://www.figma.com/board/j8ygOm8ciRKtYFsZfXbbGC/loan-origination-system?node-id=0-1&t=bW6FPls1yJwSZ6Ol-1",
    demoLabel: "View Figma demo",
  },
  {
    slug: "shop-kh",
    title: "Shop KH (Capstone Project)",
    year: "2025 - 2026",
    role: "Full-Stack Developer",
    summary:
      "E-commerce platform with Spring Boot REST APIs, ABA PayWay, real-time support chat, and Kafka notifications.",
    description:
      "Capstone e-commerce platform built with Vue.js, Spring Boot, PostgreSQL, and Redis. Covers user, product, catalog, order, and payment management with secure OAuth 2.0 authentication, RBAC, and audit logging.",
    tags: ["Vue.js", "Spring Boot", "PostgreSQL", "Redis", "Apache Kafka"],
    highlights: [
      "Developed REST APIs for user, product, catalog, order, and payment management using Spring Boot.",
      "Integrated ABA PayWay, Telegram Bot notifications, real-time support chat, and Apache Kafka.",
      "Implemented OAuth 2.0, Spring Security, RBAC, and audit logging.",
    ],
    image: tstorekh,
    live: "https://tstorekh.ai.studio/",
  },
  {
    slug: "student-management-system",
    title: "Student Management System",
    year: "2024 - 2025",
    role: "Full-Stack Developer (Academic Project)",
    summary:
      "Academic management system featuring role-based access, attendance, scoring, and validated batch uploads.",
    description:
      "Collaborative academic project built with Angular, Spring Boot, and PostgreSQL to manage teacher and student attendance, scoring, subjects, batches, and audit tracking.",
    tags: ["Angular", "Spring Boot", "PostgreSQL"],
    highlights: [
      "Collaborated with the development team to build role-based access, teacher/student attendance, and scoring management features.",
      "Implemented subject, batch management, and audit tracking functionalities.",
      "Developed batch upload with validation, error handling, and failed-record reporting.",
    ],
    image: schoolSystem,
    live: "https://teduconnect.vercel.app/login",
  },
  {
    slug: "fishing-shop",
    title: "Fishing Shop (POS)",
    year: "2024 - 2025",
    role: "Full-Stack Developer (Academic Project)",
    summary:
      "Point-of-sale web application with Bakong KHQR payment integration, inventory tracking, and RBAC.",
    description:
      "Academic point-of-sale application built with HTML, Bootstrap, PHP, and MySQL for sales, payment, and order management with Bakong KHQR integration.",
    tags: ["HTML", "Bootstrap", "PHP", "MySQL", "Bakong KHQR"],
    highlights: [
      "Developed a POS application with sales, payment, and order management features.",
      "Integrated Bakong KHQR payments and inventory tracking.",
      "Implemented user and admin management with role-based access control.",
    ],
    image: postStore,
    live: "https://tstorekh.ai.studio/",
  },
];

export const journey = [
  {
    period: "2024 - 2025",
    title: "Frontend Developer",
    org: "TOP AUTO 1653",
    points: [
      "Developed frontend interfaces for maintenance, employee attendance, and payroll management (Angular, Node.js, MongoDB).",
      "Built allowance management and theme customization features.",
      "Improved UI responsiveness, usability, and maintainability.",
    ],
  },
  {
    period: "2023 - Present",
    title: "Bachelor of Science in Computer Science",
    org: "Royal University of Phnom Penh",
    points: [
      "Final-year Computer Science and Engineering student focusing on full-stack web development and software engineering.",
    ],
  },
  {
    period: "2023 - 2024",
    title: "Full-Stack Development Training",
    org: "ETECT Center",
    points: ["Completed hands-on full-stack web development training."],
  },
  {
    period: "2020 - 2023",
    title: "Graduated BacII",
    org: "Lycee Treal",
    points: ["Completed national upper secondary education diploma (BacII)."],
  },
];

export const skills = [
  {
    group: "Backend",
    items: ["Java", "Spring Boot", "PHP", "Laravel", "Node.js / Express", "Dart Frog", "Vania", "JWT Auth"],
  },
  {
    group: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    group: "Mobile App",
    items: ["Vue 3", "Flutter"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MongoDB"],
  },
  {
    group: "Cloud & DevOps",
    items: ["Docker", "AWS EC2", "AWS S3", "CI/CD"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Postman"],
  },
];
export const certificates = [
  {
    title: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
    year: "2026",
    href: "/certificates/aws-cloud-foundations.pdf",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    year: "2026",
    href: "/certificates/ccna-srwe.pdf",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2025",
    href: "/certificates/ccna-itn.pdf",
  },
  {
    title: "Software Engineer",
    issuer: "HackerRank",
    year: "2025",
    href: "/certificates/software-engineer.pdf",
  },
  {
    title: "Software Engineer Intern",
    issuer: "HackerRank",
    year: "2025",
    href: "/certificates/software-engineer-intern.pdf",
  },
  {
    title: "REST API (Intermediate)",
    issuer: "HackerRank",
    year: "2025",
    href: "/certificates/rest-api-intermediate.pdf",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    year: "2025",
    href: "/certificates/sql-advanced.pdf",
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    year: "2025",
    href: "/certificates/sql-basic.pdf",
  },
];
