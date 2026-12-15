import { LINKS } from '../constants/links';

export const personalInfo = {
  name: 'Satyam Pandey',
  firstName: 'Satyam',
  lastName: 'Pandey',
  role: 'Java Backend Developer',
  shortIntro:
    'I build Spring Boot services and the data layers behind them — then connect them to interfaces that feel simple to use.',
  email: LINKS.email,
  phone: LINKS.phone,
  location: LINKS.location,
  coordinates: '20.0110° N · 73.7903° E',
};

export const heroFacts = [
  {
    label: 'Currently',
    value: 'ThinkBuild',
    sub: 'Full Stack Developer Intern',
  },
  {
    label: 'Degree',
    value: 'B.Tech CSE',
    sub: 'Sandip University · 2024–2028',
  },
  {
    label: 'Academic',
    value: '8.64 CGPA',
    sub: 'Out of 10.0',
  },
  {
    label: 'Practice',
    value: '250+ DSA',
    sub: 'Problems on LeetCode',
  },
];

export const navItems = [
  { label: 'Home', href: '#home', index: '00' },
  { label: 'About', href: '#about', index: '01' },
  { label: 'Experience', href: '#experience', index: '02' },
  { label: 'Skills', href: '#skills', index: '03' },
  { label: 'Projects', href: '#projects', index: '04' },
  { label: 'Education', href: '#education', index: '05' },
  { label: 'Achievements', href: '#achievements', index: '06' },
  { label: 'Contact', href: '#contact', index: '07' },
];

export const about = {
  paragraphs: [
    'I am a B.Tech Computer Science and Engineering student at Sandip University, Nashik, with a clear direction: Java backend development. Most of my time goes into understanding how a request moves through a system — validation, business rules, persistence, transactions — and how to keep that path clean as an application grows.',
    'I work with Core Java and advanced Java, Spring Boot, Spring MVC, Spring Security, Spring Data JPA and MySQL. I have built and studied layered applications using Controller, Service, Repository and DTO boundaries, with global exception handling and transactional booking flows.',
    'Outside coursework, I solve data structures and algorithms problems in Java and C++ and build full-stack projects to test what I learn. I am currently a Full Stack Developer Intern at ThinkBuild, where I work on the company’s website and contribute to client projects. I am looking for a backend engineering role where I can keep learning from people who care about the craft.',
  ],
  facts: [
    { label: 'Based in', value: 'Nashik, Maharashtra', sub: 'Open to relocate' },
    { label: 'Focus', value: 'Java · Spring Boot · MySQL', sub: 'REST APIs and backend architecture' },
    { label: 'Education', value: 'B.Tech CSE, 2024–2028', sub: 'Sandip University · CGPA 8.64 / 10' },
    { label: 'Currently', value: 'Full Stack Developer Intern', sub: 'ThinkBuild · Sep 2026 — Present' },
  ],
};

export const experienceData = {
  role: 'Full Stack Developer Intern',
  company: 'ThinkBuild',
  companyUrl: LINKS.thinkbuild,
  location: 'Nashik, Maharashtra',
  period: 'Sep 2026 — Present',
  status: 'Currently building',
  summary:
    'Working with the ThinkBuild team on the company’s own website plus client-facing projects — from page structure and component work to the small UI decisions that make a site feel finished.',
  points: [
    'Restructured the company’s official website under the guidance of the company heads, improving page organisation, layouts and UI consistency.',
    'Implemented design feedback from the team to refine the website’s user interface.',
    'Contributed to 4–5 projects, gaining practical experience in application development and project workflows.',
    'Collaborated with team members while gaining hands-on exposure to React and component-based development.',
  ],
  stack: ['React', 'Component-based UI', 'Responsive layouts', 'UI refinement'],
};

export const skillGroups = [
  {
    index: '01',
    title: 'Programming Languages',
    items: ['Java (Core + Advanced, 17/21)', 'C++', 'SQL', 'Python'],
  },
  {
    index: '02',
    title: 'Backend Development',
    items: [
      'Spring Boot',
      'Spring Core',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'JDBC',
      'Servlets',
      'REST APIs',
      'DTOs & validation',
      'Global exception handling',
    ],
  },
  {
    index: '03',
    title: 'Frontend Development',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    index: '04',
    title: 'Databases',
    items: ['MySQL', 'Relational database design', 'Entity relationships', 'JPQL', 'ACID transactions'],
  },
  {
    index: '05',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code', 'JUnit (basics)'],
  },
  {
    index: '06',
    title: 'DevOps & Deployment',
    items: ['Docker', 'Kubernetes', 'Vercel'],
  },
];

export const skillFoundations = [
  'Object-oriented programming',
  'Data structures & algorithms',
  'Collections framework',
  'Exception handling',
  'Multithreading',
  'Concurrency',
];

