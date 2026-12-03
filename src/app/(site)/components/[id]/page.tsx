import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { MarkdownAsync } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";

import { HomeSectionRail } from "@/components/landing/home-section-rail";
import type { RailItem } from "@/components/section-rail";
import { CopyPageMenu } from "@/components/showcase/copy-page-menu";
import { InstallCommand } from "@/components/showcase/copy-block";
import { ManualInstall } from "@/components/showcase/manual-install";
import { TrazoIcon } from "@/components/showcase/trazo-component-icon";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { findComponent, getEnabledComponents } from "@/config/components";
import { getAddCommands, repoBlobUrl } from "@/config/registry";
import { SITE } from "@/config/site";
import { highlightCode } from "@/lib/markdown/highlight";
import { formatComponentPageMarkdown } from "@/lib/markdown/component-page-markdown";
import { markdownComponents } from "@/lib/markdown/markdown-components";
import { getRegistrySourceUrl } from "@/lib/registry/registry-source";

import { ComponentPlayground } from "./playground";

export async function generateStaticParams() {
  return getEnabledComponents().map((component) => ({ id: component.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const component = findComponent(id);
  if (!component) return { title: "Component not found" };
  const url = `${SITE.url}/components/${component.id}`;
  return {
    title: component.title,
    description: component.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${component.title} — ${SITE.name}`,
      description: component.description,
    },
    twitter: {
      card: "summary_large_image",
      title: component.title,
      description: component.description,
    },
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const component = findComponent(id);
  if (!component) notFound();

  const root = process.cwd();
  const [demoRaw, docsMd, registrySourceUrl] = await Promise.all([
    readFile(path.join(root, component.demoPath), "utf8"),
    readFile(path.join(root, component.docPath), "utf8"),
    getRegistrySourceUrl(component.id),
  ]);
  const codeHtml = await highlightCode(demoRaw, "tsx");

  const renderedDocs = await MarkdownAsync({
    remarkPlugins: [remarkGfm],
    components: markdownComponents,
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light", dark: "github-dark-dimmed" },
          keepBackground: false,
          defaultLang: { block: "tsx" },
        },
      ],
    ],
    children: docsMd,
  });

  const railItems: RailItem[] = getEnabledComponents().map((item) => {
    return {
      id: item.id,
      label: item.title,
      href: `/components/${item.id}`,
      card: {
        title: item.title,
        description: item.description,
        icon: <TrazoIcon name={item.icon} size={16} className="size-4" />,
      },
    };
  });

  return (
    <>
      <HomeSectionRail items={railItems} activeId={component.id} />
      <main
        id={`component-${component.id}`}
        className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip border-x border-b-2 bg-background pt-14 pb-12"
      >
        <div className="px-6 pt-4">
          <Breadcrumb>
            <BreadcrumbList className="text-xs">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/components">Components</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="inline-flex items-center gap-1.5">
                  <TrazoIcon name={component.icon} size={16} className="size-4" />
                  {component.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="section-heading flex flex-wrap items-center justify-between gap-2 border-t-0">
          <h1>{component.title}</h1>
          <CopyPageMenu
            componentId={component.id}
            componentTitle={component.title}
            githubUrl={
              registrySourceUrl ??
              `${repoBlobUrl}/${component.demoPath.split("/").map(encodeURIComponent).join("/")}`
            }
            markdown={formatComponentPageMarkdown(component, docsMd)}
          />
        </div>

        <div className="mt-3 px-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            {component.description}
          </p>
        </div>

        <ComponentPlayground
          componentId={component.id}
          ariaLabel={`${component.title} preview`}
          codeHtml={codeHtml}
          rawCode={demoRaw}
        />

        <section className="px-6 py-6">
          <h2 className="text-base font-medium tracking-tight">Installation</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {component.title} is published as a shadcn registry item. The CLI
            drops the file into your project and installs its dependencies.
          </p>
          <InstallCommand
            className="mt-4"
            componentId={component.id}
            location="component_detail_page"
            commands={getAddCommands(component.id)}
          />
        </section>

        <div className="prose prose-neutral dark:prose-invert max-w-none px-6 py-6 [&_a]:text-primary [&_code]:text-foreground [&_table]:w-full">
          {renderedDocs}
        </div>

        <ManualInstall
          componentId={component.id}
          componentTitle={component.title}
        />
      </main>
    </>
  );
}
