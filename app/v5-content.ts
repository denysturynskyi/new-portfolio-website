// Homepage V5 content. To add a case, add one item to `works`.
import { portfolio } from './content';

export type WorkCategory = 'websites' | 'web-apps' | 'mobile-apps';

export const filters: Array<{ id: 'all' | WorkCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'websites', label: 'Websites' },
  { id: 'web-apps', label: 'Web apps' },
  { id: 'mobile-apps', label: 'Mobile apps' },
];

export type Work = {
  id: string;
  title: string;
  /** Colour logo, shown on hover. */
  logo: string;
  /** Grey logo shown by default (Figma 941:17615, variant New). */
  logoMono: string;
  /** Cover without its size ending: the files are `-1080.webp` and `-1800.webp`. */
  image: string;
  /** The cover is separate layers: `-bg.webp` (first frame of the video), `-bg.mp4` (plays on hover)
      and `-screen-1080/-1800.webp` (app screen on a transparent 2070x1500 canvas). */
  layered?: boolean;
  /** The background is a photo with the device in it. The case page uses its wide version, `-hero.webp` and `-hero.mp4`. */
  photo?: boolean;
  /** Sound waves drawn over the screen layer, moving on hover (Active Lens records a live call). */
  soundWaves?: boolean;
  /** A picture on the app screen that slowly zooms on hover, like a playing video (genFEED).
      `box` is x, y, width, height in the cover's 2070x1500 canvas. */
  playing?: { src: string; box: [number, number, number, number] };
  categories: WorkCategory[];
  /** Two industry tags opposite the title, shown on hover (Figma 975:1039). */
  tags: [string, string];
  /** Case page link. Without it the card says "Coming soon". */
  href?: string;
};

// Order and covers by Denys, 2026-12-28. The case logo bar (CASE_LINKS in v5-case.tsx) has the same order.
export const works: Work[] = [
  { id: 'active-lens', title: 'Active Lens AI', logo: '/assets/v5/case-logo-active-lens.svg', logoMono: '/assets/v5/mono/active-lens.svg', image: '/assets/v5/cover-active-lens', layered: true, soundWaves: true, categories: ['web-apps'], tags: ['AI', 'Productivity'], href: '/work/active-lens' },
  { id: 'fairo', title: 'Fairo', logo: '/assets/v5/case-logo-raiffeisen.svg', logoMono: '/assets/v5/mono/fairo.svg', image: '/assets/v5/cover-fairo', layered: true, photo: true, categories: ['mobile-apps'], tags: ['Fintech', 'Accounting'], href: '/work/fairo' },
  { id: 'retireus', title: 'RetireUS', logo: '/assets/v5/case-logo-retireus.svg', logoMono: '/assets/v5/mono/retireus.svg', image: '/assets/v5/cover-retireus', layered: true, photo: true, categories: ['web-apps'], tags: ['Fintech', 'Retirement'], href: '/work/retireus' },
  { id: 'genfeed', title: 'genFEED', logo: '/assets/v5/case-logo-genfeed.png', logoMono: '/assets/v5/mono/genfeed.svg', image: '/assets/v5/cover-genfeed', layered: true, playing: { src: '/assets/v5/cover-genfeed-featured.webp', box: [767.35, 405.26, 533.24, 298.53] }, categories: ['web-apps', 'mobile-apps'], tags: ['AI', 'Media'], href: '/work/genfeed' },
  { id: 'cryptobiz', title: 'CryptoBiz', logo: '/assets/v5/logo-cryptobiz.svg', logoMono: '/assets/v5/mono/cryptobiz.svg', image: '/assets/v5/cover-cryptobiz', layered: true, categories: ['web-apps', 'mobile-apps'], tags: ['Crypto', 'Media'], href: '/work/cryptobiz' },
  { id: 'viber', title: 'Viber', logo: '/assets/v5/case-logo-viber.svg', logoMono: '/assets/v5/mono/viber.svg', image: '/assets/v5/cover-viber', categories: ['websites'], tags: ['Messaging', 'B2B'] },
];

