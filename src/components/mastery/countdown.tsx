"use client";

import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};
const secondsNow = () => Math.floor(Date.now() / 1000);

/** Sales-letter countdown: dark tiles with amber digits. Ticks only in the browser so static HTML never goes stale. */
export function MasteryCountdown({ to, state, sub }: { to: string; state: string; sub: string }) {
  const now = useSyncExternalStore(subscribe, secondsNow, () => 0);
  const target = Math.floor(new Date(to).getTime() / 1000);
  const left = Math.max(0, target - now);
  const units = [
    { label: "days", value: Math.floor(left / 86400) },
    { label: "hrs", value: Math.floor((left % 86400) / 3600) },
    { label: "min", value: Math.floor((left % 3600) / 60) },
    { label: "sec", value: left % 60 },
  ];

  return (
    <div className="mx-auto mb-2 max-w-[600px] text-center font-sans">
      <p className="mb-3 text-[15px] leading-snug font-extrabold tracking-wide text-red-700">{now > 0 && left === 0 ? "This masterclass has started" : state}</p>
      <div role="timer" aria-label="Time until the masterclass starts" className="flex flex-wrap justify-center gap-2">
        {units.map((u) => (
          <div key={u.label} className="min-w-[60px] rounded-xl bg-gradient-to-b from-gray-800 to-slate-900 py-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.18)] sm:min-w-[68px] sm:py-3">
            <span className="block text-[26px] leading-none font-extrabold text-amber-400 tabular-nums sm:text-[30px]">
              {now === 0 ? "--" : String(u.value).padStart(2, "0")}
            </span>
            <small className="mt-1.5 block text-[10px] tracking-[1.5px] text-slate-400 uppercase">{u.label}</small>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-snug font-semibold text-gray-700">{sub}</p>
    </div>
  );
}
