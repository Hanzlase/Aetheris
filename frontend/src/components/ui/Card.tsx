import { clsx } from "clsx";
import type { PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{ className?: string; title?: string; subtitle?: string }>;

export function Card({ className, title, subtitle, children }: CardProps) {
  return (
    <section
      className={clsx(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-abyss-900/55 shadow-crisp backdrop-blur-glass",
        className
      )}
    >
      {(title || subtitle) && (
        <header className="border-b border-white/10 px-5 py-4">
          {title && <h2 className="text-sm font-semibold tracking-wide text-white/90">{title}</h2>}
          {subtitle && <p className="mt-1 text-xs text-white/60">{subtitle}</p>}
          <div className="mt-3 h-px w-full bg-gradient-to-r from-glacier-500/70 to-tealglow-400/70" />
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}
