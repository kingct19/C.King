import { getEnabledComponents } from "@/config/components";
import { getAddCommands } from "@/config/registry";
import { SITE } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const blocks = getEnabledComponents().map((component) => {
    return [
      `# ${component.title}`,
      "",
      component.description,
      "",
      `Page: ${SITE.url}/components/${component.id}`,
      `Install: ${getAddCommands(component.id).npm}`,
      "",
    ].join("\n");
  });

  return new Response([`# ${SITE.name}`, "", SITE.tagline, "", ...blocks].join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
