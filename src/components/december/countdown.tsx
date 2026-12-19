"use client";

import { useSyncExternalStore } from "react";
import { currentCohort } from "@/content/bootcamps";

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};
const secondsNow = () => Math.floor(Date.now() / 1000);
/** Live countdown to `to` (ISO date; defaults to the current cohort's start). Ticks only in the browser so static HTML never goes stale. */
export function Countdown({ to = currentCohort.startsAt, label = "Time until the cohort starts" }: { to?: string; label?: string }) {
  const now = useSyncExternalStore(subscribe, secondsNow, () => 0);
  const startSeconds = Math.floor(new Date(to).getTime() / 1000);
  if (now >= startSeconds) return null;

  const left = startSeconds - now;
  const units = [
    { label: "Days", value: Math.floor(left / 86400) },
    { label: "Hours", value: Math.floor((left % 86400) / 3600) },
    { label: "Mins", value: Math.floor((left % 3600) / 60) },
    { label: "Secs", value: left % 60 },
  ];

  return (
    <div role="timer" aria-label={label} className="flex gap-3">
      {units.map((u) => (
        <div key={u.label} className="w-18 rounded-2xl border bg-card py-3 text-center sm:w-20">
          <p className="font-display text-3xl font-bold tabular-nums">{now === 0 ? "--" : String(u.value).padStart(2, "0")}</p>
          <p className="text-xs text-muted-foreground">{u.label}</p>
        </div>
      ))}
    </div>
  );
}
