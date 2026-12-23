// French version of the content in constants/index.js. Entries are matched by
// the key noted on each block; anything missing here is shown in English.

export const profile = {
  role: "Ingénieur logiciel et IA",
  location: "Dinan, Bretagne, France",
  tagline:
    "Je conçois des outils de vision par ordinateur, des logiciels SIG et des plateformes web full-stack, avec un master en IA et IoT de l'École des Mines et de l'Université Jean Monnet.",
  summary: [
    "J'ai obtenu mon master Cyber-Physical Social Systems (IA et IoT) à l'École des Mines et à l'Université Jean Monnet de Saint-Étienne, avec de solides compétences en développement logiciel, machine learning, deep learning, technologies du web sémantique, modélisation de graphes de connaissances et systèmes multi-agents.",
    "Aujourd'hui, je développe chez MHTC des outils SIG et de vision par ordinateur pour la gestion du trafic au Royaume-Uni. Auparavant, j'ai passé quatre ans à créer des produits en React et TypeScript, dont des plateformes de réservation de voitures électriques utilisées dans plus de 20 États américains.",
    "Je recherche des projets concrets et orientés recherche, à la croisée de l'intelligence artificielle, de l'IoT, de l'intégration de métadonnées et de la conception de systèmes pilotés par les données.",
  ],
};

// by section id
export const navLinks = {
  about: "À propos",
  work: "Expérience",
  education: "Formation",
  projects: "Projets",
  skills: "Compétences",
  contact: "Contact",
};

// by icon
export const services = {
  vision: {
    title: "IA et vision par ordinateur",
    text: "Détection avec YOLO, suivi multi-objets, OpenCV, PyTorch et TensorFlow.",
  },
  map: {
    title: "Développement SIG et QGIS",
    text: "Extensions QGIS avec Python et PyQt, traitements PostGIS, D-TRO pour les collectivités britanniques.",
  },
  code: {
    title: "Web full-stack",
    text: "React, TypeScript, Node et Spring Boot, avec paiements Stripe et API REST.",
  },
  cloud: {
    title: "Cloud, IoT, données et automatisation",
    text: "Pipelines AWS, Docker, MQTT et ESP32, workflows Airflow et traitement automatisé de données spatiales.",
  },
};

// by company_name
export const experiences = {
  MHTC: {
    title: "Ingénieur logiciel (développement SIG / QGIS)",
    place: "Saint-Hélen, France · Sur site",
    date: "08/2026 – aujourd'hui",
    earlier: "Auparavant\u00a0: stagiaire en développement logiciel (stage de master), 03/2026 – 08/2026",
    points: [
      ["Extension d'enquête de stationnement D-TRO", "création d'une extension QGIS pour réaliser des enquêtes de stationnement destinées aux Digital Traffic Regulation Orders (D-TRO, arrêtés de circulation numériques) au Royaume-Uni."],
      ["Outil de comptage du trafic par vidéo", "création d'une application interne basée sur la détection YOLO et le suivi multi-objets, qui compte voitures, camionnettes, véhicules de marchandises, bus, motos et vélos par type et par direction, avec un backend Python, FastAPI et OpenCV testé automatiquement sur des vidéos réelles."],
      ["Développement d'extensions QGIS", "développement et maintenance d'extensions QGIS avec Python et PyQt, compatibles avec plusieurs versions de QGIS et de Qt."],
      ["Environnements SIG conteneurisés", "mise en place d'environnements SIG sous Docker et gestion des flux de données géospatiales avec PostgreSQL/PostGIS."],
      ["Outils SIG open source", "extension et optimisation d'outils SIG open source pour la gestion des transports, avec automatisation du traitement et de l'analyse des données spatiales."],
    ],
  },
  "Envoy Technologies (Envoy Mobility)": {
    title: "Ingénieur logiciel",
    place: "Télétravail · Californie",
    location: { city: "Californie (à distance)", country: "États-Unis" },
    points: [
      ["Plateformes de réservation", "développement de deux plateformes de réservation de voitures électriques avec React et TypeScript\u00a0: Envoy Mobility (plus de 20 États américains) et Blink Mobility (Californie), où l'on réserve, conduit et paie à la durée."],
      ["Tarifs et abonnements", "ajout d'abonnements et d'une tarification par lieu, avec des forfaits horaires et mensuels pour chaque site."],
      ["Vérification des utilisateurs", "participation à la vérification du permis de conduire avant l'inscription."],
      ["Intégration des paiements et des véhicules", "intégration de Stripe pour les paiements en ligne et d'INVERS pour le contrôle des véhicules, comme le démarrage à distance."],
      ["Optimisation de la logique INVERS", "commandes des véhicules plus rapides et plus fiables pendant les réservations."],
      ["Travail d'équipe agile", "collaboration avec 8 développeurs et 2 testeurs QA en méthode Agile, avec documentation de l'architecture et des processus dans Atlassian."],
    ],
  },
  "Uconnect Technologies": {
    title: "Développeur front-end",
    points: [
      ["Logiciels de comptabilité IA et bancaires", "participation à une application de comptabilité basée sur l'IA et à un logiciel bancaire utilisé par plus de 100 petites sociétés bancaires locales du Gilgit-Baltistan."],
      ["Front-end et récupération des données", "création de la plateforme de comptabilité avec React et des API REST, en utilisant React Query et Context API pour un chargement plus rapide et mis en cache."],
      ["Encadrement d'équipe", "encadrement d'une petite équipe de stagiaires\u00a0: conseils techniques et revues de code."],
      ["Livraison en Scrum", "planification des sprints, suivi de l'avancement et livraison des fonctionnalités dans les délais selon le cadre Scrum."],
    ],
  },
};