export const projectsData = [
  {
    id: 'movieverse',
    number: '01',
    name: 'MovieVerse',
    subtitle: 'A movie ticket booking platform, from showtime to seat.',
    year: '2026',
    role: 'Backend · Frontend integration',
    description:
      'A BookMyShow-inspired booking experience — movie discovery, showtimes, seat selection and ticket confirmation — built on a Java and Spring Boot backend with a React frontend.',
    points: [
      'Developed the platform’s business logic with Core Java, OOP and Spring Boot.',
      'Managed movies, shows, users and bookings in a SQL database.',
      'Built the React interface and connected it to the backend APIs for an end-to-end flow.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'SQL'],
    links: [
      { label: 'Live site', href: LINKS.movieverse, external: true },
      { label: 'Source', href: LINKS.movieverseRepo, external: true },
    ],
    media: {
      type: 'images',
      main: {
        src: '/projects/movieverse-hero.webp',
        alt: 'MovieVerse homepage showing the featured movie, showtimes and booking actions',
      },
      url: 'movieverse-satyam.vercel.app',
    },
  },
  {
    id: 'thinkbuild',
    number: '02',
    name: 'ThinkBuild',
    subtitle: 'The company website, restructured during my internship.',
    year: '2026 — Present',
    role: 'Full Stack Developer Intern',
    description:
      'The official ThinkBuild website: a cleaner page system, stronger visual hierarchy and a more consistent interface across the company’s services and products.',
    points: [
      'Restructured the official website alongside the company heads.',
      'Implemented team design feedback across page organisation, layout and UI consistency.',
      'Contributed to 4–5 internship projects while working with React components.',
    ],
    tech: ['React', 'Responsive UI', 'Content structure', 'Design feedback'],
    links: [{ label: 'Live site', href: LINKS.thinkbuild, external: true }],
    media: {
      type: 'images',
      main: {
        src: '/projects/thinkbuild-hero.webp',
        alt: 'ThinkBuild website homepage with a dark hero section and service navigation',
      },
      url: 'thinkbuild.in',
    },
  },
  {
    id: 'movieverse-backend',
    number: '03',
    name: 'MovieVerse Backend',
    subtitle: 'The Spring Boot service behind the booking flow.',
    year: '2026',
    role: 'Backend engineering',
    description:
      'A layered REST API for the booking platform — transactional reservations, relational modelling and centralised error handling, built with Java and Spring Boot.',
    points: [
      'Engineered a Controller → Service → Repository → DTO architecture.',
      'Enforced atomic booking workflows with @Transactional execution and ACID guarantees.',
      'Designed relationships across 6+ entities with JPQL seat-availability queries.',
      'Standardised API errors with @RestControllerAdvice and verified 10+ endpoints in Postman.',
    ],
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Docker'],
    links: [{ label: 'Source', href: LINKS.backendRepo, external: true }],
    media: {
      type: 'layers',
      title: 'Booking request — layer map',
      layers: [
        { name: 'Client', tech: 'React · fetch', detail: 'JSON request' },
        { name: 'Controller', tech: '@RestController', detail: 'Maps and validates' },
        { name: 'Service', tech: '@Service · @Transactional', detail: 'Business rules' },
        { name: 'Repository', tech: 'JpaRepository · JPQL', detail: 'Seat queries' },
        { name: 'Database', tech: 'MySQL · InnoDB', detail: 'ACID commit' },
      ],
      url: 'POST /api/bookings',
    },
  },
];

export const educationData = {
  cgpa: '8.64',
  cgpaOutOf: '/ 10',
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Sandip University, Nashik',
  period: '2024 — 2028',
  rows: [
    {
      degree: 'Bachelor of Technology — Computer Science & Engineering',
      school: 'Sandip University, Nashik',
      period: '2024 — 2028',
      result: 'CGPA 8.64 / 10',
    },
    {
      degree: 'Senior Secondary — Class XII',
      school: 'Saraswati Vidya Mandir Senior Secondary School',
      period: 'Completed',
      result: '76.33%',
    },
    {
      degree: 'Secondary — Class X',
      school: 'Saraswati Vidya Mandir Senior Secondary School',
      period: 'Completed',
      result: '93.66%',
    },
  ],
};

export const achievementStats = [
  {
    value: '250',
    suffix: '+',
    label: 'DSA problems solved',
    sub: 'In Java and C++ on LeetCode',
  },
  {
    value: '450',
    suffix: '+',
    label: 'Submissions',
    sub: 'Across data structures and algorithms',
  },
  {
    value: '100',
    suffix: '+',
    label: 'Active coding days',
    sub: 'Consistent problem-solving practice',
  },
];

export const certifications = [
  {
    title: 'Business and Sustainable Development',
    issuer: 'NPTEL · IIT Bombay',
    href: LINKS.certSustainable,
  },
  {
    title: 'Corporate Social Responsibility',
    issuer: 'NPTEL',
    href: LINKS.certCSR,
  },
];

export const leadership = [
  {
    title: 'Pandit Deendayal Upadhyay Rojgar Mahakumbh',
    role: 'Organizer',
    description: 'Helped organise the employment fair as part of the event team.',
  },
  {
    title: 'Tech Charades',
    role: 'Volunteer',
    description: 'Supported event activities and participants during the technical event.',
  },
];

export const highlight = {
  title: 'NASA Space Apps Challenge',
  role: 'Participant',
  description:
    'Took part in the international NASA Space Apps Challenge, working with a team on a collaborative problem-solving brief.',
  href: 'https://www.spaceappschallenge.org/',
};
