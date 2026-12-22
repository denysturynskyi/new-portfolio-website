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
  image: string;
  categories: WorkCategory[];
  /** Case page link. Leave empty while the card is a placeholder. */
  href?: string;
};

// The cases from the previous site (main), in the same order. Active Lens keeps its V5 image.
export const works: Work[] = [
  { id: 'active-lens', title: 'Active Lens AI', logo: '/assets/v5/case-logo-active-lens.svg', logoMono: '/assets/v5/mono/active-lens.svg', image: '/assets/v5/work-active-lens.webp', categories: ['web-apps'], href: '/work/active-lens' },
  { id: 'retireus', title: 'RetireUS', logo: '/assets/v5/case-logo-retireus.svg', logoMono: '/assets/v5/mono/retireus.svg', image: '/assets/v5/work-retireus.webp', categories: ['web-apps'], href: '/work/retireus' },
  { id: 'genfeed', title: 'genFEED', logo: '/assets/v5/case-logo-genfeed.png', logoMono: '/assets/v5/mono/genfeed.svg', image: '/assets/v5/work-genfeed.webp', categories: ['web-apps', 'mobile-apps'], href: '/work/genfeed' },
  { id: 'fairo', title: 'Fairo', logo: '/assets/v5/case-logo-raiffeisen.svg', logoMono: '/assets/v5/mono/fairo.svg', image: '/assets/v5/work-fairo.webp', categories: ['mobile-apps'], href: '/work/fairo' },
  { id: 'cryptobiz', title: 'CryptoBiz', logo: '/assets/v5/logo-cryptobiz.svg', logoMono: '/assets/v5/mono/cryptobiz.svg', image: '/assets/v5/work-cryptobiz.webp', categories: ['web-apps', 'mobile-apps'], href: '/work/cryptobiz' },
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
  /** Extra points shown after "More". Rows without their own use the Qream text for now. */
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
      years: '2026 - 2026',
      logo: '/assets/v5/exp-genfeed.png',
      summary:
        'Sole product designer at an early-stage platform for AI video creators, working directly with the founder. I lead the design process, from research and the web redesign to the design system, a partner integration, and the first mobile app.',
    },
    {
      id: 'afternow',
      title: 'Senior UI Designer at Afternow',
      years: '2026 - 2026',
      logo: '/assets/v5/exp-afternow.png',
      summary:
        'Joined Afternow for two months to take a client website from first concept to approved design. I shaped the concept, designed about 20 pages, built the design system, and made product visuals and an animation storyboard.',
    },
    {
      id: 'qream',
      title: 'Product Designer at Qream',
      years: '2020 - 2026',
      logo: '/assets/v5/exp-qream.png',
      summary:
        'Worked across fintech, banking, healthcare, B2B SaaS, AI, and crypto/Web3 products. I handled end-to-end design, from UX flows and complex dashboards to high-fidelity UI, design systems, and developer handoff.',
      details: [
        'Led product design for Raiffeisen Bank’s international mobile banking platform, improving complex financial workflows and contributing to 158,000 logins in Ukraine and 51,000 logins in Romania.',
        'Contributed to the redesign of Viber for Business, improving usability, consistency, user interaction, and conversion. The website averaged 53,436 monthly visits, 31,405 unique visitors, 56.9% organic traffic, and +7.64% referral traffic across a 3-month period.',
        'Owned UX/UI design for Retire.US over 4 years, building the SaaS platform, website, and design system from scratch. Improved onboarding and user flows, contributing to +22% MoM traffic growth and supporting engagement for a mobile-dominant audience (76%+ mobile traffic).',
        'Led redesign of GMKA (Med & Ed Tech platform), transforming it into a scalable knowledge hub for healthcare professionals. Restructured content architecture, contributing to +268% traffic growth (from 60K to 224K users), 300K+ annual clicks, and 14.3M impressions in Google Search.',
        'Owned product redesign for Active Lens, a desktop AI meeting assistant, simplifying navigation, restructuring core UX flows, creating a scalable design system, and integrating real-time AI features such as voice commands, participant insights, entity detection, and action suggestions.',
        'Designed data-heavy dashboards and visualization flows for the American Central Bank, improving data clarity and supporting faster, more informed decision-making for enterprise users.',
        'Worked across fintech, crypto, AI, and healthtech products, delivering UX/UI solutions for web and mobile platforms including DoxDom, Cryptobiz, CryptoToGo, Elleven and GoodMorningApp.',
        'Partnered with cross-functional teams to define product features, align user needs, business goals, and technical constraints, and support product launches across multiple regions. Collaborated with international stakeholders, presented design decisions, and contributed to product strategy, roadmap discussions, and scalable design solutions.',
      ],
    },
    {
      id: 'vintage',
      title: 'UX/UI Designer at Vintage',
      years: '2018 - 2020',
      logo: '/assets/v5/exp-vintage.png',
      summary:
        'Worked on corporate and e-commerce projects for large clients, including Subaru, Toyota and Lexus dealers. Focused on UX/UI, complex product structures, and responsive design.',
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
  /** Height in the 1440 design: 'tall' 480px, 'medium' 400px, 'short' 340px, 'xtall' 560px. */
  size: 'tall' | 'short' | 'medium' | 'xtall';
  href?: string;
};

