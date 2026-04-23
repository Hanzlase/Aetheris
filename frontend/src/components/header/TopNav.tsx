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
      transition={{ duration: 0.4 }}
      className="col-span-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/80 bg-white/80 px-5 py-4 shadow-card backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-sun-500 to-berry-500 text-sm font-bold text-white shadow-float">
            A
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide text-ink-900">Aetheris Studio</div>
            <div className="text-xs text-ink-500">Prompt-driven backend generation</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="rounded-full border border-ink-300/60 bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink-700 transition hover:border-sky-500 hover:text-sky-600"
          >
            Landing
          </Link>
          <span className="rounded-full border border-ink-200/70 bg-canvas-50 px-3 py-1.5 text-xs font-medium text-ink-700">Live: Studio</span>
          <span
            className={clsx(
              "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold",
              connected ? "bg-reef-300/30 text-reef-600" : "bg-berry-300/25 text-berry-500"
            )}
          >
            <span className={clsx("h-2 w-2 rounded-full", connected ? "bg-reef-500" : "bg-berry-500")} />
            {statusText}
          </span>
        </div>
      </div>
    </motion.header>
  );
}
