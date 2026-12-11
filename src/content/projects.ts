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
  // Screenshot in public/, shown at the top of the case study.
  image?: { src: string; alt: string; width: number; height: number };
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
    status: "live",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    roles: ["SRE", "Full-stack"],
    liveUrl: "https://status.kamiltrela.com",
    repoUrl: "https://github.com/kamiltrela/uptime-monitor",
    image: { src: "/projects/status.webp", alt: "Status page showing each service as operational with 90-day uptime bars", width: 1100, height: 800 },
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
    status: "live",
    stack: ["C#", "ASP.NET Core", "Angular", "SQLite", "EF Core", "Docker"],
    roles: ["Application support", "Backend", "Full-stack"],
    liveUrl: "https://helpdesk.kamiltrela.com",
    repoUrl: "https://github.com/kamiltrela/helpdesk",
    image: { src: "/projects/helpdesk.webp", alt: "Helpdesk ticket queue with priorities, SLA timers and assignees", width: 1200, height: 806 },
    caseStudy: {
      problem:
        "I spent three and a half years working tickets in Zendesk, Intercom and Jira. Support teams need to see what's urgent, who owns it, and whether it's about to breach its SLA. This is a focused ticketing tool built around those three questions.",
      approach: [
        "ASP.NET Core 10 minimal API with EF Core on SQLite and code-first migrations.",
        "Cookie auth with role policies: requesters see only their own tickets, agents work the queues and leave internal notes, admins manage roles.",
        "First-response and resolution targets per priority, with at-risk and breached queues. The clock pauses while a ticket waits on the customer.",
        "Every change goes through one service that writes an append-only audit entry in the same transaction.",
        "Angular 22 front end with signals and lazy routes, and a one-click demo login for each role.",
      ],
      architecture: `browser ──► Angular SPA ──► ASP.NET Core API ──► SQLite (volume)
                                        │
                                        └──► audit log`,
      lessons: [
        "Taking 'now' as a parameter made the SLA rules trivial to test, including pauses and priority changes.",
        "Returning 404 rather than 403 for other people's tickets stops ticket IDs being probed.",
        "SQLite in a Docker volume is plenty for one team on one server, and EF Core keeps Postgres an easy switch.",
      ],
      next: [
        "Business-hours SLA calendars and holidays.",
        "Email in and out, so customers can reply without logging in.",
        "Canned responses and a small knowledge base.",
      ],
    },
  },
  {
    slug: "logs",
    title: "Log explorer",
    tagline: "Collects logs from the other apps and makes them searchable, filterable and chartable.",
    status: "live",
    stack: ["TypeScript", "Node.js", "Fastify", "SQLite FTS5", "React", "Vite", "Docker"],
    roles: ["SRE", "Backend", "Application support"],
    liveUrl: "https://logs.kamiltrela.com",
    repoUrl: "https://github.com/kamiltrela/log-explorer",
    image: { src: "/projects/logs.webp", alt: "Log explorer with a volume histogram, service filters and colour-coded log lines", width: 1200, height: 844 },
    caseStudy: {
      problem:
        "When something breaks, the first question is what the logs say. This app ingests structured logs from every service on the server so they can be searched and charted in one place.",
      approach: [
        "A collector tails every container's Docker log file from a read-only mount, so no app needed changing.",
        "Parsers for Caddy access logs, .NET JSON logs and the worker's JSON; anything else is treated as text with a guessed level.",
        "Client IPs are masked and headers dropped before storage, because the explorer is public.",
        "SQLite with an FTS5 full-text index; 7-day retention and a row cap keep it inside 256 MB.",
        "A React UI with search, a clickable error-rate histogram and live tail over Server-Sent Events.",
      ],
      architecture: `containers ──► Docker json-file logs (read-only mount)
                    │  every 2s, from saved offset
                    ▼
            parse ─► redact ─► SQLite + FTS5
                                   │
browser ──► React UI ──► Fastify API (search · histogram · SSE tail)`,
      lessons: [
        "Saving the file offset in the same transaction as the lines makes restarts safe: nothing is lost or duplicated.",
        "Row ids aren't time order when several sources are read in turn, so paging uses a (timestamp, id) cursor.",
        "Reading Docker's log files read-only avoids mounting the Docker socket, which would grant root on the host.",
      ],
      next: [
        "Alert rules, such as more than 10 errors from one service in 5 minutes, feeding the status page.",
        "Saved searches and a shareable permalink per log line.",
        "Parse multi-line stack traces into a single event.",
      ],
    },
  },
  {
    slug: "infrastructure",
    title: "Self-hosted infrastructure",
    tagline: "How this whole site runs: Ansible, Docker, Caddy, CI/CD, and a public Grafana dashboard.",
    status: "live",
    stack: ["Ansible", "Docker Compose", "Caddy", "GitHub Actions", "Prometheus", "Grafana", "Ubuntu"],
    roles: ["DevOps", "SRE"],
    liveUrl: "https://grafana.kamiltrela.com",
    repoUrl: "https://github.com/kamiltrela/vps-infrastructure",
    caseStudy: {
      problem:
        "Every project on this site runs on a single 4 GB Ubuntu VPS that I set up and operate myself. The goal was a server that could be rebuilt from scratch with one command, and deploys that need no manual steps.",
      approach: [
        "Ansible provisions the server: SSH keys only, firewall, fail2ban, automatic security updates, swap and Docker.",
        "Caddy terminates TLS with automatic Let's Encrypt certificates and routes each subdomain to its container.",
        "Each app repo builds its image in GitHub Actions, pushes to GHCR, then deploys over SSH as a restricted user and runs a health check.",
        "Images are never built on the server, and every container has a memory limit to fit the 4 GB budget.",
        "Prometheus scrapes node-exporter (host), cAdvisor (containers) and Caddy (per-site requests, errors and latency). Grafana shows it on a public, read-only dashboard that is provisioned from files in the repo.",
        "CI lints the Ansible roles, validates the Caddy config, and starts the whole monitoring stack to check that every target reports and the dashboard queries return data.",
      ],
      architecture: `git push ─► GitHub Actions ─► image ─► GHCR
                     │
                     └─► ssh deploy@vps
                           docker compose pull && up -d

Internet ─► Caddy :443 (auto TLS)
              ├─► kamiltrela.com
              ├─► status.kamiltrela.com
              ├─► helpdesk.kamiltrela.com
              ├─► logs.kamiltrela.com
              └─► grafana.kamiltrela.com

node-exporter ─┐
cAdvisor ──────┼─► Prometheus ─► Grafana
Caddy metrics ─┘`,
      lessons: [
        "Cloudflare's proxy in front of Caddy caused a redirect loop, because Cloudflare spoke HTTP to the origin and Caddy redirected it to HTTPS. App subdomains are now DNS-only.",
        "Directories created by hand on the server need the deploy user as owner, or the next automated deploy fails.",
        "Caddy labels site traffic with the outermost route handler, not reverse_proxy. Running the stack in CI caught this before the dashboard went live with empty panels.",
      ],
      next: ["Alerting from Prometheus to email for disk, memory and failed health checks."],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
