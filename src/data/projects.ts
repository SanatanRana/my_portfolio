import { ProjectItem } from "@/types";

/**
 * Centralized Project Portfolio Data.
 * Configured with verified live subdomains and GitHub repositories from github.com/SanatanRana.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: "learngen",
    name: "LearnGen",
    shortTagline: "Learning Management Platform",
    description:
      "A full-stack Learning Management System with Google Gemini AI doubt solving, role-based authentication, course enrollment, recorded lectures, live class scheduling, and progress tracking.",
    category: "Full Stack",
    featured: true,
    technologies: [
      "Spring Boot",
      "React",
      "Tailwind CSS",
      "MySQL",
      "Google Gemini API",
    ],
    thumbnail: "/images/projects/learngen.png",
    screenshots: [
      {
        src: "/images/projects/learngen.png",
        caption: "LearnGen course discovery landing view and category filters",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/lms-backend",
    liveUrl: "https://lms.sanatanrana.me",
    status: "Live",
    overview:
      "LearnGen is a full-stack Learning Management Platform combining structured course delivery with an AI-powered student doubt-solving assistant powered by Google Gemini and Spring Boot REST APIs.",
    problem:
      "Learners often face fragmented study materials and delayed doubt resolution without a unified platform for structured courses, live classes, resources, and real-time academic assistance.",
    solution:
      "Built a decoupled React + Tailwind CSS frontend (github.com/SanatanRana/lms-frontend) paired with a layered Controller–Service–Repository Spring Boot backend (github.com/SanatanRana/lms-backend), MySQL persistence, cloud media storage, and Google Gemini API integration.",
    features: [
      "AI-powered student doubt-solving assistant integrating Google Gemini with Spring Boot REST APIs",
      "Role-based authentication for students, instructors, and administrators",
      "Course management, student enrollment, recorded video lectures, live class scheduling, downloadable resources, and progress tracking",
      "Cloud-based media storage and layered RESTful APIs (Controller–Service–Repository)",
    ],
    challenges: [
      "Integrating real-time AI doubt-solving responses cleanly into Spring Boot REST workflows",
      "Configuring cross-origin (CORS) policies and cloud media storage across decoupled frontend and backend deployments",
    ],
    contribution:
      "Designed and implemented the full-stack architecture, Spring Boot REST APIs, Google Gemini integration, React UI, and custom subdomain deployment at lms.sanatanrana.me.",
    architectureNotes: [
      "Frontend Repo: https://github.com/SanatanRana/lms-frontend (React + Tailwind CSS on Vercel)",
      "Backend Repo: https://github.com/SanatanRana/lms-backend (Java + Spring Boot + MySQL + Gemini API)",
    ],
  },
  {
    slug: "votezy",
    name: "Votezy",
    shortTagline: "Secure E-Voting System",
    description:
      "A scalable microservices-based voting platform built with Java, Spring Boot, MySQL, and Docker—enforcing JWT authentication, role-based authorization, and concurrent request safety.",
    category: "Backend",
    featured: true,
    technologies: ["Java", "Spring Boot", "MySQL", "Docker", "JWT"],
    thumbnail: "/images/projects/votezy.svg",
    screenshots: [
      {
        src: "/images/projects/votezy.svg",
        caption: "Votezy microservices architecture and voting workflow overview",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/VotingAPPlication",
    liveUrl: "",
    status: "Completed",
    overview:
      "Votezy is a secure, scalable e-voting backend engineered with Java, Spring Boot, MySQL, and Docker to support reliable voter workflows, duplicate-vote prevention, and real-time result tallying.",
    problem:
      "Traditional and small-scale voting workflows suffer from slow manual counting, weak auditability, and vulnerability to duplicate submissions under concurrent traffic.",
    solution:
      "Architected a microservices-oriented Spring Boot backend containerized with Docker, enforcing JWT authentication, role-based authorization, and transactional duplicate-vote safeguards in MySQL.",
    features: [
      "Scalable microservices-based voting workflows and real-time result processing",
      "Robust JWT authentication and role-based authorization preventing unauthorized access",
      "Duplicate-vote prevention enforced across service and relational database layers",
      "Engineered to handle concurrent voter requests safely",
    ],
    challenges: [
      "Ensuring transactional consistency and duplicate-vote prevention under concurrent requests",
      "Containerizing multi-service Spring Boot and MySQL configurations cleanly with Docker",
    ],
    contribution:
      "Architected the Java/Spring Boot microservices, JWT security layer, MySQL schema, and Docker setup.",
    architectureNotes: [
      "Repository: https://github.com/SanatanRana/VotingAPPlication",
      "Core Stack: Java, Spring Boot, Spring Security (JWT), MySQL, Docker",
    ],
  },
  {
    slug: "bloghub",
    name: "BlogHub",
    shortTagline: "Full Stack Blogging Platform",
    description:
      "A Spring Boot & Hibernate/JPA blogging platform supporting secure CRUD operations, DTO-optimized MySQL queries, password encryption, and JWT-secured API endpoints.",
    category: "Backend",
    featured: true,
    technologies: ["Java", "Spring Boot", "Hibernate", "JPA", "MySQL", "JWT"],
    thumbnail: "/images/projects/bloghub.svg",
    screenshots: [
      {
        src: "/images/projects/bloghub.svg",
        caption: "BlogHub publishing platform architecture preview",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/BloghubApplication",
    liveUrl: "",
    status: "Completed",
    overview:
      "BlogHub is a backend publishing platform engineered with Java, Spring Boot, Hibernate/JPA, and MySQL—delivering fast, DTO-optimized content APIs protected by JWT authentication and password encryption.",
    problem:
      "Content APIs built directly over raw ORM entities often suffer from redundant database queries, slow response times, and weak endpoint authorization.",
    solution:
      "Optimized the relational schema with JPA/Hibernate, introduced clean DTO patterns to eliminate redundant queries, and secured all endpoints using JWT tokens and encrypted passwords.",
    features: [
      "Secure CRUD REST APIs for posts, categories, and user management",
      "JPA/Hibernate schema optimization and DTO patterns reducing redundant database queries",
      "Full endpoint security using JSON Web Tokens (JWT) and password encryption",
      "Pagination, sorting, and category-based article retrieval",
    ],
    challenges: [
      "Eliminating redundant ORM queries and avoiding bidirectional entity serialization loops",
      "Designing clean DTO contracts separate from Hibernate persistence entities",
    ],
    contribution:
      "Built the Spring Boot application, JPA/Hibernate entity mappings, DTO projections, and JWT security configuration.",
    architectureNotes: [
      "Repository: https://github.com/SanatanRana/BloghubApplication",
      "Core Stack: Java, Spring Boot, Hibernate/JPA, MySQL, Spring Security (JWT)",
    ],
  },
  {
    slug: "school-fee-management-system",
    name: "School Fee Management System",
    shortTagline: "Role-Based Fee & Record Administration",
    description:
      "A secure fee tracking and administration backend utilizing Spring Boot, MySQL, REST APIs, and JWT authentication for schools and institutions.",
    category: "Academic Projects",
    featured: true,
    technologies: ["Spring Boot", "MySQL", "REST APIs", "JWT"],
    thumbnail: "/images/projects/school-fee.svg",
    screenshots: [
      {
        src: "/images/projects/school-fee.svg",
        caption: "School Fee Management System API and security overview",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/SchoolFeeManagment",
    liveUrl: "",
    status: "Completed",
    overview:
      "The School Fee Management System streamlines student fee records, payment tracking, and role-based administrative access using Spring Boot and stateless JWT security.",
    problem:
      "Paper ledgers and spreadsheet-based fee tracking create reconciliation mistakes, delayed receipt verification, and weak access control for school administrators.",
    solution:
      "Engineered a JWT-secured REST API with Spring Boot and MySQL to manage student enrollments, fee structures, installment tracking, and protected admin operations.",
    features: [
      "Stateless JWT authentication and role-based authorization",
      "Student profile, class fee structure, and payment ledger APIs",
      "Pending balance calculations and structured transaction records",
      "Protected REST endpoints with consistent validation and status codes",
    ],
    challenges: [
      "Implementing clean Spring Security filter chains with JWT verification",
      "Designing accurate fee balance calculations across partial payments",
    ],
    contribution:
      "Designed the MySQL relational model, implemented JWT security configuration, and built the RESTful fee management endpoints.",
    architectureNotes: [
      "Repository: https://github.com/SanatanRana/SchoolFeeManagment",
      "Core Stack: Spring Boot, Spring Security (JWT), REST APIs, MySQL",
    ],
  },
  {
    slug: "rana-dj-events",
    name: "Rana DJ Events",
    shortTagline: "Event & Nightlife Showcase Web App",
    description:
      "A full-stack event booking and entertainment web application featuring package browsing, artist highlights, gallery views, and instant booking inquiry flows.",
    category: "Full Stack",
    featured: false,
    technologies: ["React", "Tailwind CSS", "Java", "Spring Boot"],
    thumbnail: "/images/projects/rana-dj-events.png",
    screenshots: [
      {
        src: "/images/projects/rana-dj-events.png",
        caption: "Rana DJ Events hero and navigation preview",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/djsanatan",
    liveUrl: "https://djsanatan.sanatanrana.me",
    status: "Live",
    overview:
      "Rana DJ Events is a live event-entertainment web application pairing a bold dark React frontend with a Java backend for event package booking and inquiry workflows.",
    problem:
      "Event service brands need a high-impact visual storefront where prospective clients can explore packages, view artist profiles, and book seamlessly.",
    solution:
      "Built a multi-route React SPA featuring package sections, DJ artist profiles, client testimonials, and WhatsApp-ready booking CTAs paired with a Spring Boot backend.",
    features: [
      "Dedicated views for Packages, Our DJ, Gallery, Contact, Sign In, and Book Now",
      "Responsive dark-mode layout with custom gradient lighting",
      "Direct WhatsApp inquiry integration and mobile drawer navigation",
    ],
    challenges: [
      "Balancing bold atmospheric visuals with fast initial rendering and crisp text legibility",
    ],
    contribution:
      "Built both the React frontend and Java event booking backend, deployed live on djsanatan.sanatanrana.me.",
    architectureNotes: [
      "Frontend Repo: https://github.com/SanatanRana/djsanatan",
      "Backend Repo: https://github.com/SanatanRana/Eventbooking_Backend",
    ],
  },
  {
    slug: "service-booking-app",
    name: "Service Booking App",
    shortTagline: "Spring Security & Microservices Platform",
    description:
      "A Java microservices-based service booking backend built with Spring Boot and Spring Security for scalable service provider and booking management.",
    category: "Backend",
    featured: false,
    technologies: ["Java", "Spring Boot", "Spring Security", "Microservices"],
    thumbnail: "/images/projects/votezy.svg",
    screenshots: [
      {
        src: "/images/projects/votezy.svg",
        caption: "Service Booking App microservices backend overview",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/ServiceBookingApp",
    liveUrl: "",
    status: "Completed",
    overview:
      "Service Booking App explores modular microservices architecture with Spring Boot and Spring Security to coordinate user accounts, service listings, and booking lifecycles.",
    problem:
      "Monolithic booking APIs become tightly coupled as user authentication, service catalogs, and booking workflows scale independently.",
    solution:
      "Structured independent service boundaries secured with Spring Security to cleanly isolate booking operations and user authorization.",
    features: [
      "Modular microservices architecture written in Java & Spring Boot",
      "Role-aware protection powered by Spring Security",
      "Clean REST API contracts for service discovery and bookings",
    ],
    challenges: [
      "Coordinating authentication and authorization across decoupled microservice boundaries",
    ],
    contribution:
      "Designed and implemented the Spring Boot microservices and Spring Security configuration.",
    architectureNotes: [
      "Repository: https://github.com/SanatanRana/ServiceBookingApp",
    ],
  },
  {
    slug: "modern-snake-game",
    name: "Modern Snake Game",
    shortTagline: "Browser Arcade Game",
    description:
      "An interactive HTML5 Canvas Snake game featuring multiple difficulty tiers, persistent high-score tracking, and smooth keyboard controls.",
    category: "Other Projects",
    featured: false,
    technologies: ["HTML", "CSS", "JavaScript"],
    thumbnail: "/images/projects/snake-game.png",
    screenshots: [
      {
        src: "/images/projects/snake-game.png",
        caption: "Modern Snake Game gameplay board and controls",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/Snake-game",
    liveUrl: "https://snakegame.sanatanrana.me",
    status: "Live",
    overview:
      "Modern Snake Game reimagines the classic arcade experience in the browser using pure HTML5 Canvas, CSS, and vanilla JavaScript with zero framework overhead.",
    problem:
      "Creating responsive real-time game loops and collision logic in plain JavaScript without external game engines.",
    solution:
      "Implemented a clean canvas rendering loop supporting Easy/Medium/Hard speeds, pause/reset states, Arrow/WASD keyboard input, and local high-score persistence.",
    features: [
      "Three difficulty modes (Easy, Medium, Hard) adjusting tick speed",
      "Real-time score and persistent High Score tracking",
      "Keyboard controls (Arrow keys & WASD) plus Start, Pause, and Reset buttons",
    ],
    challenges: [
      "Preventing invalid 180-degree self-reversal inputs within the same frame tick",
    ],
    contribution:
      "Wrote the game engine, canvas styling, and deployed it live at snakegame.sanatanrana.me.",
    architectureNotes: [
      "Repository: https://github.com/SanatanRana/Snake-game",
    ],
  },
  {
    slug: "smarther",
    name: "Smarther",
    shortTagline: "Food Delivery Discovery UI",
    description:
      "A responsive frontend restaurant discovery and food ordering interface featuring cuisine filters, search, and interactive cart state.",
    category: "Frontend",
    featured: false,
    technologies: ["HTML", "CSS", "JavaScript"],
    thumbnail: "/images/projects/smarther.png",
    screenshots: [
      {
        src: "/images/projects/smarther.png",
        caption: "Smarther restaurant discovery and cuisine filtering UI",
      },
    ],
    githubUrl: "https://github.com/SanatanRana/Smart-Food",
    liveUrl: "https://smartfood.sanatanrana.me",
    status: "Live",
    overview:
      "Smarther is a clean frontend web application showcasing restaurant discovery, real-time cuisine filtering, search, and cart interactions using HTML, CSS, and JavaScript.",
    problem:
      "Practicing responsive card grids, interactive filtering, and stateful cart updates in pure vanilla JavaScript.",
    solution:
      "Created a modern multi-section UI with search, cuisine filter pills, featured restaurant listings, and interactive cart counters.",
    features: [
      "Live search bar and multi-cuisine category filtering",
      "Restaurant cards with ratings, offers, and delivery estimates",
      "Interactive cart counter built with vanilla JavaScript",
    ],
    challenges: [
      "Coordinating search text filtering simultaneously with active cuisine category pills",
    ],
    contribution:
      "Designed and coded the responsive frontend interface (source in Smart-Food repository).",
    architectureNotes: [
      "Repository: https://github.com/SanatanRana/Smart-Food",
    ],
  },
];

export const projectCategories = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "Academic Projects",
  "Other Projects",
] as const;
