export interface SiteConfig {
  title: string;
  description: string;
  author: string;
  avatar: string;
  bio: string;
  siteUrl: string;
  socials: {
    github: string;
    twitter?: string;
    bluesky?: string;
    linkedin?: string;
  };
  navLinks: Array<{ text: string; href: string }>;
  postsPerPage: number;
}

export const SITE_CONFIG: SiteConfig = {
  title: "Modern Dev Blog",
  description: "A modern, high-performance developer blog powered by Astro, Decap CMS, and Cloudflare Pages.",
  author: "kitsystemyou",
  avatar: "/assets/images/avatar.svg",
  bio: "Software Engineer passionate about Web Development, Edge Computing, and Cloud Architecture.",
  siteUrl: "https://modern-blog-cloudflare.pages.dev",
  socials: {
    github: "https://github.com/kitsystemyou",
    twitter: "https://twitter.com",
    bluesky: "https://bsky.app",
    linkedin: "https://linkedin.com",
  },
  navLinks: [
    { text: "Home", href: "/" },
    { text: "Blog", href: "/blog" },
    { text: "Tags", href: "/tags" },
    { text: "About", href: "/about" },
  ],
  postsPerPage: 6,
};
