import type { NavLink, ContactLink } from "@/types";

/**
 * Site-wide navigation and contact links.
 * Single source of truth for header, footer, and contact page.
 */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const contactLinks: ContactLink[] = [
  { label: "Email", href: "mailto:your.email@example.com", icon: "email" },
  { label: "GitHub", href: "https://github.com/yourusername", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/yourprofile",
    icon: "linkedin",
  },
];

export const siteConfig = {
  name: "Your Name",
  role: "Data Scientist / AI Engineer",
  tagline: "Turning data into decisions and models into impact.",
};
