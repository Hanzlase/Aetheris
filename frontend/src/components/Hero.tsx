"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

export function Hero() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="col-span-12"
      >
        <Card
          title="Aetheris"
          subtitle="Autonomous endpoint generation • tests • containers"
          className="bg-abyss-900/40"
        >
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-8">
              <p className="text-sm leading-relaxed text-white/75">
                Bento-first UI scaffold is ready. Next steps: run lifecycle, LangGraph routing, sandbox build/test
                loop, and artifacts.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  Theme: Abyssal Glacier
                </span>
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  Layout: Bento Grid
                </span>
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <div className="rounded-xl border border-white/10 bg-abyss-950/30 p-4">
                <div className="text-xs text-white/50">Backend</div>
                <div className="mt-1 font-mono text-sm text-white/80">GET /health</div>
                <div className="mt-3 h-px w-full bg-white/10" />
                <div className="mt-3 text-xs text-white/50">Status</div>
                <div className="mt-1 text-sm text-tealglow-400">Ready for Step 1</div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="col-span-12 md:col-span-7">
        <Card title="Runs" subtitle="Coming next"> 
          <div className="text-sm text-white/65">Run list, filters, and live log streaming panel.</div>
        </Card>
      </div>

      <div className="col-span-12 md:col-span-5">
        <Card title="Artifacts" subtitle="Coming next">
          <div className="text-sm text-white/65">Generated code, diffs, test reports, container logs.</div>
        </Card>
      </div>
    </>
  );
}
