/**
 * Site-wide facts. Store links stay null until the apps are live; the download page then shows
 * "coming soon" instead of a dead badge. [contact email] is a placeholder (docs/16-open-questions.md).
 */
export const site = {
  name: 'PlantCircle',
  url: 'https://plantcircle.app',
  title: 'PlantCircle: plant-based cook club, potlucks and cooking nights near you',
  description:
    'Join a plant-based cook club near you. Cook one theme a week, share what you made, and meet up at vegan potlucks and cooking nights. Free to join.',
  email: 'hello@plantcircle.app',
  appStore: null as string | null,
  googlePlay: null as string | null,
};

export const nav = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/hosting', label: 'Hosting' },
  { href: '/safety', label: 'Safety' },
  { href: '/faq', label: 'FAQ' },
];

export const footer = [
  {
    title: 'Product',
    links: [
      { href: '/how-it-works', label: 'How it works' },
      { href: '/hosting', label: 'Hosting' },
      { href: '/download', label: 'Get the app' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/safety', label: 'Safety' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
      { href: '/community-guidelines', label: 'Community guidelines' },
      { href: '/accessibility', label: 'Accessibility' },
      { href: '/imprint', label: 'Imprint' },
    ],
  },
];
