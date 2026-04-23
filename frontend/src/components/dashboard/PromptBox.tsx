"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

type PromptBoxProps = {
  onGenerate: (prompt: string) => Promise<void>;
  busy?: boolean;
};

const promptIdeas = [
  "POST /users with email validation",
  "GET /orders with pagination and status filters",
  "PUT /products/:id with optimistic locking"
];

export function PromptBox({ onGenerate, busy }: PromptBoxProps) {
  const [prompt, setPrompt] = useState("");

  const canSend = useMemo(() => prompt.trim().length > 0 && !busy, [prompt, busy]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="col-span-12 md:col-span-5"
    >
      <div className="h-full rounded-3xl border border-white/80 bg-white/80 shadow-card backdrop-blur">
        <div className="border-b border-ink-200/60 px-5 py-4">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Prompt Input</div>
          <div className="mt-1 text-xs text-ink-600">Describe the endpoint behavior, validation, and output format.</div>
          <div className="mt-3 h-px w-full bg-gradient-to-r from-sky-500/60 via-sun-500/60 to-reef-500/60" />
        </div>

        <div className="flex h-[390px] flex-col gap-3 p-5">
          <div className="flex flex-wrap gap-2">
            {promptIdeas.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => setPrompt(idea)}
                className="rounded-full border border-ink-300/60 bg-canvas-50 px-3 py-1 text-xs font-medium text-ink-700 transition hover:border-sun-500 hover:text-sun-600"
              >
                {idea}
              </button>
            ))}
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Build POST /users that validates email uniqueness, hashes password, stores to Postgres, and returns id + created_at."
            className="h-full w-full resize-none rounded-2xl border border-ink-200/80 bg-canvas-50 p-4 text-sm leading-relaxed text-ink-900 outline-none placeholder:text-ink-400 focus:border-sky-500/60"
          />

          <button
            type="button"
            disabled={!canSend}
            onClick={() => onGenerate(prompt.trim())}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-600 via-reef-500 to-sun-500 px-4 py-3 text-sm font-semibold text-white shadow-float transition hover:translate-y-[-1px] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white/85" />
            {busy ? "Generating..." : "Generate Endpoint"}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