// by level
export const education = {
  "Master 2": {
    degree: "M2 – Intelligence artificielle et Internet des objets",
    school: "Université Jean Monnet et École des Mines, Saint-Étienne, France",
    courses: "Jumeaux numériques, Web sémantique, Communication multi-agents, Cybersécurité, Cloud computing",
  },
  "Master 1": {
    degree: "M1 – Intelligence artificielle et Internet des objets",
    school: "Université Jean Monnet et École des Mines, Saint-Étienne, France",
    courses: "Machine learning, Statistiques et fouille de données, Algorithmique, Intelligence artificielle, WoT, IoT",
  },
  Bachelor: {
    degree: "Bachelor of Science – Informatique",
    courses: "Structures de données et algorithmes, Machine learning, Bases de données, Génie logiciel, Réseaux informatiques",
  },
};

// by English project name
export const projects = {
  "Traffic Video Counting Tool": {
    name: "Outil de comptage du trafic par vidéo",
    description:
      "Application interne qui compte voitures, camionnettes, véhicules de marchandises, bus, motos et vélos à partir de vidéos d'enquête, par type et par direction, avec la détection YOLO et le suivi multi-objets.",
    tags: ["YOLO", "FastAPI", "OpenCV", "suivi d'objets", "Docker"],
  },
  "D-TRO Parking Survey Plugin": {
    name: "Extension d'enquête de stationnement D-TRO",
    description:
      "Extension QGIS qui permet aux enquêteurs de réaliser des enquêtes de stationnement pour les Digital Traffic Regulation Orders (D-TRO) au Royaume-Uni.",
  },
  "Knowledge Graphs with LLMs for Industry 4.0/5.0": {
    name: "Graphes de connaissances et LLM pour l'industrie 4.0/5.0",
    context: "Projet R&D de Master 2 · 2025–26",
    description:
      "Article de synthèse coécrit sur la combinaison de grands modèles de langage et de graphes de connaissances pour l'interopérabilité sémantique dans l'industrie intelligente.",
    tags: ["LLM", "graphes de connaissances", "web sémantique"],
  },
  "Knowledge Graph from Tolkien Gateway": {
    name: "Graphe de connaissances de Tolkien Gateway",
    description:
      "Graphe de connaissances RDF extrait d'une source MediaWiki (entités, infobox, liens), avec un vocabulaire aligné sur schema.org, une validation SHACL, des libellés multilingues et un point d'accès SPARQL avec interface Linked Data.",
  },
  "Multi-Agent Skateboard Assembly": {
    name: "Assemblage multi-agents de skateboards",
    description:
      "Système multi-agents JaCaMo avec des agents client, assemblage, approvisionnement et poste de travail, une négociation inspirée des enchères et des décisions multicritères sur le coût, le temps, l'énergie et la réputation.",
    tags: ["JaCaMo", "négociation", "TupleSpace"],
  },
  "Cloud IoT Traffic Processing on AWS": {
    name: "Traitement cloud de trafic IoT sur AWS",
    description:
      "Pipeline distribué sur EC2, S3, SQS, SNS et Lambda, avec des workers Java (Maven, AWS SDK) qui consolident des données de trafic CSV et calculent des statistiques de flux et de paquets en quasi temps réel.",
  },
  "Multi-Agent Smart City Waste Optimisation": {
    name: "Optimisation multi-agents des déchets en ville intelligente",
    description:
      "Agents autonomes pour la planification dynamique des tâches et la recherche d'itinéraires en ville, avec Q-learning et heuristiques, afin de rendre la collecte des déchets plus efficace.",
    tags: ["multi-agents", "Q-learning"],
  },
  "AI Agent Simulation of Epidemic Spread": {
    name: "Simulation d'une épidémie par agents IA",
    description:
      "Simulation multi-agents de type «\u00a0modèle zombie\u00a0» avec comportements adaptatifs et décisions probabilistes, pour comparer des stratégies de confinement et des mesures de santé publique.",
    tags: ["modélisation par agents", "simulation"],
  },
  "Movie Recommender with Deep Learning": {
    name: "Recommandation de films par deep learning",
    description:
      "Modèle Neural Collaborative Filtering en PyTorch, entraîné sur plus de 150\u00a0000 utilisateurs et 20\u00a0000 films, avec analyse des embeddings appris par ACP et Matplotlib.",
    tags: ["PyTorch", "NCF", "systèmes de recommandation"],
  },
  "People Information App": {
    name: "Application de gestion de contacts",
    description:
      "Plateforme de productivité pour gérer les contacts, les activités quotidiennes et l'automatisation des tâches, développée en parallèle de mon master.",
  },
  "Envoy & Blink Mobility": {
    name: "Envoy et Blink Mobility",
    description:
      "Plateformes d'autopartage électrique où l'on réserve, conduit et paie à la durée, avec paiements Stripe, abonnements et contrôle des véhicules à distance via INVERS.",
  },
  Invyce: {
    description:
      "Logiciel de comptabilité et de facturation intelligente basé sur l'IA, développé avec React, React Query et des API REST.",
    tags: ["React", "React Query", "IA"],
  },
};

