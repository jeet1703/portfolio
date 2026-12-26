export const EMAIL = 'prabhjeetdec03@gmail.com';
export const RESUME = 'https://drive.google.com/file/d/1CFZRbuN-V-Y-o7UlW8ntF9XFPLIqf1w-/view?usp=sharing';
export const LINKEDIN = 'https://www.linkedin.com/in/prabhjeetsinghhh/';
export const GITHUB = 'https://github.com/jeet1703';

export const BOOT_LINES = [
  ['POST ........................', 'OK'],
  ['JDK 21 ......................', 'OK'],
  ['Spring Boot 3 ...............', 'OK'],
  ['Kafka · RabbitMQ · Redis ....', 'OK'],
  ['Postgres · Oracle · Mongo ...', 'OK'],
  ['Docker · Kubernetes .........', 'OK'],
  ['prabhjeet.service ......', 'ONLINE'],
];

export const RAILS = [
  {
    volt: 'PWR OK', rc: '#7ee07e', org: 'Synaptic',
    role: 'Software Development Engineer',
    when: ['August 2026 – present'],
    meters: [
      ['−87%', 'page load, 4.17 → 0.55 s'],
      ['3M+', 'MCP calls / month'],
      ['−68%', 'tokens with Code Mode'],
      ['900M', 'rows in Postgres'],
    ],
    points: [
      'Helped cut page loads 87% (4.17 s to 0.55 s) and bulk queries from 150 to 33 in Portfolio IQ, Synaptic’s VC data platform on a 900M-row Postgres, and helped replace Sigma with an in-house BI engine.',
      'Built and tested tools for Code Mode MCP, where Claude agents write TypeScript against 24 hardened tools in a sandbox, a design that cut tool turns 75% and tokens 68% across 3M+ calls a month.',
      'Added investment income to portfolio holdings in Portfolio IQ, and tested the feature end to end.',
      'Let VC users edit cap tables directly in Portfolio IQ by building cap table updates from the UI.',
    ],
  },
  {
    volt: '+12V', rc: '#f5c400', org: 'Samsung Electro-Mechanics',
    role: 'Software Development Engineer Intern · Bengaluru',
    when: ['June 2025 – June 2026', '12 months'],
    meters: [
      ['45k+', 'requests / hour handled'],
      ['−34%', 'response time, 35 → 23 ms'],
      ['20×', 'faster deployments'],
      ['10k+', 'employees on Model Store'],
    ],
    points: [
      'Cut average response time 34% (35 ms to 23 ms) across 20+ microservices by leading their migration from Java 8 to 17 and Spring Boot 2 to 3 without breaking backward compatibility.',
      'Built backend services for a Model Store platform used by 10,000+ employees: a REST API gateway with rate limiting and concurrency control, model delivery from AWS S3, and deployment on Kubernetes.',
      'Designed the Oracle data models and Spring Boot REST services for an API key management system covering key generation, request tracking, usage logging and access control.',
      'Sustained 45,000+ inference requests/hour by decoupling request handling from model execution with a Kafka and RabbitMQ job queue and Redis caching.',
      'Restored 25 microservices after a platform migration by tracing failures to deprecated libraries with OpenTelemetry, Prometheus and Grafana.',
      'Cut deployment time 20× across 5+ modules by decoupling interdependent Jenkins and GitHub Actions pipelines so each service ships independently.',
      'Caught regressions before each handoff with JUnit unit tests and Python Playwright end-to-end tests.',
    ],
  },
  {
    volt: '+5V', rc: '#e8463a', org: 'DRDO', side: 'right',
    role: 'Web Development Intern · Defence Research & Development Organisation, Delhi',
    when: ['April 2025 – May 2025'],
    points: [
      'Turned product requirements for a government R&D proposal and grant platform into REST APIs for multi-step approval workflows, on a Node.js backend deployed to Microsoft Azure.',
      'Broke features into tasks and led a team of interns through task allocation and code reviews to deliver on tight deadlines.',
    ],
  },
  {
    volt: '+3.3V', rc: '#f2efe6', org: 'Amity University, Noida',
    role: 'B.Tech, Computer Science & Engineering · CGPA 8.92',
    when: ['Sep 2022 – June 2026'],
    points: ['Merit Scholarship for ranking in the top 3 of the course.'],
  },
];

