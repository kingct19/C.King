export const registrySiteUrl = "https://chandlerking.dev";

export const siteUrl = registrySiteUrl;

export const repoBlobUrl = "https://github.com/kingct19/C.King/blob/main";

export const registryConfig = {
  namespace: "@chandlerking",
  name: "chandlerking",
  indexUrl: `${registrySiteUrl}/r/registry.json`,
  itemUrlPattern: `${registrySiteUrl}/r/{name}.json`,
} as const;

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

export const PACKAGE_MANAGERS: readonly PackageManager[] = [
  "npm",
  "pnpm",
  "yarn",
  "bun",
];

const RUNNERS: Record<PackageManager, string> = {
  npm: "npx shadcn@latest",
  pnpm: "pnpm dlx shadcn@latest",
  yarn: "yarn dlx shadcn@latest",
  bun: "bunx --bun shadcn@latest",
};

const INSTALLERS: Record<PackageManager, string> = {
  npm: "npm install",
  pnpm: "pnpm add",
  yarn: "yarn add",
  bun: "bun add",
};

export function getDependencyCommands(
  dependencies: readonly string[],
): Record<PackageManager, string> | null {
  if (dependencies.length === 0) return null;
  const packages = dependencies.join(" ");
  return {
    npm: `${INSTALLERS.npm} ${packages}`,
    pnpm: `${INSTALLERS.pnpm} ${packages}`,
    yarn: `${INSTALLERS.yarn} ${packages}`,
    bun: `${INSTALLERS.bun} ${packages}`,
  };
}

export function getPrimitiveCommands(
  registryDependencies: readonly string[],
): Record<PackageManager, string> | null {
  if (registryDependencies.length === 0) return null;
  const items = registryDependencies.join(" ");
  return {
    npm: `${RUNNERS.npm} add ${items}`,
    pnpm: `${RUNNERS.pnpm} add ${items}`,
    yarn: `${RUNNERS.yarn} add ${items}`,
    bun: `${RUNNERS.bun} add ${items}`,
  };
}

export function getItemUrl(id: string) {
  return `${registrySiteUrl}/r/${id}.json`;
}

/** The command `shadcn add` can run before the namespace is in the directory. */
export function getAddCommands(id: string): Record<PackageManager, string> {
  const target = getItemUrl(id);
  return {
    npm: `${RUNNERS.npm} add ${target}`,
    pnpm: `${RUNNERS.pnpm} add ${target}`,
    yarn: `${RUNNERS.yarn} add ${target}`,
    bun: `${RUNNERS.bun} add ${target}`,
  };
}
