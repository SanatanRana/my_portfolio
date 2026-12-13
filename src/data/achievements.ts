import { AchievementItem, AchievementCategory } from "@/types";

export const achievementsData: AchievementItem[] = [
  {
    id: "ach-ncc-bc",
    title: "National Cadet Corps (NCC) 'B' & 'C' Certificate Holder",
    organization: "National Cadet Corps (NCC) — OIST Bhopal",
    date: "2022 – 2025",
    category: "NCC achievements",
    description:
      "Earned both NCC 'B' and 'C' Certificates, building leadership, teamwork, discipline, and resilience through camps and cadet training.",
    certificateImage: "/images/gallery/ncc-parade-ground.jpg",
  },
  {
    id: "ach-dsa-250",
    title: "250+ Algorithmic Problems Solved",
    organization: "CodeChef & LeetCode",
    date: "2023 – 2026",
    category: "Awards",
    description:
      "Solved 250+ data structures and algorithmic challenges across CodeChef and LeetCode, sharpening problem-solving and logical reasoning.",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "ach-infosys-java",
    title: "Java Foundation Certification",
    organization: "Infosys Springboard",
    date: "2024",
    category: "Technical certifications",
    description:
      "Completed the Infosys Springboard Java Foundation certification covering object-oriented programming and core Java engineering concepts.",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "ach-dsa-cert",
    title: "Data Structures & Algorithms Certification",
    organization: "Technical Certification",
    date: "2024",
    category: "Technical certifications",
    description:
      "Certified in core Data Structures & Algorithms including trees, graphs, dynamic programming, sorting, and complexity analysis.",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "ach-btech",
    title: "B.Tech in Computer Science & Engineering (8.06 CGPA)",
    organization: "Oriental Institute of Science & Technology, Bhopal",
    date: "2022 – 2026",
    category: "Academic achievements",
    description:
      "Completed undergraduate engineering degree in Computer Science & Engineering with strong academic consistency and full-stack project execution.",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "ach-xii",
    title: "Class XII Academic Distinction (84.6%)",
    organization: "Keshav English Higher Secondary School, Waraseoni",
    date: "2021",
    category: "Academic achievements",
    description:
      "Achieved 84.6% in Class XII board examinations.",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "ach-x",
    title: "Class X Academic Distinction (83.8%)",
    organization: "Keshav English Higher Secondary School, Waraseoni",
    date: "2019",
    category: "Academic achievements",
    description:
      "Achieved 83.8% in Class X board examinations.",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "ach-proj-milestone",
    title: "Live Full-Stack Subdomain Deployments",
    organization: "Personal Engineering Milestone (sanatanrana.me)",
    date: "2025 – 2026",
    category: "Project milestones",
    description:
      "Deployed and connected multiple live web projects under custom subdomains including LearnGen (lms.sanatanrana.me), Rana DJ Events (djsanatan.sanatanrana.me), and Modern Snake Game (snakegame.sanatanrana.me).",
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
];

export const achievementCategories: ("All" | AchievementCategory)[] = [
  "All",
  "Academic achievements",
  "NCC achievements",
  "Technical certifications",
  "Online courses",
  "Project milestones",
  "Awards",
];
