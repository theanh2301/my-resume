// ============================================================
// PORTFOLIO DATA — Update this file to customize your portfolio
// ============================================================

export const personal = {
  name: "Mai Thế Anh",
  nameEn: "Mai The Anh",
  tagline: "Final-year Information Technology Student | Aspiring Software Engineer",
  shortBio: "A passionate developer from Hanoi, Vietnam, specializing in cross-platform mobile development and backend engineering. Currently pursuing a B.Sc. in Information Technology at EAUT with a GPA of 3.18/4.0.",
  longBio: `I'm a final-year Information Technology student at East Asia University of Technology (EAUT), Hanoi, with a deep passion for building software that solves real problems. My journey in tech started in 2022, and since then I've dived headfirst into mobile development, backend systems, and AI integration.

I believe in writing clean, maintainable code and continuously pushing the boundaries of what I can build. Whether it's crafting smooth mobile experiences with Flutter, designing robust APIs with Spring Boot, or exploring AI-powered features, I approach every project with curiosity and precision.

My goal is to evolve into a Senior Mobile Developer or Full-stack Engineer within the next 3–5 years — building high-performance, secure applications that deliver real value to millions of users.`,
  dob: "23/01/2004",
  location: "Tu Hoàng, Phương Canh, Nam Từ Liêm, Hà Nội",
  email: "becam0582@gmail.com",
  phone: "0984182134",
  github: "https://github.com/theanh2301",
  linkedin: "https://linkedin.com/in/theanh2301",
  facebook: "https://facebook.com/theanh2301",
  cvUrl: "/cv.pdf", // Put your CV PDF in /public/cv.pdf
  gpa: "3.18 / 4.0",
  toeic: "685",
  university: "East Asia University of Technology (EAUT)",
  major: "Information Technology",
  studyPeriod: "2022 – 2026",
};

export const roles = [
  "Fullstack Developer",
  "Mobile Developer",
  "Backend Developer",
  "Software Engineer",
];

export const strengths = [
  { icon: "🚀", title: "Fast Learner", desc: "Quickly grasp new technologies and apply them to real projects" },
  { icon: "🤝", title: "Team Player", desc: "Strong communicator who thrives in collaborative Agile/Scrum teams" },
  { icon: "💡", title: "Problem Solver", desc: "Enjoy breaking down complex challenges into elegant solutions" },
  { icon: "📚", title: "Self-driven", desc: "Continuously learning through personal projects and online courses" },
];