const H = 'hot', M = 'mod';
const ROWS = [
  [['Java', H, 'Core Java & Java 8/17/21 · OOP, collections, exception handling · led a Java 8 → 17 migration of 20+ services', 'Languages', 'w2'],
   ['Go', H, 'Wrote the Chess Arena backend in Go alongside Node.js', 'Languages'],
   ['Python', '', 'End-to-end tests in Playwright for Python at Samsung', 'Languages'],
   ['TypeScript', '', 'Chess Arena frontend and Node.js services', 'Languages', 'w2'],
   ['JavaScript', '', 'Frontends and Node.js backends', 'Languages', 'w2'],
   ['C++', '', 'EquipControl: a supervisory control app in C++ / Qt', 'Languages'],
   ['SQL', H, 'Logical & physical data models in Oracle DB for an API key management system', 'Languages']],
  [['Spring Boot', H, 'Spring Boot 2 → 3 migration · REST services for API key management & Model Store', 'Backend', 'w3'],
   ['Hibernate', '', 'Hibernate / JPA for persistence and data modeling', 'Backend', 'w2'],
   ['Microservices', H, '20+ microservices migrated, traced and tuned: 35 ms → 23 ms average response', 'Backend', 'w3'],
   ['Node.js', '', 'DRDO grant-platform approval workflows · Chess Arena backend', 'Backend', 'w2'],
   ['REST', '', 'RESTful APIs with JSON across Samsung, DRDO and every project', 'Backend'],
   ['SOAP', '', 'SOAP web services exchanging XML with in-house systems', 'Backend']],
  [['Kafka', H, 'Async job queue decoupling request handling from processing at 45,000+ req/hr', 'Messaging & data'],
   ['RabbitMQ', '', 'Async job queue paired with Kafka for in-house integrations', 'Messaging & data', 'w2'],
   ['Redis', H, 'Caching layer in front of integrated in-house services', 'Messaging & data'],
   ['WebSockets', '', 'Real-time multiplayer moves, matchmaking and reconnection in Chess Arena', 'Messaging & data', 'w2'],
   ['PostgreSQL', '', 'Relational data modeling', 'Messaging & data', 'w2'],
   ['Oracle', '', "Data models for Samsung's API key management system", 'Messaging & data'],
   ['MongoDB', '', 'Document data modeling and indexes', 'Messaging & data', 'w2']],
  [['Docker', M, 'Containerized WebVizion and services shipped at Samsung', 'Ops & cloud'],
   ['Kubernetes', M, 'Model Store deployment on Kubernetes', 'Ops & cloud', 'w2'],
   ['AWS', M, 'Model delivery from S3 · AWS Cloud Practitioner Essentials (2025)', 'Ops & cloud'],
   ['Azure', M, "Deployed DRDO's Node.js backend on Microsoft Azure", 'Ops & cloud'],
   ['Jenkins', M, 'Split interdependent CI/CD pipelines so each service ships alone: 20× faster deploys', 'Ops & cloud', 'w2'],
   ['OpenTelemetry', M, 'Distributed tracing to find production bottlenecks across 25 services', 'Ops & cloud', 'w3'],
   ['Grafana', M, 'Prometheus + Grafana dashboards for production debugging', 'Ops & cloud', 'w2']],
  [['JUnit', '', 'Unit tests before every handoff', 'Testing & practice'],
   ['Playwright', '', 'End-to-end tests in Python Playwright', 'Testing & practice', 'w2'],
   ['AI-assisted dev · Claude Code · Cursor · Copilot · Git · Jira · Postman', H, 'Daily workflow: AI-assisted development, code reviews, Agile sprints, Git/GitHub, Bitbucket, Jira, Postman', 'How I work', 'space'],
   ['DSA', '', '370+ LeetCode problems solved', 'Testing & practice']],
];

export const KEY_ROWS = ROWS.length;
export const KEYS = ROWS.flatMap((r, ri) =>
  r.map(([label, kind, detail, cat, w]) => ({ label, kind: kind || '', detail, cat, w: w || '', row: ri })));

/* Each project has clips. A clip is either a live canvas preview ({scene}) or your own media:
   {title:'Demo', src:'/media/demo.webm', poster:'/media/demo.jpg', type:'video', href:'https://…'}  or  {title:'Screenshot', src:'/media/shot.png', type:'image'} */
