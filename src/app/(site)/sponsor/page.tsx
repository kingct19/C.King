import type { Metadata } from "next";
import Link from "next/link";
import { Sticker } from "trazo-stickers";

import { Footer } from "@/components/landing/footer";
import { SponsorsSection } from "@/components/landing/sponsors";
import { requireTrazoSticker } from "@/config/trazo";
import { OVERVIEW, SITE } from "@/config/site";
import { orbitSeatProductId, sponsorPageConfig, sponsorTiers } from "@/config/sponsors";

const tier = sponsorTiers.find((item) => item.enabled !== false) ?? sponsorTiers[0];

export const metadata: Metadata = {
  title: "Sponsor",
  description: sponsorPageConfig.description,
  alternates: { canonical: "/sponsor" },
  openGraph: {
    title: `Sponsor · ${SITE.name}`,
    description: sponsorPageConfig.description,
    url: "/sponsor",
  },
};

export default function SponsorPage() {
  return (
    <>
      <main className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip bg-background pt-14 pb-12">
        <section className="border-t border-dashed pt-8">
          <div className="flex items-start justify-between gap-6 px-6">
            <div>
              <p className="py-2 text-xs">Sponsor</p>
              <h1 className="font-serif text-4xl leading-tight font-medium italic">
                {sponsorPageConfig.title}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {sponsorPageConfig.description}
              </p>
            </div>
            <Sticker def={requireTrazoSticker("heart-cat")} size={88} rotate={-8} />
          </div>
        </section>

        <section className="border-t border-dashed px-6 py-6">
          <h2 className="text-base font-medium">{sponsorPageConfig.whyHeading}</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {sponsorPageConfig.why.map((point) => (
              <li key={point.label}>
                <p className="text-sm font-medium">{point.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-dashed px-6 py-6">
          <h2 className="text-base font-medium">{sponsorPageConfig.tierHeading}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {`${tier.name}. $${tier.price}, ${tier.duration}.`}
          </p>
          <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
            {tier.perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          {orbitSeatProductId ? (
            <Link
              href="/api/sponsor-checkout"
              className="mt-5 inline-flex h-9 items-center rounded-md bg-foreground px-3 text-sm text-background"
            >
              {`Take a seat · $${tier.price}`}
            </Link>
          ) : (
            <p className="mt-5 text-sm text-muted-foreground">
              {sponsorPageConfig.ctaDescription}{" "}
              <a className="text-foreground underline decoration-dashed underline-offset-4" href={`mailto:${OVERVIEW.email}`}>
                {OVERVIEW.email}
              </a>
            </p>
          )}
        </section>
        <SponsorsSection />
      </main>
      <Footer />
    </>
  );
}
