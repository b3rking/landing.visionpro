export interface NavItem {
  label: string;
  href: string;
}

// Primary navigation. Home-page sections while the site is a single page;
// switch to route paths (e.g. /classes/) when the supporting pages exist.
export const primaryNav: NavItem[] = [
  { label: "Classes", href: "/#classes" },
  { label: "Schedule", href: "/#schedule" },
  { label: "Trainers", href: "/#trainers" },
  { label: "Membership", href: "/#membership" },
];

export const joinHref = "/#join";
