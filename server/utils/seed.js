import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Course from '../models/Course.js';
import User from '../models/User.js';
import PlatformSettings from '../models/PlatformSettings.js';

dotenv.config();

const initialCourses = [
  {
    title: 'Python Programming',
    slug: 'python-programming',
    shortDescription: 'Master Python from scratch—variables, loops, functions, OOP, and real-world problem solving.',
    description:
      'A structured, beginner-friendly Python programming course designed for school and college students. Build strong algorithmic thinking and write clean, modern Python code through live interactive classes.',
    category: 'Programming Languages',
    difficulty: 'Beginner',
    duration: '8 Weeks',
    learningOutcomes: [
      'Understand Python syntax, data types, and control flow',
      'Write modular code using functions and modules',
      'Apply Object-Oriented Programming (OOP) concepts',
      'Solve coding exercises and build mini-projects',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: Python Basics & Logic', topics: ['Variables & Data Types', 'Input/Output', 'Operators'] },
      { moduleTitle: 'Module 2: Control Flow & Functions', topics: ['Conditionals', 'Loops', 'Functions & Recursion'] },
      { moduleTitle: 'Module 3: Data Structures', topics: ['Lists, Tuples, Sets', 'Dictionaries', 'String Manipulation'] },
      { moduleTitle: 'Module 4: OOP & File Handling', topics: ['Classes & Objects', 'Inheritance', 'File I/O & Mini Project'] },
    ],
    prerequisites: ['No prior programming experience required', 'Basic computer literacy'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'C Programming',
    slug: 'c-programming',
    shortDescription: 'Build a rock-solid foundation in computer science with C programming, pointers, and memory.',
    description:
      'Learn C programming from the ground up. Ideal for school and engineering students looking to understand how memory, pointers, arrays, and structured programming work.',
    category: 'Programming Languages',
    difficulty: 'Beginner',
    duration: '8 Weeks',
    learningOutcomes: [
      'Understand compilation, variables, and control structures in C',
      'Work confidently with arrays, strings, and pointers',
      'Use structures, unions, and dynamic memory allocation',
      'Develop strong problem-solving skills for academic and technical exams',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: C Fundamentals', topics: ['Structure of a C Program', 'Data Types', 'Operators'] },
      { moduleTitle: 'Module 2: Control & Functions', topics: ['Loops & Switch', 'Functions', 'Recursion'] },
      { moduleTitle: 'Module 3: Arrays & Pointers', topics: ['1D & 2D Arrays', 'Pointers & Memory', 'Strings'] },
      { moduleTitle: 'Module 4: Structures & Files', topics: ['Structs', 'Dynamic Memory (malloc/free)', 'File Handling'] },
    ],
    prerequisites: ['No prior coding required'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'C++ Programming',
    slug: 'cpp-programming',
    shortDescription: 'Learn modern C++, Object-Oriented Programming, and the Standard Template Library (STL).',
    description:
      'Transition from basic programming to high-performance C++. Covers OOP, templates, and STL containers essential for competitive programming and software engineering.',
    category: 'Programming Languages',
    difficulty: 'Intermediate',
    duration: '10 Weeks',
    learningOutcomes: [
      'Master C++ syntax, references, and memory management',
      'Design classes using Encapsulation, Inheritance, and Polymorphism',
      'Use STL vectors, maps, sets, and algorithms effectively',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: C++ Essentials', topics: ['I/O Streams', 'References', 'Functions & Overloading'] },
      { moduleTitle: 'Module 2: Object-Oriented C++', topics: ['Classes & Constructors', 'Inheritance', 'Polymorphism'] },
      { moduleTitle: 'Module 3: STL & Problem Solving', topics: ['Vectors & Iterators', 'Maps & Sets', 'Sorting & Searching'] },
    ],
    prerequisites: ['Basic familiarity with any programming language or C'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'Java Programming',
    slug: 'java-programming',
    shortDescription: 'Learn Java programming, OOP principles, exception handling, and collections framework.',
    description:
      'A comprehensive Java course tailored for beginners and college students. Understand JVM concepts, object-oriented design, and core Java APIs.',
    category: 'Programming Languages',
    difficulty: 'Beginner',
    duration: '10 Weeks',
    learningOutcomes: [
      'Write object-oriented Java applications',
      'Handle exceptions and file I/O cleanly',
      'Use Java Collections Framework (List, Set, Map)',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: Java Basics', topics: ['JVM & Setup', 'Data Types', 'Control Flow'] },
      { moduleTitle: 'Module 2: OOP in Java', topics: ['Classes & Objects', 'Interfaces & Abstract Classes', 'Packages'] },
      { moduleTitle: 'Module 3: Core APIs', topics: ['Exception Handling', 'Collections Framework', 'File I/O'] },
    ],
    prerequisites: ['Basic computer skills'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'JavaScript',
    slug: 'javascript',
    shortDescription: 'Master modern ES6+ JavaScript, DOM manipulation, asynchronous programming, and APIs.',
    description:
      'Learn the language of the web. Understand how JavaScript works under the hood, manipulate the DOM, and fetch data from REST APIs.',
    category: 'Web Development',
    difficulty: 'Beginner',
    duration: '8 Weeks',
    learningOutcomes: [
      'Write clean ES6+ JavaScript code',
      'Build interactive web pages using DOM events',
      'Work with Promises, async/await, and Fetch API',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: JS Foundations', topics: ['Variables (let/const)', 'Functions & Scope', 'Arrays & Objects'] },
      { moduleTitle: 'Module 2: DOM & Events', topics: ['Selecting Elements', 'Event Listeners', 'Form Validation'] },
      { moduleTitle: 'Module 3: Async JavaScript', topics: ['Callbacks & Promises', 'Async/Await', 'REST APIs'] },
    ],
    prerequisites: ['Basic HTML & CSS knowledge recommended'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'HTML & CSS',
    slug: 'html-and-css',
    shortDescription: 'Design responsive, accessible, modern websites using semantic HTML5 and CSS3.',
    description:
      'Start your web development journey by learning how to structure web pages with semantic HTML5 and style them with Flexbox, Grid, and responsive design.',
    category: 'Web Development',
    difficulty: 'Beginner',
    duration: '6 Weeks',
    learningOutcomes: [
      'Create semantic, SEO-friendly HTML5 pages',
      'Build responsive layouts using Flexbox and CSS Grid',
      'Style modern UI components with clean CSS',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: Semantic HTML5', topics: ['Document Structure', 'Forms & Tables', 'Accessibility'] },
      { moduleTitle: 'Module 2: Modern CSS3', topics: ['Box Model', 'Flexbox', 'CSS Grid'] },
      { moduleTitle: 'Module 3: Responsive Design', topics: ['Media Queries', 'Transitions', 'Portfolio Project'] },
    ],
    prerequisites: ['No prior experience required'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'React.js',
    slug: 'reactjs',
    shortDescription: 'Build dynamic single-page web applications with React, hooks, routing, and state management.',
    description:
      'Learn component-driven UI development with React.js. Master hooks, React Router, API integration, and clean frontend architecture.',
    category: 'Web Development',
    difficulty: 'Intermediate',
    duration: '8 Weeks',
    learningOutcomes: [
      'Build reusable functional components with JSX',
      'Manage state and side effects using React Hooks',
      'Implement client-side routing and REST API integration',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: React Core', topics: ['JSX & Components', 'Props & State', 'Conditional Rendering'] },
      { moduleTitle: 'Module 2: Hooks & Routing', topics: ['useState & useEffect', 'Custom Hooks', 'React Router'] },
      { moduleTitle: 'Module 3: Real-World App', topics: ['API Integration', 'Forms & Validation', 'Deployment'] },
    ],
    prerequisites: ['HTML, CSS, and JavaScript fundamentals'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'Node.js',
    slug: 'nodejs',
    shortDescription: 'Build scalable backend REST APIs with Node.js, Express.js, authentication, and security.',
    description:
      'Learn server-side JavaScript with Node.js and Express. Design RESTful APIs, implement JWT authentication, and connect to databases.',
    category: 'Database & Backend',
    difficulty: 'Intermediate',
    duration: '8 Weeks',
    learningOutcomes: [
      'Understand Node.js event loop and modules',
      'Build REST APIs with Express.js and middleware',
      'Implement secure authentication and validation',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: Node.js Core', topics: ['Modules & NPM', 'File System', 'Async Patterns'] },
      { moduleTitle: 'Module 2: Express.js APIs', topics: ['Routing', 'Middleware', 'Error Handling'] },
      { moduleTitle: 'Module 3: Security & Auth', topics: ['JWT & Cookies', 'Validation', 'Rate Limiting'] },
    ],
    prerequisites: ['JavaScript fundamentals'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'Full Stack Web Development',
    slug: 'full-stack-web-development',
    shortDescription: 'Master the complete MERN stack—MongoDB, Express, React, and Node.js—from zero to deployment.',
    description:
      'An end-to-end Full Stack Web Development program covering frontend, backend, database design, authentication, and production deployment.',
    category: 'Full Stack',
    difficulty: 'Intermediate',
    duration: '16 Weeks',
    learningOutcomes: [
      'Build responsive React frontends with Tailwind CSS',
      'Design MongoDB schemas and Express REST APIs',
      'Deploy full-stack applications securely',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: Frontend Foundations', topics: ['HTML/CSS', 'JavaScript ES6+', 'React.js'] },
      { moduleTitle: 'Module 2: Backend & Database', topics: ['Node.js & Express', 'MongoDB & Mongoose', 'Auth & Security'] },
      { moduleTitle: 'Module 3: Capstone Project', topics: ['Architecture', 'Testing', 'Deployment'] },
    ],
    prerequisites: ['Basic computer literacy; programming basics helpful'],
    status: 'Open',
    isPublished: true,
  },
  {
    title: 'SQL and Database Fundamentals',
    slug: 'sql-and-database-fundamentals',
    shortDescription: 'Learn relational database design, SQL queries, joins, indexing, and data modeling.',
    description:
      'Understand how modern applications store and query data. Master SQL SELECT, JOINs, aggregations, normalization, and database design.',
    category: 'Database & Backend',
    difficulty: 'Beginner',
    duration: '6 Weeks',
    learningOutcomes: [
      'Design normalized relational database schemas',
      'Write complex SQL queries with JOINs and aggregations',
      'Understand indexing and query optimization basics',
    ],
    syllabus: [
      { moduleTitle: 'Module 1: Relational Concepts', topics: ['Tables & Keys', 'Normalization', 'ER Diagrams'] },
      { moduleTitle: 'Module 2: SQL Queries', topics: ['SELECT, WHERE, ORDER BY', 'GROUP BY & HAVING', 'Subqueries'] },
      { moduleTitle: 'Module 3: Joins & Optimization', topics: ['INNER/LEFT/RIGHT JOIN', 'Indexes', 'Transactions'] },
    ],
    prerequisites: ['No prior database experience required'],
    status: 'Open',
    isPublished: true,
  },
];

const seed = async () => {
  await connectDB();

  for (const courseData of initialCourses) {
    await Course.findOneAndUpdate({ slug: courseData.slug }, courseData, {
      upsert: true,
      new: true,
    });
  }
  console.log(`Seeded ${initialCourses.length} courses.`);

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@ryvojex.com';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'RyvojexAdmin@2026';

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      fullName: 'RYVOJEX Super Admin',
      email: adminEmail,
      password: adminPassword,
      role: 'super_admin',
      isActive: true,
    });
    console.log(`Created super_admin account: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  const existingSettings = await PlatformSettings.findOne();
  if (!existingSettings) {
    await PlatformSettings.create({});
    console.log('Initialized default platform settings.');
  }

  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
