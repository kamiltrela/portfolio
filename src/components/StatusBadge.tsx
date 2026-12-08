import type { ProjectStatus } from "@/content/projects";

const labels: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  planned: "Coming soon",
};

const styles: Record<ProjectStatus, string> = {
  live: "text-emerald-700 dark:text-emerald-400",
  "in-progress": "text-amber-700 dark:text-amber-400",
  planned: "text-muted",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`font-mono text-xs ${styles[status]}`}>
      {status === "live" ? "● " : "○ "}
      {labels[status]}
    </span>
  );
}
