import { ShieldCheck } from "@/components/shared/site-icons";

import { getEnabledComponents } from "@/config/components";
import { registryConfig } from "@/config/registry";

export function RegistryStatus({ count }: { count?: number }) {
  const total = count ?? getEnabledComponents().length;

  return (
    <section
      aria-label="Registry status"
      className="flex justify-center border-t border-dashed px-6 pt-4 pb-2"
    >
      <a
        href={registryConfig.indexUrl}
        className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3 text-xs font-medium tracking-tight text-background ring-1 ring-foreground/10 ring-inset"
      >
        <ShieldCheck className="size-3.5" aria-hidden />
        {`${total} components in ${registryConfig.namespace}`}
      </a>
    </section>
  );
}
