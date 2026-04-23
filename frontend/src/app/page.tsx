import Link from "next/link";

const pillars = [
  {
    title: "Prompt to API Contract",
    body: "Turn plain language into validated request and response schemas, then wire handlers without manual boilerplate."
  },
  {
    title: "Run-Scoped Logs",
    body: "Track each generation cycle with clear, timestamped logs so backend behavior is always explainable."
  },
  {
    title: "Artifact-Ready Output",
    body: "Keep generated contracts and payload previews in one workspace to accelerate testing and handoff."
  }
];

const flow = [
  { step: "01", title: "Describe the endpoint", detail: "Paste a natural-language prompt with auth, data rules, and response shape." },
  { step: "02", title: "Generate and inspect", detail: "Review logs and JSON output as the backend responds in real time." },
  { step: "03", title: "Iterate quickly", detail: "Refine the prompt and regenerate until the contract is production-ready." }
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-canvas-50 text-ink-900 selection:bg-sun-300/40">
      <div className="pointer-events-none fixed inset-0 bg-sunrise-mesh" />
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-sun-300/30 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -right-24 top-52 h-80 w-80 rounded-full bg-sky-300/35 blur-3xl animate-float" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-8 md:py-12">
        <header className="animate-rise-in rounded-3xl border border-white/80 bg-white/70 px-5 py-4 shadow-card backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-semibold tracking-wide text-ink-700">Aetheris</div>
            <div className="flex items-center gap-2 text-sm">
              <a href="#workflow" className="rounded-full border border-ink-300/50 px-4 py-1.5 text-ink-700 transition hover:border-sky-500 hover:text-sky-600">
                Workflow
              </a>
              <Link
                href="/studio"
                className="rounded-full bg-gradient-to-r from-sun-500 to-berry-500 px-4 py-1.5 font-semibold text-white shadow-float transition hover:scale-[1.02]"
              >
                Open Studio
              </Link>
            </div>
          </div>
        </header>

        <section className="animate-rise-in grid gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-7 shadow-float backdrop-blur md:p-10">
              <div className="inline-flex items-center rounded-full border border-reef-500/30 bg-reef-300/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-reef-600">
                Lightwave Edition
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl leading-tight text-ink-900 md:text-6xl">
                Build backend endpoints from prompts with speed and visual clarity.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-700 md:text-lg">
                Aetheris now runs on a bright, modern UI: warm canvas backgrounds, vivid accents, and a studio flow that keeps contracts, logs,
                and output in sync.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/studio"
                  className="rounded-2xl bg-gradient-to-r from-sky-600 to-reef-500 px-6 py-3 text-sm font-semibold text-white shadow-float transition hover:translate-y-[-1px]"
                >
                  Launch Main Workspace
                </Link>
                <a
                  href="#pillars"
                  className="rounded-2xl border border-ink-300/60 bg-white/70 px-6 py-3 text-sm font-semibold text-ink-700 transition hover:border-sun-500 hover:text-sun-600"
                >
                  Explore Features
                </a>
              </div>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="h-full rounded-[1.8rem] border border-white/70 bg-gradient-to-br from-white/75 to-canvas-100/75 p-6 shadow-card backdrop-blur">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">System Status</div>
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-ink-200/80 bg-white/80 p-4">
                  <div className="text-xs text-ink-500">Frontend</div>
                  <div className="mt-1 text-sm font-semibold text-ink-900">Auto-port local dev</div>
                </div>
                <div className="rounded-2xl border border-ink-200/80 bg-white/80 p-4">
                  <div className="text-xs text-ink-500">Backend</div>
                  <div className="mt-1 text-sm font-semibold text-ink-900">Localhost CORS ready</div>
                </div>
                <div className="rounded-2xl border border-ink-200/80 bg-white/80 p-4">
                  <div className="text-xs text-ink-500">Theme</div>
                  <div className="mt-1 text-sm font-semibold text-ink-900">Bright light palette</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pillars" className="grid gap-4 md:grid-cols-3">
          {pillars.map((item) => (
            <article key={item.title} className="animate-rise-in rounded-3xl border border-white/80 bg-white/75 p-6 shadow-card backdrop-blur">
              <h2 className="text-2xl text-ink-900">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">{item.body}</p>
            </article>
          ))}
        </section>

        <section id="workflow" className="animate-rise-in rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-card backdrop-blur md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl text-ink-900 md:text-4xl">Workflow in 3 Moves</h2>
            <Link href="/studio" className="text-sm font-semibold text-sky-600 transition hover:text-sky-700">
              Jump into studio
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {flow.map((item) => (
              <article key={item.step} className="rounded-2xl border border-ink-200/70 bg-canvas-50 p-5">
                <div className="text-xs font-semibold tracking-[0.2em] text-berry-500">{item.step}</div>
                <h3 className="mt-2 text-xl text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
