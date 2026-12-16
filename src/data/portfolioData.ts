import type {
  CreativeWorkItem,
  JourneyStage,
  ProjectItem,
  SkillCategory,
  SkillItem,
  SkillStage,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Navin Kumar P',
  shortBrand: 'NK.',
  brandAlias: 'NK',
  roleTitle: 'Aspiring Full-Stack Developer',
  creatorIdentity: 'LUFFYEDITZ26',
  creatorRole: 'Video Editor & Digital Creator',
  secondaryIdentity: 'Video Editor · Creative Thinker · Digital Creator',
  location: 'Ramanathapuram, Tamil Nadu',
  phone: '7904617027',
  linkedinUrl: 'https://www.linkedin.com/in/navin-kumar-01491b3ba',
  linkedinLabel: 'linkedin.com/in/navin-kumar-01491b3ba',
  youtubeUrl: 'https://www.youtube.com/channel/UC-ZyJFA9ZcGtzRg7J0QntDQ',
  youtubeSubscribeUrl: 'https://www.youtube.com/channel/UC-ZyJFA9ZcGtzRg7J0QntDQ?sub_confirmation=1',
  githubUrl: 'https://github.com/navinzoro3108-code',
  githubSecondaryUrl: 'https://github.com/navinpari9-jpg/youtubedomain',
  resumePdfUrl: '/assets/aistudio/4298_e501ddb6.pdf',
  email: 'navinzoro3108@gmail.com',
  mainTagline: 'Building digital experiences. Creating visual stories.',
  secondaryTagline: 'Code is my profession. Creativity is my passion.',
  heroImage: '/src/assets/images/hero_developer_studio_1796435206919.jpg',
};

export interface BeginnerCVProfile {
  headline: string;
  availability: string;
  location: string;
  professionalSummary: string;
  careerObjective: string;
  educationTitle: string;
  educationInstitution: string;
  resumeSkills: {
    frontend: string;
    programming: string;
    tools: string;
  };
  academicProject: {
    title: string;
    technologies: string;
    description: string;
    highlights: string[];
  };
  areasOfInterest: string[];
  languages: string[];
}

export const DEFAULT_BEGINNER_CV: BeginnerCVProfile = {
  headline: 'Aspiring Full Stack Developer',
  availability: 'BCA 3rd Year · Open to Internships & Entry-Level Roles',
  location: 'Ramanathapuram, Tamil Nadu',
  professionalSummary:
    'BCA student with a strong interest in full stack development and modern web technologies. Hands-on experience with HTML, CSS, JavaScript and Python through academic web projects. Focused on building responsive, user-friendly web applications while steadily strengthening programming and problem-solving skills.',
  careerObjective:
    'To start my career in full stack development, apply my technical knowledge, learn modern technologies, and contribute to real-world software projects.',
  educationTitle: 'Bachelor of Computer Applications (BCA) — 3rd Year (ongoing)',
  educationInstitution: 'Syed Hameedha Arts and Science College',
  resumeSkills: {
    frontend: 'HTML5, CSS3, JavaScript',
    programming: 'Python',
    tools: 'VS Code',
  },
  academicProject: {
    title: 'SSC CGL Preparation Portal',
    technologies: 'HTML, CSS, Python',
    description:
      'Built a web-based learning platform that gives students one organized place to prepare for the SSC CGL examination.',
    highlights: [
      'Subject-wise study materials',
      'Practice questions and quizzes',
      'Mock tests and previous-year question resources',
      'Performance tracking',
      'Applied programming and web development concepts to a real-world educational application',
    ],
  },
  areasOfInterest: [
    'Full Stack Development',
    'Web Development',
    'Frontend Development',
    'Web Application Development',
  ],
  languages: ['Tamil (Native)', 'English (Proficient)'],
};

