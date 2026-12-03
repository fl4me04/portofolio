import type { Project } from "@/content/projects";

export const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  archived: "Archived",
  "in progress": "In progress",
};

/** Background class for the small status dot. */
export const statusDot: Record<Project["status"], string> = {
  live: "bg-primary",
  archived: "bg-ink-faint",
  "in progress": "bg-secondary ring-1 ring-paper-ink/40",
};
