export type ProjectStatus = "live" | "in-progress" | "planned";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  stack: string[];
  roles: string[]; // which target roles this project speaks to
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: {
    problem: string;
    approach: string[];
    architecture: string; // plain-text diagram, rendered in a <pre>
    lessons: string[];
    next: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "status",
    title: "Uptime monitor & status page",
    tagline: "Scheduled health checks, response-time history, incidents and alerts for every app on this server.",
    status: "in-progress",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    roles: ["SRE", "Full-stack"],
    liveUrl: "https://status.kamiltrela.com",
    repoUrl: "https://github.com/kamiltrela/uptime-monitor",
    caseStudy: {
      problem:
        "Small teams often learn their app is down from their users. I wanted a self-hosted monitor that checks every service on a schedule, keeps response-time history, and opens an incident automatically when something fails.",
      approach: [
        "A Node worker runs HTTP checks on a schedule and writes results to Postgres.",
        "Consecutive failures open an incident; recovery closes it and records the downtime.",
        "A public Next.js status page shows current state, 90-day uptime and incident history.",
        "Alerts go to a Slack or Discord webhook when an incident opens or closes.",
        "Monitors are defined as code in monitors.yml and synced to the database on startup.",
      ],
      architecture: `browser ──► Next.js status page ──► Postgres
                                      ▲
            scheduler/worker ─────────┘
                 │
                 └──► HTTP checks ──► kamiltrela.com, helpdesk, logs …`,
      lessons: [
        "Keeping the incident rules in a pure function made the trickiest logic the easiest to test.",
        "A partial unique index in Postgres enforces one open incident per monitor, so a race can't create duplicates.",
        "Rounding matters on a status page: 99.995% must never display as 100%.",
      ],
      next: [
        "Run checks from a second region so a server outage can't hide itself.",
        "Add TLS certificate expiry and keyword checks.",
        "Scheduled maintenance windows that pause alerts.",
      ],
    },
  },
  {
    slug: "helpdesk",
    title: "Helpdesk ticketing system",
    tagline: "Ticket queues, roles, SLA timers and a full audit log for a support team.",
    status: "planned",
    stack: ["C#", "ASP.NET Core", "Angular", "SQLite", "EF Core", "Docker"],
    roles: ["Application support", "Backend", "Full-stack"],
    liveUrl: "https://helpdesk.kamiltrela.com",
    caseStudy: {
      problem:
        "Support teams need to see what's urgent, who owns it, and whether it's about to breach its SLA. This is a focused ticketing tool built around those three questions.",
      approach: [
        "ASP.NET Core Web API with EF Core on SQLite, with migrations checked into the repo.",
        "Role-based access for requesters, agents and admins.",
        "SLA timers per priority, with breached and at-risk queues.",
        "Every change to a ticket is written to an append-only audit log.",
        "Angular front end with a one-click demo login for each role.",
      ],
      architecture: `browser ──► Angular SPA ──► ASP.NET Core API ──► SQLite (volume)
                                        │
                                        └──► audit log`,
      lessons: [],
      next: [],
    },
  },
  {
    slug: "logs",
    title: "Log explorer",
    tagline: "Collects logs from the other apps and makes them searchable, filterable and chartable.",
    status: "planned",
    stack: ["TypeScript", "Node.js", "React", "Docker"],
    roles: ["SRE", "Backend", "Application support"],
    liveUrl: "https://logs.kamiltrela.com",
    caseStudy: {
      problem:
        "When something breaks, the first question is what the logs say. This app ingests structured logs from every service on the server so they can be searched and charted in one place.",
      approach: [
        "An ingest endpoint accepts JSON log lines from each service.",
        "Logs are indexed by service, level and time for fast filtering.",
        "A React UI offers search, live tail and error-rate charts.",
        "Retention is capped so it stays inside the server's memory budget.",
      ],
      architecture: `apps ──► ingest API ──► storage
                          ▲
browser ──► React UI ─────┘`,
      lessons: [],
      next: [],
    },
  },
  {
    slug: "infrastructure",
    title: "Self-hosted infrastructure",
    tagline: "How this whole site runs: Ansible, Docker, Caddy, CI/CD, and a public Grafana dashboard.",
    status: "in-progress",
    stack: ["Ansible", "Docker Compose", "Caddy", "GitHub Actions", "Prometheus", "Grafana", "Ubuntu"],
    roles: ["DevOps", "SRE"],
    repoUrl: "https://github.com/kamiltrela/vps-infrastructure",
    caseStudy: {
      problem:
        "Every project on this site runs on a single 4 GB Ubuntu VPS that I set up and operate myself. The goal was a server that could be rebuilt from scratch with one command, and deploys that need no manual steps.",
      approach: [
        "Ansible provisions the server: SSH keys only, firewall, fail2ban, automatic security updates, swap and Docker.",
        "Caddy terminates TLS with automatic Let's Encrypt certificates and routes each subdomain to its container.",
        "Each app repo builds its image in GitHub Actions, pushes to GHCR, then deploys over SSH as a restricted user and runs a health check.",
        "Images are never built on the server, and every container has a memory limit to fit the 4 GB budget.",
        "Prometheus and Grafana expose a public, read-only view of the server and apps.",
      ],
      architecture: `git push ─► GitHub Actions ─► image ─► GHCR
                     │
                     └─► ssh deploy@vps
                           docker compose pull && up -d

Internet ─► Caddy :443 (auto TLS)
              ├─► kamiltrela.com
              ├─► status.kamiltrela.com
              ├─► helpdesk.kamiltrela.com
              └─► logs / grafana …`,
      lessons: [],
      next: [],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
