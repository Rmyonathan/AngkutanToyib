"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addDays,
  addMonths,
  diffDays,
  monthEnd,
  monthStart,
  todayDateOnly,
} from "@/lib/dates";
import { cn } from "@/lib/utils";

type Props = { from: string; to: string };

function isFullMonth(from: string, to: string) {
  return from === monthStart(from) && to === monthEnd(from);
}

export function FinancePeriodFilter({ from, to }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftTo, setDraftTo] = useState(to);

  useEffect(() => {
    setDraftFrom(from);
    setDraftTo(to);
  }, [from, to]);

  const today = todayDateOnly();
  const currentMonthStart = monthStart(today);

  const go = (f: string, t: string) => {
    let [a, b] = f <= t ? [f, t] : [t, f];
    if (b > today) b = today;
    if (a > b) a = b;
    if (a === currentMonthStart && b === today) {
      router.push(pathname);
      return;
    }
    router.push(`${pathname}?from=${a}&to=${b}`);
  };

  const prevMonthStart = addMonths(today, -1);
  const presets: { label: string; from: string; to: string }[] = [
    { label: "Bulan ini", from: currentMonthStart, to: today },
    {
      label: "Bulan lalu",
      from: prevMonthStart,
      to: monthEnd(prevMonthStart),
    },
    { label: "7 hari", from: addDays(today, -6), to: today },
  ];

  const isMonthMode =
    isFullMonth(from, to) ||
    (from === monthStart(from) && from.slice(0, 7) === today.slice(0, 7) && to === today);

  const shift = (dir: 1 | -1) => {
    if (isMonthMode) {
      const m = addMonths(from, dir);
      go(m, m.slice(0, 7) === today.slice(0, 7) ? today : monthEnd(m));
      return;
    }
    const len = diffDays(from, to) + 1;
    go(addDays(from, dir * len), addDays(to, dir * len));
  };

  const canForward = to < today;

  return (
    <div className="flex flex-col items-stretch gap-2 sm:items-end print:hidden">
      <div className="flex flex-wrap gap-1">
        {presets.map((p) => {
          const active = p.from === from && p.to === to;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => go(p.from, p.to)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                active
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 text-neutral-700 hover:bg-neutral-50"
              )}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => shift(-1)}
          className="rounded-md border border-neutral-300 p-1.5 hover:bg-neutral-50"
          aria-label="Periode sebelumnya"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <label className="flex items-center gap-1 text-xs text-neutral-500">
          Bulan
          <Input
            type="month"
            className="h-9 w-36"
            value={isMonthMode ? from.slice(0, 7) : ""}
            max={today.slice(0, 7)}
            onChange={(e) => {
              if (!e.target.value) return;
              const m = `${e.target.value}-01`;
              go(m, m.slice(0, 7) === today.slice(0, 7) ? today : monthEnd(m));
            }}
          />
        </label>
        <form
          className="flex items-center gap-1"
          onSubmit={(e) => {
            e.preventDefault();
            if (draftFrom && draftTo) go(draftFrom, draftTo);
          }}
        >
          <Input
            type="date"
            className="h-9 w-36"
            value={draftFrom}
            max={today}
            onChange={(e) => setDraftFrom(e.target.value)}
            aria-label="Dari tanggal"
          />
          <span className="text-xs text-neutral-400">s/d</span>
          <Input
            type="date"
            className="h-9 w-36"
            value={draftTo}
            max={today}
            onChange={(e) => setDraftTo(e.target.value)}
            aria-label="Sampai tanggal"
          />
          <Button type="submit" size="sm" variant="outline">
            Lihat
          </Button>
        </form>
        <button
          type="button"
          onClick={() => shift(1)}
          disabled={!canForward}
          className="rounded-md border border-neutral-300 p-1.5 hover:bg-neutral-50 disabled:opacity-30"
          aria-label="Periode berikutnya"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
