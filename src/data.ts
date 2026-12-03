export const profile = {
  name: "Rageshwaran P.",
  email: "rageshwaran13@gmail.com",
  phone: "+91 9092386431",
  phoneHref: "tel:+919092386431",
  location: "Coimbatore, Tamil Nadu",
  linkedin: "https://www.linkedin.com/in/rageshwaran-p-437088328/",
  github: "https://github.com/Rageshwaran13",
  resume: "/Rageshwaran_P_Resume.pdf",
  certificates:
    "https://drive.google.com/drive/folders/1XODqjnFPQ_5tPE9WFyTD4yJ-0qAm0UDe?usp=sharing",
} as const

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const

export const stats = [
  { value: "8.10", label: "CGPA (till 4th Sem)", icon: "cap" },
  { value: "1+", label: "Research Publication", icon: "book" },
  { value: "10+", label: "Hackathons & Competitions", icon: "trophy" },
  { value: "2+", label: "Internships", icon: "case" },
  { value: "5+", label: "Domains Explored", icon: "code" },
] as const

export const orbits = [
  { label: "AI / ML", icon: "cpu", place: "aiml" },
  { label: "Software", icon: "code", place: "software" },
  { label: "Digital Twin", icon: "heart", place: "twin" },
  { label: "Embedded", icon: "chip", place: "embedded" },
  { label: "EV & Energy", icon: "bolt", place: "ev" },
  { label: "IoT", icon: "layers", place: "iot" },
] as const

export const skillGroups = [
  {
    title: "Programming",
    items: ["C", "Python", "Java"],
  },
  {
    title: "Embedded & Hardware",
    items: ["ESP32", "Arduino", "Proteus"],
  },
  {
    title: "Simulation & AI",
    items: ["MATLAB / Simulink", "Machine Learning", "PyTorch"],
  },
  {
    title: "Development & Tools",
    items: [
      "HTML, CSS, JavaScript",
      "React",
      "FastAPI",
      "Git / GitHub",
      "VS Code",
      "Arduino IDE",
    ],
  },
] as const

export const internships = [
  {
    role: "EV Manufacturing Intern",
    org: "Mechnido, Coimbatore",
    time: "1 month",
    summary:
      "Reduced equipment downtime through scheduled preventive and corrective maintenance on industrial electrical systems, keeping production running.",
  },
  {
    role: "In-plant Trainee",
    org: "Able Electronics Services, Coimbatore",
    time: "1 month",
    summary:
      "Hands-on exposure to industrial voltage stabilizers and transformers used in industrial applications.",
  },
] as const

export const projects = [
  {
    title: "AI-Punarvas",
    eyebrow: "AI-assisted rehabilitation planning",
    summary:
      "Flood and landslide risk assessment with relocation planning, built with Python, FastAPI, React, PostgreSQL/PostGIS, ensemble ML models, and SHAP.",
    tags: ["Python", "FastAPI", "React", "PostGIS", "ML"],
    href: "https://github.com/Rageshwaran13/ai-punarvas",
    status: "Built",
  },
  {
    title: "Precision Cardiology Digital Twin",
    eyebrow: "Healthcare digital twin",
    summary:
      "A healthcare-focused digital twin project exploring a software model of cardiac care.",
    tags: ["Digital Twin", "Healthcare"],
    href: "https://github.com/Rageshwaran13/precision-cardiology-digital-twin",
    status: "Built",
  },
  {
    title: "EV Battery Digital Twin & Fault Diagnosis",
    eyebrow: "IoT battery monitoring",
    summary:
      "ESP32-based battery monitoring with ThingSpeak telemetry and MATLAB/Simulink modelling, exploring state of charge, state of health, and remaining useful life.",
    tags: ["ESP32", "ThingSpeak", "MATLAB", "Simulink"],
    href: "https://doi.org/10.1109/ICCPCT70290.2026.11654814",
    status: "Published",
  },
  {
    title: "RAILSENSE-DT",
    eyebrow: "Railway health monitoring",
    summary:
      "A proposed edge-AI and digital-twin concept for railway condition monitoring and predictive maintenance, with planned vibration, temperature, and GPS sensing.",
    tags: ["Edge AI", "Digital Twin", "Concept"],
    href: "",
    status: "Concept",
  },
  {
    title: "Smart Fire Alert System for Fuel Trucks",
    eyebrow: "Vehicle safety",
    summary:
      "A safety-focused system for fire-hazard detection and alerting in fuel-transport vehicles.",
    tags: ["Safety", "Embedded"],
    href: "",
    status: "Built",
  },
] as const

export const competitions = [
  "GopwnIt CTF — rank 152 of 1,449",
  "RIFT CTF 2026 — IIIT Allahabad",
  "FARAWAY — Chandigarh University",
  "Viksitthon — KIT, Coimbatore",
  "IDEAForge 2026 — NIET, Noida",
  "SPRINTATHON — KIT, Coimbatore",
  "DOMINION 2026 — SRM Kattankulathur",
  "SBI Hackathon — Global Fintech Fest 2026",
] as const

export const certificates = [
  { provider: "Sanfoundry", name: "Fundamentals of Data Structures" },
  { provider: "Coursera", name: "Linux Command Line" },
  { provider: "Coursera", name: "WordPress" },
  { provider: "Coursera", name: "Sensors and Sensor Circuit Design" },
  { provider: "Cisco", name: "C Essentials 1" },
  { provider: "Cisco", name: "Industrial IoT and Control Systems in Energy" },
  { provider: "Infosys Springboard", name: "Java Programming Fundamentals" },
  { provider: "Infosys Springboard", name: "Basics of Python" },
  { provider: "NPTEL", name: "Design Thinking" },
] as const
