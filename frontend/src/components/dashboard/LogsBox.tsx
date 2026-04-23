"use client";

import { motion } from "framer-motion";

export type LogLine = { ts: string; level: "info" | "ok" | "warn" | "err"; msg: string };

type LogsBoxProps = {
  lines: LogLine[];
};

const levelStyles: Record<LogLine["level"], string> = {
  info: "bg-brand-50 text-brand-800",
  ok: "bg-accent-50 text-accent-800",
  warn: "bg-[#FFF6E9] text-[#7A4B12]",
  err: "bg-danger-50 text-danger-800"
};

export function LogsBox({ lines }: LogsBoxProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.07 }}
      className="col-span-12 md:col-span-7"
    >
      <div className="surface-card h-full">
        <div className="border-b border-black/[0.08] px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Logs</p>
          <p className="mt-1 text-xs text-ink-500">Events from health checks and generation calls.</p>
        </div>

        <div className="h-[420px] overflow-auto p-5 font-mono text-xs">
          {lines.length === 0 ? (
            <div className="rounded-ui bg-surface-2 p-4 text-ink-500 shadow-hairline ring-1 ring-black/[0.06]">
              No logs yet. Generate once to see output here.
            </div>
          ) : (
            <div className="space-y-2.5">
              {lines.map((line, idx) => (
                <div
                  key={`${line.ts}-${idx}`}
                  className="rounded-ui bg-surface-2 px-3 py-2.5 shadow-hairline ring-1 ring-black/[0.06]"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-ink-400">[{line.ts}]</span>
                    <span className={`rounded-pill px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${levelStyles[line.level]}`}>
                      {line.level}
                    </span>
                  </div>
                  <p className="mt-1 text-ink-700">{line.msg}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