export const home = {
  name: portfolio.name,
  role: 'Designer',
  email: portfolio.email,
  phone: '+380 (68) 7633326',
  work: { title: 'Work of mine', subtitle: 'Some I’d like to share' },
  about: {
    title: 'Where I’m at',
    subtitle: 'Short note',
    text: [
      'I’m a Designer. I’ve spent the last 9 years designing digital products. Along the way, I’ve worked across fintech, Web3, SaaS, healthcare, and communication products.',
      'These days, I’m especially curious about AI-native products & agent experiences, how we design products that can think, talk, and act.',
    ],
  },
  social: [
    { label: 'Email', href: `mailto:${portfolio.email}` },
    { label: 'Linkedin', href: portfolio.linkedin },
    { label: 'Behance', href: portfolio.behance },
    { label: 'Dribbble', href: portfolio.dribbble },
    { label: 'Instagram', href: portfolio.instagram },
  ],
  footer: 'Denys Turynskyi. Designer',
};

// About page (Figma "About" 934:608). Text as in Figma.
export type Experience = {
  id: string;
  title: string;
  years: string;
  logo: string;
  summary: string;
  /** Extra points shown after "More" (from Denys's CV). Rows without them have no "More". */
  details?: string[];
};

export const about = {
  title: 'Mostly I design',
  subtitle: 'Career in few lines',
  // Positions inside the sprite public/assets/v5/about-logos.svg (534 × 16).
  logos: [
    { name: 'Raiffeisen Bank', x: 0, width: 64 },
    { name: 'Viber', x: 104, width: 80 },
    { name: 'Lexus', x: 224, width: 77 },
    { name: 'Subaru', x: 341, width: 82 },
    { name: 'RetireUS', x: 463, width: 71 },
  ],
  experience: [
    {
      id: 'genfeed',
      title: 'Product Designer at genFEED',
      years: '2026 - Present',
      logo: '/assets/v5/exp-genfeed.png',
      summary:
        'Sole product designer at an early-stage platform for AI video creators, working directly with the founder. I lead the design process, from research and the web redesign to the design system, a partner integration, and the first mobile app.',
      details: [
        'Own product UX/UI for an AI video creator platform, covering product discovery, UX/UI audit, user journeys, competitor research, hypotheses and experiments.',
        'Redesigned key creator journeys including onboarding, first upload, creator profiles and sharing, focusing on registration, engagement and retention.',
      ],
    },
    {
      id: 'afternow',
      title: 'Senior UI Designer at Afternow',
      years: '2026 - 2026',
      logo: '/assets/v5/exp-afternow.png',
      summary:
        'Joined Afternow for two months and took a client website from first concept to approved design.',
      details: [
        'Shaped the concept and designed UI for ~20 internal pages, so the site works as one clear story.',
        'Built the design system from scratch to keep the design consistent and easy for developers to pick up.',
        'Created product visuals and an animation storyboard to show the product in action.',
        'Worked closely with the PM, developer, brand designer and design lead, and reviewed the build against the design during development.',
        'Jumped in to support other active projects when the team needed an extra pair of hands.',
      ],
    },
    {
      id: 'qream',
      title: 'Product Designer at Qream',
      years: '2020 - 2026',
      logo: '/assets/v5/exp-qream.png',
      summary:
        'Worked across fintech, banking, healthcare, B2B SaaS, AI, and crypto/Web3 products. I handled end-to-end design, from UX flows and complex dashboards to high-fidelity UI, design systems, and developer handoff.',
      details: [
        'Led product design for Raiffeisen Bank’s international mobile banking platform across Ukraine and Romania, designing complex financial workflows within compliance and security constraints; contributed to 158,000 logins in Ukraine and 51,000 in Romania.',
        'Owned the redesign of Active Lens, a desktop AI meeting assistant; restructured core workflows, built a scalable design system and designed real-time AI features including voice commands, participant insights, entity detection and action suggestions.',
        'Owned UX/UI for Retire.US over 4 years, designing the B2B SaaS platform and design system from scratch in Figma, including reusable components and variables; contributed to +22% MoM traffic growth with a 76%+ mobile audience.',
        'Redesigned GMKA, a MedTech and EdTech platform for healthcare professionals; restructured information architecture at system level; +268% traffic growth from 60K to 224K users and 14.3M Google Search impressions.',
        'Contributed to the Viber for Business redesign, improving information architecture, usability, responsive experiences and conversion-focused product pages; 53,436 monthly visits and 56.9% organic traffic.',
        'Designed data-heavy dashboards for a US central-banking client, plus fintech and crypto products including DoxDom, CryptoBiz and CryptoToGo, translating complex financial data and workflows into clear interfaces.',
        'Designed multi-layered roles and permissions across SaaS products, covering user access, actions, states and edge cases; built scalable design systems and reusable component patterns across web and mobile products.',
        'Worked closely with product owners, stakeholders and engineers throughout discovery, design and delivery; applied WCAG AA with a practical understanding of HTML/CSS and component-based architecture.',
      ],
    },
    {
      id: 'vintage',
      title: 'UX/UI Designer at Vintage',
      years: '2018 - 2020',
      logo: '/assets/v5/exp-vintage.png',
      summary:
        'Worked on corporate and e-commerce projects for large clients, including Subaru, Toyota and Lexus dealers. Focused on UX/UI, complex product structures, and responsive design.',
      details: [
        'Designed corporate and e-commerce experiences for large Ukrainian clients (Subaru, Toyota and Lexus dealers, Svit Tepla, Zorg Biogas) with complex product structures and service catalogs. Worked directly with clients and presented concepts in executive meetings.',
      ],
    },
    {
      id: 'web-mosaica',
      title: 'UX/UI Designer at Web-Mosaica',
      years: '2017 - 2018',
      logo: '/assets/v5/exp-web-mosaica.png',
      summary:
        'Designed responsive SaaS platforms and corporate websites, focusing on usability, information architecture, and conversion.',
    },
  ] satisfies Experience[],
  // "My current tech stack" (Figma 934:740). Icons in public/assets/v5/stack.
  stack: {
    title: 'My current tech stack',
    subtitle: 'Permanently updating, of course',
    groups: [
      { label: 'Design', tools: [{ name: 'Figma', icon: 'figma' }, { name: 'Paper', icon: 'paper' }] },
      {
        label: 'AI tools',
        tools: [
          { name: 'Claude', icon: 'claude' },
          { name: 'ChatGPT/Codex', icon: 'chatgpt' },
          { name: 'Magnific', icon: 'magnific' },
        ],
      },
      {
        label: 'Version control & deployment',
        tools: [{ name: 'GitHub', icon: 'github' }, { name: 'Vercel', icon: 'vercel' }],
      },
    ],
  },
  note: {
    title: 'What else...',
    subtitle: 'Short note',
    text: [
      'I moved from Ukraine to Rijeka, and I still haven’t decided whether the sea view helps me focus or is the main reason my tasks take longer than planned.',
      'I have been designing for nine years, and I still zoom in to 400% just to make sure that one pixel is really where I left it.',
    ],
  },
};

