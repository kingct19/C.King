"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Sticker } from "trazo-stickers";
import type { StickerDef } from "trazo-stickers/svg";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { githubSectionConfig as copy } from "@/config/github";
import { activityStickers } from "@/config/trazo";
import { activityColor, type ActivityCalendar } from "@/lib/github-activity";
import { cn } from "@/lib/utils";

// Node and browsers disagree on en-GB short months ("Sept" vs "Sep"), which
// breaks hydration. These labels stay fixed so server and client match.
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function utcDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`);
}

function formatMonth(isoDate: string) {
  return SHORT_MONTHS[utcDate(isoDate).getUTCMonth()];
}

function formatDay(isoDate: string) {
  const date = utcDate(isoDate);
  return `${date.getUTCDate()} ${SHORT_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function hashDate(isoDate: string) {
  let hash = 0;
  for (let index = 0; index < isoDate.length; index += 1) {
    hash = (hash * 33 + isoDate.charCodeAt(index)) >>> 0;
  }
  return hash;
}

/** Busy days get a crayon sticker, spaced so the year still reads as a heatmap. */
function activityMarks(calendar: ActivityCalendar) {
  const marks = new Map<number, { sticker: StickerDef; rotate: number }>();
  let last = -999;
  let count = 0;

  calendar.days.forEach((day, index) => {
    if (!day.inRange || day.count === null || day.count < 4) return;
    if (index - last < 21) return;
    const hash = hashDate(day.date);
    marks.set(index, {
      sticker: activityStickers[count % activityStickers.length],
      rotate: (hash % 17) - 8,
    });
    count += 1;
    last = index;
  });

  return marks;
}

function dayLabel(day: ActivityCalendar["days"][number]) {
  const count =
    day.count === null
      ? copy.unavailable
      : `${day.count} ${day.count === 1 ? copy.contribution : copy.contributions}`;
  return { date: formatDay(day.date), count };
}

export function GitHubActivity({ calendar }: { calendar: ActivityCalendar }) {
  const [selectedIndex, setSelectedIndex] = useState(calendar.lastIndex);
  const [tooltipIndex, setTooltipIndex] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<number, HTMLButtonElement>());
  const hintId = useId();
  const marks = activityMarks(calendar);

  useEffect(() => {
    if (scroller.current)
      scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [calendar.end]);

  function selectDay(index: number, focus = false) {
    if (index < calendar.firstIndex || index > calendar.lastIndex) return;
    setSelectedIndex(index);
    const button = buttons.current.get(index);
    if (focus) button?.focus({ preventScroll: true });
    // Scroll only the calendar, without shifting the surrounding page.
    const viewport = scroller.current;
    if (button && viewport) {
      const cell = button.getBoundingClientRect();
      const view = viewport.getBoundingClientRect();
      if (cell.left < view.left + 2)
        viewport.scrollLeft -= view.left + 2 - cell.left;
      if (cell.right > view.right - 2)
        viewport.scrollLeft += cell.right - view.right + 2;
    }
  }

  function onDayKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const row = index % 7;
    const rowStart = row < calendar.firstIndex ? row + 7 : row;
    const rowEnd = calendar.lastIndex - ((calendar.lastIndex - row) % 7);
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = index - 7;
        break;
      case "ArrowRight":
        next = index + 7;
        break;
      case "ArrowUp":
        next = row > 0 ? index - 1 : index;
        break;
      case "ArrowDown":
        next = row < 6 ? index + 1 : index;
        break;
      case "Home":
        next = event.ctrlKey ? calendar.firstIndex : rowStart;
        break;
      case "End":
        next = event.ctrlKey ? calendar.lastIndex : rowEnd;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectDay(next, true);
  }

  return (
    <div>
      <p id={hintId} className="sr-only">
        {copy.keyboardHint}
      </p>
      <div
        ref={scroller}
        className="no-scrollbar overflow-x-auto overflow-y-hidden overscroll-x-contain pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="w-max min-w-full px-0.5">
          <div
            className="relative mb-2 h-4 font-mono text-[10px] text-muted-foreground"
            aria-hidden="true"
          >
            {calendar.months.map(({ date, column }) => (
              <span
                key={date}
                className="absolute"
                style={{ left: column * 13 }}
              >
                {formatMonth(date)}
              </span>
            ))}
          </div>
          <div
            role="grid"
            aria-label={copy.calendarLabel}
            aria-describedby={hintId}
          >
            {copy.weekdays.map((weekday, row) => (
              <div
                key={weekday}
                role="row"
                aria-label={weekday}
                className="flex"
              >
                {Array.from({ length: calendar.weekCount }, (_, column) => {
                  const index = column * 7 + row;
                  const day = calendar.days[index];
                  const label = dayLabel(day);
                  const mark = marks.get(index);
                  return (
                    <div
                      key={day.date}
                      role="gridcell"
                      className="size-[13px] shrink-0"
                    >
                      {day.inRange && (
                        <Tooltip
                          open={tooltipIndex === index}
                          onOpenChange={(open) =>
                            setTooltipIndex((current) =>
                              open ? index : current === index ? null : current,
                            )
                          }
                        >
                          <TooltipTrigger asChild>
                            <button
                              ref={(node) => {
                                if (node) buttons.current.set(index, node);
                                else buttons.current.delete(index);
                              }}
                              type="button"
                              tabIndex={index === selectedIndex ? 0 : -1}
                              aria-label={`${label.date}: ${label.count}`}
                              data-date={day.date}
                              data-count={day.count ?? "missing"}
                              className="group flex size-full cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-1 focus-visible:ring-foreground"
                              onFocus={() => setSelectedIndex(index)}
                              onClick={(event) => {
                                // Keep details available on touch, where hover is absent.
                                event.preventDefault();
                                selectDay(index);
                                setTooltipIndex(index);
                              }}
                              onKeyDown={(event) => onDayKeyDown(event, index)}
                            >
                              {mark ? (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none flex size-[13px] items-center justify-center"
                                >
                                  <Sticker
                                    def={mark.sticker}
                                    size={13}
                                    rotate={mark.rotate}
                                  />
                                </span>
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "size-[9px] rounded-full group-hover:outline group-hover:outline-1 group-hover:outline-offset-1 group-hover:outline-muted-foreground",
                                    day.count === null &&
                                      "ring-1 ring-inset ring-border",
                                  )}
                                  style={
                                    day.count === null
                                      ? undefined
                                      : {
                                          backgroundColor: activityColor(
                                            day.count,
                                          ),
                                        }
                                  }
                                />
                              )}
                            </button>
                          </TooltipTrigger>
                          <TooltipContent sideOffset={4}>
                            <p>
                              {label.date}: {label.count}
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[10px] text-muted-foreground"
        aria-label={copy.legend}
      >
        <span>{copy.less}</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ backgroundColor: activityColor(level) }}
          />
        ))}
        <span>{copy.more}</span>
      </div>
    </div>
  );
}
