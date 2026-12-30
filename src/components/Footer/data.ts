export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export const pageLinks: FooterLinkItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
];

/* ---------- styles ---------- */
