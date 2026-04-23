import type { PropsWithChildren } from "react";

export function BentoShell({ children }: PropsWithChildren) {
  return (
    <main className="aetheris-canvas min-h-screen">
      <span className="aetheris-orb aetheris-orb--brand float-slower left-[-140px] top-[-120px] h-[380px] w-[380px]" />
      <span className="aetheris-orb aetheris-orb--accent float-slow right-[-160px] top-[120px] h-[420px] w-[420px]" />
      <span className="aetheris-orb aetheris-orb--blush float-slower bottom-[-180px] left-[20%] h-[460px] w-[460px]" />

      <div className="relative mx-auto w-full max-w-container px-5 py-10 md:px-8">
        <section className="rounded-[2rem] bg-surface-0 shadow-card ring-1 ring-black/[0.06]">
          <div className="grid grid-cols-12 gap-4 p-4 md:gap-5 md:p-6">{children}</div>
        </section>
      </div>
    </main>
  );
}
