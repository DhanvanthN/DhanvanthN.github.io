export const site = {
  name: 'N. Dhanvanth',
  brand: 'N DHANVANTH',
  title: 'N. Dhanvanth — Software Developer & CS Student',
  description:
    'Personal portfolio of N. Dhanvanth, Computer Science and Engineering student at Chennai Institute of Technology. Software development, AI, and practical systems.',
  url: 'https://dhanvanthn.github.io',
  resumePath: '/resume.pdf',
  location: 'Chennai, India',
  email: 'dhanvanthndk@gmail.com',
  phone: '+91 93457 42862',
  social: {
    github: 'https://github.com/DhanvanthN',
    linkedin: 'https://www.linkedin.com/in/dhanvanth-n-085214310/',
  },
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const aboutDetails = [
  { label: 'Location', value: 'Chennai, India' },
  { label: 'Degree', value: 'B.E. Computer Science and Engineering' },
  { label: 'Graduation', value: '2024 – 2028' },
  { label: 'Focus', value: 'Software development & AI' },
];

export const technicalInterests = [
  'Software development',
  'Artificial intelligence',
  'Machine learning',
  'Natural language processing',
  'Full-stack development',
];

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'JavaScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'HTML', 'CSS', 'TypeScript'],
  },
  {
    title: 'Backend & Data',
    items: ['FastAPI', 'Flask', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'AI & ML',
    note: 'Technologies used in projects',
    items: [
      'PyTorch',
      'PyTorch Geometric',
      'Rasa',
      'Flair',
    ],
  },
];

export const experience = [
  {
    role: 'Full Stack Development Intern',
    company: 'Basis Cloud Solutions Pvt Ltd',
    location: 'Chennai, India',
    period: 'November 2025 – December 2025',
    highlights: [
      'Independently built responsive web pages using HTML and CSS.',
      'Strengthened understanding of modern CSS layouts and styling.',
      'Applied core JavaScript concepts to implement basic interactivity.',
      'Learned React.js fundamentals, including component architecture and the useState hook.',
      'Developed a simple React-based project to understand frontend workflows.',
    ],
  },
];

export const projects = [
  {
    id: 'cognisentinel',
    index: '01',
    title: 'CogniSentinel',
    tagline:
      'Personalized mental health support chatbot exploring NLP-driven, supportive dialogue (not a substitute for professional care).',
    technologies: ['React', 'Python', 'Rasa', 'Flair'],
    focus:
      'Explores how NLP-driven dialogue can structure supportive conversations around mental health topics, without replacing professional care.',
    delivered:
      'A React chat interface connected to a Rasa NLP backend, with Flair used in the language-processing pipeline.',
    architecture: [
      'User',
      'React Frontend',
      'WebSocket',
      'Rasa NLP Engine',
      'Flair Processing',
    ],
    repoUrl: 'https://github.com/DhanvanthN/CogniSentinel',
  },
  {
    id: 'voidspam',
    index: '02',
    title: 'VoidSpam',
    tagline:
      'Neuro-symbolic email spam detection combining graph-based learning with rule-based reasoning.',
    technologies: ['Python', 'Flask', 'PyTorch', 'PyTorch Geometric'],
    focus:
      'Investigates whether graph neural networks combined with symbolic rules can add structure and interpretability to spam classification.',
    delivered:
      'A web frontend and Flask API that orchestrate feature extraction, graph construction, and hybrid classification.',
    architecture: [
      'Email Input',
      'Feature Extraction',
      'Graph Representation',
      'Graph Neural Network',
      'Symbolic Rules',
      'Spam Classification',
    ],
    repoUrl: 'https://github.com/DhanvanthN/Voidspam',
  },
  {
    id: 'pulsetrace',
    index: '03',
    title: 'PulseTrace',
    tagline:
      'Full-stack observability and incident investigation — from log ingestion through anomaly detection, correlation and evidence-based root cause analysis.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    focus:
      'Explores how log pipelines, detection and correlation can support clearer incident investigation in a single application.',
    delivered:
      'A React and TypeScript frontend with a FastAPI backend and PostgreSQL storage for ingesting logs and tracing incidents.',
    architecture: [
      'Log Ingestion',
      'Storage (PostgreSQL)',
      'Anomaly Detection',
      'Event Correlation',
      'Root Cause View',
      'React Dashboard',
    ],
    repoUrl: 'https://github.com/DhanvanthN/PulseTrace',
  },
  {
    id: 'salvus',
    index: '04',
    title: 'Salvus',
    tagline:
      'ESP32-based multi-zone laser intrusion detection with SMS alerts, RTC timestamps and MicroSD event logging.',
    technologies: ['ESP32', 'Arduino', 'C++', 'GSM'],
    focus:
      'Hardware-focused perimeter monitoring with multiple laser zones and practical alerting for small-scale security setups.',
    delivered:
      'Firmware on ESP32 that monitors laser zones, logs events to MicroSD with RTC timestamps, and sends SMS alerts through GSM.',
    architecture: [
      'Laser Zones',
      'ESP32 Controller',
      'Intrusion Logic',
      'MicroSD Logger',
      'RTC Timestamps',
      'GSM SMS Alerts',
    ],
    repoUrl:
      'https://github.com/DhanvanthN/Salvus-Multi-Zone-Laser-Security-System',
  },
];

export const achievements = [
  {
    title: 'Finalist',
    event: 'All India Developers Challenge 2025 Hackathon',
  },
];

export const certifications = [
  'IT Fundamentals: Everything You Need to Know About IT',
  'PCAP: Programming Essentials in Python',
  'Python Essentials 1',
  'AWS Cloud Practitioner Essentials',
  'The Complete Full-Stack Web Development Bootcamp',
  'CCNA: Introduction to Networks',
];

export const education = {
  institution: 'Chennai Institute of Technology',
  location: 'Chennai, Tamil Nadu, India',
  degree: 'Bachelor of Engineering',
  field: 'Computer Science and Engineering',
  period: '2024 – 2028',
  cgpa: '8.10 / 10',
};