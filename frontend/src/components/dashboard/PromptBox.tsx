"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

type PromptBoxProps = {
  onGenerate: (prompt: string) => Promise<void>;
  busy?: boolean;
};

const promptIdeas = [
  "POST /users with email validation and duplicate check",
  "GET /orders with page, limit and status filters",
  "PUT /products/:id with input schema and optimistic locking"
];

export function PromptBox({ onGenerate, busy }: PromptBoxProps) {
  const [prompt, setPrompt] = useState("");
  const canSend = useMemo(() => prompt.trim().length > 0 && !busy, [prompt, busy]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.04 }}
      className="col-span-12 md:col-span-5"
    >
      <div className="surface-card h-full">
        <div className="border-b border-black/[0.08] px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Prompt</p>
          <p className="mt-1 text-xs text-ink-500">Describe intent, validation rules, and the response contract.</p>
        </div>

        <div className="flex h-[420px] flex-col gap-3 p-5">
          <div className="flex flex-wrap gap-2">
            {promptIdeas.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => setPrompt(idea)}
                className="rounded-pill bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-hairline transition hover:bg-surface-3"
              >
                {idea}
              </button>
            ))}
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Build POST /users endpoint with email + password validation, store hashed password, and return a safe response schema."
            className="h-full w-full resize-none rounded-ui bg-surface-2 p-4 text-sm leading-relaxed text-ink-900 shadow-hairline outline-none placeholder:text-ink-400 focus:bg-surface-0"
          />

          <button
            type="button"
            disabled={!canSend}
            onClick={() => onGenerate(prompt.trim())}
            className="inline-flex items-center justify-center gap-2 rounded-ui bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
            {busy ? "Generating…" : "Generate"}
          </button>

          <p className="text-[12px] leading-relaxed text-ink-400">
            Tip: include edge cases and status codes. The output panel will show the latest structured payload.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
