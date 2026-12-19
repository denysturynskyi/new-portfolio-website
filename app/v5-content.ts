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
  logo: string;
  image: string;
  categories: WorkCategory[];
  /** Case page link. Leave empty while the card is a placeholder. */
  href?: string;
};

// Placeholders from the Figma design (Homepage V5). Real cases come later.
export const works: Work[] = [
  { id: 'viber-1', title: 'Viber For Business', logo: '/assets/v5/logo-viber.svg', image: '/assets/v5/work-viber.webp', categories: ['websites'] },
  { id: 'active-lens-1', title: 'Active Lens AI', logo: '/assets/v5/logo-active-lens.svg', image: '/assets/v5/work-active-lens.webp', categories: ['web-apps'] },
  { id: 'viber-2', title: 'Viber For Business', logo: '/assets/v5/logo-viber.svg', image: '/assets/v5/work-viber.webp', categories: ['websites'] },
  { id: 'active-lens-2', title: 'Active Lens AI', logo: '/assets/v5/logo-active-lens.svg', image: '/assets/v5/work-active-lens.webp', categories: ['web-apps'] },
  { id: 'viber-3', title: 'Viber For Business', logo: '/assets/v5/logo-viber.svg', image: '/assets/v5/work-viber.webp', categories: ['websites'] },
  { id: 'active-lens-3', title: 'Active Lens AI', logo: '/assets/v5/logo-active-lens.svg', image: '/assets/v5/work-active-lens.webp', categories: ['web-apps'] },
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
