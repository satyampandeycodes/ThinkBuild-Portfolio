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
  { label: 'Journey', href: '#journey', index: '02' },
  { label: 'Experience', href: '#experience', index: '03' },
  { label: 'Skills', href: '#skills', index: '04' },
  { label: 'Projects', href: '#projects', index: '05' },
  { label: 'Education', href: '#education', index: '06' },
  { label: 'Achievements', href: '#achievements', index: '07' },
  { label: 'Contact', href: '#contact', index: '08' },
];

export const about = {
  statement: [
    'The interface gets the credit.',
    'The backend has to be right.',
  ],
  paragraphs: [
    'I am a Computer Science and Engineering student at Sandip University, Nashik, focused on Java backend development. I am drawn to the part of software where a requirement becomes structure: a validated request, a service that enforces the rules, a transaction that leaves the database consistent.',
    'Most of my work is in Core and Advanced Java, Spring Boot and MySQL. I have built layered REST APIs with controller, service, repository and DTO boundaries; modelled relational data with Spring Data JPA and JPQL; and handled failures in one place with @RestControllerAdvice. I care about code that a teammate can read without needing me in the room.',
    'I am currently a Full Stack Developer Intern at ThinkBuild, where I work on the company website and client projects. Alongside that, I solve data structures and algorithms problems in Java and C++ and keep building projects to test what I learn. I am looking for a backend engineering role on systems that people depend on.',
  ],
  facts: [
    { label: 'Based in', value: 'Nashik, Maharashtra', sub: 'Open to relocate' },
    { label: 'Focus', value: 'Java · Spring Boot · MySQL', sub: 'REST APIs and backend architecture' },
    { label: 'Education', value: 'B.Tech CSE, 2024–2028', sub: 'Sandip University · CGPA 8.64 / 10' },
    { label: 'Currently', value: 'Full Stack Developer Intern', sub: 'ThinkBuild · Sep 2026 — Present' },
  ],
};

/**
 * The atlas chapters. Coordinates are documented places only:
 * Uttar Pradesh (home and school years), Nashik (university and internship),
 * and the deliberately open "next" chapter. No invented cities.
 */
export const journeyChapters = [
  {
    id: 'uttar-pradesh',
    index: '01',
    kicker: 'Foundations',
    period: 'School years',
    title: 'Uttar Pradesh',
    subtitle: 'Where the foundation was laid.',
    place: 'Basti, Uttar Pradesh',
    coordinates: [26.8, 82.74],
    zoom: 2.52,
    pin: true,
    country: true,
    description:
      'Basti, Uttar Pradesh is home. Schooling at Saraswati Vidya Mandir, where Class X finished at 93.66% and Class XII at 76.33%. The technical foundation came from core Java, data structures and databases; NPTEL coursework includes Business and Sustainable Development from IIT Bombay.',
    highlights: ['Basti, Uttar Pradesh', 'Class X — 93.66%', 'Class XII — 76.33%'],
  },
  {
    id: 'university',
    index: '02',
    kicker: 'University',
    period: '2024 — 2028',
    title: 'Nashik',
    subtitle: 'The university years.',
    place: 'Nashik, Maharashtra',
    coordinates: [20.011, 73.7903],
    zoom: 2.45,
    pin: true,
    country: false,
    description:
      'Sandip University, Nashik. B.Tech in Computer Science and Engineering, currently at 8.64/10 CGPA. Core Java, data structures and relational databases became the centre of the work.',
    highlights: ['Sandip University, Nashik', 'B.Tech CSE · 2024–2028', 'CGPA 8.64 / 10'],
  },
  {
    id: 'thinkbuild',
    index: '03',
    kicker: 'Industry',
    period: 'Sep 2026 — Present',
    title: 'ThinkBuild',
    subtitle: 'The first real delivery team.',
    place: 'Nashik, Maharashtra',
    coordinates: [20.011, 73.7903],
    zoom: 2.08,
    pin: true,
    country: false,
    description:
      'Full Stack Developer Intern at ThinkBuild. I restructured the company website with the company heads, implemented team design feedback, and contributed to 4–5 projects while working with React components.',
    highlights: ['Company website restructure', '4–5 projects', 'React component work'],
  },
  {
    id: 'next',
    index: '04',
    kicker: 'Next',
    period: 'Open',
    title: 'The next pin',
    subtitle: 'Not placed yet.',
    place: 'Open to relocate',
    coordinates: [20.011, 73.7903],
    zoom: 3.2,
    pin: false,
    country: false,
    placed: false,
    description:
      'I am open to relocating for a Java backend role. The next coordinate depends on the team and the systems I would get to work on — ideally somewhere the backend has to hold under real use.',
    highlights: ['Open to relocate', 'Java backend internships now', 'Full-time from 2028'],
  },
];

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
    name: 'MoviesVerse',
    subtitle: 'A movie booking platform, built backend-first.',
    year: '2026',
    role: 'Full-stack · Backend-led',
    description:
      'A full-stack movie booking platform: browse movies, pick a show and seats, confirm a ticket.',
    points: [
      'Backend built by me in Java and Spring Boot: REST endpoints for movies, shows, theatres, profiles and bookings.',
      'MySQL schema modelled with Spring Data JPA; seat availability and booking rules enforced in transactional service methods.',
      'The interface was built with AI assistance and connected to the API for the full booking flow.',
    ],
    tech: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'REST', 'Docker', 'AI-assisted UI'],
    links: [
      { label: 'Live site', href: LINKS.movieverse, external: true },
      { label: 'Backend source', href: LINKS.backendRepo, external: true },
      { label: 'Frontend source', href: LINKS.movieverseRepo, external: true },
    ],
    media: {
      type: 'images',
      main: {
        src: '/projects/movieverse-hero.webp',
        alt: 'MoviesVerse homepage showing the featured movie, showtimes and booking actions',
      },
      url: 'movieverse-satyam.vercel.app',
    },
  },
  {
    id: 'thinkbuild',
    number: '02',
    name: 'ThinkBuild',
    subtitle: 'The company website, rebuilt with the team.',
    year: '2026 — Present',
    role: 'Company website',
    description:
      'The official ThinkBuild website: a clearer page structure, stronger visual hierarchy and a more consistent interface across the company’s services and products. Built during my internship with the company heads and design feedback from the team.',
    points: [
      'Restructured the official website alongside the company heads, tightening page hierarchy and navigation.',
      'Implemented team design feedback across layouts, components and responsive states.',
      'Contributed to 4–5 internship projects while working with React components.',
    ],
    tech: ['React', 'Responsive UI', 'Component structure', 'Design feedback'],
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
      status: 'In progress',
    },
    {
      degree: 'Senior Secondary — Class XII',
      school: 'Saraswati Vidya Mandir Senior Secondary School',
      period: 'Completed',
      result: '76.33%',
      status: 'Completed',
    },
    {
      degree: 'Secondary — Class X',
      school: 'Saraswati Vidya Mandir Senior Secondary School',
      period: 'Completed',
      result: '93.66%',
      status: 'Completed',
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
