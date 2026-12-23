/* ============================================================
 *  PORTFOLIO DATA — Verified personal, academic, & project data
 * ============================================================ */

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/gokul-raja-g-218242314",
  github: "https://github.com/GOKUL-RAJA004",
  email: "hello.gokulraja@gmail.com",
  location: "Coimbatore, Tamil Nadu, India",
  resumeUrl: "/resume.pdf",
};

export const HERO = {
  systemTag: "SYSTEM.ONLINE()",
  statusText: "Available for opportunities",
  name: "GOKUL",
  roles: ["Developer", "Designer", "Innovator"],
  credentials: "B.Tech IT Graduate | MBA Candidate",
  tagline: "Building meaningful digital solutions where technology meets creativity.",
  location: "Coimbatore, Tamil Nadu, India.",
};

export const ABOUT = {
  eyebrow: "01 // IDENTITY",
  headline: "Technology meets creativity. Ideas become digital experiences.",
  paragraphs: [
    "I am GOKUL, a technology enthusiast with a background in Information Technology and a growing perspective in Business Administration.",
    "I enjoy exploring the intersection of technology, design, and business to create practical digital solutions. My interests include software development, artificial intelligence, user experience, and digital innovation.",
    "Currently pursuing my MBA while continuously developing my technical and creative abilities.",
  ],
  pillars: [
    {
      index: "01",
      title: "Software Development",
      detail: "Architecting full-stack applications, RESTful APIs, and scalable backend services.",
    },
    {
      index: "02",
      title: "Creative Problem Solving",
      detail: "Translating ambiguous real-world challenges into structured, maintainable systems.",
    },
    {
      index: "03",
      title: "UI/UX Design",
      detail: "Crafting interfaces with clear hierarchy, purposeful motion, and human-centered clarity.",
    },
    {
      index: "04",
      title: "Technology & Innovation",
      detail: "Applying AI/ML, computer vision, and IoT sensors to practical domain problems.",
    },
    {
      index: "05",
      title: "Business and Entrepreneurship",
      detail: "Aligning engineering execution with product strategy, user value, and market viability.",
    },
  ],
};

