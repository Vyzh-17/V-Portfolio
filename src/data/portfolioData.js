export const profile = {
  name: "Vaishnavi D",
  shortName: "Vaishnavi",
  tagline: "Full Stack Developer · UI/UX Designer · AI Builder",
  location: "India · 2026",
  email: "vyshk17@gmail.com",
  github: "https://github.com/Vyzh-17",
  linkedin: "https://www.linkedin.com/in/vysh17/",
  leetcode: "https://leetcode.com/u/vyzh17/",
  resumePath: "/VaishnaviD_Resume.pdf",
  objective:
    "Computer Science undergraduate with hands-on experience in Full Stack Web Development through internships and real-world projects. Passionate about building responsive, scalable, and user-centric web applications with strong UI/UX craft and problem-solving skills.",
  education: {
    degree: "B.E. Computer Science and Engineering",
    school: "Kongu Engineering College",
    period: "2024 – 2028",
    cgpa: "8.5",
  },
  pillars: [
    {
      id: "01",
      title: "Full Stack Engineering",
      desc: "End-to-end web platforms built with React.js, Node.js, Flask, PHP, MySQL & MongoDB.",
    },
    {
      id: "02",
      title: "UI / UX Design",
      desc: "Google UX Design certified workflows, Figma wireframing, accessibility, and human-centered interfaces.",
    },
    {
      id: "03",
      title: "AI & Core CS",
      desc: "Applied AI/vision workflows paired with Java, C++, Python, Go, DSA, OOP, DBMS, and Computer Networks.",
    },
  ],
};

// Set featured: true on projects you want highlighted under the "Featured" tab
export const projects = [
  {
    id: "01",
    title: "Insieme",
    subtitle: "Inclusive Accessibility Platform",
    category: "FULL STACK / AI & UX",
    featured: true,
    year: "2025",
    badge: "ACCESSIBILITY // AI & UX",
    description:
      "An inclusive accessibility web platform combining an AI chatbot, real-time sign-language recognition, text-to-speech synthesis, and integrated payment flows in one cohesive experience.",
    highlights: [
      "Real-time hand gesture & sign language recognition pipeline using MediaPipe and OpenCV",
      "TensorFlow-backed inference paired with an interactive AI assistant chatbot",
      "Accessibility-first UX with text-to-speech output and integrated payment workflows",
    ],
    architecture: [
      {
        layer: "Accessible UX & Frontend",
        detail: "Responsive HTML5, CSS3 & JavaScript interface designed for assistive clarity",
      },
      {
        layer: "AI & Vision Pipeline",
        detail: "OpenCV frame capture → MediaPipe hand landmarks → TensorFlow inference + chatbot",
      },
      {
        layer: "Backend & Commerce",
        detail: "Flask server routing, text-to-speech orchestration & payment integration",
      },
    ],
    stack: ["Python", "Flask", "TensorFlow", "MediaPipe", "OpenCV", "HTML", "CSS", "JavaScript"],
    tone: "blue",
    visual: "gesture",
    href: "https://github.com/Vyzh-17/Insieme",
    repoLabel: "View Insieme Repository",
  },
  {
    id: "02",
    title: "LegalGrid",
    subtitle: "Smart Investigation Management",
    category: "FULL STACK PLATFORM",
    featured: true,
    year: "2025",
    badge: "CASE_02 // FULL STACK",
    description:
      "A secure digital case-management platform designed to organize investigation workflows, streamline evidence tracking, and keep sensitive records structured and traceable.",
    highlights: [
      "Structured case and evidence lifecycle management with role-aware workflows",
      "Hybrid Python/Flask services paired with MongoDB and MERN Stack components",
      "Information-dense UX tailored for clarity under high-stakes investigative operations",
    ],
    architecture: [
      {
        layer: "Frontend Workspace",
        detail: "MERN-powered case timeline, structured search filters & evidence indexing UI",
      },
      {
        layer: "Service API",
        detail: "Python & Flask endpoints managing case states and validation",
      },
      {
        layer: "Persistence",
        detail: "MongoDB document store structured around case files & audit trails",
      },
    ],
    stack: ["Python", "Flask", "MongoDB", "MERN Stack"],
    tone: "sand",
    visual: "grid",
    href: "https://github.com/Vyzh-17",
  },
  {
    id: "03",
    title: "Artisan Alchemy",
    subtitle: "Rural Artisan Marketplace",
    category: "FULL STACK E-COMMERCE",
    featured: true,
    year: "2025",
    badge: "E-COMMERCE // UX",
    description:
      "A full-stack e-commerce platform empowering rural artisans to showcase handcrafted products, manage inventory, and connect directly with customers through a dedicated admin dashboard.",
    highlights: [
      "Complete product catalog, cart, and order management backed by MySQL",
      "Dedicated admin dashboard for artisans to manage listings and track orders",
      "Responsive storefront crafted with Bootstrap, HTML5, and CSS3",
    ],
    architecture: [
      {
        layer: "Storefront UX",
        detail: "Responsive Bootstrap + CSS3 product showcase & artisan storytelling cards",
      },
      {
        layer: "Admin & Orders",
        detail: "PHP server controllers handling inventory CRUD, cart & order states",
      },
      {
        layer: "Relational DB",
        detail: "Normalized MySQL schema for products, artisans, users & orders",
      },
    ],
    stack: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
    tone: "rose",
    visual: "market",
    href: "https://github.com/Vyzh-17",
  },
];

