import { uConnect, envoy, mhtc, envoyFE, invyceFE, hackathonFE } from "../assets";

// Everything on the site comes from this file, so updating the CV means
// updating this file (and replacing public/Sajid_CV.pdf).
// The PDF keeps its short address because it is linked from sent applications;
// CV_FILE_NAME is the name visitors get when they download it.

export const CV_URL = "/Sajid_CV.pdf";
export const CV_FILE_NAME = "Sajid_CV_Software_AI_Engineer.pdf";


export const profile = {
  name: "Sajid",
  role: "Software & AI Engineer",
  location: "Dinan, Brittany, France",
  email: "sajidbrong@gmail.com",
  github: "https://github.com/bronglil",
  linkedin: "https://www.linkedin.com/in/lilbrong/",
  tagline:
    "I build computer-vision tools, GIS software and full-stack web platforms, with a Master's in AI and IoT from École des Mines and Université Jean Monnet.",
  summary: [
    "I have completed my Master's in Cyber-Physical Social Systems (AI and IoT) at École des Mines and Université Jean Monnet, Saint-Étienne, with strong expertise in software development, machine learning, deep learning, semantic web technologies, knowledge graph modelling and multi-agent systems.",
    "Today I build GIS and computer-vision tools for UK traffic management at MHTC. Before that I spent four years shipping React and TypeScript products, including electric car booking platforms used across 20+ US states.",
    "I am looking for real-world and research-oriented projects at the intersection of artificial intelligence, IoT, metadata integration and data-driven system design.",
  ],
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "education", title: "Education" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "contact", title: "Contact" },
];

// Overview cards. `color` themes each card; `logos` are Simple Icons slugs
// shown as small badges (see components/About.jsx).
export const services = [
  {
    title: "AI & Computer Vision",
    text: "YOLO detection, multi-object tracking, OpenCV, PyTorch and TensorFlow.",
    icon: "vision",
    color: "#a855f7",
    logos: ["python", "pytorch", "tensorflow", "scikitlearn"],
  },
  {
    title: "GIS & QGIS Development",
    text: "QGIS plugins with Python and PyQt, PostGIS workflows, D-TRO for UK councils.",
    icon: "map",
    color: "#22c55e",
    logos: ["qgis", "qt", "postgresql"],
  },
  {
    title: "Full-Stack Web",
    text: "React, TypeScript, Node and Spring Boot, with Stripe payments and REST APIs.",
    icon: "code",
    color: "#3b82f6",
    logos: ["react", "typescript", "nodedotjs", "springboot", "stripe"],
  },
  {
    title: "Cloud, IoT, Data & Automation",
    text: "AWS pipelines, Docker, MQTT and ESP32, Airflow workflows and automated spatial data processing.",
    icon: "cloud",
    color: "#f97316",
    logos: ["amazonwebservices", "docker", "mqtt", "espressif", "apacheairflow"],
  },
];

