import type { Metadata } from "next";
import { CodeXml, Heart, Sparkles, Terminal } from "lucide-react";

import { Footer } from "@/components/landing/footer";
import { ComponentsShell } from "@/components/showcase/components-shell";
import { RegistryInstallCommand } from "@/components/showcase/registry-install-command";
import { RegistryStatus } from "@/components/showcase/registry-status";
import { StreamCatalog } from "@/components/showcase/stream-catalog";
import { SideNote } from "@/components/shared/side-note";
import { getEnabledStreamComponents } from "@/config/stream-components";
import { sectionNotes } from "@/config/section-notes";
import { SITE } from "@/config/site";

const benefits = [
  {
    icon: Heart,
    title: "Built for interaction",
    description: "Try the motion and details in the live demos.",
  },
  {
    icon: Terminal,
    title: "Install with shadcn",
    description: "Add a component from this registry with one command.",
  },
  {
    icon: CodeXml,
    title: "Source you can edit",
    description: "Edit the component files directly in your project.",
  },
  {
    icon: Sparkles,
    title: "Docs for your agent",
    description: "Copy the Markdown docs or a prompt for your agent.",
  },
] as const;

export const metadata: Metadata = {
  title: "Stream Components",
  description: `Overlays, banners, alerts, webcam frames, and transitions for Twitch and TikTok — copy a URL into OBS or TikTok Live Studio.`,
  alternates: {
    canonical: "/stream",
  },
  openGraph: {
    title: "Stream Components · Chandler King",
    description: `Overlays, banners, alerts, webcam frames, and transitions for Twitch and TikTok by ${SITE.name}.`,
    url: "/stream",
  },
  twitter: {
    title: "Stream Components · Chandler King",
    description: `Overlays, banners, alerts, webcam frames, and transitions for Twitch and TikTok by ${SITE.name}.`,
  },
};

export default function ComponentsPage() {
  const components = getEnabledStreamComponents();
  const note = sectionNotes.components;

  return (
    <>
      <ComponentsShell>
        <section className="border-t border-dashed pt-14">
          <div>
            <p className="px-6 py-2 text-xs">Components</p>
          </div>
          <h1 className="section-heading">
            drop in.
            <br className="sm:hidden" /> customize. ship.
          </h1>

          <ul className="grid gap-x-8 gap-y-5 border-b px-6 py-5 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <Icon className="mt-0.5 size-4 shrink-0" />
                <div className="min-w-0">
                  <h2 className="text-sm leading-5 font-medium tracking-tight">
                    {title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <section className="px-6 py-2">
            <RegistryInstallCommand
              className="mt-4"
              ids={components.map((component) => component.id)}
            />
          </section>

          <div aria-hidden="true" className="blueprint-bg h-5 border-t" />

          <section className="relative">
            {note ? <SideNote side={note.side}>{note.text}</SideNote> : null}
            <h2 className="sr-only">Available Components</h2>
            <StreamCatalog components={components} />
          </section>
          <RegistryStatus count={components.length} />
        </section>
      </ComponentsShell>
      <Footer />
    </>
  );
}