export const skillCategories = [
  {
    id: "languages",
    label: "LANGUAGES",
    items: ["Java", "C++", "Python", "JavaScript", "Go"],
  },
  {
    id: "frontend",
    label: "FRONTEND & UX",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Figma"],
  },
  {
    id: "backend",
    label: "BACKEND & DATABASES",
    items: ["Node.js", "PHP", "Flask", "MySQL", "MongoDB"],
  },
  {
    id: "tools",
    label: "TOOLS & CORE CS",
    items: [
      "Git",
      "GitHub",
      "Linux",
      "AWS (Basics)",
      "OOP",
      "DBMS",
      "DSA",
      "Computer Networks",
    ],
  },
];

export const experiences = [
  {
    index: "01",
    period: "SEP 2025 — DEC 2025",
    role: "Full Stack Developer Intern",
    company: "CubeAISolutions · Bengaluru",
    type: "INTERNSHIP",
    summary: "Built production company and client web platforms end-to-end.",
    tags: ["Frontend UI", "Backend Modules", "Database Integration", "Deployment"],
    bullets: [
      "Developed responsive company and client websites.",
      "Built frontend interfaces, backend modules, and integrated databases.",
      "Collaborated on debugging, testing, and deployment.",
    ],
  },
  {
    index: "02",
    period: "DEC 2025",
    role: "Cloud Computing Inplant Training",
    company: "Nxtlogic · Coimbatore",
    type: "INPLANT TRAINING",
    summary: "Completed inplant training focused on cloud computing fundamentals.",
    tags: ["Cloud Computing", "Deployment Concepts", "AWS Basics"],
    bullets: [
      "Completed inplant training focused on cloud computing concepts and practical workflows.",
    ],
  },
  {
    index: "03",
    period: "JUL 2025",
    role: "Full Stack Development Inplant Training",
    company: "Nutz Technovation",
    type: "INPLANT TRAINING",
    summary: "Focused on practical full-stack architecture and persistence.",
    tags: ["Full Stack Apps", "Database Integration", "Web Workflows"],
    bullets: [
      "Developed full-stack web applications and worked with database integration.",
    ],
  },
];

