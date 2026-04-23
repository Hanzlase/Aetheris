"use client";

import { motion } from "framer-motion";

type CodeBoxProps = {
  title?: string;
  content: string;
};

function escapeHtml(input: string) {
  return input.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function highlightJson(input: string) {
  const safe = escapeHtml(input);

  return safe
    .replace(/\b(true|false|null)\b/g, '<span class="text-brand-700">$1</span>')
    .replace(/"(.*?)"(?=\s*:)/g, '<span class="text-ink-700">"$1"</span>')
    .replace(/:\s*(".*?")/g, ': <span class="text-accent-700">$1</span>')
    .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="text-brand-600">$1</span>');
}

export function CodeBox({ title = "Latest Payload", content }: CodeBoxProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="col-span-12"
    >
      <div className="surface-card">
        <div className="border-b border-black/[0.08] px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{title}</p>
          <p className="mt-1 text-xs text-ink-500">Structured JSON payload preview from the latest generation call.</p>
        </div>

        <div className="p-5">
          <pre className="max-h-[420px] overflow-auto rounded-ui bg-surface-2 p-4 font-mono text-xs leading-relaxed text-ink-700 shadow-hairline ring-1 ring-black/[0.06]">
            <code dangerouslySetInnerHTML={{ __html: highlightJson(content) }} />
          </pre>
        </div>
      </div>
    </motion.section>
  );
}
