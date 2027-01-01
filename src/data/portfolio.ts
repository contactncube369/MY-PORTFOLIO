export type ProjectCategory =
  | 'All'
  | 'AI & LLMs'
  | 'Cybersecurity & Networking'
  | 'Systems & Apps';

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  tech: string[];
  featured?: boolean;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  code?: string;
  domain: string;
}

export const PROFILE_IMAGE_PATH = '/assets/aistudio/Screenshot_2026-01-31_002250_5a659d97.png';

export const PROFILE = {
  name: 'Nikhil Chaudhary',
  firstName: 'Nikhil',
  badge: "B.Tech CSE '27 • AI & Cybersecurity",
  roles: [
    'AI & Generative AI Engineer',
    'LLM & RAG Architect',
    'Cybersecurity & CCNA Specialist',
    'Linux & Systems Builder',
  ],
  bio: 'Computer Science Engineering student graduating in 2027 from Chandigarh University, building reliable AI/LLM applications, secure Android/desktop software, and resilient network infrastructure.',
  aboutSummary:
    'I bridge applied machine learning with defensive engineering. From benchmarking retrieval-augmented generation pipelines and parameter-efficient fine-tuning for low-resource languages to hardening Android security backends and inspecting enterprise TCP/IP traffic, my focus is building systems that are measurable, fast, and resilient in production.',
  location: 'Chandigarh, India',
  email: 'nikhilcu19@gmail.com',
  phone: '+91 6395823448',
  hobbies: 'Meditation & Sanskrit Chanting',
  availability: 'Open to Opportunities',
};

export const SOCIAL_LINKS = {
  github: {
    label: 'GitHub',
    href: 'https://github.com/contactncube369',
    handle: '@contactncube369',
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nikhil-chaudhary-ab5359218/',
    handle: 'in/nikhil-chaudhary-ab5359218',
  },
  youtube: {
    label: 'YouTube',
    href: 'https://www.youtube.com/@ncube369',
    handle: '@ncube369',
  },
  email: {
    label: 'Email',
    href: 'mailto:nikhilcu19@gmail.com',
    handle: 'nikhilcu19@gmail.com',
  },
};

export const NAV_LINKS = [
  { label: 'About', route: 'about' as const, href: '#/' },
  { label: 'Experience', route: 'experience' as const, href: '#/experience' },
  { label: 'Projects', route: 'projects' as const, href: '#/projects' },
  { label: 'Skills', route: 'skills' as const, href: '#/skills' },
  { label: 'Certifications', route: 'certifications' as const, href: '#/certifications' },
  { label: 'Contact', route: 'contact' as const, href: '#/contact' },
];

