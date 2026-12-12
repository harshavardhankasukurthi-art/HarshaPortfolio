export const PROFILE = {
  name: 'K. Harshavardhan',
  monogram: 'KH',
  title: 'Unity Game Developer',
  tagline:
    'Building responsive gameplay systems, interactive 3D worlds, and immersive VR/XR experiences in Unity & C#.',
  statusBadge: 'OPEN TO UNITY & GAME DEV OPPORTUNITIES',
  education: {
    degree: 'Computer Science Engineering',
    institution: 'QIS College of Engineering and Technology',
    period: 'Expected Graduation: 2027',
  },
  about: {
    paragraphs: [
      'I am K. Harshavardhan, a Unity Game Developer and Computer Science Engineering student at QIS College of Engineering and Technology.',
      'My focus lies in crafting smooth gameplay mechanics, clean C# architectures, and interactive 3D and VR applications that feel responsive and intuitive for players.',
      '[Placeholder: Add a short personal note about your favorite game genres, engine workflows, or design philosophy.]',
    ],
    quickStats: [
      { label: 'Primary Engine', value: 'Unity' },
      { label: 'Core Language', value: 'C#' },
      { label: 'Internship', value: '4 Months' },
      { label: 'Projects Featured', value: '04' },
    ],
  },
  resume: {
    fileUrl: '/resume/K_Harshavardhan_Resume.pdf',
    fileName: 'K_Harshavardhan_Resume.pdf',
    isPlaceholder: true,
    note: 'Placeholder link active — place K_Harshavardhan_Resume.pdf inside public/resume/ before deploying.',
  },
  contact: {
    email: 'harshavardhankasukurthi@gmail.com',
    location: 'Location Placeholder (e.g., Andhra Pradesh, India)',
    availability: 'Available for Internships & Entry-Level Unity Roles',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/harshavardhankasukurthi-art',
        url: 'https://github.com/harshavardhankasukurthi-art',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/harsha-vardhan-71a1b2347',
        url: 'https://www.linkedin.com/in/harsha-vardhan-71a1b2347',
        isPlaceholder: false,
      },
      {
        id: 'itch',
        label: 'itch.io / Builds',
        handle: 'your-username.itch.io',
        url: '',
        isPlaceholder: true,
      },
    ],
  },
};

