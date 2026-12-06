"use client";

import { Logo } from "@/components/shared/logo";
import { experienceConfig, experienceSectionConfig } from "@/config/experience";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

type ExperienceLogo = "sozo" | "elevate" | "commerce";

function experienceLogo(id: string): ExperienceLogo | null {
  switch (id) {
    case "sozo-tech":
      return "sozo";
    case "elevate-solar":
    case "elevate-solar-engineer":
      return "elevate";
    case "tamuc-education":
      return "commerce";
    default:
      return null;
  }
}

function ExperienceMark({ logo }: { logo: ExperienceLogo }) {
  switch (logo) {
    case "sozo":
      return <Logo size={28} aria-hidden />;
    case "elevate":
      return (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
          <Image
            src="/images/logos/elevate.png"
            alt=""
            width={20}
            height={28}
            unoptimized
            className="h-full w-auto object-contain"
          />
        </span>
      );
    case "commerce":
      return (
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
          <Image
            src="/images/logos/commerce.svg"
            alt=""
            width={22}
            height={22}
            unoptimized
            className="size-5 object-contain"
          />
        </span>
      );
    default: {
      const unreachable: never = logo;
      return unreachable;
    }
  }
}

const enabledExperience = experienceConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

export function Experience() {
  if (!enabledExperience.length) {
    return null;
  }

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading mb-3">{experienceSectionConfig.title}</h2>
      <div className="px-6 space-y-4">
        {enabledExperience.map((item, idx) => {
          const logo = experienceLogo(item.id);
          return (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: idx * 0.05 }}
            className="border border-dashed bg-background/50 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                {logo ? <ExperienceMark logo={logo} /> : null}
                <h3 className="text-base font-semibold">{item.role}</h3>
              </div>
              <span className="shrink-0 pt-1 font-mono text-xs text-muted-foreground">
                {item.period}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {item.companyUrl ? (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary"
                >
                  {item.company}
                  <ArrowUpRight className="size-3" />
                </a>
              ) : (
                item.company
              )}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
            {item.highlights?.length ? (
              <ul className="mt-2 list-disc pl-4 text-sm text-muted-foreground space-y-1">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
            {item.skills?.length ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-dashed px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : null}
          </motion.article>
          );
        })}
      </div>
    </section>
  );
}
