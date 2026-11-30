export interface NavigationItem {
  label: string;
  href: string | null;
}

/** Activate a destination once its route or page section exists. */
export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'After 10th', href: '#after-10th' },
  { label: 'After 12th', href: '#after-12th' },
  { label: 'Programs', href: '#programs' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: null },
];

export const activeNavigationItems = navigationItems.filter(
  (item): item is NavigationItem & { href: string } => item.href !== null,
);

export const pathwayAnswerIds = {
  streamChoice: 'faq-choosing-a-stream',
  courseEligibility: 'faq-course-eligibility',
} as const;