export const SKILL_GROUPS = [
  {
    id: "programming",
    label: "Programming",
    code: "LANG_01",
    description: "Core languages for backend systems, web interfaces, and data querying.",
    items: ["Python", "Java", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frameworks",
    label: "Frameworks & Development",
    code: "DEV_02",
    description: "Application architecture, API integration, and content platforms.",
    items: ["Flask", "REST APIs", "Full-Stack Web Development", "WordPress"],
  },
  {
    id: "databases",
    label: "Databases",
    code: "DATA_03",
    description: "Relational data modeling and transactional persistence.",
    items: ["MySQL", "SQLite"],
  },
  {
    id: "ai-tech",
    label: "AI & Technology",
    code: "AI_04",
    description: "Applied machine learning, connected hardware, and intelligent workflows.",
    items: ["Machine Learning", "AI/ML Concepts", "IoT", "Data-Driven Applications"],
  },
  {
    id: "design",
    label: "Design & Creative",
    code: "UX_05",
    description: "Interface systems, visual hierarchy, and brand communication.",
    items: ["UI/UX Design", "Figma", "Graphic Design", "Visual Communication"],
  },
  {
    id: "tools",
    label: "Tools",
    code: "ENV_06",
    description: "Version control, engineering environments, and productivity suites.",
    items: ["Git", "GitHub", "VS Code", "Microsoft Office"],
  },
];

export const EXPERIENCE = [
  {
    role: "WordPress Website Operator & SEO Specialist [Freelance]",
    organization: "Lofty Agrotech",
    location: "Coimbatore, Tamil Nadu, India",
    period: "2025 – 2026",
    type: "Web & Search Optimization · Freelance",
    responsibilities: [
      "Manage and maintain the company website using WordPress, ensuring content accuracy and structural consistency across all web properties.",
      "Implement on-page SEO strategies, including meta tag optimization, alt text management, and keyword integration, to improve organic search visibility.",
      "Analyze website analytics and apply web optimization improvements to enhance user experience.",
    ],
  },
  {
    role: "Media Team Lead & Graphic Designer [Freelance]",
    organization: "Lofty Agrotech",
    location: "Coimbatore, Tamil Nadu, India",
    period: "2024 – 2025",
    type: "Leadership & Design · Freelance",
    responsibilities: [
      "Led a multi-member creative team, enforcing brand consistency and delivering design assets on schedule.",
      "Designed marketing collateral, including event posters, brochures, and digital graphics, to strengthen brand identity and audience engagement.",
      "Mentored junior designers and implemented structured creative workflows to improve output quality and delivery consistency.",
      "Collaborated cross-functionally with marketing and operations teams to align visual content with business objectives and campaign goals.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Business Administration — MBA",
    institution: "Narayanaguru College of Engineering",
    status: "MBA Candidate",
    focus: "Business Administration, Technology Strategy & Entrepreneurship",
  },
  {
    degree: "Bachelor of Technology — Information Technology",
    institution: "Nehru Institute of Technology",
    location: "Coimbatore",
    period: "2022 – 2026",
    grade: "CGPA: 8.23 / 10.0",
    focus: "Software Engineering, Data Structures, AI/ML & Full-Stack Web Systems",
  },
];

export const PROJECT_CATEGORIES = [
  {
    id: "software-ai",
    title: "Software Development & AI/ML Projects",
    subtitle: "Full-stack platforms, computer vision pipelines, and algorithmic navigation systems.",
    projects: [
      {
        number: "01",
        title: "LYKA ONE — Integrated Business Management Platform",
        category: "Enterprise Software Architecture",
        description:
          "An integrated business management platform concept combining HRMS and SalesFlow CRM, with separate databases, REST API communication, and streamlined business workflows.",
        technologies: ["Python", "Flask", "SQLite", "REST APIs", "Docker"],
        image: "/projects/lyka-one.jpg",
        github: "https://github.com/GOKUL-RAJA004",
        highlights: [
          "Modular separation between HRMS and SalesFlow CRM services",
          "Dedicated SQLite databases per domain with REST API synchronization",
          "Containerized deployment architecture with Docker",
        ],
      },
      {
        number: "02",
        title: "Food Spoilage Detection System",
        category: "Computer Vision & AI/ML",
        description:
          "An AI/ML-based system designed to identify potential food spoilage using image analysis and sensor data, supporting food safety and waste reduction.",
        technologies: ["Python", "OpenCV", "TensorFlow", "Flask", "Machine Learning"],
        image: "/projects/food-spoilage.jpg",
        github: "https://github.com/GOKUL-RAJA004",
        highlights: [
          "Visual feature extraction and preprocessing with OpenCV",
          "Deep learning classification pipeline built with TensorFlow",
          "Flask backend serving real-time spoilage assessment results",
        ],
      },
      {
        number: "03",
        title: "QuickPath — Smart Indoor Navigation System",
        category: "Algorithms & Spatial Wayfinding",
        description:
          "A smart indoor navigation solution designed to help students and visitors locate classrooms, departments, and facilities through indoor pathfinding and voice guidance.",
        technologies: [
          "Graph Algorithms",
          "Dijkstra's Algorithm",
          "Pathfinding",
          "Web Development",
          "Voice Interface",
        ],
        image: "/projects/quickpath.jpg",
        github: "https://github.com/GOKUL-RAJA004",
        highlights: [
          "Graph-modeled campus floorplans using Dijkstra's shortest-path algorithm",
          "Accessible turn-by-turn voice guidance interface",
          "Designed for intuitive classroom, department, and facility discovery",
        ],
      },
    ],
  },
  {
    id: "iot-smart",
    title: "IoT & Smart Technology Projects",
    subtitle: "Connected sensor networks, real-time telemetry, and community-focused digital platforms.",
    projects: [
      {
        number: "04",
        title: "AI-Based IoT Flood Prediction and Real-Time Early Warning System",
        category: "IoT Telemetry & Predictive ML",
        description:
          "An IoT-based concept for monitoring rainfall and water levels, estimating flood risk, and providing early warnings through sensor data and live monitoring.",
        technologies: ["ESP32", "IoT Sensors", "Python", "Flask", "PostgreSQL", "Machine Learning"],
        image: "/projects/flood-prediction.jpg",
        github: "https://github.com/GOKUL-RAJA004",
        highlights: [
          "ESP32 microcontroller integration with rainfall and water-level sensors",
          "Time-series storage in PostgreSQL with Flask telemetry endpoints",
          "ML risk estimation model triggering real-time early warning alerts",
        ],
      },
      {
        number: "05",
        title: "AgriLink — Smart Agriculture Platform",
        category: "Digital Marketplace & Rural Tech",
        description:
          "A digital agriculture platform concept connecting farmers with agricultural services, machinery rental, workforce resources, crop information, and multilingual assistance.",
        technologies: [
          "Web Development",
          "Service Marketplace",
          "AI-Assisted Access",
          "Multilingual Support",
        ],
        image: "/projects/agrilink.jpg",
        github: "https://github.com/GOKUL-RAJA004",
        highlights: [
          "Unified marketplace for machinery rental and agricultural workforce access",
          "Structured crop advisory and service discovery",
          "Multilingual support with AI-assisted accessibility for farmers",
        ],
      },
    ],
  },
];

export const CONTACT_CONFIG = {
  formspreeId: "YOUR_FORMSPREE_ID",
  useEmailJS: false,
  emailjsServiceId: "YOUR_SERVICE_ID",
  emailjsTemplateId: "YOUR_TEMPLATE_ID",
  emailjsPublicKey: "YOUR_PUBLIC_KEY",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
