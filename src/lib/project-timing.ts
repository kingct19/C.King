import type { Project, ProjectStatus } from "@/config/types";

/** A shipped project keeps the "new" badge until this many days after createdAt. */
export const NEW_PROJECT_DAYS = 30;

function utcDay(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

export function projectDisplayStatus(
  project: Pick<Project, "createdAt" | "status">,
  today: Date = new Date(),
): ProjectStatus {
  if (project.status === "building") return "building";

  const todayIso = today.toISOString().slice(0, 10);
  const ageDays = (utcDay(todayIso) - utcDay(project.createdAt)) / 86_400_000;
  if (ageDays >= 0 && ageDays < NEW_PROJECT_DAYS) return "new";
  return "shipped";
}

export function compareProjectsByCreatedAt<
  T extends { createdAt: string; order: number },
>(a: T, b: T): number {
  if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? 1 : -1;
  return a.order - b.order;
}
