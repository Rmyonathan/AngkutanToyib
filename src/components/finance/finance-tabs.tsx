"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const TABS = [
  { href: "/finance/buku-harian", label: "Buku Harian", keepPeriod: true },
  { href: "/finance/profitabilitas", label: "Profitabilitas Unit", keepPeriod: true },
  { href: "/finance/kas", label: "Kas Keseluruhan", keepPeriod: true },
  { href: "/finance/piutang", label: "Penagihan & Piutang", keepPeriod: false },
  { href: "/finance/pembayaran", label: "Riwayat Pembayaran", keepPeriod: false },
] as const;

export function FinanceTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const periodQuery = new URLSearchParams();
  for (const key of ["from", "to", "month"]) {
    const val = searchParams.get(key);
    if (val) periodQuery.set(key, val);
  }
  const qs = periodQuery.toString();

  return (
    <div className="mb-6 flex flex-wrap gap-1 border-b border-neutral-200 pb-px print:hidden">
      {TABS.map((tab) => {
        const active =
          pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        const href = tab.keepPeriod && qs ? `${tab.href}?${qs}` : tab.href;
        return (
          <Link
            key={tab.href}
            href={href}
            className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? "border-neutral-900 text-neutral-900"
                : "border-transparent text-neutral-500 hover:text-neutral-800"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
