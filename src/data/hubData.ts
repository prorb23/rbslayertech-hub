import type { ProjectItem, ResearchNote, SkillGroup, SocialLink } from "../engine/types";

export const PROFILE_META = {
  brand: "RBslayerTech",
  name: "Ronit Bhattacharjee",
  role: "Java Backend & AI Systems Engineer",
  education: "B.Tech CSE (2022–2026) · BCET Durgapur",
  location: "West Bengal, India",
  tagline:
    "Testing open-source AI agents in Docker, building Spring Boot backends, and sharing what actually works in production.",
  credentials: [
    "Ex-Intern @ Infosys Springboard",
    "100+ Days Badge 2025 · LeetCode",
    "Open-Source AI & Backend Labs",
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@bronit381",
    url: "https://x.com/bronit381",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@rbslayertech_updates",
    url: "https://www.instagram.com/rbslayertech_updates/",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "prorb23",
    url: "https://github.com/prorb23",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "ronit-bhattacharjee",
    url: "https://www.linkedin.com/in/ronit-bhattacharjee-305892270/",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "patient-mgmt",
    name: "Patient-Management System Backend",
    role: "Backend Architecture & Security",
    status: "Production-Style",
    summary:
      "Containerized healthcare backend built with RESTful APIs, JWT authentication, and role-based access control (RBAC) for patient records, appointments, and billing.",
    highlights: [
      "Modular Spring Boot + Spring MVC service architecture",
      "Stateless JWT auth & granular RBAC permission boundaries",
      "Containerized deployment workflow with MySQL persistence",
    ],
    stack: ["Java", "Spring Boot", "Spring MVC", "JWT", "Docker", "MySQL"],
    repoUrl: "https://github.com/prorb23/patient-management",
  },
  {
    id: "servicesphere",
    name: "ServiceSphere / QuickServe",
    role: "Software Engineering Intern @ Infosys Springboard",
    status: "Internship Capstone",
    summary:
      "Full-stack service marketplace capstone engineered in a remote agile team during Infosys Springboard Internship 6.0 (Sep 2025 – Nov 2025).",
    highlights: [
      "Designed core Java & Spring Boot backend endpoints",
      "Structured relational schemas for service listings & bookings",
      "Collaborated across remote sprint cycles and code reviews",
    ],
    stack: ["Java", "Spring Boot", "REST APIs", "MySQL", "Git"],
  },
  {
    id: "hermes-oci-lab",
    name: "Nous Hermes Agent — Docker & OCI Lab",
    role: "AI Infrastructure Research",
    status: "Active Lab",
    summary:
      "Self-hosted deployment of the Nous Research Hermes Agent inside isolated Docker containers on an Oracle Cloud Always Free Ubuntu 24.04 VPS.",
    highlights: [
      "Zero-cost cloud sandbox on Oracle Cloud ARM/Ubuntu 24.04",
      "Container isolation for predictable agent tool execution",
      "Reproducible setup documented for the RBslayerTech community",
    ],
    stack: ["Docker", "Ubuntu 24.04", "Oracle Cloud", "AI Agents"],
  },
  {
    id: "n8n-nod-lab",
    name: "n8n Labs Nod — Local-First Agent Lab",
    role: "Workflow & Agent Evaluation",
    status: "Active Lab",
    summary:
      "Hands-on evaluation of n8n Labs' open-source, local-first personal AI agent architecture for automated engineering workflows.",
    highlights: [
      "Tested local-first execution without third-party cloud lock-in",
      "Mapped tool-calling reliability & trigger latency",
      "Published visual step-by-step breakdown on LinkedIn & IG",
    ],
    stack: ["n8n", "Local-First AI", "Automation", "Docker"],
  },
];

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    id: "code-trust-problem",
    title: "Most Teams Don't Have a Coding Speed Problem—They Have a Code Trust Problem",
    category: "DevSecOps",
    date: "Dec 2026",
    summary:
      "AI coding assistants made generating PRs effortless, shifting the real engineering bottleneck from writing code to verifying security, correctness, and architectural fit.",
    keyTakeaways: [
      "Fast code generation without automated verification increases review debt.",
      "Treat AI-generated diffs like untrusted third-party contributions: enforce static analysis, unit tests, and RBAC boundary checks.",
      "High-trust teams invest in deterministic CI gates before scaling AI adoption.",
    ],
    stack: ["DevSecOps", "AI Agents", "Code Review", "Software Engineering"],
    readMinutes: 4,
    featured: true,
  },
  {
    id: "hermes-agent-docker",
    title: "Running Nous Research Hermes Agent Inside Docker on Oracle Cloud Free Tier",
    category: "Infra",
    date: "Dec 2026",
    summary:
      "A practical blueprint for deploying autonomous open-source agents on an Oracle Cloud Always Free Ubuntu 24.04 VPS without burning cloud credits.",
    keyTakeaways: [
      "Containerizing the agent runtime prevents host dependency drift on Ubuntu 24.04.",
      "Always Free OCI instances provide enough headroom for lightweight agent orchestration and webhook listeners.",
      "Isolate secrets via environment files and bind only required ports behind a firewall.",
    ],
    stack: ["Docker", "Oracle Cloud", "Ubuntu 24.04", "Hermes Agent"],
    readMinutes: 5,
    featured: true,
  },
  {
    id: "n8n-nod-review",
    title: "n8n Labs Nod: Why Local-First Personal AI Agents Matter",
    category: "AI Agents",
    date: "Dec 2026",
    summary:
      "Breaking down how n8n Labs' open-source Nod agent approaches local-first execution, privacy, and extensible workflow nodes.",
    keyTakeaways: [
      "Local-first architectures keep personal context and API keys under user control.",
      "Composable workflow nodes make agent debugging transparent compared to black-box loops.",
      "Ideal starting point for developers building custom daily research and ops assistants.",
    ],
    stack: ["n8n", "AI Agents", "Local-First", "Open Source"],
    readMinutes: 3,
  },
  {
    id: "spring-boot-rbac",
    title: "Designing Clean JWT + RBAC Boundaries in Spring Boot Backends",
    category: "Backend",
    date: "Nov 2026",
    summary:
      "Lessons from building the Patient-Management System: structuring stateless JWT filters, role hierarchies, and modular service layers.",
    keyTakeaways: [
      "Separate authentication filters from domain authorization rules early.",
      "Keep entity models decoupled from API DTOs to prevent accidental data leaks.",
      "Containerize both app and database early so local dev matches deployment.",
    ],
    stack: ["Java", "Spring Boot", "JWT", "RBAC", "MySQL"],
    readMinutes: 6,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend & Systems",
    skills: ["Java", "Spring Boot", "Spring MVC", "RESTful APIs", "JWT & RBAC", "MySQL"],
  },
  {
    id: "ai-agents",
    title: "AI Agents & Automation",
    skills: ["Open-Source AI Agents", "n8n Workflows", "Nous Hermes", "Prompt Engineering", "Local-First AI"],
  },
  {
    id: "infra",
    title: "Cloud & DevOps",
    skills: ["Docker", "Ubuntu Linux", "Oracle Cloud (OCI)", "Git & GitHub", "CI/CD Basics"],
  },
  {
    id: "cs-core",
    title: "Core CS & Problem Solving",
    skills: ["Data Structures & Algorithms", "OOP & System Design", "Software Testing", "LeetCode (100+ Days)"],
  },
];
