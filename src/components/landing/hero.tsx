"use client";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { VerseText } from "@/components/verse-text";
import { heroConfig } from "@/config/hero";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { CrtMonitor, Earth } from "trazo-stickers";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useHaptic } from "react-haptic";

import styles from "./hero.module.css";

const locationTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: siteConfig.personal.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function Hero() {
  const { vibrate } = useHaptic();
  const vibrateAudio = useRef<HTMLAudioElement>(null);
  const lastWaveTrackRef = useRef<number>(0);
  const [isLocationTooltipOpen, setIsLocationTooltipOpen] = useState(false);
  const [locationTime, setLocationTime] = useState<string | null>(null);

  const [beforeHighlight, afterHighlight] = heroConfig.description.split(
    heroConfig.descriptionHighlight,
  );
  const headlineAfter = heroConfig.headlineAfter
    ? /^[.,!?;:]/.test(heroConfig.headlineAfter)
      ? heroConfig.headlineAfter
      : ` ${heroConfig.headlineAfter}`
    : "";

  const handleWaveAudio = (play: boolean, interactionType: "hover" | "touch" = "hover") => {
    const audio = vibrateAudio.current;
    if (!audio) {
      return;
    }

    if (play) {
      const now = Date.now();
      if (now - lastWaveTrackRef.current > 5000) {
        trackEvent("hero_wave_hovered", { interaction_type: interactionType });
        lastWaveTrackRef.current = now;
      }
      audio.currentTime = 0;
      audio.playbackRate = 1;
      audio.volume = 0.6;
      audio.play().catch(() => {});
      return;
    }

    audio.pause();
    audio.currentTime = 0;
  };

  useEffect(() => {
    if (!isLocationTooltipOpen) return;

    const updateLocationTime = () => {
      setLocationTime(locationTimeFormatter.format(new Date()));
    };

    updateLocationTime();
    const intervalId = window.setInterval(updateLocationTime, 1000);

    return () => window.clearInterval(intervalId);
  }, [isLocationTooltipOpen]);

  useEffect(() => {
    const vibrate = vibrateAudio.current;

    return () => {
      vibrate?.pause();
    };
  }, []);

  return (
    <section className="relative z-20 space-y-4 px-6 pt-0">
      <div className="flex flex-col items-start gap-2">
        <div className="w-full min-w-0 space-y-2">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-1 overflow-visible max-sm:justify-between">
            <div className="flex min-w-0 items-end gap-2 overflow-visible text-xl font-mono font-semibold tracking-wide sm:text-2xl">
              <VerseText
                text={heroConfig.greeting}
                className="font-serif"
                style={
                  {
                    "--vt-ink": "var(--foreground)",
                    "--vt-blend": "var(--verse-text-blend, multiply)",
                    "--vt-leading": "inherit",
                  } as CSSProperties
                }
              />
              <span className={`${styles.wave} no-js-visible relative z-10 flex items-end overflow-visible`}>
                <span
                  className="inline-flex items-end overflow-visible leading-none"
                  onMouseEnter={() => {
                    vibrate();
                    handleWaveAudio(true, "hover");
                  }}
                  onMouseLeave={() => handleWaveAudio(false)}
                  onFocus={() => handleWaveAudio(true, "hover")}
                  onBlur={() => handleWaveAudio(false)}
                  onTouchStart={() => handleWaveAudio(true, "touch")}
                  onTouchEnd={() => handleWaveAudio(false)}
                >
                  {typeof heroConfig.waveEmoji === "string" ? (
                    <span
                      className="inline-block hover:animate-wave"
                      style={{ transformOrigin: "70% 70%" }}
                    >
                      {heroConfig.waveEmoji}
                    </span>
                  ) : (
                    <heroConfig.waveEmoji
                      size={52}
                      loading="eager"
                      className="transition-transform duration-200 ease-out motion-safe:hover:scale-110 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`${styles.dot} no-js-visible size-2 rounded-full bg-muted ring-1 ring-inset ring-muted max-sm:hidden`}
            />
            <Tooltip onOpenChange={setIsLocationTooltipOpen}>
              <TooltipTrigger className="group micro-transition flex min-h-4 shrink-0 items-center whitespace-nowrap rounded-sm text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 hover:text-foreground sm:text-sm">
                <span className={`${styles.location} no-js-visible flex items-center gap-1.5`}>
                  <Earth
                    size={18}
                    className="shrink-0 transition-transform duration-300 ease-out motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:rotate-12 motion-safe:group-focus-visible:scale-110 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                  <span className="inline-block font-sans">
                    {siteConfig.personal.location.label}
                  </span>
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <span className="font-sans text-xs tracking-wider">
                  {locationTime ?? "--:--:--"}
                </span>
              </TooltipContent>
            </Tooltip>
          </div>

          <h1
            className={`${styles.headline} no-js-visible text-sm font-normal leading-relaxed tracking-normal text-foreground`}
          >
            <span>
              {heroConfig.headlineBefore}{" "}
              <CrtMonitor
                size="1.15em"
                className={`${styles.headlineSticker} no-js-visible`}
              />{" "}
              {heroConfig.highlightedPhrases[0]}
            </span>{" "}
            <span>in {heroConfig.highlightedPhrases[1]}</span>
            {headlineAfter}
          </h1>

          <p
            className={`${styles.description} no-js-visible mt-2 text-sm text-muted-foreground max-sm:text-xs`}
          >
            {afterHighlight === undefined ? (
              heroConfig.description
            ) : (
              <>
                {beforeHighlight}
                <span className="underline decoration-border/50 underline-offset-4">
                  {heroConfig.descriptionHighlight}
                </span>
                {afterHighlight}
              </>
            )}
          </p>
        </div>
      </div>

      <audio src="/vibration.mp3" ref={vibrateAudio} loop preload="none" />
    </section>
  );
}
