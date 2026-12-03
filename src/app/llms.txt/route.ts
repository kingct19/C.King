import { getEnabledComponents } from "@/config/components";
import { SITE } from "@/config/site";
import { getEnabledStreamComponents } from "@/config/stream-components";

export const dynamic = "force-static";

export function GET() {
  const components = getEnabledComponents();
  const stream = getEnabledStreamComponents();
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    "## Pages",
    `- [Home](${SITE.url}/)`,
    `- [Components](${SITE.url}/components)`,
    `- [Stream overlays](${SITE.url}/stream)`,
    `- [Work](${SITE.url}/projects)`,
    `- [Sponsor](${SITE.url}/sponsor)`,
    `- [Resume](${SITE.url}/resume)`,
    "",
    "## Components",
    ...components.map(
      (component) =>
        `- [${component.title}](${SITE.url}/components/${component.id}): ${component.summary ?? component.description}`,
    ),
    "",
    "## Stream overlays",
    ...stream.map(
      (component) =>
        `- [${component.title}](${SITE.url}/stream/${component.id}): ${component.summary}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