export const PROJECTS = [
  {
    name: 'Chess Arena', kind: 'Live real-time multiplayer chess', tech: ['Node.js', 'Go', 'WebSockets', 'React', 'TypeScript'],
    points: [
      'Sub-second move propagation in a live multiplayer game, with matchmaking and session lifecycle management from start to finish.',
      'The backend is written twice, once in Node.js and once in Go.',
      'Reconnects automatically after a dropped connection, validates on both client and server, and shows clear game-over states.',
    ],
    links: [['Play it live ↗', 'https://chess.prabhjeetsingh.tech'], ['GitHub ↗', 'https://github.com/jeet1703/Chess']],
    media: [
      { title: 'Live site', src: '/media/chess.webm', poster: '/media/chess.jpg', type: 'video', href: 'https://chess.prabhjeetsingh.tech' },
      { title: 'Live match', scene: 'chess' }, { title: 'Matchmaking & reconnect', scene: 'match' },
    ],
  },
  {
    name: 'SpeedyFix Auto Sales', kind: 'Freelance · online shop for a UK car parts seller',
    tech: ['React', 'TypeScript', 'Java 21', 'Spring Boot', 'PostgreSQL', 'AI agent', 'PayPal', 'FedEx'],
    points: [
      'A complete online shop for a UK engine and parts dealer, built for a freelance client: a React + TypeScript storefront on a Java 21 / Spring Boot 3 REST API with PostgreSQL, stocked with 1,300+ listings imported from their eBay store.',
      'Enter a reg plate and every part shows whether it fits the car. Search by part name, OE number or engine code, eBay-style shop filters, basket and checkout.',
      'Built an AI agent that chats with shoppers on every page: it finds the right part, answers “where’s my order?”, delivery and returns questions, and hands over to a person when needed.',
      'Integrated PayPal payments, FedEx shipping, DVSA vehicle lookup, Google sign-in and more third-party APIs.',
      'A Seller Hub admin for the client: orders, listings with fitment suggestions, customers, part requests and sales charts, behind JWT sign-in with lockout.',
    ],
    links: [['Visit live site ↗', 'https://speedyfixautosales.com/']],
    media: [
      { title: 'Storefront', src: '/media/speedyfix.webm', poster: '/media/speedyfix.jpg', type: 'video', href: 'https://speedyfixautosales.com/' },
      { title: 'Shop & filters', src: '/media/speedyfix-shop.webm', poster: '/media/speedyfix-shop.jpg', type: 'video', href: 'https://speedyfixautosales.com/products' },
      { title: 'Product & fit check', src: '/media/speedyfix-product.webm', poster: '/media/speedyfix-product.jpg', type: 'video', href: 'https://speedyfixautosales.com/products' },
    ],
  },
  {
    name: 'WebVizion', kind: 'Real User Monitoring backend', tech: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'REST'],
    points: [
      'A microservices backend that takes in performance metrics and client-side errors from real users through REST APIs.',
      'Batching metrics and errors cut network overhead by 80%, and asynchronous processing gives near real-time analytics.',
      'Every service is containerized with Docker.',
    ],
    links: [['Live dashboard ↗', 'https://webvizion.netlify.app'], ['Demo app ↗', 'https://webvizion-demo.netlify.app'], ['GitHub ↗', 'https://github.com/jeet1703/webvision']],
    media: [
      { title: 'Live dashboard', src: '/media/webvizion.webm', poster: '/media/webvizion.jpg', type: 'video', href: 'https://webvizion.netlify.app' },
      { title: 'Monitoring preview', scene: 'rum' }, { title: 'Batching pipeline', scene: 'batch' },
    ],
  },
  {
    name: 'EquipControl', kind: 'Supervisory control application', tech: ['C++', 'Qt', 'CMake', 'GoogleTest'],
    points: [
      'A desktop supervisory control app for equipment, built in C++ with a Qt interface.',
      'Built with CMake and tested with GoogleTest.',
      'Written with rail and industrial standards in mind (IEC 61131, IEC 61375/TCN, EN 50128), following a V-model process.',
    ],
    links: [['GitHub ↗', 'https://github.com/jeet1703/EquipControl-']],
    media: [{ title: 'Control panel', scene: 'hmi' }, { title: 'Test run', scene: 'gtest' }],
  },
];

export const POST_ROWS = [
  ['Memory test · LeetCode problems solved', '370+  OK'],
  ['Netflix Code Heist · top 100 teams nationwide', 'RUNNER-UP', true],
  ['Devlution hackathon · organized & led', '200+ PARTICIPANTS'],
  ['AWS Cloud Practitioner Essentials', '2025  OK'],
  ['Postman API Fundamentals Student Expert', '2025  OK'],
  ['B.Tech CSE · Amity University · Merit Scholarship (top 3)', 'CGPA 8.92'],
  ['Language packs · Hindi, Punjabi, English, French', 'LOADED'],
  ['Current post · Synaptic', 'PWR OK', true],
];
