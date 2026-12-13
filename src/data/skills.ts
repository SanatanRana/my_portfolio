import { SkillCategory } from "@/types";

/**
 * Categorized skills without invented proficiency percentages.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description:
      "Core languages used for backend systems, scripting, problem-solving, and web interactivity.",
    iconName: "Code2",
    skills: ["Java", "Python", "C", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Building responsive, accessible user interfaces with modern styling and component architecture.",
    iconName: "Layout",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Designing structured RESTful services, security filters, ORM layers, and relational schemas.",
    iconName: "Server",
    skills: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Microservices",
      "Hibernate / JPA",
      "JWT Auth",
      "MySQL",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description:
      "Daily development workflow, API testing, containerization, and version control tooling.",
    iconName: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Maven", "Postman", "Docker"],
  },
  {
    id: "computer-science",
    title: "Computer Science",
    description:
      "Academic and engineering fundamentals behind maintainable, efficient software.",
    iconName: "Cpu",
    skills: [
      "OOP",
      "DBMS",
      "SQL",
      "Data Structures and Algorithms",
      "Problem Solving",
    ],
  },
  {
    id: "professional",
    title: "Professional",
    description:
      "Leadership, communication, adaptability, and an entrepreneurial product mindset.",
    iconName: "Briefcase",
    skills: [
      "Communication",
      "Learning",
      "Teamwork",
      "Leadership (NCC)",
      "Business Understanding",
    ],
  },
];
