"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchHealth, postGenerate } from "@/lib/api";
import { TopNav } from "@/components/header/TopNav";
import { PromptBox } from "@/components/dashboard/PromptBox";
import { LogsBox, type LogLine } from "@/components/dashboard/LogsBox";
import { CodeBox } from "@/components/dashboard/CodeBox";

function ts() {
  return new Date().toLocaleTimeString([], { hour12: false });
}

export function Dashboard() {
  const [connected, setConnected] = useState(false);
  const [statusText, setStatusText] = useState("Checking backend...");
  const [busy, setBusy] = useState(false);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [lastRunId, setLastRunId] = useState<string>("-");
  const [lastPreview, setLastPreview] = useState<string>("No generation yet");
  const [viewer, setViewer] = useState(
    JSON.stringify(
      {
        schema: {
          type: "object",
          properties: {
            prompt: { type: "string" }
          },
          required: ["prompt"]
        }
      },
      null,
      2
    )
  );

  useEffect(() => {
    const ctrl = new AbortController();

    (async () => {
      try {
        const res = await fetchHealth(ctrl.signal);
        setConnected(true);
        setStatusText(res.status);
        setLogs((l) => [...l, { ts: ts(), level: "ok", msg: `Connected: ${res.status}` }]);
      } catch (e) {
        setConnected(false);
        setStatusText("Backend offline");
        setLogs((l) => [...l, { ts: ts(), level: "err", msg: String(e) }]);
      }
    })();

    return () => ctrl.abort();
  }, []);

  const canGenerate = useMemo(() => connected && !busy, [connected, busy]);
  const runCount = useMemo(() => logs.filter((l) => l.msg.includes("Mock generation complete")).length, [logs]);

  async function onGenerate(prompt: string) {
    if (!canGenerate) {
      setLogs((l) => [...l, { ts: ts(), level: "warn", msg: "Cannot generate: backend not connected." }]);
      return;
    }

    setBusy(true);
    setLogs((l) => [...l, { ts: ts(), level: "info", msg: "POST /generate ..." }]);

    try {
      const res = await postGenerate({ prompt });
      setLogs((l) => [...l, { ts: ts(), level: "ok", msg: res.message }]);
      setLastRunId(res.run_id);
      setLastPreview(res.echo_prompt_preview);
      setViewer(JSON.stringify(res, null, 2));
    } catch (e) {
      setLogs((l) => [...l, { ts: ts(), level: "err", msg: String(e) }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <TopNav connected={connected} statusText={statusText} />

      <section className="col-span-12 grid gap-4 md:grid-cols-12">
        <article className="md:col-span-7 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-card backdrop-blur md:p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Command Deck</div>
          <h1 className="mt-3 text-3xl text-ink-900 md:text-4xl">Main Workspace</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700">
            Describe an endpoint in natural language, run generation, and inspect logs and JSON payloads in one flow.
          </p>
          <div className="mt-5 inline-flex items-center rounded-full bg-gradient-to-r from-sun-500 to-berry-500 px-3 py-1 text-xs font-semibold text-white">
            Light Theme Active
          </div>
        </article>

        <article className="md:col-span-5 grid gap-3 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-card backdrop-blur">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-ink-200/70 bg-canvas-50 p-3">
              <div className="text-xs text-ink-500">Runs</div>
              <div className="mt-1 text-xl font-semibold text-ink-900">{runCount}</div>
            </div>
            <div className="rounded-2xl border border-ink-200/70 bg-canvas-50 p-3">
              <div className="text-xs text-ink-500">Backend</div>
              <div className="mt-1 text-sm font-semibold text-ink-900">{connected ? "Online" : "Offline"}</div>
            </div>
          </div>
          <div className="rounded-2xl border border-ink-200/70 bg-canvas-50 p-3">
            <div className="text-xs text-ink-500">Latest Run ID</div>
            <div className="mt-1 truncate font-mono text-xs text-ink-700">{lastRunId}</div>
          </div>
          <div className="rounded-2xl border border-ink-200/70 bg-canvas-50 p-3">
            <div className="text-xs text-ink-500">Preview</div>
            <div className="mt-1 text-xs leading-relaxed text-ink-700">{lastPreview}</div>
          </div>
        </article>
      </section>

      <PromptBox onGenerate={onGenerate} busy={busy} />
      <LogsBox lines={logs} />
      <CodeBox title="Generated Contract Preview" content={viewer} />
    </>
  );
}
