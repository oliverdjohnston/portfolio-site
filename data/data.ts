import bmitchellJoinery from '@/public/images/projects/bmitchell-joinery-home.jpg';
import familyShare from '@/public/images/projects/family-share.png';
import trumpTrackerCompany from '@/public/images/projects/trump-tracker-company.png';
import trumpTrackerDashboard from '@/public/images/projects/trump-tracker-dashboard.png';
import trumpTrackerHome from '@/public/images/projects/trump-tracker-home.png';
import trumpTrackerPortfolios from '@/public/images/projects/trump-tracker-portfolios.png';

import { Icons } from '@/components/icons';

export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

export const personalData = {
  name: 'Oliver Dean Johnston',
  avatarUrl: '/images/me.jpg',
  initials: 'ODJ',
  location: 'Leeds, United Kingdom',
  description: 'Full Stack Web Developer at Flaunt Digital',
  seoDescription:
    'Oliver Dean Johnston is a full stack web developer at Flaunt Digital in Leeds, building fast, accessible apps with Next.js, React, TypeScript and Laravel.',
  summary: (): string => {
    const currentYear = new Date().getFullYear();
    const startYear = 2023;
    const yearsOfExperience = currentYear - startYear;
    const birthYear = 2004;
    const age = currentYear - birthYear;

    return `I'm a ${age} year old **full stack developer** at Flaunt Digital, focused on building performant, accessible web applications. I have **${yearsOfExperience} years** of experience. Outside work, I enjoy tech and gaming.`;
  },
} as const;

export const navbarData = [
  { type: 'nav' as const, href: '/', icon: Icons.home, label: 'Home' },
  { type: 'contact' as const, href: 'https://github.com/oliverdjohnston', icon: Icons.github, label: 'GitHub' },
  {
    type: 'contact' as const,
    href: 'https://www.linkedin.com/in/oliver-dean-johnston-50096b243/',
    icon: Icons.linkedin,
    label: 'LinkedIn',
  },
  { type: 'contact' as const, href: 'mailto:oliverdeanjohnston@gmail.com', icon: Icons.email, label: 'Email' },
] as const;

export const experiencesData = [
  {
    company: 'Flaunt Digital',
    title: 'Apprentice Web Developer',
    logoUrl: '/images/flaunt-digital.jpg',
    start: 'Oct 2023',
    end: 'Oct 2024',
    description: [
      'Worked on internal and client projects using HTML, CSS/SCSS, JavaScript, React, Gatsby, Laravel, Inertia, Tailwind CSS and MySQL.',
      'Built and maintained internal tools with Laravel, Blade and Tailwind CSS.',
      'Collaborated within an Agile team using Git, pull requests, ActiveCollab tasks and daily stand-ups.',
    ],
  },
  {
    company: 'Flaunt Digital',
    title: 'Junior Web Developer',
    logoUrl: '/images/flaunt-digital.jpg',
    start: 'Oct 2024',
    end: 'Oct 2026',
    description: [
      'Redesigned internal tools using Laravel, Blade and Tailwind CSS, improving responsiveness and user experience.',
      'Developed Google Apps Script automations integrating with services such as ActiveCollab and the Google Ads API to improve internal efficiency.',
      'Delivered CMS driven frontend projects using Gatsby, Contentful and GraphQL.',
      'Managed deployments and local development environments using Laravel Forge and Laravel Valet, with Netlify and Vercel for client projects.',
      'Migrated internal tools from AWS to Laravel Forge.',
      'Worked with a variety of members within the company such as designers, senior developers, project managers and members of the SEO team.',
    ],
  },
  {
    company: 'Flaunt Digital',
    title: 'Web Developer',
    logoUrl: '/images/flaunt-digital.jpg',
    start: 'Oct 2026',
    end: 'Present',
    description: [
      'Leading the rebuild of the Flaunt Digital website with Astro and EmDash CMS.',
      'Lead developer on a client website, responsible for technical decisions, deployments and hosting on Vercel.',
      'Work directly with the client over Slack and fortnightly Google Meet calls.',
      'Built Prism, an internal SEO and GEO audit tool using Laravel, Inertia, React and TypeScript. It crawls websites, pulls in Ahrefs and Lighthouse data and uses AI to produce scored reports with page level fixes and competitor comparisons.',
      'Use AI coding tools every day, working with agent skills and MCP servers and keep up with new ones as they come out.',
      'Review pull requests for the development team.',
    ],
  },
] as const;

