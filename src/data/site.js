export const SITE = {
  name: "Amrin Shah",
  title: "Full Stack Developer",
  tagline:
    "Building scalable web applications using React, Node.js, and PostgreSQL",
  email: "amrinshah51@gmail.com",
  phone: "+91 8830857785",
  location: "Nashik, India",
};

export const SOCIAL = {
  linkedIn: "https://www.linkedin.com/in/amrin-shah",
  github: "https://github.com/amrinshah",
};

export const RESUME = {
  url: "/resume/Amrin_Shah_Resume.pdf",
  filename: "Amrin_Shah_Resume.pdf",
  label: "Download Resume",
};

export const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const EXPERIENCE = [
  {
    company: "ENGENIUSPARK TECHNOLOGIES PVT. LTD.",
    role: "Full Stack Web Development Intern",
    duration: "Jan 2025 – Jul 2025",
    responsibilities: [
      "Developed full-stack web applications using HTML, CSS, JavaScript, Node.js, and Express.js.",
      "Built admin panels with CRUD operations and form-based workflows.",
      "Integrated PostgreSQL databases for data storage and management.",
      "Collaborated on responsive user interfaces and backend API integration.",
      "Managed source code using Git and GitHub in a team environment.",
    ],
  },
  {
    company: "Node.js Developer (Project-Based Experience)",
    role: null,
    duration: "Aug 2025 – Nov 2025",
    responsibilities: [
      "Designed and developed RESTful APIs using Node.js and Express.js.",
      "Implemented authentication and student data management modules.",
      "Developed PDF certificate generation workflows and backend automation.",
      "Tested, validated, and debugged APIs using Postman.",
      "Worked with MongoDB for data storage and backend operations.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    icon: "◆",
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
    icon: "◇",
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Strapi CMS"],
    icon: "©",
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Cursor AI", "VS Code", "Vercel"],
    icon: "○",
  },
];

export const PROJECTS = [
  {
    title: "Sprouting Seeds IVF Clinic Management System",
    description:
      "A full-stack IVF clinic management system designed for fertility clinics. The platform includes appointment booking, contact form handling, newsletter subscriptions, responsive UI, and admin-side data management using Node.js and MySQL.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MySQL",
    ],
    features: [
      "Appointment Booking System",
      "Contact Form with MySQL",
      "Newsletter Subscription",
      "Responsive Design",
      "Backend API Integration",
      "Admin Dashboard Support",
    ],
    github: "https://github.com/AmrinShah/ivf-clinic-management-system",
    live: "https://ivf-clinic-management-system.vercel.app/",
    image: "/projects/sprouting-seeds-ivf.png",
    accent: "from-orange-500/25 to-teal-600/15",
    featured: true,
  },
  {
    title: "Kondaji Chivda Website",
    category: "Frontend Project",
    description:
      "A modern, responsive website for Kondaji Chivda, a traditional snack and food brand. The site emphasizes product presentation, brand identity, smooth navigation, and an engaging experience across desktop, tablet, and mobile.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    features: [
      "Fully Responsive Design",
      "Product Showcase Sections",
      "Smooth Scrolling Navigation",
      "Modern UI/UX",
      "Mobile Friendly Layout",
      "Attractive Food Brand Presentation",
      "Optimized Performance",
      "Clean and Professional Design",
    ],
    github: "https://github.com/AmrinShah/Kondaji-chivda",
    live: "https://kondaji-chivda.vercel.app",
    image: "/projects/kondaji-chivda.png",
    accent: "from-amber-500/25 via-orange-500/20 to-rose-600/15",
    theme: "food",
    imageFit: "contain",
  },
  {
    title: "Quote Blog CMS",
    description:
      "A full-stack quote and content management platform built with a headless CMS architecture. Administrators manage content through Strapi CMS while the React frontend dynamically consumes and displays data via REST APIs.",
    stack: ["React", "TypeScript", "Vite", "Strapi CMS", "REST API"],
    features: [
      "Headless CMS Architecture",
      "Strapi Admin Content Management",
      "React + TypeScript Frontend",
      "REST API Integration",
      "Dynamic Quote & Blog Content",
      "Responsive Modern UI",
    ],
    github: "https://github.com/AmrinShah/Quote-Blog-CMS",
    live: "https://quote-blog-cms.vercel.app/",
    image: "/projects/ss.png",
    accent: "from-violet-500/25 via-indigo-500/20 to-sky-600/15",
    statusBadge: {
      live: "Frontend Live",
      local: "Backend Local",
    },
  },
  {
    title: "Stranger Things React Website",
    category: "Frontend Project",
    description:
      "A modern Stranger Things themed web application inspired by the popular Netflix series. The project showcases immersive UI design, themed visuals, character-focused content, responsive layouts, and an engaging user experience built with React.",
    stack: ["React", "JavaScript", "CSS", "Vite"],
    features: [
      "React-based Single Page Application",
      "Responsive Design",
      "Modern UI/UX",
      "Themed Stranger Things Experience",
      "Interactive Components",
      "Mobile Friendly Layout",
      "Fast Performance",
      "Clean Component Structure",
    ],
    github: "https://github.com/AmrinShah/stranger-things-react",
    githubLabel: "GitHub Repository",
    live: "https://v0-new-project-4v0vodt0zuz.vercel.app/",
    image: "/projects/stranger-things-react.png",
    accent: "from-red-600/30 via-red-950/25 to-neutral-900/20",
    status: "Live",
    featured: true,
    theme: "stranger",
  },
];