export const ABOUT_CONTENT = {
  heading: 'More Than Just Code.',
  paragraphs: [
    "I'm Navin Kumar P, also known as NK — a 3rd-year BCA student at Syed Hameedha Arts and Science College in Tamil Nadu. My ambition is to become a skilled full-stack developer. I enjoy building responsive web applications, writing Python and JavaScript, exploring AI technologies, and solving real-world problems through code.",
    'Outside development, I create video edits, motion graphics, and anime edits under LUFFYEDITZ26. Video editing taught me rhythm, patience, and visual clarity—skills I bring directly into web design.',
  ],
  technicalSide: [
    'HTML5, CSS3 & JavaScript',
    'Python & Academic Web Apps',
    'React, TypeScript & Tailwind CSS',
    'Node.js, Express.js & REST APIs',
    'AI API Integration (Gemini API)',
  ],
  creativeSide: [
    'Video Editing',
    'Motion Graphics',
    'Visual Storytelling',
    'Anime Editing',
    'Digital Content Creation',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'AI & Technology',
];

export const SKILL_STAGES: SkillStage[] = [
  'Exploring',
  'Learning',
  'Building With',
  'Comfortable',
];

export const DEFAULT_SKILLS: SkillItem[] = [
  // Frontend
  { id: 'html', name: 'HTML5', category: 'Frontend', stage: 'Comfortable', note: 'Semantic tags, accessible forms, and clean page structure.' },
  { id: 'css', name: 'CSS3', category: 'Frontend', stage: 'Building With', note: 'Responsive layouts with Flexbox, Grid, and clean spacing.' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', stage: 'Building With', note: 'DOM events, array methods, fetch calls, and async basics.' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', stage: 'Learning', note: 'Adding types and interfaces to catch bugs early in React.' },
  { id: 'react', name: 'React', category: 'Frontend', stage: 'Building With', note: 'Reusable components, props, useState, and interactive UI.' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', stage: 'Building With', note: 'Fast responsive styling and consistent layout systems.' },

  // Backend & Programming
  { id: 'python', name: 'Python', category: 'Backend', stage: 'Building With', note: 'Core programming logic and backend scripting for academic web apps.' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend', stage: 'Learning', note: 'Running JavaScript on the server and managing packages.' },
  { id: 'expressjs', name: 'Express.js', category: 'Backend', stage: 'Learning', note: 'Building simple routes, validation, and JSON responses.' },
  { id: 'aspnet', name: 'ASP.NET', category: 'Backend', stage: 'Exploring', note: 'Exploring backend web concepts in the .NET ecosystem.' },
  { id: 'rest-apis', name: 'REST APIs', category: 'Backend', stage: 'Learning', note: 'Understanding GET/POST requests, status codes, and JSON.' },

  // Database
  { id: 'sql', name: 'SQL', category: 'Database', stage: 'Learning', note: 'Learning tables, primary keys, and basic SELECT/INSERT queries.' },
  { id: 'json-data', name: 'JSON & Local Storage', category: 'Database', stage: 'Building With', note: 'Saving structured state and server-side JSON records cleanly.' },

  // Tools
  { id: 'vscode', name: 'VS Code', category: 'Tools', stage: 'Comfortable', note: 'Daily code editor with extensions, terminal, and debugging.' },
  { id: 'git', name: 'Git', category: 'Tools', stage: 'Building With', note: 'Tracking changes, committing work, and managing branches.' },
  { id: 'github', name: 'GitHub', category: 'Tools', stage: 'Building With', note: 'Sharing code repositories and documenting beginner projects.' },
  { id: 'figma', name: 'Figma', category: 'Tools', stage: 'Learning', note: 'Planning simple page wireframes before writing code.' },

  // AI & Technology
  { id: 'gemini-api', name: 'Gemini API', category: 'AI & Technology', stage: 'Learning', note: 'Learning how to integrate helpful AI responses in web apps.' },
  { id: 'ai-apps', name: 'AI-powered applications', category: 'AI & Technology', stage: 'Exploring', note: 'Building simple, user-friendly interfaces around AI tools.' },
  { id: 'api-integration', name: 'API integration', category: 'AI & Technology', stage: 'Building With', note: 'Connecting React forms and views to backend API routes.' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'signbridge-ai',
    number: '01',
    title: 'SignBridge AI',
    subtitle: 'Beginner Accessibility & AI Prototype',
    description:
      'An AI-powered sign language translation concept focused on learning accessible UI design and connecting frontend screens to helpful AI text formatting.',
    longDescription:
      'SignBridge AI is a learning prototype exploring how clean web interfaces and AI APIs can support sign-language-to-text communication. Built to practice high-contrast accessibility layouts, clear typography, and structured user flows.',
    status: 'Learning Prototype',
    image: '/src/assets/images/project_signbridge_ai_1796435208052.jpg',
    visualType: 'image',
    stack: ['React', 'TypeScript', 'Node.js', 'Gemini API', 'Tailwind CSS'],
    features: [
      'Accessible, high-contrast reading interface',
      'Step-by-step gesture-to-text UI workflow practice',
      'Prompt formatting experiments for clearer sentence output',
      'Mobile and desktop responsive layout',
    ],
    honestNote:
      'Built as an active learning prototype. Public GitHub link and live demo will be shared once core features are ready.',
  },
  {
    id: 'smartprep-ssc-cgl',
    number: '02',
    title: 'SSC CGL Preparation Portal',
    subtitle: 'Academic Web Project · SmartPrep',
    description:
      'Built a web-based learning platform that gives students one organized place to prepare for the SSC CGL examination.',
    longDescription:
      'An academic web application created with HTML, CSS, and Python to help SSC CGL aspirants access subject-wise study materials, practice questions, mock tests, previous-year resources, and performance tracking in one structured portal.',
    status: 'Academic Project',
    image: '/src/assets/images/project_smartprep_portal_1796435208140.jpg',
    visualType: 'image',
    stack: ['HTML', 'CSS', 'Python'],
    features: [
      'Subject-wise study materials',
      'Practice questions and quizzes',
      'Mock tests and previous-year question resources',
      'Performance tracking',
      'Applied programming and web development concepts to a real-world educational application',
    ],
    honestNote:
      'Completed as an academic project using HTML, CSS, and Python.',
  },
  {
    id: 'social-media-content-manager',
    number: '03',
    title: 'Social Media Content Manager',
    subtitle: 'Creator Upload & Idea Planner',
    description:
      'A content planning workspace inspired by my LUFFYEDITZ26 workflow to organize video ideas, drafts, thumbnails, and upload schedules.',
    longDescription:
      'Designed around how a creator actually tracks edits from idea to upload. This project practices CRUD workflows, form validation, Express.js API endpoints, and structured schedule views.',
    status: 'In Development',
    image: '/src/assets/images/project_content_manager_1796435209239.jpg',
    visualType: 'image',
    stack: ['React', 'TypeScript', 'Express.js', 'REST APIs', 'Tailwind CSS'],
    features: [
      'Simple content pipeline: Idea, Editing, Ready, Published',
      'Checklist for video titles, thumbnails, and upload links',
      'Clean status filters to keep weekly uploads organized',
      'Express.js REST endpoints with JSON data persistence',
    ],
    honestNote:
      'Core planner UI and API routes are in progress. Source code will be published when complete.',
  },
  {
    id: 'nk-creator-portfolio',
    number: '04',
    title: 'NK Creator Portfolio',
    subtitle: 'Personal CV, Developer & Studio Website',
    description:
      'My live portfolio and beginner CV combining full-stack web development practice with my LUFFYEDITZ26 video editing showcase.',
    longDescription:
      'Built with React, TypeScript, Vite, Tailwind CSS, Motion, GSAP, and an Express.js backend. Includes editable beginner skill stages, a printable CV view, project modals, and a working validated contact form.',
    status: 'Live Project',
    visualType: 'portfolio-graphic',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express.js', 'Motion', 'GSAP'],
    features: [
      'Editorial crimson-and-cream layout with clean typography',
      'Editable beginner-friendly CV, skills, and learning roadmap',
      'Dedicated LUFFYEDITZ26 creative reel gallery with preview modal',
      'Working Express.js contact API with server-side validation',
    ],
    honestNote:
      'Live and continuously updated as I complete new projects and learn new concepts.',
    githubUrl: PERSONAL_INFO.githubUrl,
    isCurrentSite: true,
  },
];

export const CREATIVE_WORKS: CreativeWorkItem[] = [
  {
    id: 'crimson-eclipse-amv',
    title: 'Crimson Horizon — High-Impact Anime Edit',
    category: 'Anime Edits',
    format: 'AMV / Short-Form Cut',
    duration: '0:48',
    summary:
      'Beat-synced anime montage built around sharp velocity ramps, monochrome noir grading, and decisive red color isolation.',
    craftNotes: [
      'Frame-accurate impact shakes locked to bass transients',
      'Custom speed-graph time remapping between action cuts',
      'Selective crimson color grading over deep shadow contrast',
    ],
    toolsUsed: ['Video Editing', 'Velocity Ramping', 'Color Isolation', 'Sound Design'],
    image: '/src/assets/images/creative_anime_edit_1796435210471.jpg',
    youtubeUrl: PERSONAL_INFO.youtubeUrl,
    featured: true,
  },
  {
    id: 'kinetic-monolith-titles',
    title: 'Kinetic Monolith — Motion Title Sequence',
    category: 'Motion Graphics',
    format: 'Title & Intro Study',
    duration: '0:32',
    summary:
      'Atmospheric dark motion graphics sequence exploring sharp typography entrances, light-sweep masks, and rhythmic camera drift.',
    craftNotes: [
      'Custom bezier easing curves for crisp editorial typography reveals',
      'Layered depth-of-field light streaks and subtle film grain',
      'Minimal red focal lines guiding viewer eye movement',
    ],
    toolsUsed: ['Motion Graphics', 'Keyframe Curves', 'Compositing', 'Typography'],
    image: '/src/assets/images/creative_motion_graphics_1796435210263.jpg',
    youtubeUrl: PERSONAL_INFO.youtubeUrl,
  },
  {
    id: 'rhythm-and-pacing-reel',
    title: 'Cut to the Frame — Narrative Pacing Study',
    category: 'Video Editing',
    format: 'Editing Showcase',
    duration: '1:15',
    summary:
      'Story-first editing experiment focused on J-cuts, L-cuts, atmospheric risers, and visual momentum without cluttered effects.',
    craftNotes: [
      'Layered foley and atmospheric risers bridging scene transitions',
      'Intentional stillness before high-tempo cut sequences',
      'Clean widescreen framing with restrained letterbox proportions',
    ],
    toolsUsed: ['Timeline Editing', 'Audio Mixing', 'Pacing', 'Storytelling'],
    visualVariant: 'timeline',
    youtubeUrl: PERSONAL_INFO.youtubeUrl,
  },
  {
    id: 'experimental-visual-loop',
    title: 'Signal & Shadow — Visual Experiment 04',
    category: 'Creative Experiments',
    format: 'Audio-Visual Study',
    duration: '0:24',
    summary:
      'Short-form visual experiment blending stark geometric framing, shutter-drag textures, and syncopated sound cues.',
    craftNotes: [
      'Blending procedural grid overlays with organic analog film grain',
      'Testing low-key lighting ratios inspired by modern title design',
      'Exploring visual languages that carry over into web interaction design',
    ],
    toolsUsed: ['Visual Direction', 'Texture Compositing', 'Color Grading'],
    visualVariant: 'experiment',
    youtubeUrl: PERSONAL_INFO.youtubeUrl,
  },
];

export const DEFAULT_JOURNEY: JourneyStage[] = [
  {
    id: 'stage-01',
    number: '01',
    title: 'Learn',
    summary: 'Building strong programming fundamentals.',
    details:
      'Started with core web basics — semantic HTML, CSS Flexbox & Grid, JavaScript fundamentals, Git commits, and clear code formatting.',
    status: 'Completed',
    focusAreas: ['HTML & CSS', 'JavaScript Basics', 'Git & GitHub', 'Problem Solving'],
  },
  {
    id: 'stage-02',
    number: '02',
    title: 'Build',
    summary: 'Creating practical web applications.',
    details:
      'Building beginner-friendly React and TypeScript projects with Tailwind CSS, reusable components, form validation, and responsive layouts.',
    status: 'In Progress',
    focusAreas: ['React & TypeScript', 'Tailwind CSS', 'Responsive UI', 'Practice Projects'],
  },
  {
    id: 'stage-03',
    number: '03',
    title: 'Explore',
    summary: 'Learning backend systems, databases, and AI integration.',
    details:
      'Practicing Node.js, Express.js REST APIs, SQL table basics, JSON data persistence, ASP.NET concepts, and Gemini API integration.',
    status: 'In Progress',
    focusAreas: ['Node.js & Express', 'SQL & JSON Data', 'REST APIs', 'Gemini API'],
  },
  {
    id: 'stage-04',
    number: '04',
    title: 'Grow',
    summary: 'Developing into a professional full-stack developer.',
    details:
      'Preparing for internships and entry-level developer roles by shipping clean projects, writing better documentation, and collaborating with teams.',
    status: 'Next Focus',
    focusAreas: ['Internships & Entry Roles', 'Clean Code', 'Team Collaboration'],
  },
];
