import type { PropsWithChildren } from "react";

export function BentoShell({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-abyss-950 text-white selection:bg-glacier-500/30">
      <div className="pointer-events-none fixed inset-0 bg-glacier-radial" />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-10">
        <div className="grid grid-cols-12 gap-4">{children}</div>
      </div>
    </main>
  );
}
