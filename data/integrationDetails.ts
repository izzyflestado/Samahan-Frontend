// Detail page content. Name, title (card description) and slug come from
// data/integrations.ts, so they are not repeated here.

// Inline text: plain string, a link, or inline code.
export type Inline = string | { text: string; href: string } | { code: string };

export type DetailImage = { src: string; alt: string; caption?: string };

export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; content: Inline[] }
  | { type: "list"; items: Inline[][] }
  | { type: "quote"; content: Inline[] }
  | { type: "video"; src: string; caption?: string };

export type SidebarLink = { label: string; href: string };

export type IntegrationDetail = {
  logo: string;
  images: DetailImage[];
  blocks: Block[];
  sidebar: {
    website: SidebarLink;
    category?: string[];
    docs?: SidebarLink;
    contact: SidebarLink;
  };
};

// Small helpers so the content below reads like the page text.
const h2 = (text: string): Block => ({ type: "heading", level: 2, text });
const h3 = (text: string): Block => ({ type: "heading", level: 3, text });
const p = (...content: Inline[]): Block => ({ type: "paragraph", content });
const list = (...items: Inline[][]): Block => ({ type: "list", items });
const quote = (...content: Inline[]): Block => ({ type: "quote", content });
const video = (src: string, caption?: string): Block => ({ type: "video", src, caption });
// TODO: real URLs for inline links. "#" until they are provided.
const link = (text: string): Inline => ({ text, href: "#" });
const code = (text: string): Inline => ({ code: text });

