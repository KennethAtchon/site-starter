/** Everything about the site that isn't page content. Change this file first. */
export interface SiteConfig {
  name: string;
  /** Final public address, no trailing slash. Used for canonical links, the sitemap and share images. */
  url: string;
  description: string;
  lang: string;
  author: string;
  nav: { label: string; href: string }[];
  social: { label: string; href: string }[];
  signup: {
    /**
     * Where the email form posts. Any provider that accepts a plain HTML form works.
     * Buttondown: https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME
     * While this is empty the form is hidden in the built site, so nobody signs up to nothing.
     */
    action: string;
    /** Extra hidden inputs the provider needs. */
    hidden: Record<string, string>;
    heading: string;
    note: string;
  };
  analytics: {
    /** Cloudflare Web Analytics token (free, no cookies). Empty = no analytics script. */
    cloudflareToken: string;
  };
  /** Colours for generated share images. Match them to src/styles/global.css. */
  share: { background: string; ink: string; accent: string };
}

export const site: SiteConfig = {
  name: "Site Starter",
  url: "https://example.com",
  description: "An open-source starter for landing pages, products, blogs and directories. Write a brief, and your coding agent builds the site.",
  lang: "en",
  author: "Your name",
  nav: [
    { label: "Products", href: "/products" },
    { label: "Directory", href: "/directory" },
    { label: "Blog", href: "/blog" },
  ],
  social: [{ label: "GitHub", href: "https://github.com/KennethAtchon/site-starter" }],
  signup: {
    action: "",
    hidden: { embed: "1" },
    heading: "Hear when something new is out",
    note: "One short email each time. Leave whenever you like.",
  },
  analytics: { cloudflareToken: "" },
  share: { background: "#ffffff", ink: "#18181b", accent: "#1557ff" },
};
