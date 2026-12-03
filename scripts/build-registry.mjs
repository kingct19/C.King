import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const registry = JSON.parse(
  readFileSync(path.join(root, "registry.json"), "utf8"),
);
const publicDir = path.join(root, "public", "r");
const streamSource = readFileSync(
  path.join(root, "src/config/stream-components.ts"),
  "utf8",
);
const streamItems = [
  ...streamSource.matchAll(
    /id: "([^"]+)"[\s\S]*?title: "([^"]+)"[\s\S]*?summary:\s*"([^"]+)"[\s\S]*?sourcePath: "([^"]+)"/g,
  ),
].map((match) => {
  const [, name, title, description, sourcePath] = match;
  const files = [
    { path: sourcePath, type: "registry:component" },
    {
      path: "src/components/stream/overlay-root.tsx",
      type: "registry:component",
    },
    { path: "src/lib/utils.ts", type: "registry:lib" },
  ];
  if (name === "twitch-banner" || name === "offline-banner") {
    files.splice(1, 0, {
      path: "src/components/stream/banner-scene.tsx",
      type: "registry:component",
    });
  }
  if (name === "twitch-panels") {
    files.push({
      path: "src/components/stream/twitch-panels.module.css",
      type: "registry:component",
    });
  }
  const dependencies = ["clsx", "tailwind-merge"];
  if (name === "follow-alert" || name === "stinger") {
    dependencies.push("motion");
  }
  return {
    name,
    type: "registry:component",
    title,
    description,
    author: "Chandler King <https://chandlerking.dev>",
    categories: ["stream"],
    dependencies,
    registryDependencies: [],
    files,
  };
});

for (const item of streamItems) {
  if (!registry.items.some((existing) => existing.name === item.name)) {
    registry.items.push(item);
  }
}

mkdirSync(publicDir, { recursive: true });

writeFileSync(
  path.join(publicDir, "registry.json"),
  JSON.stringify(registry, null, 2),
);

for (const item of registry.items) {
  const withContent = {
    ...item,
    files: item.files.map((file) => ({
      path: file.path,
      type: file.type,
      content: readFileSync(path.join(root, file.path), "utf8"),
    })),
  };

  writeFileSync(
    path.join(publicDir, `${item.name}.json`),
    JSON.stringify(withContent, null, 2),
  );
}

console.log(`Built ${registry.items.length} registry items in public/r`);
