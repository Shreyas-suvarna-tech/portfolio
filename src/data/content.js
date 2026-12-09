// ✏️ EDIT YOUR CONTENT HERE. Items marked PLACEHOLDER (if any) must be replaced.
export const profile = {
  name: "Shreyas S",
  title: "MCA Student | Aspiring Full Stack Developer",
  tagline: "Building Ideas Into Digital Experiences.",
  roles: ["Full Stack Developer", "Software Developer", "MCA Student", "Tech Enthusiast"],
  intro: "I'm an MCA student who enjoys turning ideas into practical, user-friendly web applications. I'm interested in software development, modern web technologies, AI and emerging tech.",
  email: "shreyassuvarna48@gmail.com",
  github: "https://github.com/Shreyas-suvarna-tech",
  linkedin: "https://www.linkedin.com/in/shreyas--s",
  resume: "/resume.pdf", // CV file lives at public/resume.pdf (replace the file to update it)
  photo: "/profile.jpg",
  formEndpoint: "", // OPTIONAL: Formspree/Web3Forms URL. Empty = form opens your email app instead.
};
export const nav = ["Home", "About", "Skills", "Projects", "Education", "Achievements", "Contact"];
export const about = {
  paragraphs: [
    "I'm pursuing my Master of Computer Applications and aiming for a career as a Full Stack Developer. I like building real-world applications, solving problems step by step, and exploring new technologies.",
    "My goal is to write software that is practical, scalable and pleasant to use.",
  ],
  traits: ["Continuous learner", "Quick learner", "Self-motivated", "Real-world application builder", "Explores new technologies"],
};
export const skills = [
  { category: "Programming Languages", icon: "Code2", items: ["Python", "Java", "JavaScript"] },
  { category: "Frontend", icon: "Layout", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Angular"] },
  { category: "Backend", icon: "Server", items: ["Node.js", "Express.js", "ASP.NET MVC", "REST APIs"] },
  { category: "Database", icon: "Database", items: ["MySQL", "MongoDB", "SQL"] },
  { category: "Tools", icon: "Wrench", items: ["Git", "GitHub", "VS Code"] },
];
// Leave github as "" until you have a real link; the button shows as disabled.
export const projects = [
  { title: "Freelancer-Client Project Board", description: "A web-based platform connecting freelancers and clients, allowing them to manage projects, communicate, and track project progress.", tech: ["Angular", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io"], github: "https://github.com/Shreyas-suvarna-tech/FreelancerHub", image: "/project-freelancerhub.jpg" },
  { title: "GovWeb", description: "A citizen-government connecting website designed to improve communication and provide access to government-related information.", tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"], github: "https://github.com/Shreyas-suvarna-tech/GOVWEB", image: "/project-govweb.jpg" },
  { title: "Document Expiry Reminder System", description: "A web application that helps users manage important documents and receive notifications before their expiry dates.", tech: ["C#", "ASP.NET MVC", "Entity Framework Core", "SQLite"], github: "https://github.com/Maneesh033/DocExpiry", image: "/project-docexpiry.jpg" },
  { title: "BloomLocal", description: "A hyper-local flower delivery platform connecting local flower growers with customers. Customers browse fresh stock and order by occasion; suppliers manage their listings and orders, with a revenue view and Firebase-backed data.", tech: ["React", "Firebase Auth", "Firestore", "CSS"], github: "https://github.com/Shreyas-suvarna-tech/BloomLocal", image: "/project-bloomlocal.jpg" },
  { title: "Library Fine Pro", description: "An Android app for librarians to manage book borrowings and automate overdue fines (Rs 5 for the first day, Rs 2 for each day after), with a live dashboard and real-time cloud sync.", tech: ["Kotlin", "Android", "Firebase Auth", "Realtime Database"], github: "https://github.com/Shreyas-suvarna-tech/LibraryFineCalculator", image: "/project-library.jpg" },
];
export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "St. Aloysius (Deemed to be University), Mangalore", period: "2025 – Present", detail: "Semester 1 SGPA 7.96 · Semester 2 SGPA 8.32." },
  { degree: "Bachelor of Computer Applications (BCA)", school: "Canara College, Mangalore", period: "2022 – 2025", detail: "CGPA 7.96." },
];
export const achievements = [
  { title: "INNOVISION 2026", subtitle: "8-Hour Ideathon", org: "AIMIT" },
  { title: "Future Sprint 2026", subtitle: "8-Hour Open Theme Hackathon", org: "St. Aloysius University" },
];