// ---- SKILLS ----
export const skillCategories = [
  {
    category: "Mobile",
    icon: "📱",
    color: "#00d4ff",
    skills: [
      { name: "Flutter / Dart", level: 80 },
      { name: "Android (Java)", level: 75 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    color: "#7b2fff",
    skills: [
      { name: "Java", level: 82 },
      { name: "Spring Boot", level: 78 },
      { name: "RESTful API", level: 80 },
      { name: "JWT / OAuth2", level: 70 },
    ],
  },
  {
    category: "Frontend",
    icon: "🌐",
    color: "#ff6b35",
    skills: [
      { name: "ReactJS", level: 72 },
      { name: "HTML / CSS", level: 85 },
      { name: "JavaScript", level: 70 },
    ],
  },
  {
    category: "Database",
    icon: "🗄️",
    color: "#00d4ff",
    skills: [
      { name: "PostgreSQL", level: 75 },
      { name: "MySQL", level: 78 },
      { name: "MongoDB", level: 60 },
      { name: "Redis", level: 55 },
    ],
  },
  {
    category: "AI / ML",
    icon: "🤖",
    color: "#7b2fff",
    skills: [
      { name: "Python", level: 70 },
      { name: "YOLOv8 / OpenCV", level: 65 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "🔧",
    color: "#ff6b35",
    skills: [
      { name: "Git / GitHub", level: 85 },
      { name: "Docker", level: 60 },
      { name: "Postman", level: 80 },
      { name: "Figma", level: 55 },
    ],
  },
];

export const techIcons = [
  "Java", "Spring Boot", "Flutter", "Dart", "Python", "ReactJS",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Git",
  "JWT", "OAuth2", "Postman", "YOLOv8",
];

// ---- PROJECTS ----
export const projects = [
  {
    id: 1,
    title: "AI Object Detection System",
    description: "Real-time object detection system using YOLOv8. Detects and monitors objects from live camera streams, integrated with a web dashboard for intuitive monitoring and alert mechanisms for abnormal behavior.",
    longDesc: "Built an AI-based object detection system using YOLOv8. Collected, labeled, and trained custom datasets for real-time detection. Developed alert mechanisms for object movement/loss and evaluated model accuracy.",
    image: "/projects/ai-detection.png",
    fallbackBg: "linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 100%)",
    tags: ["Python", "YOLOv8", "OpenCV", "Web Interface"],
    github: "https://github.com/atm01232004-lgtm/AI_ObjectDetection",
    demo: null,
    period: "Nov 2025 – Dec 2025",
    role: "AI Engineer",
    teamSize: 3,
    featured: true,
    category: "AI/ML",
  },
  {
    id: 2,
    title: "Cinema App — Movie Mobile App",
    description: "Android movie streaming application with browsing, genre filtering, search, and favorites. Integrated Firebase for real-time data storage across multiple Android screen sizes.",
    longDesc: "Designed and developed an Android movie app using Java. Implemented movie browsing, genre filtering, search, and favorites. Integrated Firebase Firestore and Realtime Database for storage and user preferences.",
    image: "/projects/cinema-app.png",
    fallbackBg: "linear-gradient(135deg, #0a1a14 0%, #0a2014 100%)",
    tags: ["Java", "Android", "Firebase", "Android Studio"],
    github: "https://github.com/theanh2301/CinemaApp",
    demo: null,
    period: "Sep 2024 – Oct 2024",
    role: "Android Developer",
    teamSize: 3,
    featured: true,
    category: "Mobile",
  },
  {
    id: 3,
    title: "EAUT Student App",
    description: "University mobile app providing students with quick access to academic info — credit registration, alerts, schedule updates — with a Spring Boot backend and Flutter frontend.",
    longDesc: "Backend developer for a university mobile application. Built RESTful APIs with Java Spring Boot for academic alerts, credit registration, and schedule updates. Designed SQL database and collaborated with Flutter frontend team.",
    image: "/projects/eaut-app.png",
    fallbackBg: "linear-gradient(135deg, #0a1428 0%, #0a0a28 100%)",
    tags: ["Spring Boot", "Flutter", "RESTful API", "SQL", "Git"],
    github: "https://github.com/theanh2301",
    demo: null,
    period: "2024 – 2025",
    role: "Backend Developer",
    teamSize: 4,
    featured: true,
    category: "Fullstack",
  },
  {
    id: 4,
    title: "MovieWeb — Film Streaming Site",
    description: "Responsive movie streaming website with listing, search, pagination, and login/register UI. Built with pure JavaScript — no frameworks. Deployed live on GitHub Pages.",
    longDesc: "Developed a movie streaming website for a web development course. Built core features including movie listing, search, pagination, and login/register UI using pure JavaScript. Deployed on GitHub Pages.",
    image: "/projects/movie-web.png",
    fallbackBg: "linear-gradient(135deg, #1a0a0a 0%, #2a0a14 100%)",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    github: "https://github.com/theanh2301/MovieWeb",
    demo: "https://theanh2301.github.io/MovieWeb",
    period: "Sep 2023 – Oct 2023",
    role: "Front-End Developer",
    teamSize: 3,
    featured: false,
    category: "Web",
  },
];

// ---- TIMELINE ----
export const timeline = [
  {
    year: "2022",
    title: "Started University",
    company: "East Asia University of Technology",
    description: "Began B.Sc. in Information Technology. First exposure to programming fundamentals, algorithms, and web development.",
    icon: "🎓",
    color: "#00d4ff",
  },
  {
    year: "2023",
    title: "First Web Project",
    company: "Course Project",
    description: "Built MovieWeb — a responsive film streaming website using pure HTML, CSS, and JavaScript. Deployed on GitHub Pages.",
    icon: "🌐",
    color: "#7b2fff",
  },
  {
    year: "2024",
    title: "Mobile Development",
    company: "Self-directed + University",
    description: "Learned Android development with Java and Firebase. Built CinemaApp. Started learning Flutter for cross-platform mobile development.",
    icon: "📱",
    color: "#ff6b35",
  },
  {
    year: "2024 – 2025",
    title: "Scientific Research Project",
    company: "EAUT University",
    description: "Backend Developer for EAUT Student App — a university mobile application using Spring Boot, Flutter, and RESTful APIs.",
    icon: "🔬",
    color: "#00d4ff",
  },
  {
    year: "2025",
    title: "AI Engineering",
    company: "Team Project",
    description: "Worked as AI Engineer on a real-time object detection system using YOLOv8 and OpenCV with a Python backend and web interface.",
    icon: "🤖",
    color: "#7b2fff",
  },
  {
    year: "2026",
    title: "Graduating Soon",
    company: "EAUT — GPA 3.18/4.0",
    description: "Final year of studies. Actively seeking Software Engineer / Mobile Developer / Java Backend roles. Open to internship and fresher positions.",
    icon: "🚀",
    color: "#ff6b35",
    current: true,
  },
];

// ---- CERTIFICATES ----
export const certificates = [
  {
    title: "TOEIC 685",
    issuer: "IIG Vietnam",
    year: "2026",
    icon: "🌍",
    color: "#00d4ff",
    description: "English proficiency certification demonstrating professional working level communication skills.",
  },
  {
    title: "Java Backend Development",
    issuer: "Self-directed Learning",
    year: "2024",
    icon: "☕",
    color: "#7b2fff",
    description: "Mastered Spring Boot, RESTful API design, JWT authentication, and database integration.",
  },
  {
    title: "Flutter Mobile Development",
    issuer: "Self-directed Learning",
    year: "2024",
    icon: "📱",
    color: "#ff6b35",
    description: "Cross-platform mobile development with Flutter/Dart including state management and Firebase integration.",
  },
  {
    title: "Scientific Research Project",
    issuer: "East Asia University of Technology",
    year: "2025",
    icon: "🔬",
    color: "#00d4ff",
    description: "University-level scientific research project — EAUT Student App (Backend Developer role).",
  },
];

// ---- BLOG ----
export const blogPosts = [
  {
    id: 1,
    title: "My Journey From Zero to Spring Boot Developer",
    excerpt: "How I went from knowing nothing about backend to building production-ready REST APIs in under a year — the resources, mistakes, and lessons learned.",
    category: "Learning Journey",
    date: "Coming Soon",
    readTime: "8 min read",
    tags: ["Java", "Spring Boot", "Backend"],
    placeholder: true,
  },
  {
    id: 2,
    title: "Flutter vs Android Native: My Experience Building Both",
    excerpt: "A first-hand comparison of building mobile apps with Flutter and native Android (Java) — performance, developer experience, and when to choose each.",
    category: "Mobile Dev",
    date: "Coming Soon",
    readTime: "6 min read",
    tags: ["Flutter", "Android", "Mobile"],
    placeholder: true,
  },
  {
    id: 3,
    title: "YOLOv8 + OpenCV: Building Real-time Object Detection",
    excerpt: "Step-by-step guide to implementing a real-time object detection system with YOLOv8, training custom datasets, and integrating with a web interface.",
    category: "AI/ML",
    date: "Coming Soon",
    readTime: "10 min read",
    tags: ["Python", "YOLOv8", "AI"],
    placeholder: true,
  },
];

export default personal;
