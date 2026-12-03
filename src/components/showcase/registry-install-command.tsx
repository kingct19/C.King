"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

import { Terminal } from "@/components/shared/site-icons";
import { CopyStatusIcon } from "@/components/showcase/copy-status-icon";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  PACKAGE_MANAGERS,
  type PackageManager,
  getAddCommands,
} from "@/config/registry";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "chandlerking-package-manager";
const ROTATION_INTERVAL_MS = 2400;

function readManager(): PackageManager {
  if (typeof window === "undefined") return "npm";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "npm" || stored === "pnpm" || stored === "yarn" || stored === "bun") {
    return stored;
  }
  return "npm";
}

export function RegistryInstallCommand({
  ids,
  intervalMs = ROTATION_INTERVAL_MS,
  className,
}: {
  ids: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [manager, setManager] = useState<PackageManager>("npm");
  const [paused, setPaused] = useState(false);
  const { status, copy } = useCopy();
  const reduced = useReducedMotion();
  const safeIds = useMemo(() => ids.filter(Boolean), [ids]);
  const currentId = safeIds[index % Math.max(safeIds.length, 1)] ?? "";
  const command = currentId ? getAddCommands(currentId)[manager] : "";

  useEffect(() => {
    setManager(readManager());
  }, []);

  useEffect(() => {
    if (paused || reduced || status !== "idle" || safeIds.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % safeIds.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, reduced, status, safeIds.length, intervalMs]);

  if (!currentId) return null;

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="mb-2 flex items-center gap-1">
        {PACKAGE_MANAGERS.map((item) => {
          const active = item === manager;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setManager(item);
                window.localStorage.setItem(STORAGE_KEY, item);
              }}
              className={cn(
                "rounded-sm px-2 py-1 font-mono text-[10px] tracking-wider",
                active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>
      <div className="relative rounded-lg border bg-muted/10 p-0.5">
        <div className="relative overflow-hidden rounded-md border bg-muted/10">
          <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative flex items-center gap-3 px-4 py-3">
            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[12.5px] text-muted-foreground/60">
              <Terminal className="size-3.5" />
              <span>$</span>
            </span>
            <div className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.code
                  key={`${currentId}:${manager}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-mono text-[12.5px] leading-relaxed whitespace-pre text-foreground"
                >
                  {command}
                </motion.code>
              </AnimatePresence>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => void copy(command)}
                  aria-label="Copy command"
                  className="flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                >
                  <CopyStatusIcon status={status} />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {status === "copied"
                    ? "Copied!"
                    : status === "error"
                      ? "Copy failed"
                      : "Copy command"}
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </div>
  );
}