export const EXPLORE_PAGES = [
  {
    route: 'experience' as const,
    number: '01',
    title: 'Experience & Training',
    description: 'AI internship at AI Simplify and Wipro TalentNext training program.',
    meta: '2 Roles',
  },
  {
    route: 'projects' as const,
    number: '02',
    title: 'Projects Showcase',
    description: 'RAG benchmarking, PEFT/LoRA fine-tuning, phishing detection, and network monitoring.',
    meta: '9 Projects',
  },
  {
    route: 'skills' as const,
    number: '03',
    title: 'Technical Skills',
    description: 'Languages, AI/LLM frameworks, backend databases, cybersecurity, and Linux systems.',
    meta: '5 Domains',
  },
  {
    route: 'certifications' as const,
    number: '04',
    title: 'Certifications',
    description: 'Cisco CCNA 200-301 v1.1, Google GenAI, Meta iOS, Wipro Data Science, and Linux.',
    meta: '5 Credentials',
  },
  {
    route: 'contact' as const,
    number: '05',
    title: 'Contact & Socials',
    description: 'Direct email, phone, GitHub, LinkedIn, YouTube, and instant message form.',
    meta: 'Say Hello',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Chandigarh University Institute of Technology',
    period: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.18 / 10',
  },
  {
    id: 'class-12',
    degree: 'Class XII — Science',
    institution: 'Shriji Baba Saraswati Vidya Mandir, Mathura',
    period: '2022',
    scoreLabel: 'Aggregate',
    scoreValue: '72%',
  },
  {
    id: 'class-10',
    degree: 'Class X',
    institution: 'Shriji Baba Saraswati Vidya Mandir, Mathura',
    period: '2020',
    scoreLabel: 'Aggregate',
    scoreValue: '93%',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ai-simplify',
    role: 'AI Intern',
    organization: 'AI Simplify',
    location: 'Mohali, India',
    duration: '3 Months',
    period: '2026',
    summary:
      'Engineered and evaluated end-to-end machine learning classification workflows and explored modern LLM/RAG application integration.',
    bullets: [
      'Built and tested ML classification models in Python using Scikit-learn and pandas.',
      'Performed data cleaning, preprocessing, encoding, and feature selection.',
      'Evaluated models using accuracy, precision, recall, and F1-score.',
      'Explored LLMs, prompt engineering, and RAG; integrated AI models into apps via REST APIs.',
    ],
    tags: ['Python', 'Scikit-learn', 'pandas', 'LLMs', 'RAG', 'REST APIs'],
  },
  {
    id: 'wipro-talentnext',
    role: 'Wipro TalentNext Training Program',
    organization: 'Wipro',
    location: 'India',
    duration: 'Intensive Program',
    period: 'July–August',
    summary:
      'Structured industry training focused on applied Python engineering, foundational machine learning, and reliable dataset workflows.',
    bullets: [
      'Python programming, machine learning fundamentals, data preprocessing, and dataset workflows.',
    ],
    tags: ['Python', 'Machine Learning', 'Data Preprocessing'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & LLMs',
  'Cybersecurity & Networking',
  'Systems & Apps',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-benchmarking',
    title: 'RAG System Benchmarking',
    year: '2026',
    category: 'AI & LLMs',
    featured: true,
    shortDescription:
      'Evaluated sparse (BM25), dense (transformer embeddings), and hybrid RAG retrieval architectures for precision, recall, and answer relevance.',
    fullDescription:
      'Developed and evaluated RAG architectures comparing sparse (BM25), dense (transformer embeddings), and hybrid retrieval using LangChain, FAISS, and Sentence Transformers. Evaluated precision, recall, and answer relevance across controlled query sets to quantify trade-offs between latency and grounded generation.',
    highlights: [
      'Implemented BM25 sparse baseline, FAISS dense vector retrieval, and reciprocal hybrid fusion.',
      'Measured precision, recall, and answer relevance across structured evaluation queries.',
      'Modular LangChain pipeline enabling reproducible model and chunk-size ablations.',
    ],
    tech: ['LangChain', 'FAISS', 'BM25', 'Sentence Transformers', 'Python'],
  },
  {
    id: 'peft-indian-languages',
    title: 'PEFT of LLMs for Low-Resource Indian Languages',
    year: '2026',
    category: 'AI & LLMs',
    shortDescription:
      'Benchmarked full fine-tuning, LoRA, and QLoRA in PyTorch and Hugging Face PEFT for compute and memory efficiency.',
    fullDescription:
      'Explored and compared full fine-tuning, LoRA, and QLoRA using PyTorch, Hugging Face Transformers, and PEFT for compute/memory efficiency on low-resource Indian languages.',
    highlights: [
      'Profiled GPU memory footprint and training throughput across full, LoRA, and 4-bit QLoRA adapters.',
      'Preserved base model generalization while adapting to underrepresented linguistic corpora.',
      'Reproducible Hugging Face Transformers + PEFT training configuration.',
    ],
    tech: ['PyTorch', 'Hugging Face', 'PEFT', 'LoRA', 'QLoRA'],
  },
  {
    id: 'rag-pdf-chatbot',
    title: 'RAG Document Q&A Chatbot',
    year: '2026',
    category: 'AI & LLMs',
    shortDescription:
      'Interactive PDF Q&A chatbot with chunking, Sentence-Transformers embeddings, ChromaDB vector search, and Gemini API.',
    fullDescription:
      'Built a PDF Q&A chatbot with document chunking, Hugging Face Sentence-Transformers embeddings, ChromaDB vector search, and Gemini API for grounded, citation-aware answers.',
    highlights: [
      'End-to-end PDF ingestion with overlapping semantic chunking.',
      'Persistent vector indexing and cosine similarity retrieval via ChromaDB.',
      'Grounded synthesis powered by the Gemini API with clean prompt templates.',
    ],
    tech: ['ChromaDB', 'Sentence Transformers', 'Gemini API', 'Python'],
  },
  {
    id: 'phishing-url-detector',
    title: 'AI-Powered Phishing URL Detection System',
    year: '2025–2026',
    category: 'Cybersecurity & Networking',
    featured: true,
    shortDescription:
      'Android security app backed by a 15-feature Random Forest classifier, FastAPI backend, SQLite scan history, caching, and rate limiting.',
    fullDescription:
      'Android security app (Java, Android Studio) backed by a Random Forest classifier with 15 engineered URL features, Python FastAPI REST backend, SQLite, scan history, caching, rate limiting, and error handling.',
    highlights: [
      'Engineered 15 lexical and structural URL features for accurate Random Forest classification.',
      'Hardened FastAPI REST backend with response caching, rate limiting, and structured error handling.',
      'Native Android Studio client in Java with persistent SQLite scan history.',
    ],
    tech: ['Java', 'Android Studio', 'FastAPI', 'Random Forest', 'SQLite'],
  },
  {
    id: 'search-bharat',
    title: 'Search Bharat / SearchX Privacy-Focused Browser',
    year: '2025–2026',
    category: 'Systems & Apps',
    shortDescription:
      'Chromium-based Electron.js desktop browser integrating Google Gemini API, custom search, download manager, and privacy controls.',
    fullDescription:
      'Chromium-based desktop browser built with Electron.js integrating Google Gemini API, custom search, download manager, and privacy controls.',
    highlights: [
      'Built custom tabbed Chromium shell using Electron.js with isolated session controls.',
      'Integrated Google Gemini API directly inside the browser workflow alongside custom search.',
      'Dedicated download manager and streamlined privacy toggles.',
    ],
    tech: ['Electron.js', 'Chromium', 'JavaScript', 'Gemini API'],
  },
  {
    id: 'network-traffic-dashboard',
    title: 'Enterprise Network Traffic Monitoring Dashboard',
    year: '2026',
    category: 'Cybersecurity & Networking',
    shortDescription:
      'Real-time bandwidth and packet inspection across TCP, UDP, HTTP/HTTPS, DNS, ICMP, and ARP with latency and packet-loss reporting.',
    fullDescription:
      'Real-time bandwidth and packet inspection (TCP, UDP, HTTP/HTTPS, DNS, ICMP, ARP) with latency/packet-loss reports using Python, Scapy, Wireshark, Flask, SQLite, and Linux.',
    highlights: [
      'Live protocol breakdown covering TCP, UDP, HTTP/HTTPS, DNS, ICMP, and ARP traffic.',
      'Automated latency and packet-loss reports persisted in SQLite.',
      'Flask web dashboard running over Linux packet capture pipelines via Scapy and Wireshark.',
    ],
    tech: ['Python', 'Scapy', 'Wireshark', 'Flask', 'SQLite', 'Linux'],
  },
  {
    id: 'network-infra-lab',
    title: 'Network Infrastructure & Troubleshooting Lab',
    year: '2026',
    category: 'Cybersecurity & Networking',
    shortDescription:
      'Configured multi-subnet TCP/IP topologies spanning routing, switching, DNS, DHCP, subnetting, and Wireshark diagnostics.',
    fullDescription:
      'Configured TCP/IP topologies covering routing, switching, DNS, DHCP, subnetting, and Wireshark packet diagnostics to simulate enterprise network operations and fault isolation.',
    highlights: [
      'Designed VLSM/CIDR subnetting plans with VLAN segmentation and inter-VLAN routing.',
      'Deployed and verified DNS, DHCP, and NAT forwarding behaviors.',
      'Diagnosed connectivity and latency faults using Wireshark packet captures.',
    ],
    tech: ['TCP/IP', 'Routing', 'Switching', 'DNS/DHCP', 'Subnetting', 'Wireshark'],
  },
  {
    id: 'server-health-monitor',
    title: 'Server Health & Failure Monitoring System',
    year: '2025',
    category: 'Systems & Apps',
    shortDescription:
      'Python/Bash Linux utility tracking CPU, memory, and disk metrics with threshold alerts and structured system logs.',
    fullDescription:
      'Python/Bash Linux utility tracking CPU, memory, disk metrics, threshold alerts, and system logs for proactive server administration and failure prevention.',
    highlights: [
      'Lightweight automated polling for CPU load, memory pressure, and disk utilization.',
      'Configurable threshold alerts with timestamped incident logging.',
      'Designed for headless Ubuntu/Linux servers via SSH and cron scheduling.',
    ],
    tech: ['Python', 'Bash', 'Linux', 'SSH', 'Log Analysis'],
  },
  {
    id: 'world-health-monitor',
    title: 'World Health Monitor',
    year: 'Nov 2025–Jan 2026',
    category: 'Systems & Apps',
    shortDescription:
      'Sustainability analytics dashboard tracking global population, air/water quality, and climate datasets.',
    fullDescription:
      'Sustainability analytics dashboard tracking global population, air/water quality, and climate datasets using Java, MySQL, HTML, CSS, and deployed on Vercel.',
    highlights: [
      'Structured relational MySQL schemas for global environmental and demographic indicators.',
      'Visualized comparative trends across air quality, water quality, and climate metrics.',
      'Clean responsive web frontend deployed via Vercel.',
    ],
    tech: ['Java', 'MySQL', 'HTML', 'CSS', 'Vercel'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming and scripting languages across systems, web, mobile, and ML.',
    skills: ['Python', 'C++', 'Java', 'JavaScript', 'Swift', 'Bash/Shell', 'HTML', 'CSS'],
  },
  {
    id: 'ai-ml',
    title: 'AI, ML & LLMs',
    description: 'Modern generative AI stacks, fine-tuning, vector retrieval, and evaluation.',
    skills: [
      'Generative AI',
      'LLMs',
      'RAG',
      'LangChain',
      'Hugging Face Transformers',
      'PEFT',
      'LoRA',
      'QLoRA',
      'PyTorch',
      'Scikit-learn',
      'ChromaDB',
      'FAISS',
      'BM25',
      'Gemini API',
      'OpenAI API',
      'Prompt Engineering',
      'NumPy',
      'pandas',
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    description: 'API design, service orchestration, and relational/cloud persistence.',
    skills: ['FastAPI', 'Flask', 'Uvicorn', 'REST APIs', 'SQLite', 'MySQL', 'Firebase'],
  },
  {
    id: 'cyber-networking',
    title: 'Cybersecurity & Networking',
    description: 'Defensive operations, packet-level analysis, and enterprise TCP/IP routing.',
    skills: [
      'SOC',
      'SIEM Concepts',
      'Threat Detection',
      'Log Analysis',
      'Incident Response',
      'TCP/IP',
      'Routing',
      'Switching',
      'VLAN',
      'DNS',
      'DHCP',
      'NAT',
      'Subnetting',
      'Wireshark',
      'Scapy',
    ],
  },
  {
    id: 'systems-tools',
    title: 'Systems & Tools',
    description: 'Operating systems, infrastructure, desktop/mobile SDKs, and developer tooling.',
    skills: [
      'Linux (Ubuntu, Kali)',
      'SSH',
      'Server Hardware/RAID',
      'Electron.js',
      'Android Studio',
      'Xcode',
      'Git',
      'GitHub',
      'VS Code',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ccna',
    title: 'Cisco CCNA 200-301 Version 1.1',
    issuer: 'Pearson',
    code: '200-301 v1.1',
    domain: 'Networking & Security',
  },
  {
    id: 'google-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google (Coursera)',
    domain: 'Generative AI',
  },
  {
    id: 'meta-ios',
    title: 'Introduction to iOS Mobile Application Development',
    issuer: 'Meta (Coursera)',
    domain: 'Mobile Engineering',
  },
  {
    id: 'wipro-ds',
    title: 'Data Science with Python',
    issuer: 'Wipro',
    domain: 'Data Science',
  },
  {
    id: 'linux-networking',
    title: 'Linux and Networking Fundamentals',
    issuer: 'Technical Certification',
    domain: 'Systems & Infrastructure',
  },
];
