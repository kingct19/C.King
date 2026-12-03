"use client";

import { useEffect, useState } from "react";
import { VisitorCounterOdometer } from "@/components/landing/visitor-counter-odometer";
import { VisitorCounterSkeleton } from "@/components/skeletons/visitor-counter-skeleton";

/* Loaded after the page so the static build does not call Talvess once per page. */
export function VisitorCounter() {
  const [visitors, setVisitors] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/visitors", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: unknown) => {
        const count =
          typeof payload === "object" &&
          payload !== null &&
          "count" in payload &&
          typeof payload.count === "number"
            ? payload.count
            : null;
        setVisitors(count);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setVisitors(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setReady(true);
      });

    return () => controller.abort();
  }, []);

  if (!ready) return <VisitorCounterSkeleton />;
  if (visitors === null) return null;
  return <VisitorCounterOdometer visitors={visitors} />;
}
