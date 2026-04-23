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
        setLogs((list) => [...list, { ts: ts(), level: "ok", msg: `Connected: ${res.status}` }]);
      } catch (err) {
        setConnected(false);
        setStatusText("Backend offline");
        setLogs((list) => [...list, { ts: ts(), level: "err", msg: String(err) }]);
      }
    })();

    return () => ctrl.abort();
  }, []);

  const canGenerate = useMemo(() => connected && !busy, [connected, busy]);
  const runCount = useMemo(() => logs.filter((line) => line.msg.includes("Mock generation complete")).length, [logs]);

  async function onGenerate(prompt: string) {
    if (!canGenerate) {
      setLogs((list) => [...list, { ts: ts(), level: "warn", msg: "Cannot generate: backend not connected." }]);
      return;
    }

    setBusy(true);
    setLogs((list) => [...list, { ts: ts(), level: "info", msg: "POST /generate ..." }]);

    try {
      const res = await postGenerate({ prompt });
      setLogs((list) => [...list, { ts: ts(), level: "ok", msg: res.message }]);
      setLastRunId(res.run_id);
      setLastPreview(res.echo_prompt_preview);
      setViewer(JSON.stringify(res, null, 2));
    } catch (err) {
      setLogs((list) => [...list, { ts: ts(), level: "err", msg: String(err) }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <TopNav connected={connected} statusText={statusText} />

      <section className="col-span-12 grid gap-4 md:grid-cols-12">
        <article className="surface-soft md:col-span-7 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Workspace</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">Generate endpoints with a calm, premium flow.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500 md:text-base">
            Keep prompt entry, run logs, and structured output aligned—without noise. The UI emphasizes clarity, hierarchy, and motion that
            communicates state.
          </p>
        </article>

        <article className="surface-soft md:col-span-5 grid gap-3 p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="surface-inset p-3">
              <p className="text-xs text-ink-400">Runs</p>
              <p className="mt-1 text-xl font-semibold text-ink-900">{runCount}</p>
            </div>
            <div className="surface-inset p-3">
              <p className="text-xs text-ink-400">Backend</p>
              <p className="mt-1 text-sm font-semibold text-ink-900">{connected ? "Online" : "Offline"}</p>
            </div>
          </div>
          <div className="surface-inset p-3">
            <p className="text-xs text-ink-400">Latest Run</p>
            <p className="mt-1 truncate font-mono text-xs text-ink-700">{lastRunId}</p>
          </div>
          <div className="surface-inset p-3">
            <p className="text-xs text-ink-400">Prompt Preview</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-700">{lastPreview}</p>
          </div>
        </article>
      </section>

      <PromptBox onGenerate={onGenerate} busy={busy} />
      <LogsBox lines={logs} />
      <CodeBox content={viewer} />
    </>
  );
}