// Fun page (Figma "Fun" 934:1456). Each column is a list of tiles, top to bottom.
export type FunTile = {
  id: string;
  label: string;
  image: string;
  /** 'vertical' (3:4) is only for personal photos, 'horizontal' (4:3) only for Dribbble shots. */
  size: 'vertical' | 'horizontal';
  href?: string;
};

export const fun = {
  title: 'Just hanging around',
  subtitle: 'When there’s nothing to do',
  /* By project, in the order of Denys's Dribbble profile (newest first), with personal photos in
     between. The list runs down the columns, so a project stays together. */
  tiles: [
    { id: 'portrait', label: 'Picture - Portrait', image: '/assets/v5/fun-photo-portrait.webp', size: 'vertical' },
    { id: 'nova-node-2', label: 'Dribbble - NOVA Node', image: '/assets/v5/fun-nova-node-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27681062-NOVA-Node-Website-Design-For-The-Modular-Core' },
    { id: 'nova-node-3', label: 'Dribbble - NOVA Node', image: '/assets/v5/fun-nova-node-3.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27681050-NOVA-Node-Website-Design-For-The-Modular-Core' },
    { id: 'nova-node', label: 'Dribbble - NOVA Node', image: '/assets/v5/fun-nova-node.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27681045-NOVA-Node-Website-Design-For-The-Modular-Core' },
    { id: 'office', label: 'Picture - Office', image: '/assets/v5/fun-photo-office.webp', size: 'vertical' },
    { id: 'opticargo-2', label: 'Dribbble - OptiCargo', image: '/assets/v5/fun-opticargo-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27676268-OptiCargo-Website-Design-For-The-Logistic-Company' },
    { id: 'opticargo', label: 'Dribbble - OptiCargo', image: '/assets/v5/fun-opticargo.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27676260-OptiCargo-Website-Design-For-The-Logistic-Company' },
    { id: 'neuro-core-4', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-4.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27615546-NeuroCore-Website-Design-For-The-AI-Sports-Company' },
    { id: 'neuro-core-2', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27615543-NeuroCore-Website-Design-For-The-AI-Sports-Company' },
    { id: 'neuro-core-1', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-1.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27615540-NeuroCore-Website-Design-For-The-AI-Sports-Company' },
    { id: 'neuro-core-3', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-3.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27615537-NeuroCore-Website-Design-For-The-AI-Sports-Company' },
    { id: 'everglow', label: 'Dribbble - Everglow', image: '/assets/v5/fun-everglow.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27611909-Everglow-Website-Design-For-The-Video-Production-Studio' },
    { id: 'everglow-2', label: 'Dribbble - Everglow', image: '/assets/v5/fun-everglow-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27611902-Everglow-Website-Design-For-The-Video-Production-Studio' },
    { id: 'street', label: 'Picture - Street', image: '/assets/v5/fun-photo-street.webp', size: 'vertical' },
    { id: 'cassiopeia-4', label: 'Dribbble - Cassiopeia', image: '/assets/v5/fun-cassiopeia-4.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27485689-Cassiopeia-Website-Design-For-The-Premium-Private-Jet-Company' },
    { id: 'cassiopeia-3', label: 'Dribbble - Cassiopeia', image: '/assets/v5/fun-cassiopeia-3.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27485688-Cassiopeia-Website-Design-For-The-Premium-Private-Jet-Company' },
    { id: 'cassiopeia', label: 'Dribbble - Cassiopeia', image: '/assets/v5/fun-cassiopeia.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27485687-Cassiopeia-Website-Design-For-The-Premium-Private-Jet-Company' },
    { id: 'cassiopeia-2', label: 'Dribbble - Cassiopeia', image: '/assets/v5/fun-cassiopeia-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27485683-Cassiopeia-Website-Design-For-The-Premium-Private-Jet-Company' },
    { id: 'parabole', label: 'Dribbble - Parabole', image: '/assets/v5/fun-parabole.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27481338-Parabole-Website-Design-for-the-VR-headset-product' },
    { id: 'parabole-3', label: 'Dribbble - Parabole', image: '/assets/v5/fun-parabole-3.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27481337-Parabole-Website-Design-for-the-VR-headset-product' },
    { id: 'parabole-4', label: 'Dribbble - Parabole', image: '/assets/v5/fun-parabole-4.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27481336-Parabole-Website-Design-for-the-VR-headset-product' },
    { id: 'parabole-2', label: 'Dribbble - Parabole', image: '/assets/v5/fun-parabole-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27481333-Parabole-Website-Design-for-the-VR-headset-product' },
    { id: 'coinsetters-3', label: 'Dribbble - Coinsetters', image: '/assets/v5/fun-coinsetters-3.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27478082-Coinsetters-Website-Design-for-the-Web3-Consulting-Agency' },
    { id: 'coinsetters-2', label: 'Dribbble - Coinsetters', image: '/assets/v5/fun-coinsetters-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27478070-Coinsetters-Website-Design-for-the-Web3-Consulting-Agency' },
    { id: 'coinsetters', label: 'Dribbble - Coinsetters', image: '/assets/v5/fun-coinsetters.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27478061-Coinsetters-Website-Design-for-the-Web3-Consulting-Agency' },
    { id: 'saynomo-3', label: 'Dribbble - Saynomo', image: '/assets/v5/fun-saynomo-3.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27475731-Saynomo-Website-Design' },
    { id: 'saynomo-2', label: 'Dribbble - Saynomo', image: '/assets/v5/fun-saynomo-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27475714-Saynomo-Website-Design' },
    { id: 'saynomo', label: 'Dribbble - Saynomo', image: '/assets/v5/fun-saynomo.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27475666-Saynomo-Website-Design' },
    { id: 'work-process', label: 'Picture - Work process', image: '/assets/v5/fun-work-process.webp', size: 'vertical' },
    { id: 'vitalheart-2', label: 'Dribbble - VitalHeart', image: '/assets/v5/fun-vitalheart-2.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27471666-VitalHeart-Design-concept-for-the-MedTech-company' },
    { id: 'vitalheart', label: 'Dribbble - VitalHeart', image: '/assets/v5/fun-vitalheart.webp', size: 'horizontal', href: 'https://dribbble.com/shots/27471653-VitalHeart-Design-concept-for-the-MedTech-company' },
  ] satisfies FunTile[] as FunTile[],
  /* The tiles that start the second and later columns. Always the first of a project or a photo. */
  columnStarts: {
    three: ['everglow', 'coinsetters-3'],
    four: ['neuro-core-4', 'cassiopeia-4', 'coinsetters-3'],
  },
  note: {
    title: 'It is fun as well',
    subtitle: 'Short note',
    text: [
      'Not everything here has a client or a deadline. These are the things I make on weekends, mostly to see what happens.',
      'Some ideas stay small, some get out of hand. All of them teach me something I later take to real work.',
    ],
  },
};

/* Page titles (the hero h1 and its subtitle) by path, typed on the page-transition curtain.
   Keep them equal to each page's hero. Add a case here when it gets a V5 page. */
/* Chat page (Figma 952:19842). The answers come from app/api/chat/knowledge.ts. */
export const chat = {
  title: 'Ask me about Denys’s work',
  subtitle: 'Your limit 5 questions, yeah, let’s start with that',
  limit: 5,
  tips: [
    'What has Denys worked on in AI?',
    'What roles is he looking for?',
    'How many years of experience does he have?',
    'What did he do at Fairo?',
  ],
};

export const pageTitles: Record<string, { title: string; sub?: string }> = {
  '/': { title: home.name, sub: home.role },
  '/about': { title: about.title, sub: about.subtitle },
  '/fun': { title: fun.title, sub: fun.subtitle },
  '/work/active-lens': { title: 'Active Lens AI', sub: 'AI call assistant' },
  '/work/fairo': { title: 'Fairo', sub: 'Finance app for freelancers' },
  '/work/genfeed': { title: 'genFEED', sub: 'Platform for AI video creators' },
  '/work/retireus': { title: 'RetireUS', sub: 'Retirement planning platform' },
  '/work/cryptobiz': { title: 'CryptoBiz', sub: 'Crypto news app' },
  '/chat': { title: chat.title, sub: chat.subtitle },
};
