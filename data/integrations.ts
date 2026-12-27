export type Integration = {
  slug: string;
  name: string;
  description: string;
  logo: string;
};

// Card content, in the order shown on the page.
export const integrations: Integration[] = [
  {
    slug: "github",
    name: "GitHub",
    description:
      "Connect GitHub to automate PR workflows, review code in Linear, sync issues and understand your codebase with Linear Agent",
    logo: "/logos/Main Page Logos/Github.png",
  },
  {
    slug: "origin",
    name: "Origin",
    description: "Sync Linear issue status with your Origin pull requests",
    logo: "/logos/Main Page Logos/Origin.png",
  },
  {
    slug: "slack",
    name: "Slack",
    description: "Create issues from Slack messages and sync threads",
    logo: "/logos/Main Page Logos/Slack.png",
  },
  {
    slug: "gitlab",
    name: "GitLab",
    description: "Automate your Merge Request workflow",
    logo: "/logos/Main Page Logos/Gitlab.png",
  },
  {
    slug: "figma",
    name: "Figma",
    description: "Connect Figma and Linear across design and development",
    logo: "/logos/Main Page Logos/Figma.png",
  },
  {
    slug: "intercom",
    name: "Intercom",
    description:
      "Keep a tight feedback loop with customers and streamline bug reports",
    logo: "/logos/Main Page Logos/Intercom.png",
  },
];

// The only place card links are built. Local detail pages (Stage 2);
// slugs without content show a 404.
export function getIntegrationHref(slug: string) {
  return `/integrations/${slug}`;
}
