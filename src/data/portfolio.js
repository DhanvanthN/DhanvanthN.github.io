export const site = {
  name: 'N. Dhanvanth',
  brand: 'N. DHANVANTH',
  title: 'N. Dhanvanth — Software Developer & CS Student',
  description:
    'Personal portfolio of N. Dhanvanth, Computer Science student at Chennai Institute of Technology. Software development, AI, and thoughtful engineering.',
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
  { label: 'Graduation', value: 'Expected 2028' },
  { label: 'Focus', value: 'Software engineering & AI' },
];

export const skillGroups = [
  {
    title: 'Programming',
    items: ['Python', 'Java'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    title: 'Backend & Database',
    items: ['FastAPI', 'MySQL'],
  },
  {
    title: 'AI & Machine Learning',
    note: 'Technologies explored in projects',
    items: [
      'Rasa',
      'Flair',
      'PyTorch',
      'PyTorch Geometric',
      'Graph Neural Networks',
      'Neuro-Symbolic AI',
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
    fullTitle:
      'CogniSentinel: A Personalized Mental Health Support Chatbot Powered by Rasa NLP and Flair',
    tagline:
      'A conversational mental health support chatbot exploring personalized interactions through natural language processing.',
    problem:
      'Explores how NLP-driven dialogue can offer structured, supportive conversations around mental health topics—without replacing professional care.',
    built:
      'A React chat interface connected to a Rasa NLP backend, with Flair used in the language-processing pipeline.',
    stack: {
      frontend: ['React.js', 'CSS'],
      backend: ['Rasa', 'Python', 'Rasa SDK', 'Flair'],
      communication: ['Socket.IO / WebSocket between Rasa and the frontend'],
    },
    architecture: [
      'User',
      'React Frontend',
      'WebSocket Communication',
      'Rasa NLP Engine',
      'Flair Processing',
    ],
    repoUrl: null,
    demoUrl: null,
    layout: 'split',
  },
  {
    id: 'voidspam',
    index: '02',
    title: 'VoidSpam',
    fullTitle:
      'VoidSpam: A Neuro-Symbolic Spam Detection System Using Graph Neural Networks and Symbolic AI',
    tagline:
      'An intelligent spam detection project combining graph-based learning with rule-based reasoning to explore more structured email classification.',
    problem:
      'Investigates whether combining graph neural networks with symbolic rules can improve interpretability and structure in spam classification.',
    built:
      'An HTML/JS frontend talks to a Flask API that orchestrates feature extraction, graph construction, and hybrid classification.',
    stack: {
      frontend: ['HTML5', 'CSS3', 'JavaScript'],
      backend: ['Python', 'Flask'],
      ai: [
        'PyTorch',
        'PyTorch Geometric',
        'Heterogeneous Graph Transformer (HGT)',
        'Neuro-Symbolic AI',
        'Graph Neural Networks',
      ],
      communication: ['REST API between Flask and frontend'],
    },
    architecture: [
      'Email Input',
      'Feature Extraction',
      'Graph Representation',
      'Heterogeneous Graph Transformer',
      'Symbolic Rules',
      'Spam Classification',
    ],
    repoUrl: null,
    demoUrl: null,
    layout: 'flow',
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