export const SKILL_CATEGORIES = [
  {
    id: 'engine',
    title: 'Game Engine & XR',
    subtitle: 'Real-time 3D, VR interaction, and scene systems',
    items: [
      { name: 'Unity (2D / 3D)', level: 'Core Stack' },
      { name: 'VR / XR Interaction', level: 'Applied' },
      { name: 'Unity Physics & Colliders', level: 'Applied' },
      { name: 'Animator & State Machines', level: 'Applied' },
      { name: 'Unity UI (uGUI)', level: 'Applied' },
      { name: 'Scene & Prefab Architecture', level: 'Applied' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Architecture',
    subtitle: 'Gameplay scripting and structured CSE fundamentals',
    items: [
      { name: 'C# Scripting', level: 'Core Stack' },
      { name: 'Object-Oriented Programming', level: 'Core Stack' },
      { name: 'Game Loops & Input Systems', level: 'Applied' },
      { name: 'Collision & Trigger Events', level: 'Applied' },
      { name: 'Data Structures & Logic', level: 'CSE Foundation' },
      { name: 'Component-Based Design', level: 'Applied' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Production Workflow',
    subtitle: 'Debugging, version control, and cross-platform builds',
    items: [
      { name: 'Visual Studio / VS Code', level: 'Daily Driver' },
      { name: 'Git & GitHub', level: 'Workflow' },
      { name: 'Android / APK Builds', level: 'Applied' },
      { name: 'Profiling & Bug Fixing', level: 'Applied' },
      { name: 'Asset Integration', level: 'Applied' },
      { name: 'Team Collaboration', level: 'Internship' },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'sr-edu-intern',
    role: 'Unity Developer Intern',
    company: 'SR EDU Technologies',
    duration: '4 Months',
    type: 'Internship',
    summary:
      'Completed a 4-month Unity development internship focused on building interactive Unity modules and gameplay systems.',
    responsibilities: [
      'Developed and maintained interactive Unity scenes, prefabs, and C# gameplay scripts.',
      'Implemented user interaction flows, UI feedback, and simulation behaviors.',
      'Tested builds, resolved runtime bugs, and refined scene performance with the team.',
      '[Placeholder: Add specific project modules, tools, or key deliverables from your 4-month internship.]',
    ],
    tags: ['Unity', 'C#', 'Interactive Modules', 'Debugging', 'UI Systems'],
  },
];

export const PROJECT_CATEGORIES = ['All', '3D / Exploration', 'Serious Games', 'VR / XR', 'Arcade'];

export const PROJECTS = [
  {
    id: 'echoes-of-the-forgotten-city',
    title: 'Echoes of the Forgotten City',
    category: '3D / Exploration',
    engine: 'Unity · C#',
    status: 'Featured Project',
    shortDesc:
      'An atmospheric Unity 3D project centered on exploring a mysterious ruined city environment.',
    fullDesc:
      '[Placeholder: Expand with the storyline, player mechanics, lighting setup, and your specific engineering responsibilities in Echoes of the Forgotten City.]',
    highlights: [
      '3D environment navigation and atmospheric scene composition in Unity.',
      'Interactive world elements and gameplay state triggers scripted in C#.',
      '[Placeholder: Add build target, camera/controller mechanics, or key challenges solved.]',
    ],
    tags: ['Unity 3D', 'C#', 'Level Design', 'Exploration'],
    accent: 'violet',
    image: '',
    screenshotPlaceholder: 'Echoes of the Forgotten City — Screenshot Placeholder',
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'digital-etiquette-engsnap',
    title: 'Digital Etiquette – EngSnap',
    category: 'Serious Games',
    engine: 'Unity · C# · Android',
    status: 'Featured Project',
    shortDesc:
      'An interactive Unity application designed around digital etiquette scenarios and learner engagement.',
    fullDesc:
      '[Placeholder: Add details about the EngSnap learning modules, scenario branching, UI flow, and target platform features.]',
    highlights: [
      'Scenario-driven interactive UI and choice flow built in Unity.',
      'Structured C# logic to manage user progression and feedback states.',
      '[Placeholder: Add specifics about Android packaging, audio/visual cues, or user testing.]',
    ],
    tags: ['Unity', 'C#', 'Interactive UI', 'Educational'],
    accent: 'magenta',
    image: '',
    screenshotPlaceholder: 'Digital Etiquette – EngSnap — Screenshot Placeholder',
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'vr-body-parts-assembly',
    title: 'VR Body Parts Assembly Game',
    category: 'VR / XR',
    engine: 'Unity · C# · VR / XR',
    status: 'Verified Unity Project',
    shortDesc:
      'An immersive VR simulation where users grab, inspect, and assemble anatomical body parts in 3D space.',
    fullDesc:
      '[Placeholder: Describe the VR headset target, grab/socket snapping mechanics, and educational flow used in the assembly experience.]',
    highlights: [
      'Spatial object grabbing, placement, and snap-fit validation in VR.',
      'Interactive anatomical assembly flow combining 3D assets and C# trigger logic.',
      '[Placeholder: Add VR toolkit details (e.g., XR Interaction Toolkit) and feedback cues.]',
    ],
    tags: ['Unity VR', 'C#', 'XR Interaction', '3D Simulation'],
    accent: 'indigo',
    image: '',
    screenshotPlaceholder: 'VR Body Parts Assembly Game — Screenshot Placeholder',
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'coin-collection-game',
    title: 'Coin Collection Game',
    category: 'Arcade',
    engine: 'Unity · C#',
    status: 'Verified Unity Project',
    shortDesc:
      'A classic Unity gameplay project focused on player movement, collectible pickups, score tracking, and collision logic.',
    fullDesc:
      '[Placeholder: Add details on level layout, win/timer conditions, particle/audio feedback, and obstacle mechanics.]',
    highlights: [
      'Responsive player controller with trigger-based coin pickup detection.',
      'Real-time score counter and HUD updates managed via C# scripts.',
      '[Placeholder: Add level progression, obstacles, or power-up details.]',
    ],
    tags: ['Unity', 'C#', 'Gameplay Loop', 'Physics & Triggers'],
    accent: 'purple',
    image: '',
    screenshotPlaceholder: 'Coin Collection Game — Screenshot Placeholder',
    repoUrl: '',
    demoUrl: '',
  },
];
