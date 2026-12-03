import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Footer } from "@/components/landing/footer";
import { ComponentsShell } from "@/components/showcase/components-shell";
import { TrazoIcon } from "@/components/showcase/trazo-component-icon";
import { SectionRail, type RailItem } from "@/components/section-rail";
import { RegistryInstallCommand } from "@/components/showcase/registry-install-command";
import { StreamCopyPageMenu } from "@/components/showcase/stream-copy-page-menu";
import { StreamDocs } from "@/components/showcase/stream-docs";
import { StreamManualInstall } from "@/components/showcase/stream-manual-install";
import { StreamPlayground } from "@/components/showcase/stream-playground";
import { streamDocs } from "@/config/stream-docs";
import {
  findStreamComponent,
  getEnabledStreamComponents,
  getStreamSourceUrl,
} from "@/config/stream-components";
import { SITE } from "@/config/site";
import { highlightCode } from "@/lib/highlight";
import { formatStreamPageMarkdown } from "@/lib/stream-page-markdown";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getEnabledStreamComponents().map((component) => ({ id: component.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const component = findStreamComponent(id);
  if (!component) {
    return { title: "Component Not Found" };
  }
  return {
    title: component.title,
    description: component.description,
    alternates: { canonical: `/stream/${component.id}` },
    openGraph: {
      title: `${component.title} · Chandler King`,
      description: component.description,
      url: `/stream/${component.id}`,
    },
    twitter: {
      title: `${component.title} · Chandler King`,
      description: component.description,
    },
  };
}

export default async function StreamComponentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const component = findStreamComponent(id);
  if (!component) {
    notFound();
  }

  const docs = streamDocs[component.id];
  const source = await readFile(
    path.join(/* turbopackIgnore: true */ process.cwd(), component.sourcePath),
    "utf8",
  );
  const [codeHtml, usageHtml, browserSourceHtml] = await Promise.all([
    highlightCode(source, "tsx"),
    highlightCode(docs.usage, "tsx"),
    highlightCode(docs.browserSource, "tsx"),
  ]);
  const markdown = formatStreamPageMarkdown(component, docs);
  const markdownUrl = `${SITE.url}/stream/${component.id}/markdown`;
  const railItems: RailItem[] = getEnabledStreamComponents().map((item) => {
    return {
      id: item.id,
      label: item.title,
      href: `/stream/${item.id}`,
      card: {
        title: item.title,
        description: item.summary,
        icon: <TrazoIcon name={item.icon} size={16} className="size-4" />,
      },
    };
  });

  return (
    <>
      <ComponentsShell>
        <section className="border-t border-dashed pt-14 pb-12">
          <div className="px-6 pt-4">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href="/stream" className="hover:text-foreground">
                    Components
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="inline-flex items-center gap-1.5 text-foreground">
                  <TrazoIcon name={component.icon} size={16} className="size-4 shrink-0" />
                  {component.title}
                </li>
              </ol>
            </nav>
          </div>

          <div className="section-heading mt-4 flex flex-wrap items-center justify-between gap-3 border-t-0">
            <h1 className="inline-flex items-center gap-2">
              {component.title}
              {component.new ? (
                <span className="-rotate-6 rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] leading-3 font-medium tracking-normal text-primary-foreground">
                  New
                </span>
              ) : null}
            </h1>
            <StreamCopyPageMenu
              markdown={markdown}
              markdownUrl={markdownUrl}
              githubUrl={getStreamSourceUrl(component.sourcePath)}
              componentTitle={component.title}
            />
          </div>

          <div className="mt-3 px-6">
            <p className="text-base leading-relaxed text-muted-foreground">
              {component.description}
            </p>
          </div>

          <StreamPlayground
            componentId={component.id}
            title={component.title}
            source={source}
            codeHtml={codeHtml}
          />

          <section className="px-6 py-6">
            <h2 className="text-base font-medium tracking-tight">Installation</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {component.title} is published as a shadcn registry item. The CLI
              drops the file into your project, installs its dependencies, and
              adds any primitives it relies on.
            </p>
            <RegistryInstallCommand className="mt-4" ids={[component.id]} />
          </section>

          <StreamDocs
            docs={docs}
            usageHtml={usageHtml}
            browserSourceHtml={browserSourceHtml}
          />
          <StreamManualInstall title={component.title} docs={docs} />
        </section>
      </ComponentsShell>
      <SectionRail activeId={component.id} items={railItems} />
      <Footer />
    </>
  );
}
