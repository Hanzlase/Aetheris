import type { PropsWithChildren } from "react";

export function BentoShell({ children }: PropsWithChildren) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-canvas-50 text-ink-900 selection:bg-sky-300/45">
      <div className="pointer-events-none fixed inset-0 bg-sunrise-mesh" />
      <div className="pointer-events-none fixed -left-20 top-28 h-72 w-72 rounded-full bg-sun-300/25 blur-3xl animate-float" />
      <div className="pointer-events-none fixed -right-24 top-20 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl animate-float" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-8 md:px-8 md:py-10">
        <div className="grid grid-cols-12 gap-4 md:gap-5">{children}</div>
      </div>
    </main>
  );
}
