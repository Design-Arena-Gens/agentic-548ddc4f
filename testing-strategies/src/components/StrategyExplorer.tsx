'use client';

import { useMemo, useState } from "react";
import {
  LEVEL_LABELS,
  STRATEGIES,
  type TestingLevel,
} from "@/data/strategies";
import { StrategyCard } from "@/components/StrategyCard";

interface StrategyExplorerProps {
  highlightedIds?: string[];
}

const ALL_LEVELS = Object.keys(LEVEL_LABELS) as TestingLevel[];

export const StrategyExplorer = ({
  highlightedIds = [],
}: StrategyExplorerProps) => {
  const [search, setSearch] = useState("");
  const [activeLevels, setActiveLevels] = useState<TestingLevel[]>(
    ALL_LEVELS.slice(0, 5),
  );
  const highlightedSet = useMemo(
    () => new Set(highlightedIds),
    [highlightedIds],
  );

  const toggleLevel = (level: TestingLevel) => {
    setActiveLevels((current) =>
      current.includes(level)
        ? current.filter((item) => item !== level)
        : [...current, level],
    );
  };

  const strategies = useMemo(() => {
    const lowered = search.trim().toLowerCase();
    return STRATEGIES.filter((strategy) => {
      const matchesLevel =
        activeLevels.length === 0 ||
        activeLevels.includes(strategy.level) ||
        highlightedSet.has(strategy.id);
      const matchesSearch =
        lowered.length === 0 ||
        strategy.name.toLowerCase().includes(lowered) ||
        strategy.description.toLowerCase().includes(lowered) ||
        strategy.goals.some((goal) =>
          goal.toLowerCase().includes(lowered),
        ) ||
        strategy.signals.some((signal) =>
          signal.toLowerCase().includes(lowered),
        );
      return matchesLevel && matchesSearch;
    });
  }, [search, activeLevels, highlightedSet]);

  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300/80">
            Catálogo de estrategias
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl font-semibold text-white md:text-4xl">
            Selecciona tácticas con mejor retorno para tu contexto
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-300">
            Filtra por nivel de prueba, busca señales y alinea tu estrategia con
            los objetivos de producto. Las tarjetas resaltadas coinciden con la
            recomendación automática del plan.
          </p>
        </div>
        <div className="flex gap-2">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por objetivo, señal o nombre…"
            className="w-full rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:border-sky-400/70 focus:outline-none focus:ring-2 focus:ring-sky-500/40 sm:w-80"
            aria-label="Buscar estrategias"
          />
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {ALL_LEVELS.map((level) => {
          const active = activeLevels.includes(level);
          return (
            <button
              key={level}
              type="button"
              onClick={() => toggleLevel(level)}
              className={[
                "rounded-full border border-white/10 px-4 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sky-500/20 text-sky-200 border-sky-400/40"
                  : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]",
              ].join(" ")}
            >
              {LEVEL_LABELS[level]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {strategies.map((strategy) => (
          <StrategyCard
            key={strategy.id}
            strategy={strategy}
            highlighted={highlightedIds.includes(strategy.id)}
          />
        ))}
        {strategies.length === 0 && (
          <p className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-slate-400">
            No hay estrategias que coincidan con los filtros seleccionados.
            Ajusta los criterios para explorar nuevas combinaciones.
          </p>
        )}
      </div>
    </section>
  );
};