export const badgeConfig = {
  github: {
    name: 'GitHub',
    icon: Icons.github,
  },
  php: {
    name: 'PHP',
    icon: Icons.php,
  },
  laravel: {
    name: 'Laravel',
    icon: Icons.laravel,
  },
  javascript: {
    name: 'JavaScript',
    icon: Icons.javascript,
  },
  tailwind: {
    name: 'Tailwind',
    icon: Icons.tailwind,
  },
  mysql: {
    name: 'MySQL',
    icon: Icons.mysql,
  },
  react: {
    name: 'React',
    icon: Icons.react,
  },
  inertia: {
    name: 'Inertia',
    icon: Icons.inertia,
  },
  typescript: {
    name: 'TypeScript',
    icon: Icons.typescript,
  },
  external: {
    name: 'Website',
    icon: Icons.external,
  },
  nextjs: {
    name: 'Next.js',
    icon: Icons.nextjs,
  },
  python: {
    name: 'Python',
    icon: Icons.python,
  },
  docker: {
    name: 'Docker',
    icon: Icons.docker,
  },
  fastapi: {
    name: 'FastAPI',
    icon: Icons.fastapi,
  },
  postgresql: {
    name: 'PostgreSQL',
    icon: Icons.postgresql,
  },
  redis: {
    name: 'Redis',
    icon: Icons.redis,
  },
  shadcn: {
    name: 'shadcn',
    icon: Icons.shadcn,
  },
  openai: {
    name: 'OpenAI',
    icon: Icons.openai,
  },
  rq: {
    name: 'RQ',
    icon: Icons.rq,
  },
  claude: {
    name: 'Claude',
    icon: Icons.claude,
  },
  copilot: {
    name: 'Copilot',
    icon: Icons.copilot,
  },
  supabase: {
    name: 'Supabase',
    icon: Icons.supabase,
  },
  opencode: {
    name: 'OpenCode',
    icon: Icons.opencode,
  },
  astro: {
    name: 'Astro',
    icon: Icons.astro,
  },
  cloudflare: {
    name: 'Cloudflare',
    icon: Icons.cloudflare,
  },
  rust: {
    name: 'Rust',
    icon: Icons.rust,
  },
  stripe: {
    name: 'Stripe',
    icon: Icons.stripe,
  },
} as const;

