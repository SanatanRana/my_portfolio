import { EducationItem } from "@/types";

export const educationData: EducationItem[] = [
  {
    id: "btech-cse",
    degree: "B.Tech Computer Science and Engineering",
    institution: "Oriental Institute of Science & Technology",
    location: "Bhopal, Madhya Pradesh",
    period: "2022 – 2026",
    scoreLabel: "CGPA",
    scoreValue: "8.06 / 10",
    highlights: [
      "Core coursework in Object-Oriented Programming, Database Management Systems, Data Structures & Algorithms, and Software Engineering.",
      "Built full-stack Java, Spring Boot, React, and MySQL applications including LearnGen, Votezy, BlogHub, and School Fee Management System.",
      "Participated in technical learning, peer teamwork, and campus discipline activities (NCC certificate slot ready for upload).",
    ],
    // Replace with real scanned degree/marksheet image & PDF path when ready
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "class-xii",
    degree: "Class XII (Higher Secondary)",
    institution: "Keshav English Higher Secondary School",
    location: "Waraseoni, Madhya Pradesh",
    period: "2021",
    scoreLabel: "Percentage",
    scoreValue: "84.6%",
    highlights: [
      "Completed higher secondary schooling with a strong foundation in core analytical subjects.",
      "Built consistent study discipline and problem-solving habits ahead of engineering studies.",
    ],
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
  {
    id: "class-x",
    degree: "Class X (Secondary)",
    institution: "Keshav English Higher Secondary School",
    location: "Waraseoni, Madhya Pradesh",
    period: "2019",
    scoreLabel: "Percentage",
    scoreValue: "83.8%",
    highlights: [
      "Completed Class X board examinations with distinction-level academic consistency.",
      "Early participation in school academics and foundational computer literacy.",
    ],
    certificateImage: "/images/achievements/certificate-placeholder.svg",
  },
];
