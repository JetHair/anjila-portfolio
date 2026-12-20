export interface NavGroup {
  title: string;
  href: string;
  links: { label: string; href: string }[];
}

export const architect = {
  fullName: 'Anjila Khadka',
  shortName: 'anjila khadka',
  heroTitle: 'Architecture - Space',
  heroSubtitle: 'Architecture for shaping a space to reflect.',
  homeFallbackSubtitle: 'Explore my architectural projects — where form meets function.',
  metaTitle: 'Anjila Khadka',
  metaDescription:
    'Anjila Khadka — Architecture for shaping a space to reflect. Explore architectural projects and artworks.',
  websiteUrl: 'https://www.anjilakhadka.com.np',
};

export const topBarLinks = [
  { label: 'HOME', href: '/' },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'ARTWORKS', href: '/artworks' },
  { label: 'ABOUT', href: '/about' },
];

export const menuGroups: NavGroup[] = [
  {
    title: 'HOME',
    href: '/',
    links: [{ label: 'architecture - space', href: '/' }],
  },
  {
    title: 'PROJECTS',
    href: '/projects',
    links: [
      { label: 'all projects', href: '/projects' },
      { label: '2026 works', href: '/projects#year-2026' },
      { label: '2025 works', href: '/projects#year-2025' },
      { label: '2023 works', href: '/projects#year-2023' },
    ],
  },
  {
    title: 'ARTWORKS',
    href: '/artworks',
    links: [
      { label: 'all artworks', href: '/artworks' },
      { label: 'May 5', href: '/artworks/may-5' },
      { label: 'Guras', href: '/artworks/guras' },
    ],
  },
  {
    title: 'ABOUT',
    href: '/about',
    links: [{ label: 'About Anjila Khadka', href: '/about' }],
  },
];
