export type SOCiHighlight = {
  title: string;
  subtitle: string;
  body: string;
  tags: string[];
};

export const soci: SOCiHighlight[] = [
  {
    title: "Dropdown or tiles?",
    subtitle: "Testing an API call builder with the support team",
    body: "I built a tool that turned a support task into the API call needed to update the app. First I asked teammates to choose a call from a dropdown and tell me how easy it was. Then I put the choices on clickable tiles and asked again. The tiles got better feedback, so we kept them. About 13 teammates used that version.",
    tags: ["Usability testing", "Interaction design", "Adoption"],
  },
  {
    title: "Getting 20 teammates started",
    subtitle: "Tier 1 AI adoption",
    body: "I owned AI adoption for Tier 1 support and onboarded 20 teammates. I also co-led company-wide workshops with our CTO and VP of Security. We used examples from each team’s actual work so people could see what to try and what to check.",
    tags: ["Training", "Responsible AI", "Adoption"],
  },
  {
    title: "SOCi Sage",
    subtitle: "Daily troubleshooting in Slack",
    body: "I built an assistant that brought internal knowledge into Slack. Teammates used it daily to troubleshoot issues and close Zendesk tickets. The project later inspired a bot built by the engineering team.",
    tags: ["AI applications", "Support", "Knowledge management"],
  },
  {
    title: "Smart Account Health Scanner",
    subtitle: "A starting point for account reviews",
    body: "I built a tool that gathered account signals in one place. Customer Success managers used it to organize open tickets, draft follow-ups and lead conversations with customers.",
    tags: ["Customer success", "Account health", "Workflow design"],
  },
  {
    title: "From support tickets to product decisions",
    subtitle: "Working with Product and Engineering",
    body: "I used SQL, session replays and API logs to understand where the experience broke down. I turned recurring issues into product recommendations and wrote reproduction steps for engineering.",
    tags: ["SQL", "FullStory", "Product feedback"],
  },
];
