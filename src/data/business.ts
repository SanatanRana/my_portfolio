import { BusinessVenture } from "@/types";

/**
 * Business & Ventures Data.
 * Currently includes clearly labeled sample framework entries so you can
 * preview the /business and /business/[slug] experience immediately,
 * and replace them with your real ventures without touching components.
 */
export const businessVentures: BusinessVenture[] = [
  {
    slug: "digital-solutions-lab",
    name: "Custom Software & Web Solutions (Sample Framework)",
    category: "Startup Project",
    status: "Exploring",
    coverImage: "/images/business/venture-placeholder.svg",
    description:
      "Sample placeholder venture entry: exploring how full-stack web engineering (Java, Spring Boot, React, Next.js) can solve workflow problems for local businesses, educators, and creators.",
    vision:
      "To turn practical everyday problems into reliable, accessible digital products that create measurable value for users and small organizations.",
    mission:
      "Start small, validate real user pain points before scaling, and combine disciplined software architecture with clear product thinking.",
    offerings: [
      "Sample Service Slot: Custom web portals and institutional management tools",
      "Sample Product Slot: Lightweight SaaS utilities built for education & local teams",
      "Sample Experiment Slot: Rapid MVP validation and user feedback loops",
    ],
    currentDevelopments: [
      "Placeholder note: Replace this entry in src/data/business.ts with your actual venture details, logo, and links when ready.",
      "Documenting technical architectures and user workflows from existing projects like LearnGen and School Fee Management System.",
    ],
    gallery: [
      {
        src: "/images/business/venture-placeholder.svg",
        caption: "Replace with venture concept visuals or product screenshots",
      },
    ],
    isSampleTemplate: true,
  },
  {
    slug: "creator-and-tech-education",
    name: "Technology Content & Knowledge Sharing (Sample Framework)",
    category: "Business Experiment",
    status: "Concept",
    coverImage: "/images/business/content-placeholder.svg",
    description:
      "Sample placeholder venture entry: building an educational presence across blog writing and YouTube (@Ogsssssssss) around programming, software development, and career growth.",
    vision:
      "To build a trusted personal brand where technical knowledge, engineering lessons, and entrepreneurial reflections are shared openly.",
    mission:
      "Publish consistent, honest resources that help students and builders bridge classroom concepts and real-world software engineering.",
    offerings: [
      "Sample Content Pillar: Technical articles and system breakdowns on /blog",
      "Sample Video Pillar: Short-form and educational content via YouTube",
    ],
    currentDevelopments: [
      "Placeholder note: Update this card once you define your active content or business roadmap.",
    ],
    gallery: [
      {
        src: "/images/business/content-placeholder.svg",
        caption: "Replace with brand media or studio setup photos",
      },
    ],
    socialUrl: "https://www.youtube.com/@Ogsssssssss",
    isSampleTemplate: true,
  },
];
