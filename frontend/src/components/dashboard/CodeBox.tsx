"use client";

import { motion } from "framer-motion";

type CodeBoxProps = {
  title?: string;
  content: string;
};

function highlightJson(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(/\b(true|false|null)\b/g, '<span class="text-reef-600">$1</span>')
    .replace(/"(.*?)"(?=\s*:)/g, '<span class="text-sky-600">"$1"</span>')
    .replace(/:\s*(".*?")/g, ': <span class="text-ink-700">$1</span>')
    .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="text-sun-600">$1</span>');
}

export function CodeBox({ title = "Code Viewer", content }: CodeBoxProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.11 }}
      className="col-span-12"
    >
      <div className="rounded-3xl border border-white/80 bg-white/80 shadow-card backdrop-blur">
        <div className="border-b border-ink-200/60 px-5 py-4">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">{title}</div>
          <div className="mt-1 text-xs text-ink-600">Response payload and generated schema preview.</div>
          <div className="mt-3 h-px w-full bg-gradient-to-r from-sky-500/60 via-sun-500/60 to-reef-500/60" />
        </div>

        <div className="overflow-auto p-5">
          <pre className="rounded-2xl border border-ink-200/80 bg-canvas-50 p-4 font-mono text-xs leading-relaxed text-ink-600">
            <code dangerouslySetInnerHTML={{ __html: highlightJson(content) }} />
          </pre>
        </div>
      </div>
    </motion.section>
  );
}
