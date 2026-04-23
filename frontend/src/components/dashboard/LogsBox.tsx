"use client";

import { motion } from "framer-motion";

export type LogLine = { ts: string; level: "info" | "ok" | "warn" | "err"; msg: string };

type LogsBoxProps = {
  lines: LogLine[];
};

const levelStyles: Record<LogLine["level"], string> = {
  info: "text-sky-600 bg-sky-300/25",
  ok: "text-reef-600 bg-reef-300/25",
  warn: "text-sun-600 bg-sun-300/25",
  err: "text-berry-500 bg-berry-300/25"
};

export function LogsBox({ lines }: LogsBoxProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08 }}
      className="col-span-12 md:col-span-7"
    >
      <div className="h-full rounded-3xl border border-white/80 bg-white/80 shadow-card backdrop-blur">
        <div className="border-b border-ink-200/60 px-5 py-4">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Execution Logs</div>
          <div className="mt-1 text-xs text-ink-600">Structured progress feedback from the generation pipeline.</div>
          <div className="mt-3 h-px w-full bg-gradient-to-r from-sky-500/60 via-sun-500/60 to-reef-500/60" />
        </div>

        <div className="h-[390px] overflow-auto p-5 font-mono text-xs">
          {lines.length === 0 ? (
            <div className="rounded-xl border border-ink-200/70 bg-canvas-50 p-4 text-ink-500">No logs yet. Trigger a generation to populate this stream.</div>
          ) : (
            <div className="space-y-2.5">
              {lines.map((l, idx) => (
                <div key={`${l.ts}-${idx}`} className="rounded-xl border border-ink-200/70 bg-canvas-50 px-3 py-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-ink-500">[{l.ts}]</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${levelStyles[l.level]}`}>
                      {l.level}
                    </span>
                  </div>
                  <div className="mt-1 text-ink-700">{l.msg}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