export const experiences = [
  {
    title: "Software Engineer (GIS / QGIS Development)",
    company_name: "MHTC",
    url: "https://www.mhtc.co.uk/",
    place: "Saint-Hélen, France · On-site",
    icon: mhtc,
    iconBg: "#ffffff",
    iconScale: "88%",
    date: "08/2026 – Present",
    earlier: "Before that: Software Development Intern (Master's internship), 03/2026 – 08/2026",
    location: { city: "Saint-Hélen", country: "France", flag: "🇫🇷", countryId: "250", lat: 48.47, lon: -1.96 },
    points: [
      ["D-TRO Parking Survey Plugin", "built a QGIS plugin that enables parking surveys for Digital Traffic Regulation Orders (D-TRO) in the United Kingdom."],
      ["Traffic Video Counting Tool", "built an in-house application using YOLO detection and multi-object tracking to count cars, vans, goods vehicles, buses, motorcycles and pedal cycles by type and direction, with a Python, FastAPI and OpenCV backend tested automatically on real footage."],
      ["QGIS Plugin Development", "developed and maintained QGIS plugins with Python and PyQt, compatible across multiple QGIS and Qt versions."],
      ["Containerised GIS Environments", "built Docker-based GIS environments and managed geospatial data workflows with PostgreSQL/PostGIS."],
      ["Open-Source GIS Tools", "extended and optimised open-source GIS tools for transport management, automating spatial data processing and analysis."],
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Envoy Technologies (Envoy Mobility)",
    url: "https://www.envoythere.com/get-app/",
    place: "Remote · California",
    icon: envoy,
    iconBg: "#383E56",
    date: "12/2022 – 04/2025",
    location: { city: "California (remote)", country: "United States", flag: "🇺🇸", countryId: "840", lat: 34.05, lon: -118.24 },
    points: [
      ["Booking Platforms", "developed two electric car booking platforms with React and TypeScript: Envoy Mobility (20+ US states) and Blink Mobility (California), where users book, drive and pay by time."],
      ["Pricing & Subscriptions", "added user subscriptions and location-based pricing, with hourly and monthly packages for each location."],
      ["User Verification", "worked on driving licence verification before users are registered."],
      ["Payment & Vehicle Integration", "integrated Stripe for online payments and INVERS for vehicle automation such as remote ignition control."],
      ["INVERS Logic Optimisation", "made vehicle commands faster and more reliable during bookings."],
      ["Agile Teamwork", "worked with 8 developers and 2 QA using Agile, documenting architecture and processes in Atlassian."],
    ],
  },
  {
    title: "Front End Developer",
    company_name: "Uconnect Technologies",
    url: "https://uconnect.pk/",
    place: "Gilgit, Pakistan",
    icon: uConnect,
    iconBg: "#E6DEDD",
    date: "07/2021 – 11/2022",
    location: { city: "Gilgit", country: "Pakistan", flag: "🇵🇰", countryId: "586", lat: 35.92, lon: 74.31 },
    points: [
      ["AI Accounting & Banking Software", "worked on an AI-based accounting application and banking software used by 100+ small local banking societies in Gilgit-Baltistan."],
      ["Front End & Data Fetching", "built the accounting platform with React and REST APIs, using React Query and Context API for faster, cached data loading."],
      ["Team Mentoring", "managed a small team of interns with technical guidance and code reviews."],
      ["Scrum Delivery", "planned sprints, tracked progress and delivered features on schedule within the Scrum lifecycle."],
    ],
  },
];

export const education = [
  {
    degree: "M2 – Artificial Intelligence and Internet of Things",
    school: "Université Jean Monnet & École des Mines, Saint-Étienne, France",
    date: "09/2025 – 07/2026",
    level: "Master 2", place: "Saint-Étienne, France", flag: "🇫🇷",
    courses: "Digital Twins, Semantic Web, Multi-Agent Communication, Cyber Security, Cloud Computing",
  },
  {
    degree: "M1 – Artificial Intelligence and Internet of Things",
    school: "Université Jean Monnet & École des Mines, Saint-Étienne, France",
    date: "09/2024 – 07/2025",
    level: "Master 1", place: "Saint-Étienne, France", flag: "🇫🇷",
    courses: "Machine Learning, Statistics and Data Mining, Algorithms, Artificial Intelligence, WoT, IoT",
  },
  {
    degree: "Bachelor of Science – Computer Science",
    school: "Institute of Management Sciences (IMS), Peshawar, Pakistan",
    date: "09/2016 – 07/2020",
    level: "Bachelor", place: "Peshawar, Pakistan", flag: "🇵🇰",
    courses: "Data Structures and Algorithms, Machine Learning, Databases, Software Engineering, Computer Networks",
  },
];

// Projects with an `image` show it; the rest get a tinted header with a line icon.
// `kind` drives the Work / Research filter on the site.
export const projects = [
  {
    name: "Traffic Video Counting Tool",
    kind: "work",
    context: "MHTC · 2026",
    description:
      "In-house app that counts cars, vans, goods vehicles, buses, motorcycles and pedal cycles from survey video, by type and direction, using YOLO detection and multi-object tracking.",
    tags: ["YOLO", "FastAPI", "OpenCV", "object tracking", "Docker"],
    icon: "car",
    accent: "emerald",
  },
  {
    name: "D-TRO Parking Survey Plugin",
    kind: "work",
    context: "MHTC · 2026",
    description:
      "QGIS plugin that lets surveyors carry out parking surveys for Digital Traffic Regulation Orders (D-TRO) in the United Kingdom.",
    tags: ["QGIS", "PyQt", "PostGIS"],
    icon: "parking",
    accent: "sky",
  },
  {
    name: "Knowledge Graphs with LLMs for Industry 4.0/5.0",
    kind: "research",
    context: "Master 2 R&D project · 2025–26",
    description:
      "Co-written review paper on combining large language models and knowledge graphs for semantic interoperability in smart manufacturing.",
    tags: ["LLMs", "knowledge graphs", "semantic web"],
    icon: "llm",
    accent: "violet",
  },
  {
    name: "Knowledge Graph from Tolkien Gateway",
    kind: "research",
    context: "École des Mines · 2025–26",
    description:
      "RDF knowledge graph extracted from a MediaWiki source (entities, infoboxes, links), with a schema.org-aligned vocabulary, SHACL validation, multilingual labels, and a SPARQL endpoint with a Linked Data interface.",
    tags: ["RDF", "SHACL", "SPARQL", "OWL"],
    icon: "graph",
    accent: "amber",
  },
  {
    name: "Multi-Agent Skateboard Assembly",
    kind: "research",
    context: "École des Mines · 2025–26",
    description:
      "JaCaMo multi-agent system with customer, assembly, supply and workstation agents, auction-inspired negotiation, and multi-criteria decisions on cost, time, energy and reputation.",
    tags: ["JaCaMo", "negotiation", "TupleSpace"],
    icon: "gears",
    accent: "cyan",
  },
  {
    name: "Cloud IoT Traffic Processing on AWS",
    kind: "research",
    context: "École des Mines · 2025",
    description:
      "Distributed pipeline on EC2, S3, SQS, SNS and Lambda, with Java workers (Maven, AWS SDK) that consolidate CSV traffic data and compute flow and packet statistics in near real time.",
    tags: ["AWS", "Java", "SQS", "Lambda"],
    icon: "pipeline",
    accent: "sky",
  },
  {
    name: "Multi-Agent Smart City Waste Optimisation",
    kind: "research",
    context: "École des Mines · 2025",
    description:
      "Autonomous agents for dynamic task scheduling and route finding in a city, using Q-learning and heuristics to make waste collection more efficient.",
    tags: ["multi-agent", "Q-learning"],
    icon: "agents",
    accent: "rose",
  },
  {
    name: "AI Agent Simulation of Epidemic Spread",
    kind: "research",
    context: "École des Mines · 2024",
    description:
      "Multi-agent \u201czombie model\u201d simulation with adaptive behaviours and probabilistic decisions, used to compare containment strategies and public health interventions.",
    tags: ["agent-based modelling", "simulation"],
    icon: "virus",
    accent: "emerald",
  },
  {
    name: "Movie Recommender with Deep Learning",
    kind: "research",
    context: "Saint-Étienne · 2024",
    description:
      "Neural Collaborative Filtering model in PyTorch trained on 150K+ users and 20K movies, with PCA and Matplotlib analysis of the learned embeddings.",
    tags: ["PyTorch", "NCF", "recommender systems"],
    icon: "film",
    accent: "amber",
  },
  {
    name: "People Information App",
    kind: "work",
    context: "Startup · 2025–26",
    description:
      "Productivity platform for managing contacts, daily activities and task automation, built alongside my Master's.",
    tags: ["React", "Tailwind"],
    icon: "contacts",
    accent: "cyan",
  },
  {
    name: "Envoy & Blink Mobility",
    kind: "work",
    context: "Envoy Technologies · 2022–25",
    description:
      "Electric car sharing platforms where users book, drive and pay by time, with Stripe payments, subscriptions and INVERS remote vehicle control.",
    tags: ["React", "TypeScript", "Stripe", "INVERS"],
    image: envoyFE,
    link: "https://www.envoythere.com/mobility-app",
  },
  {
    name: "Invyce",
    kind: "work",
    context: "Uconnect Technologies · 2021–22",
    description:
      "AI-based accounting and smart invoicing software, built with React, React Query and REST APIs.",
    tags: ["React", "React Query", "AI"],
    image: invyceFE,
    link: "https://enterprise.invyce.com/",
  },
];

// `logos` are shown as 3D balls inside each group (keys are Simple Icons
// slugs, see components/Tech.jsx); `items` are the remaining skills as chips.
export const skills = [
  {
    group: "AI & ML",
    logos: ["python", "pytorch", "tensorflow", "scikitlearn", "keras", "numpy"],
    items: ["Machine Learning", "Deep Learning", "Neural Networks", "YOLO", "Object Detection", "Object Tracking", "OpenCV", "Digital Image Processing", "NLP", "LLMs", "SLMs", "LangChain (practice)", "Neural Collaborative Filtering", "Q-Learning", "Multi-Agent Systems (JaCaMo)", "Repast Simphony", "Statistics", "Matplotlib"],
  },
  {
    group: "Semantic Web",
    logos: ["semanticweb", "neo4j"],
    items: ["RDF", "SPARQL", "OWL", "Ontologies", "Knowledge Graphs", "Linked Data", "SHACL", "Triplestores", "Apache Jena", "schema.org"],
  },
  {
    group: "GIS Development",
    logos: ["qgis", "qt", "postgresql"],
    items: ["QGIS Plugins", "PyQt", "PostGIS", "D-TRO"],
  },
  {
    group: "Web Development",
    logos: ["javascript", "typescript", "react", "vuedotjs", "tailwindcss", "nodedotjs", "express", "springboot", "stripe"],
    items: ["React Query", "Context API", "REST APIs", "FastAPI", "SQLAlchemy", "INVERS (vehicle telematics)"],
  },
  {
    group: "Data Engineering",
    logos: ["pandas", "apacheairflow", "mysql", "openjdk"],
    items: ["SQL", "Power BI"],
  },
  {
    group: "Cloud & DevOps",
    logos: ["amazonwebservices", "docker", "linux", "git", "github", "gitlab"],
    items: ["EC2", "S3", "SQS", "SNS", "Lambda", "AWS SDK", "CI/CD"],
  },
  {
    group: "Embedded & Mobile",
    logos: ["cplusplus", "arduino", "espressif", "micropython", "mqtt", "kotlin", "androidstudio"],
    items: ["CircuitPython", "CoAP"],
  },
  {
    group: "Methods & Tools",
    logos: ["jira", "atlassian", "apachemaven"],
    items: ["Agile", "Scrum", "Code Review"],
  },
];

export const languages = [
  { name: "English", level: "B2 – Independent user", code: "B2", percent: 67, flag: "🇬🇧" },
  { name: "French", level: "A2 – Basic user", code: "A2", percent: 33, flag: "🇫🇷" },
];

export const hobbies = [
  { name: "Playing football", icon: "football" },
  { name: "Writing code", icon: "code" },
  { name: "Trekking", icon: "mountain" },
];

export const award = {
  title: "Winner, GB Tech Hackathon",
  place: "Gilgit, Pakistan",
  date: "09/2022",
  text: "Secured 1st place in the first-ever GB Tech Hackathon.",
  image: hackathonFE,
};