export const projectsData = [
  {
    title: 'B Mitchell Joinery',
    dates: '2026',
    description:
      'A website for a joinery and home improvements business in Wakefield, built with Astro and EmDash CMS and hosted on Cloudflare.',
    detailedDescription:
      "I built this for a friend who's a joiner and needed a proper website to show their work and bring in quote requests. It's an Astro site on top of EmDash CMS, so services, projects and photos can all be changed from the admin panel without me touching the code. It runs on Cloudflare Workers with D1 as the database and R2 for images, and pages are cached at the edge, so it loads quickly and costs next to nothing to host. Most of the work since launch has been SEO: a page for each service and for the towns they cover, structured data and changes based on what people are actually searching for in Search Console.",
    keyFeatures: [
      'Services, projects, photo galleries and menus all editable in EmDash CMS',
      'Hosted on Cloudflare Workers with D1, R2 and edge caching',
      'Service and local area pages shaped by Search Console data',
      'Quote form that emails enquiries through Cloudflare',
      'Project pages with photo and video sliders',
    ],
    technologies: ['astro', 'typescript', 'tailwind', 'cloudflare'],
    links: [
      {
        type: 'external',
        href: 'https://bmitchelljoinery.co.uk/',
      },
    ],
    images: [{ src: bmitchellJoinery, label: 'Home' }],
  },

  {
    title: 'Trump Tracker',
    dates: '2026',
    description:
      'Logs the companies Donald Trump names in speeches and Truth Social posts, then shows what each share price did next.',
    detailedDescription:
      "I wanted to know whether a stock moves when Trump talks about it. Trump Tracker reads his Truth Social posts, YouTube captions and Factba.se transcripts, uses OpenAI models to pick out the companies he names, and follows each share price from then on. So far there's almost no link between what he says and the later price. The hard part was getting the mentions right. Captions are messy, other people are often talking, and a brand name doesn't always point to an obvious stock, so anything the system isn't sure about goes to a review queue. The backend started out in Python and I later rewrote it in Rust. It now shares a $6 a month server with Postgres and Redis.",
    keyFeatures: [
      'Checks it was Trump speaking before a mention counts',
      'A page for each company, with the days Trump named it marked on the price chart',
      'Trades by Trump and his officials, taken from public ethics filings',
      'Discord and email alerts for paying supporters',
      'New mentions appear live over a WebSocket',
    ],
    technologies: [
      'nextjs',
      'react',
      'typescript',
      'rust',
      'postgresql',
      'redis',
      'tailwind',
      'shadcn',
      'docker',
      'openai',
      'supabase',
      'stripe',
    ],
    links: [
      {
        type: 'external',
        href: 'https://trumptracker.cc/',
      },
    ],
    images: [
      { src: trumpTrackerHome, label: 'Home' },
      { src: trumpTrackerDashboard, label: 'Dashboard' },
      { src: trumpTrackerCompany, label: 'Company' },
      { src: trumpTrackerPortfolios, label: 'Portfolios' },
    ],
  },

  {
    title: 'Family Share Dashboard',
    dates: '2025',
    description:
      'A dashboard I built for my group of friends to track our Steam Family Sharing libraries and figure out who should buy the next game.',
    detailedDescription: `I built this for my friends as we share games through Steam Family Sharing. We kept having the same argument about whose turn it was to buy the next game, so I made a dashboard that syncs with Steam's API to pull everyone's libraries and tracks what we've spent.
    It compares game prices from both Steam and CDKeys, and there's a "next buyer" algorithm that looks at recent spending (70%) and how long it's been since someone last bought something (30%). You upload your Steam licenses HTML file to get the initial purchase dates, then a cron job runs daily to track new games going forward.
    The annoying bits were Steam's API rate limits, had to add sleep delays everywhere and matching game names between Steam and CDKeys was a pain. Ended up building a similarity matching thing to handle all the weird naming differences.`,
    keyFeatures: [
      'Steam library sync via Steam API',
      'Next buyer algorithm based on spending and purchase history',
      'Compare prices from Steam and CDKeys',
      'Monthly spending trends',
      'Library editor to manually adjust game data',
      'Family sharing support detection',
    ],
    technologies: ['php', 'laravel', 'react', 'inertia', 'typescript', 'tailwind', 'mysql', 'javascript'],
    links: [],
    images: [{ src: familyShare, label: 'Dashboard' }],
  },
] as const;

export const skillsData = [
  {
    category: 'Frontend',
    skills: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Inertia.js', icon: 'inertia' },
      { name: 'Gatsby.js', icon: 'gatsby' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'shadcn/ui', icon: 'shadcn' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'PHP', icon: 'php' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'REST APIs', icon: 'restapis' },
      { name: 'GraphQL', icon: 'graphql' },
      { name: 'SQL', icon: 'sql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    category: 'DevOps',
    skills: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Linux', icon: 'linux' },
      { name: 'CI/CD', icon: 'cicd' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'BitBucket Pipelines', icon: 'bitbucketpipelines' },
      { name: 'Laravel Forge', icon: 'laravelforge' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'GitHub', icon: 'github' },
      { name: 'BitBucket', icon: 'bitbucket' },
      { name: 'Sentry', icon: 'sentry' },
      { name: 'Laravel Valet', icon: 'laravelvalet' },
      { name: 'OpenAI', icon: 'openai' },
      { name: 'Claude', icon: 'claude' },
      { name: 'Copilot', icon: 'copilot' },
      { name: 'OpenCode', icon: 'opencode' },
    ],
  },
] as const;