export const fun = {
  title: 'Just hanging around',
  subtitle: 'When there’s nothing to do',
  columns: [
    [
      { id: 'fairo', label: 'Instagram - Fairo App', image: '/assets/v5/fun-fairo.webp', size: 'tall', href: portfolio.instagram },
      { id: 'neuro-core-1', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-1.webp', size: 'short', href: portfolio.dribbble },
      { id: 'zorg', label: 'Behance - ZORG Biogas', image: '/assets/v5/fun-zorg.webp', size: 'xtall', href: 'https://www.behance.net/gallery/153038985/ZORG-Website-design' },
      { id: 'parabole', label: 'Dribbble - Parabole', image: '/assets/v5/fun-parabole.webp', size: 'medium', href: 'https://dribbble.com/shots/27481338-Parabole-Website-Design-for-the-VR-headset-product' },
    ],
    [
      { id: 'neuro-core-2', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-1.webp', size: 'short', href: portfolio.dribbble },
      { id: 'neuro-core-3', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-2.webp', size: 'short', href: portfolio.dribbble },
      { id: 'cassiopeia', label: 'Dribbble - Cassiopeia', image: '/assets/v5/fun-cassiopeia.webp', size: 'tall', href: 'https://dribbble.com/shots/27485687-Cassiopeia-Website-Design-For-The-Premium-Private-Jet-Company' },
      { id: 'world-of-heat', label: 'Behance - World of Heat', image: '/assets/v5/fun-world-of-heat.webp', size: 'medium', href: 'https://www.behance.net/gallery/144046905/World-of-Heat-Svit-Tepla' },
    ],
    [
      { id: 'neuro-core-4', label: 'Dribbble - Neuro Core', image: '/assets/v5/fun-neuro-core-2.webp', size: 'short', href: portfolio.dribbble },
      { id: 'work-process', label: 'Picture - Work process', image: '/assets/v5/fun-work-process.webp', size: 'tall' },
      { id: 'lexus', label: 'Behance - Lexus', image: '/assets/v5/fun-lexus.webp', size: 'short', href: 'https://www.behance.net/gallery/154946149/Lexus' },
      { id: 'nova-node', label: 'Dribbble - NOVA Node', image: '/assets/v5/fun-nova-node.webp', size: 'xtall', href: 'https://dribbble.com/shots/27681045-NOVA-Node-Website-Design-For-The-Modular-Core' },
    ],
  ] satisfies FunTile[][],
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
    'How many years of experience does he have?',
    'What roles is he looking for?',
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
