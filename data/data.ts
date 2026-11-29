import bmitchellJoinery from '@/public/images/projects/bmitchell-joinery-home.jpg';
import familyShare from '@/public/images/projects/family-share.png';
import trumpTracker from '@/public/images/projects/trump-tracker-home.png';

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
    image: bmitchellJoinery,
  },

  {
    title: 'Trump Tracker',
    dates: '2026',
    description:
      "Trump Tracker ingests Donald Trump's public comments from YouTube captions, Factba.se transcripts and Truth Social. It uses an LLM to detect company mentions and confirm he was the speaker, then captures Polygon.io stock prices at fixed intervals afterward to measure whether his remarks move the market.",
    detailedDescription:
      "I built Trump Tracker to test whether Donald Trump's public comments have any measurable relationship with stock price movement. The system ingests his remarks from three sources: YouTube live captions, Factba.se transcripts and Truth Social, then uses OpenAI models to detect company mentions and decide whether Trump actually said the relevant line or whether it came from someone else in the transcript. Each mention is scored for confidence and promotion intensity before being resolved to a US stock ticker. This turned out to be more complex than simple name matching because casual brand names are often ambiguous. To handle that, I built a multi stage resolution pipeline combining override rules, brand disambiguation and LLM fallbacks, with Polygon.io used to map a resolved name to a concrete ticker. Once a mention passes the confidence checks, the backend captures Polygon.io price snapshots at fixed event relative intervals after the comment which are: +15 minutes, +30 minutes, +1 hour, +4 hours and +1 day. Each user or admin can configure their own Discord webhook and email alerts. The platform also includes a live Next.js dashboard built with Tailwind, a human review queue for borderline matches the system isn't fully confident in and a separate pipeline that tracks the stock portfolios of Trump and his cabinet officials using public OGE financial disclosures. The most challenging part was making mention detection reliable, especially with messy YouTube captions and cases where transcript text had to be attributed to the correct speaker. I also had to handle market hours, weekends and Polygon.io boundaries so that price snapshots aligned to when the comment was actually made rather than when the system happened to process it. The backend started out in Python with FastAPI and RQ workers, spread across five containers. I later rewrote all of it in Rust with Axum, sqlx and Tokio, so the API, job queues and scheduler now run from one binary. It's much quicker and uses far less memory, which means the backend, Postgres and Redis all fit on a $6 a month DigitalOcean droplet. I moved the database off Supabase onto the same server as part of the switch, and Supabase now only handles sign-in. This project made me much more comfortable with Rust, Redis, PostgreSQL, Next.js, TypeScript, Docker and using LLMs as one stage of a larger data pipeline rather than just as a chatbot.",
    keyFeatures: [
      'LLM powered company mention detection from YouTube captions, Factba.se transcripts and Truth Social',
      'Speaker attribution to reduce false positives from messy transcript data',
      'Confidence and promotion-intensity scoring for each detected mention',
      'Multi stage name to ticker resolution with override rules and brand disambiguation',
      'Event-relative stock price tracking at +15m, +30m, +1h, +4h and +1d intervals',
      'Per user Discord webhook and email alerting with deduplication',
      'Live dashboard streaming mentions, prices and queue status over a WebSocket',
      'Human review queue for borderline confidence mentions',
      'Cabinet portfolio tracking from public OGE financial disclosures',
      'Stripe-backed Supporter tier for instant alerts',
      'Rust backend (Axum, sqlx, Tokio) running as a single binary on a $6 a month VPS',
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
    image: trumpTracker,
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
    image: familyShare,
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
