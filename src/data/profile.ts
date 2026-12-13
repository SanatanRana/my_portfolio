import { ProfileData } from "@/types";

/**
 * Centralized Personal Brand & Profile Configuration.
 * Replace placeholder portrait paths, email, and personal notes here
 * without modifying any page or layout components.
 */
export const profileData: ProfileData = {
  name: "Sanatan Rana",
  initials: "SR",
  websiteTitle: "Sanatan Rana | Personal Brand & Portfolio",
  tagline: "Be the change you want to see.",
  brandStatement: "Building Ideas. Creating Technology. Exploring Business.",
  shortIntro:
    "A Computer Science graduate, software developer and aspiring entrepreneur passionate about innovation, problem-solving and creating meaningful solutions.",
  heroGreeting: "Hello, I'm",
  heroBadge: "Computer Science Graduate",
  location: "Bhopal & Waraseoni, Madhya Pradesh, India",
  email: "sanatanr41@gmail.com",
  emailConfigured: true,
  resumeUrl: "/resume.pdf",
  domain: "https://sanatanrana.me",
  portrait: {
    src: "/images/profile/hero-blazer.jpg",
    alt: "Sanatan Rana portrait",
    isPlaceholder: false,
  },
  secondaryPortrait: {
    src: "/images/profile/campus-be-the-change.jpg",
    alt: "Sanatan Rana on campus beside 'Be the change you want to see' wall",
    isPlaceholder: false,
  },
  currentFocus: {
    building: "Full-stack Java & React applications",
    exploring: "Entrepreneurship, digital products & scalable systems",
    openTo: "Software Engineering roles, collaborations & venture ideas",
  },
  about: {
    whoIAm:
      "I am Sanatan Rana, a Computer Science graduate, software developer, and aspiring entrepreneur passionate about technology, innovation, business, and continuous learning. I enjoy turning rough concepts into structured software systems and exploring how engineering solves real-world problems.",
    background:
      "Raised in Waraseoni and having completed my B.Tech in Computer Science and Engineering (2022–2026) at Oriental Institute of Science & Technology, Bhopal with an 8.06/10 CGPA, my foundation combines academic rigor, practical full-stack engineering, and disciplined leadership experiences.",
    story:
      "My curiosity began with understanding how everyday digital tools work under the hood. From writing foundational programs in C and Java to architecting multi-layered Spring Boot APIs and responsive React interfaces like LearnGen, Votezy, and BlogHub, every project has taught me to bridge clean engineering with real user needs.",
    technologyInterest:
      "I focus on backend reliability with Java, Spring Boot, JPA, REST APIs, JWT security, and MySQL, paired with clean, responsive frontend experiences in React, Next.js, TypeScript, and Tailwind CSS.",
    entrepreneurialMindset:
      "Beyond writing code, I am deeply interested in how ideas become sustainable products and businesses. I actively study market problems, experiment with web platforms, and explore digital ventures that combine technical execution with clear value creation.",
    philosophy:
      "\"Be the change you want to see.\" I believe consistent effort, intellectual honesty, and learning by building are the most reliable ways to grow—without shortcuts or exaggerated claims.",
    workingToward:
      "Strengthening my software engineering craft, launching impactful technical products, sharing practical lessons through writing and content creation, and laying the groundwork for future entrepreneurial ventures.",
  },
};
