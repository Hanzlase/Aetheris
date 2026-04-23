"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { clsx } from "clsx";

type TopNavProps = {
  connected: boolean;
  statusText: string;
};

export function TopNav({ connected, statusText }: TopNavProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="col-span-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-surface-0 px-4 py-3 shadow-card ring-1 ring-black/[0.06]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="grid h-10 w-10 place-items-center rounded-[14px] bg-brand-600 text-sm font-bold text-white shadow-lift transition hover:bg-brand-700"
          >
            A
          </Link>
          <div>
            <p className="text-sm font-semibold tracking-[-0.02em] text-ink-900">Aetheris Studio</p>
            <p className="text-xs text-ink-500">Autonomous endpoint generation console</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="rounded-pill bg-surface-2 px-3 py-2 text-xs font-semibold text-ink-700 shadow-hairline transition hover:bg-surface-3"
          >
            Landing
          </Link>

          <span
            className={clsx(
              "inline-flex items-center gap-2 rounded-pill px-3 py-2 text-xs font-semibold shadow-hairline ring-1 ring-black/[0.06]",
              connected ? "bg-accent-50 text-accent-800" : "bg-danger-50 text-danger-800"
            )}
          >
            <span className={clsx("h-2 w-2 rounded-full", connected ? "bg-accent-500" : "bg-danger-500")} />
            {statusText}
          </span>
        </div>
      </div>
    </motion.header>
  );
}
