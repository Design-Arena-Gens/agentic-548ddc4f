'use client';

import type { TestingStrategy } from "@/data/strategies";
import { LEVEL_LABELS } from "@/data/strategies";

interface StrategyCardProps {
  strategy: TestingStrategy;
  highlighted?: boolean;
}

const categoryStyles: Record<TestingStrategy["category"], string> = {
  preventivo: "text-sky-300 bg-sky-400/10 border-sky-500/30",
  detectivo: "text-purple-300 bg-purple-400/10 border-purple-500/30",
  predictivo: "text-emerald-300 bg-emerald-400/10 border-emerald-500/30",
};

export const StrategyCard = ({
  strategy,
  highlighted = false,
}: StrategyCardProps) => {
  const levelLabel = LEVEL_LABELS[strategy.level];

  return (
    <article
      className={[
        "group relative flex flex-col gap-4 rounded-3xl border border-white/5 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-200",
        highlighted
          ? "border-sky-400/60 shadow-[0_0_35px_rgba(56,189,248,0.25)]"
          : "hover:border-white/15 hover:bg-white/[0.07]",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-900/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-300">
          {levelLabel}
        </span>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${categoryStyles[strategy.category]}`}
        >
          {strategy.category}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-white md:text-xl">
        {strategy.name}
      </h3>
      <p className="text-sm leading-relaxed text-slate-300">
        {strategy.description}
      </p>

      <div className="grid gap-3 text-sm text-slate-200 md:grid-cols-2">
        <div>
          <p className="mb-1 font-semibold text-white/80">Objetivos clave</p>
          <ul className="space-y-1 text-slate-300">
            {strategy.goals.map((goal) => (
              <li
                className="flex items-start gap-2 text-xs sm:text-sm"
                key={goal}
              >
                <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-sky-400/80" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-1 font-semibold text-white/80">Señales</p>
          <ul className="space-y-1 text-slate-300">
            {strategy.signals.map((signal) => (
              <li
                className="flex items-start gap-2 text-xs sm:text-sm"
                key={signal}
              >
                <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-purple-400/80" />
                <span>{signal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900/60 p-4 text-xs text-slate-300 sm:text-sm">
        <p className="font-semibold uppercase tracking-widest text-white/70">
          Automatización sugerida
        </p>
        <p className="mt-1 leading-relaxed text-slate-300">
          {strategy.automation}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {strategy.metrics.map((metric) => (
          <span
            key={metric}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-wide text-slate-200"
          >
            {metric}
          </span>
        ))}
      </div>
    </article>
  );
};