export const achievements = [
  {
    code: "AWD-01",
    title: "Smart India Hackathon (SIH) 2026",
    detail: "Pre-Finalist · National Innovation Challenge",
    date: "2026",
    highlight: "NATIONAL",
  },
  {
    code: "AWD-02",
    title: "AlgoArena 2026",
    detail: "First Prize · Algorithmic & DSA Competition",
    date: "2026",
    highlight: "1ST PLACE",
  },
  {
    code: "AWD-03",
    title: "Spin & Solve",
    detail: "Third Prize · Timed DSA Problem Solving",
    date: "TIMED DSA",
    highlight: "3RD PLACE",
  },
  {
    code: "AWD-04",
    title: "Smart India Hackathon (SIH)",
    detail: "Pre-Finalist",
    date: "NOV 2025",
    highlight: "NATIONAL",
  },
  {
    code: "AWD-05",
    title: "CodeFest ’25 Project Presentation",
    detail: "First Prize · Full Stack Platform",
    date: "OCT 2025",
    highlight: "1ST PLACE",
  },
  {
    code: "AWD-06",
    title: "Technofest Proof of Concept",
    detail: "Second Prize · Proof of Concept · ₹5,000 Cash Prize",
    date: "AUG 2025",
    highlight: "2ND PLACE",
  },
  {
    code: "AWD-07",
    title: "KEC Mini Hackathon",
    detail: "First Prize · Rapid Prototyping",
    date: "JUN 2025",
    highlight: "1ST PLACE",
  },
];

export const certifications = [
  {
    code: "CERT // JAVA",
    title: "Full Stack using Java",
    issuer: "Kongu Engineering College",
    date: "FEB 2026",
    focus: "Enterprise Backend & Full Stack Architecture",
  },
  {
    code: "CERT // GOLANG",
    title: "Go Programming Course",
    issuer: "Kongu Engineering College",
    date: "NOV 2025",
    focus: "Concurrency, Systems & Idiomatic Go",
  },
  {
    code: "CERT // UX DESIGN",
    title: "Google UX Design Professional Certificate",
    issuer: "Coursera",
    date: "APR 2025",
    focus: "User Research, Wireframing & Interaction Design",
  },
];

export const hobbiesAndInterests = [
  {
    id: "01",
    group: "hands-on",
    kind: "hardware",
    tag: "HOBBY // TINKERING",
    accent: "#2f7fd8",
    favorite: "ESP32 & Arduino",
    image: "/images/hobby-electronics.jpg",
    title: "Electronics & IoT tinkering",
    description:
      "Arduino, ESP32, PCB assembly, and soldering on weekends — including a first-year gas-leakage detector and music dock prototype.",
    secretNote: "BENCH LOG: Curious about how sensors, microcontrollers & circuits behave in the real world",
  },
  {
    id: "02",
    group: "hands-on",
    kind: "fabrication",
    tag: "HOBBY // MAKING",
    accent: "#4a6b53",
    favorite: "CAD & 3D Printing",
    image: "/images/hobby-fabrication.jpg",
    title: "3D modelling & fabrication",
    description:
      "Exploring CAD modelling, 3D printing, and hands-on workshop tools like lathe, milling, drilling, and welding processes.",
    secretNote: "WORKSHOP LOG: Turning digital 3D concepts into physical objects you can hold",
  },
  {
    id: "03",
    group: "culture",
    kind: "games",
    tag: "INTEREST // GAMING",
    accent: "#c84b31",
    favorite: "Resident Evil",
    image: "/images/hobby-horror.jpg",
    title: "Horror games",
    description:
      "Resident Evil is the favourite. A little tension, a clever puzzle, and atmospheric environmental storytelling.",
    secretNote: "FAVOURITE MODE: Survival horror · puzzle logic × atmospheric pacing",
  },
  {
    id: "04",
    group: "culture",
    kind: "racing",
    tag: "INTEREST // MOTORSPORT",
    accent: "#c98a1c",
    favorite: "Formula 1",
    image: "/images/hobby-f1.jpg",
    title: "Speed & machines",
    description:
      "Formula 1, cars, and the engineering obsession behind milliseconds, aerodynamics, and race strategy.",
    secretNote: "PIT WALL NOTE: Telemetry, precision engineering & high-speed decision making",
  },
  {
    id: "05",
    group: "culture",
    kind: "comics",
    tag: "INTEREST // STORYCRAFT",
    accent: "#7253c4",
    favorite: "Spider-Man & Anime",
    image: "/images/hobby-comics.jpg",
    title: "Comics & anime",
    description:
      "Spider-Man, anime, and visual storytelling with imagination, momentum, and character at its core.",
    secretNote: "SKETCHBOOK: Kinetic panels, bold silhouettes & worldbuilding",
  },
];