// by English group name
export const skillGroups = {
  "AI & ML": "IA et ML",
  "Semantic Web": "Web sémantique",
  "GIS Development": "Développement SIG",
  "Web Development": "Développement web",
  "Data Engineering": "Ingénierie des données",
  "Cloud & DevOps": "Cloud et DevOps",
  "Embedded & Mobile": "Embarqué et mobile",
  "Methods & Tools": "Méthodes et outils",
};

// by English skill name: [label, short tag on the ball]. Skills whose usual
// French name is the English one are left out.
export const skillItems = {
  "Semantic Web": ["Web sémantique"],
  "Neural Networks": ["Réseaux de neurones", "RN"],
  "Object Detection": ["Détection d'objets", "DO"],
  "Object Tracking": ["Suivi d'objets", "SO"],
  "LangChain (practice)": ["LangChain (pratique)", "LC"],
  "Digital Image Processing": ["Traitement d'images", "TI"],
  NLP: ["TAL (NLP)", "TAL"],
  LLMs: ["LLM", "LLM"],
  SLMs: ["SLM", "SLM"],
  "Multi-Agent Systems (JaCaMo)": ["Systèmes multi-agents (JaCaMo)", "SMA"],
  Statistics: ["Statistiques", "σ"],
  "Knowledge Graphs": ["Graphes de connais\u00adsances", "GC"],
  "QGIS Plugins": ["Extensions QGIS", "QGIS+"],
  "REST APIs": ["API REST", "REST"],
  "INVERS (vehicle telematics)": ["INVERS (télématique)", "INV"],
  Agile: ["Agile", "AGILE"],
  "Code Review": ["Revue de code", "RC"],
};

// by English language name
export const languages = {
  English: { name: "Anglais", level: "B2 – Utilisateur indépendant" },
  French: { name: "Français", level: "A2 – Utilisateur élémentaire" },
};

// by icon
export const hobbies = {
  football: "Football",
  code: "Programmation",
  mountain: "Randonnée",
};

export const award = {
  title: "Vainqueur du GB Tech Hackathon",
  text: "1re place au tout premier GB Tech Hackathon.",
};