// Image files live at public/images/<slug>/1.png, 2.png, ...
// One caption per image; count defaults to the number of captions.
function images(slug: string, captions: string[], count = captions.length): DetailImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/images/${slug}/${i + 1}.png`,
    alt: captions[i] ?? `${slug} screenshot ${i + 1}`,
    caption: captions[i],
  }));
}

const emailLinear: SidebarLink = { label: "Email Linear", href: "#" }; // TODO: real address

export const integrationDetails: Record<string, IntegrationDetail> = {
  github: {
    logo: "/logos/Details Page Logos/Github.avif",
    images: images("github", [
      "Review pull requests from Linear with diffs and guided reviews",
      "Pull requests are bi-directionally linked to Linear issues",
      "Ask Linear to write code or answer questions about your codebase",
    ]),
    blocks: [
      h2("Overview"),
      p("Linear’s GitHub integration keeps your development workflow connected across both applications. You can link Linear issues to pull requests and commits, automate issue status based on PR activity, and review pull requests in Linear with Diffs."),
      p("The GitHub integration unlocks agentic coding features on Business and Enterprise plans. Code Intelligence lets you use Linear agent to answer questions about your codebase when investigating issues. Or, share this ability widely so your GTM team can answer user product questions confidently. You can also automatically delegate incoming issues to Linear to start coding sessions using Claude Code or Codex."),
      h2("Configure"),
      p("A Linear owner or admin with GitHub organization owner access can enable the GitHub integration in ", link("Settings"), "."),
      p("Once connected, members can link pull requests and commits and configure workflow automations. After configuring this integration, workspace admins can enable Diffs, as well as Code Intelligence and coding sessions on applicable plans."),
      p("Learn about ", link("advanced configuration options"), ", including auto-link and connecting a GitHub Enterprise Cloud account. Linear also supports integrating with ", link("GitHub Enterprise Server"), "."),
      h3("Status automations"),
      p("Link PRs and commits to Linear issues by using the issue ID in the branch name or PR title. To link multiple PRs, or link issues after creating the PR, use magic words like “fixes” along with the issue ID in the PR description or commit message. This creates a link to the PR in the Linear issue and a linkback to Linear from the PR."),
      p("Workflow automations set at the team level automate issue statuses to align with their PR/commit status. Turn on a couple of ", link("personal preferences settings"), " to enable personal GitHub automations that auto-assign issues and move them to In Progress."),
      h3("Reviews"),
      p("Review and merge pull requests in Linear with native diffs and guided reviews that organize changes semantically. Comments, checks, and review activity are synced bi-directionally with GitHub. Learn more about Linear Diffs in our ", link("documentation"), "."),
      h3("Coding sessions"),
      p("Once GitHub is connected, you can enable coding sessions to support automatic issue delegation. When delegating to Linear, the agent starts a secure coding session through Claude Code or Codex to draft a PR. This feature draws from your AI credits. Learn more in our ", link("documentation"), "."),
      h3("Code Intelligence"),
      p("Code Intelligence gives Linear controlled access to your connected GitHub repositories, so teams across your organization can ask Linear Agent questions about your codebase like:"),
      quote("What changed since our last desktop release that could cause this regression?"),
      quote("How does the authentication system work?"),
      p("Learn more about Code Intelligence in our ", link("documentation"), "."),
      h3("GitHub Issues Sync"),
      p("If you use GitHub Issues in open source repos you maintain, connect them to Linear so new GitHub issues are also created in Linear. Comments, status, labels and assignee sync bi-directionally."),
    ],
    sidebar: {
      website: { label: "github.com", href: "https://github.com" },
      category: ["Engineering", "Linear crafted", "Essentials"],
      docs: { label: "GitHub Docs", href: "#" },
      contact: emailLinear,
    },
  },
  origin: {
    logo: "/logos/Details Page Logos/Origin.avif",
    images: images("origin", [], 1),
    blocks: [
      h2("Overview"),
      p("Linear’s Origin integration keeps your issues and pull requests in sync. Link an Origin pull request to a Linear issue, and Linear updates the issue’s status as the PR moves from draft to review to merged, so nobody has to change statuses by hand."),
      p("Every linked PR appears on its issue in Linear, with a link back to the issue from the PR in Origin. Anyone looking at either side can see where the work stands."),
      h2("Configure"),
      p("A Linear workspace owner or admin can enable the Origin integration in ", link("Settings"), "."),
      p("Once it’s enabled, members can link pull requests to issues and teams can set up workflow automations."),
      h3("Linking pull requests"),
      p("Link a PR to a Linear issue by including the issue ID in the branch name or PR title. To link more than one PR, or to link an issue after the PR already exists, use a magic word like “fixes” followed by the issue ID in the PR description: ", code("Fixes LIN-123"), "."),
      p("Linking creates a reference to the PR on the Linear issue and a link back to Linear from the PR."),
      h3("Status automations"),
      p("Workflow automations are set per team and move issues through your workflow as their PRs progress. For example, an issue can move to In Progress when a PR is opened and to Done when it’s merged. Configure each team-specific automation by navigating into the team-level Settings > Workflows & automations."),
      p("Members can also turn on personal automations in their preferences, which auto-assign the issue to them and move it to In Progress when they open a linked PR."),
    ],
    sidebar: {
      website: { label: "cursor.com", href: "https://cursor.com" },
      category: ["Engineering", "Linear crafted", "Essentials"],
      docs: { label: "https://linear.app/docs/origin", href: "https://linear.app/docs/origin" },
      contact: emailLinear,
    },
  },
  slack: {
    logo: "/logos/Details Page Logos/Slack.avif",
    images: images("slack", [
      "Seamlessly convert Slack messages into actionable Linear issues",
      "Linear issues unfurl into rich embeds with useful quick actions",
      "Sync comment threads between Slack and Linear",
    ]),
    blocks: [
      h2("Overview"),
      p("The Slack integration makes it easy to create, update, and view Linear issues from Slack. Notifications and synced threads keep colleagues in the loop on projects and issues."),
      p("You must have a Linear account to use the Slack integration. Let any member of your Slack workspace send requests to Linear with ", link("Linear Asks"), "."),
      h2("How it works"),
      p("Create Linear issues from Slack or ask questions about your workspace by mentioning @Linear."),
      video("/videos/slack/1.mp4"),
      p("You can also create issues using the message overflow menu in Slack."),
      p("When you create issues from Slack, the comment thread in Slack will be bidirectionally synced with a thread in the issue. This is particularly useful for keeping users reporting issues informed even if they don’t have a Linear account. In addition to syncing comments, the synced thread in Slack will be updated when the issue is completed or cancelled."),
      p("Links from Linear sent in Slack will expand to show a preview with key properties such as description, status, and assignee for issue links and description, status, and target dates for project links. Expanded links include actions when available so that members can update issues directly from Slack."),
      p("The integration offers several types of notifications for Slack. Enable personal notifications so that Inbox notifications also go to Slack. Team and project notifications can be directed to dedicated Slack channels to keep everyone in the company updated regardless of whether they have Linear accounts."),
      h2("Configure"),
      p("Workspace admins (owners, on Enterprise) can configure this integration in ", link("Settings"), ". Completing this step enables creating issues from Slack, message actions, and expandable links for every member of the workspace."),
      h2("Connect Linear’s MCP server to Slackbot"),
      p("You can connect Linear’s MCP server to Slackbot so it can access your Linear data when you ask it questions in Slack."),
      h3("Setup"),
      p("A Slack admin adds Linear as a custom MCP server in Slackbot’s connector settings. See ", link("Slack’s documentation"), " for more information about connecting an MCP server to the Slackbot."),
      h3("Commonly used tools"),
      p("Slackbot can call these tools, and more, to read and update Linear on your behalf:"),
      list(
        [code("list_issues"), " and ", code("get_issue"), " — Find issues across your workspace, filtered by team, assignee, project, label, status, priority, or cycle."],
        [code("save_issue"), " — Create a new issue or update an existing one — set the title, team, assignee, project, labels, priority, status, and more."],
        [code("list_projects"), " and ", code("get_project"), " — Browse projects in your workspace or pull a single project’s details, including milestones and members."],
        [code("get_status_updates"), " — Read the latest status updates on a project or initiative to catch up on progress."],
        [code("list_users"), " — Look up people in your workspace to find an assignee, lead, or owner."],
      ),
      h2("Learn more"),
      p("More information about the Slack integration is available in our ", link("documentation"), "."),
      p("Slack is also available as an ", link("MCP server"), " for use with Linear Agent."),
    ],
    sidebar: {
      website: { label: "slack.com", href: "https://slack.com" },
      category: ["Collaboration", "Linear crafted", "Essentials"],
      docs: { label: "Slack Docs", href: "#" },
      contact: emailLinear,
    },
  },
  gitlab: {
    logo: "/logos/Details Page Logos/Gitlab.avif",
    images: images("gitlab", [
      "Merge Requests are bi-directionally linked to Linear issues",
      "A single shortcut to assign yourself an issue, mark it as In Progress, and copy the git branch name to your clipboard",
    ]),
    blocks: [
      h2("Overview"),
      p("Our GitLab integration keeps your work in sync in both applications. It links issues to Merge Requests so that issues update automatically from In Progress to Done as the MR moves from drafted to merged – there is no need to update the issue in Linear at all. Move even faster by using a keyboard shortcut that creates the issue’s git branch name, assigns the issue and moves the issue to In Progress in one step."),
      h2("How it works"),
      p("Configure the GitLab integration in a couple of minutes by authenticating and selecting which repos to connect to Linear. Once you do, anyone in the workspace can start linking MRs."),
      p("Link MRs to issues in a few ways. Use the issue ID in the branch name or MR title before creating the MR. To link multiple MRs, or link issues after creating the MR, use magic words along with the issue ID in the MR description. This will create a link to the MR in the Linear issue and a linkback to Linear from the MR."),
      p("Set workflow automations on a per team basis so that issues move through different issue statuses based on MR status. Turn on a couple of ", link("account preferences settings"), " to enable personal GitLab automations that auto-assign issues and move them to In Progress."),
      h2("Configure"),
      p("Go to ", link("settings"), " and follow the prompts to set up the integration (it takes a few steps and requires a webhook). Follow ", link("advanced instructions"), " to set up self-hosted installations. A Linear admin with sufficient GitLab permissions can enable this integration for the full workspace."),
    ],
    sidebar: {
      website: { label: "gitlab.com", href: "https://gitlab.com" },
      category: ["Engineering", "Linear crafted", "Essentials"],
      docs: { label: "GitLab Docs", href: "#" },
      contact: emailLinear,
    },
  },
  figma: {
    logo: "/logos/Details Page Logos/Figma.avif",
    images: images("figma", [
      "Streamline work across design and engineering with the Figma plugin for Linear",
      "Create and link issues to frames, sections, and pages",
      "Update status and assign issues from the canvas",
    ]),
    blocks: [
      h2("Figma with Linear Agent"),
      p("Share a Figma frame with Linear Agent to turn a design into implementation requirements, capture component details, or summarize a flow for a project brief."),
      p("You can also ask the agent to create or update designs in Figma using requirements from your issues. Link the resulting frames back to Linear for review and implementation."),
      h3("Configure"),
      p("Connect Figma’s remote MCP server to Linear Agent and authorize access to your Figma account. The connection supports reading and writing to files you have permission to access."),
      p("Share a frame link to work with an existing design, or a file link where the agent can create a proposal."),
      p(link("Learn about the Figma MCP server")),
      h2("Linear plugin for Figma"),
      p("Create and link Linear issues to frames, sections, and pages directly from Figma. Open the plugin to see issues linked to your designs, check their status, and assign them to teammates."),
      p("When an issue’s status changes in Linear, the change appears in the plugin."),
      h3("Configure"),
      p("In Figma, go to Resources → Plugins → Linear to install and run the plugin. It’s also available under Plugins in Dev Mode. Sign in with your Linear account to get started."),
      h2("Embed Figma previews"),
      p("Paste a Figma link into a Linear issue or document to display a preview with the file name and a snapshot of the design."),
      p("Click the image to preview the file in Linear, or click the file or canvas name to open it in Figma."),
      h3("Configure"),
      p("A Linear admin can connect the workspace’s Figma account in Linear’s ", link("integration settings"), ". Once connected, everyone in the workspace can embed previews by pasting Figma links."),
    ],
    sidebar: {
      website: { label: "figma.com", href: "https://figma.com" },
      category: ["Media & Design", "Linear crafted", "Essentials"],
      docs: { label: "Figma Docs", href: "#" },
      contact: emailLinear,
    },
  },
  intercom: {
    logo: "/logos/Details Page Logos/Intercom.avif",
    images: images("intercom", [
      "Create Linear issues directly from Intercom",
      "Intercom conversations are automatically linked to Linear issues",
    ]),
    blocks: [
      h2("Overview"),
      p("This integration enables a tight feedback loop between customer and product teams if you use Intercom for customer support. Use it to create Linear issues from customer conversations, link conversations to existing Linear issues, surface key information between tools, and make it easier to get back to customers when bugs are fixed or feedback has been implemented."),
      p("This integration is available on Linear’s Business and Enterprise plans."),
      h2("How it works"),
      p("Create issues in Linear directly from Intercom. Once installed, you’ll see an app in the Intercom sidebar from which you can create issues, link to existing issues, or see key issue details for linked issues. In Linear, you’ll be able to view the initial Intercom message for any linked conversations. Any intercom user can create Linear issues. If they don’t have a Linear account, the issue will show that it was created by Linear. This integration also comes with optional settings to post notes whenever a linked issue changes status and when a comment is added to the issue in Linear."),
      p("You can configure Intercom conversations to re-open when the linked issue is completed, canceled or a comment is made. This makes it easy to delight customers by getting back to them quickly on the status of their request or bug report. We’ll automatically move linked conversations over if Linear issues are merged, too."),
      p("Issues created from Intercom will go to your team’s Triage view if you’ve enabled it (we recommend you do) or the backlog. You can use filters to find and sort issues that have been linked to Intercom and make custom views. Check out our ", link("documentation"), " to learn about all of the functionality."),
      h2("Configure"),
      p("An admin can enable the integration in Linear from ", link("workspace settings"), ". A Linear app will show up in the Conversation details sidebar with options to create issues or link issues. Anyone in Intercom (even without a Linear account) can create issues from Intercom."),
    ],
    sidebar: {
      website: { label: "intercom.com", href: "https://intercom.com" },
      category: ["Customer Experience", "Linear crafted", "Essentials"],
      docs: { label: "Intercom Docs", href: "#" },
      contact: emailLinear,
    },
  },
};
