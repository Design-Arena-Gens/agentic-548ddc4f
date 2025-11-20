'use client';

import { useMemo, useState } from "react";
import { TestPlanBuilder } from "@/components/TestPlanBuilder";
import { StrategyExplorer } from "@/components/StrategyExplorer";
import { buildTestPlan, type PlanInput } from "@/lib/recommendations";
import { STRATEGIES } from "@/data/strategies";

const DEFAULT_PLAN_INPUT: PlanInput = {
  projectType: "web",
  riskLevel: "medio",
  cadence: "semanal",
  legacySurface: true,
  teamMaturity: "intermedio",
};

export default function Home() {
  const [input, setInput] = useState<PlanInput>(DEFAULT_PLAN_INPUT);
  const plan = useMemo(() => buildTestPlan(input), [input]);

  const recommended = useMemo(
    () =>
      plan.recommendedStrategies
        .map((id) => STRATEGIES.find((strategy) => strategy.id === id))
        .filter(Boolean)
        .map((strategy) => strategy!.name),
    [plan.recommendedStrategies],
  );

  return (
    <main className="relative isolate">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-pulse-slow absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute right-[-15%] top-1/3 h-[28rem] w-[28rem] rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-16 pt-20 sm:pt-24 md:px-10 lg:px-12">
        <header className="space-y-9 rounded-3xl border border-white/10 bg-white/[0.04] p-10 shadow-lg shadow-slate-900/40 backdrop-blur-md">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">
                Aplicar estrategias de testing
              </p>
              <h1 className="text-4xl font-semibold text-white md:text-5xl">
                Diseña un plan de testing viviente basado en riesgo, observabilidad
                y automatización inteligente.
              </h1>
              <p className="text-base leading-relaxed text-slate-300 md:text-lg">
                Combina prácticas shift-left con análisis de riesgo, define metas
                de cobertura alineadas a tu negocio y asegura calidad continua en
                cada release. Ajusta el contexto, recibe recomendaciones y activa
                las tácticas más relevantes para tu producto.
              </p>
            </div>
            <div className="min-w-[14rem] space-y-4 rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Sugerencias destacadas
              </p>
              <ul className="space-y-3 text-sm text-slate-200">
                {recommended.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/40 text-xs font-semibold text-slate-900">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 text-sm sm:grid-cols-3">
            <dl className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <dt className="text-xs uppercase tracking-[0.35em] text-slate-400">
                Mix ideal
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {plan.distribution
                  .filter((item) => item.percentage >= 15)
                  .map((item) => item.label)
                  .join(" · ")}
              </dd>
              <p className="mt-2 text-xs text-slate-400">
                Áreas donde conviene invertir la mayor parte del esfuerzo esta
                iteración.
              </p>
            </dl>
            <dl className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <dt className="text-xs uppercase tracking-[0.35em] text-slate-400">
                Metas clave
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {plan.coverageTargets.length}
              </dd>
              <p className="mt-2 text-xs text-slate-400">
                Controles cuantitativos sugeridos para validar salud del producto.
              </p>
            </dl>
            <dl className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <dt className="text-xs uppercase tracking-[0.35em] text-slate-400">
                Riesgo residual
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {plan.riskScore}/100
              </dd>
              <p className="mt-2 text-xs text-slate-400">
                Indicador dinámico que guía la conversación con stakeholders.
              </p>
            </dl>
          </div>
        </header>

        <TestPlanBuilder input={input} plan={plan} onChange={setInput} />

        <StrategyExplorer highlightedIds={plan.recommendedStrategies} />
      </div>
    </main>
  );
}
