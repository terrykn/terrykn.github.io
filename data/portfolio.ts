import { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  meta: {
    title: "Terry Nguyen | Full Stack Software Engineer",
    description:
      "Terry Nguyen is a full stack software engineer at Verizon building React and TypeScript applications, agentic AI assistants, and infrastructure tooling. B.A. in Computer Science and Mathematics from Rutgers University.",
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Gallery", href: "#gallery" },
  ],

  hero: {
    greeting: "Hi, I'm",
    name: "Terry",
    title: "Software Engineer",
    bio: "I build full-stack tools and data pipelines that automate engineering workflows and manage high-throughput infrastructure for Verizon’s business applications. My work centers on replacing operational overhead with reliable self-service systems and automation to help teams move faster.",
    socialLinks: [
      { label: "Projects", href: "#projects", isPrimary: true },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/terrykn",
        isPrimary: false,
      },
      {
        label: "Email",
        href: "mailto:terryknguyen@gmail.com",
        isPrimary: false,
      },
    ],
  },

  skills: [
    {
      category: "Languages",
      skills: [
        "Python",
        "SQL",
        "Java",
        "TypeScript",
        "JavaScript",
        "HTML/CSS",
      ],
    },
    {
      category: "Data",
      skills: [
        "ETL/data pipelines",
        "Airflow",
        "Kafka",
        "pandas",
      ],
    },
    {
      category: "Databases",
      skills: [
        "PostgreSQL",
        "MariaDB",
        "MongoDB",
        "Redis",
        "SQLite",
      ],
    },
    {
      category: "Frameworks",
      skills: [
        "Flask",
        "FastAPI",
        "React",
        "Pytest",
        "Jest",
      ],
    },
    {
      category: "Tools & DevOps",
      skills: [
        "Datadog",
        "Grafana",
        "Docker",
        "Kubernetes",
        "LangGraph",
        "GitLab CI/CD",
      ],
    },
  ],

  experience: [
    {
      id: "exp-verizon-swe",
      role: "Full Stack Software Engineer",
      company: "Verizon",
      companyUrl: "https://www.verizon.com",
      period: "Jun 2025 - Present",
      location: "Basking Ridge, NJ",
      description: [
        "Developed Python ETL pipelines consolidating assets, firewalls, and CVE vulnerabilities for security remediation and alerting.",
        "Built a full-stack platform driving modernization of legacy infrastructure, standardizing the team's process for provisioning new Linux environments on OpenShift (Kubernetes).",
        "Built agentic tools (LangGraph, Claude API) to autonomously manage VM lifecycles, firewalls, and security vulnerabilities, with guardrails for human oversight.",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Python",
        "Flask",
        "LangGraph",
        "Claude API",
        "Ansible",
        "OpenShift",
        "Kubernetes",
        "GitLab CI/CD",
        "MongoDB",
        "MariaDB",
      ],
      logo: "media/experience-logos/vz.jpg",
    },

    {
      id: "exp-verizon-intern",
      role: "Software Development Intern",
      company: "Verizon",
      companyUrl: "https://www.verizon.com",
      period: "Jun 2024 - Aug 2024",
      location: "Basking Ridge, NJ",
      description: [
        "Configured Grafana to track network congestion and storage usage across 2,000+ Linux servers.",
        "Standardized the bare-metal server provisioning process for building new OpenShift clusters with Python/Flask microservices, reducing time from 2 months down to 1 day per 80 servers.",
      ],
      technologies: [
        "Python",
        "Flask",
        "Ansible",
        "Grafana",
        "Red Hat Enterprise Linux",
      ],
      logo: "media/experience-logos/vz.jpg",
    },

    {
      id: "exp-data-annotation",
      role: "Software Engineer AI Trainer",
      company: "Data Annotation",
      period: "Aug 2023 - Present",
      location: "Remote (Freelance)",
      description: [
        "Engineered prompts across React, TypeScript, Java, Spring Boot, Python, and React Native for training LLM agentic AI coding tools in full stack web and mobile application development.",
        "Created rubrics and unit tests to evaluate code quality in instruction following, multi-step problem solving, and tool usage.",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Java",
        "Spring Boot",
        "Python",
        "React Native",
        "Prompt Engineering",
        "LLM Evaluation",
      ],
      logo: "media/experience-logos/da.jpg",
    },

    {
      id: "exp-rutgers-library",
      role: "Library Assistant",
      company: "Rutgers University",
      period: "Sep 2022 - May 2025",
      location: "New Brunswick, NJ",
      description: [
        "Assisted patrons at the information desk with accessing library technologies and resources.",
        "Handled phone inquiries and circulation services, including book requests, check-outs, and returns.",
      ],
      technologies: [
        "Customer Support",
        "Technical Support",
        "Event Management",
      ],
      logo: "media/experience-logos/rutgers.jpg",
    },

    {
      id: "exp-rutgers-climit",
      role: "Technology Lead",
      company: "Rutgers CliMit",
      period: "Sep 2023 - Dec 2023",
      location: "New Brunswick, NJ",
      description: [
        "Designed solutions for sourcing municipal flood responses for real-time triage during floods in New Brunswick.",
      ],
      technologies: [
        "Python",
        "SQL",
        "React",
        "JavaScript",
        "UI/UX",
        "Figma",
      ],
      logo: "media/experience-logos/climit.jpg",
    },

    {
      id: "exp-rutgers-idea",
      role: "Research Intern",
      company: "Rutgers I.D.E.A.",
      period: "May 2023 - Jun 2023",
      location: "Tuckerton, NJ",
      description: [
        "Evaluated ecological metrics to research strategies on restoring tidal flow and mitigating invasive marsh grass (Phragmites Australis) across Grassle Marsh, NJ at the Jacques Cousteau National Estuarine Research Reserve.",
      ],
      technologies: [
        "Field Analysis",
        "Environmental Research",
        "Data Collection",
        "Python",
        "SQL",
        "pandas",
      ],
      logo: "media/experience-logos/idea.jpg",
    },

    {
      id: "exp-rutgers-blueprint",
      role: "Software Engineering Fellow",
      company: "Rutgers Blueprint",
      period: "Feb 2023 - Apr 2023",
      location: "New Brunswick, NJ",
      description: [
        "Designed, developed, and presented interactive web apps to help students learn and practice React development.",
      ],
      technologies: ["React", "JavaScript", "HTML/CSS"],
      logo: "media/experience-logos/rutgers.jpg",
    },

    {
      id: "exp-columbia-tc",
      role: "Research Intern",
      company: "Teachers College, Columbia University",
      period: "May 2021",
      location: "New York, NY",
      description: [
        "Processed interview data from professional athletes and Nobel laureates on motivation and failure for Dr. Xiaodong Lin-Siegler's research study on students learning from struggles and failure at Columbia's Education for Persistence & Innovation Center (EPIC).",
      ],
      technologies: [
        "Research Methodology",
        "Educational Psychology",
        "Python",
        "pandas",
      ],
      logo: "media/experience-logos/tc.jpg",
    },
  ],

  projects: [
    {
      id: "proj-tabmate",
      title: "TabMate",
      date: "Aug 2026",
      description:
        "Full-stack application for splitting bills across shared recurring expenses.",
      tags: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Docker",
        "REST API",
      ],
      sourceUrl: "https://github.com/terrykn/tabmate",
      sourceLabel: "GitHub",
      color: "butter",
    },

    {
      id: "proj-coplay",
      title: "CoPlay",
      date: "May 2026",
      description:
        "Mobile app for streaming media with friends in the same queue, backed by Kafka event streams.",
      tags: [
        "React Native",
        "TypeScript",
        "Python",
        "Kafka",
        "PostgreSQL",
        "ETL/data pipelines",
      ],
      demoUrl: "https://coplay-music.vercel.app",
      demoLabel: "Landing Page",
      color: "lavender",
    },

    {
      id: "proj-portfolio",
      title: "Portfolio",
      date: "Sep 2026",
      description:
        "Personal portfolio featuring my projects and experience. Designed with components from React Bits, Be UI, Animata, and Aceternity.",
      tags: ["React", "TypeScript", "Next.js", "shadcn/ui"],
      demoUrl: "https://terrykn.github.io",
      demoLabel: "Website",
      color: "peach",
    },

    {
      id: "proj-lumina-landing",
      title: "Mobile App Landing Template",
      date: "May 2026",
      description:
        "Flexible web landing page template for mobile apps with a beautiful, modern layout.",
      tags: [
        "React",
        "Next.js 15",
        "shadcn/ui",
        "Tailwind CSS",
        "Framer Motion",
      ],
      demoUrl: "https://lumina-landing-template.vercel.app",
      demoLabel: "Live Demo",
      sourceUrl:
        "https://github.com/terrykn/lumina-mobile-app-landing-template",
      sourceLabel: "GitHub",
      color: "sky",
    },

    {
      id: "proj-agenda",
      title: "Agenda",
      date: "Apr 2026",
      description:
        "Mobile app for tracking projects, habits, and calendar events.",
      tags: ["React", "TypeScript", "Ionic Framework", "Capacitor"],
      demoUrl: "https://get-agenda.vercel.app",
      demoLabel: "Landing Page",
      color: "mint",
    },

    {
      id: "proj-growtopia-market",
      title: "Growtopia Item Market",
      date: "Nov 2025",
      description:
        "Game item marketplace using ETL pipelines that normalize scraped Wiki data into game item records.",
      tags: [
        "Python",
        "SQL",
        "React",
        "JavaScript",
        "Firebase Firestore",
        "Cloudflare Workers",
        "Vite",
      ],
      demoUrl: "https://growtopia-trade.vercel.app",
      demoLabel: "Website",
      color: "coral",
    },

    {
      id: "proj-lofi-pomodoro",
      title: "Lofi Pomodoro",
      subtitle: "Featured on Chrome Web Store",
      date: "Jul 2025",
      description:
        "Chrome extension with a customizable Pomodoro timer and live lo-fi music streams.",
      tags: ["JavaScript", "HTML/CSS"],
      demoUrl: "https://chromewebstore.google.com",
      demoLabel: "Chrome Web Store",
      color: "lavender",
    },

    {
      id: "proj-postify",
      title: "Postify",
      date: "Jul 2025",
      description:
        "Web app for generating album and lyric posters from Spotify URLs, backed by a Python service and PostgreSQL.",
      tags: [
        "Python",
        "PostgreSQL",
        "FastAPI",
        "React",
        "JavaScript",
        "RapidAPI",
      ],
      demoUrl: "https://postify-music.vercel.app",
      demoLabel: "Website",
      sourceUrl: "https://github.com/terrykn/postify",
      sourceLabel: "Source Code",
      color: "peach",
    },

    {
      id: "proj-face-digit-classification",
      title: "Face and Digit Classification",
      date: "May 2025",
      description:
        "Benchmarked a custom implementation of MLP and Perceptron against a PyTorch baseline for classifying faces and digits with 92% accuracy.",
      tags: ["Python"],
      sourceUrl: "https://github.com/terrykn/face-and-digit-classification",
      sourceLabel: "GitHub",
      color: "sky",
    },

    {
      id: "proj-recipesnap",
      title: "RecipeSnap",
      subtitle: "HackRU Spring '24 Winner",
      description:
        "Mobile app that visually detects food items and generate recipes with live grocery prices.",
      tags: [
        "React Native",
        "JavaScript",
        "Python",
        "FastAPI",
        "Expo",
        "Cloudflare AI",
        "Edamam API"
      ],
      demoUrl: "https://devpost.com/software/recipesnap",
      demoLabel: "Devpost",
      color: "mint",
    },
  ],

  education: [
    {
      id: "edu-gatech",
      institution: "Georgia Institute of Technology",
      degree: "M.S. in Computer Science, Machine Learning Specialization",
      period: "Aug 2026 - Present",
      location: "Online (Part-Time)",
    },
    {
      id: "edu-rutgers",
      institution: "Rutgers University",
      degree: "B.A. in Computer Science and Mathematics",
      period: "Sep 2022 - May 2025",
      location: "New Brunswick, NJ",
      gpa: "3.63",
    },
  ],

  honorsAndActivities: {
    honors: [
      "Dean's List ('22 - '25)",
      "Honors College ('22 - '24)",
      "2x HackRU Winner (Fall '23, Spring '24)",
      "Rutgers Health Hack '24 Honorable Mention",
      "Rutgers Sailing - Most Valuable Sailor ('25)",
    ],
    activities: [
      "Rutgers Sailing Team",
      "Habitat for Humanity",
      "Circle K",
    ],
  },

  gallery: [
    // {
    //   id: "travel",
    //   title: "Travel",
    //   images: [

    //   ],
    // },
    {
      id: "sailing",
      title: "Sailing",
      images: Array.from({ length: 16 }, (_, i) => ({
        src: `/media/gallery-sailing/${i + 1}.jpg`,
        text: ""
      }))
    },
    // {
    //   id: "rutgers",
    //   title: "Rutgers",
    //   images: [

    //   ],
    // },
    {
      id: "example",
      title: "Example section",
      images: [

      ],
    },
  ],

  footer: {
    copyrightText: `© ${new Date().getFullYear()} Terry Nguyen. All rights reserved.`,
    links: [
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/terrykn",
      },
      {
        label: "Email",
        href: "mailto:terryknguyen@gmail.com",
      },
    ],
  },
};
