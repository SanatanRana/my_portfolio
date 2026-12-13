import { SocialLinkItem } from "@/types";

/**
 * Centralized Social Media Configuration.
 * CRITICAL: Only mark `configured: true` when an authentic profile URL is provided.
 * Unconfigured platforms automatically hide their external destination so no fake links exist.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    platform: "GitHub",
    handle: "@SanatanRana",
    description:
      "Open-source repositories, Spring Boot microservices, React apps, and Java/DSA code.",
    url: "https://github.com/SanatanRana",
    configured: true,
    accentColor: "#C4B5FD",
  },
  {
    platform: "LinkedIn",
    handle: "/in/sanatanrana",
    description:
      "Professional network, career updates, education milestones, and engineering journey.",
    url: "https://www.linkedin.com/in/sanatanrana",
    configured: true,
    accentColor: "#3B82F6",
  },
  {
    platform: "YouTube",
    handle: "@Ogsssssssss",
    description:
      "Er.sanatanrana — Short-form videos, reflections, and upcoming tech & builder content.",
    url: "https://www.youtube.com/@Ogsssssssss",
    configured: true,
    accentColor: "#FF0000",
  },
  {
    platform: "Instagram",
    handle: "Link pending",
    description:
      "Visual updates, everyday life beyond code, and behind-the-scenes stories.",
    url: "",
    configured: false,
    accentColor: "#E1306C",
  },
  {
    platform: "Facebook",
    handle: "Link pending",
    description:
      "Community connections, personal updates, and shared announcements.",
    url: "",
    configured: false,
    accentColor: "#1877F2",
  },
];
