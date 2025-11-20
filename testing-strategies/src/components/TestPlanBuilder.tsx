'use client';

import type {
  PlanInput,
  PlanOutput,
  ProjectType,
  RiskLevel,
  DeliveryCadence,
  TeamMaturity,
} from "@/lib/recommendations";

interface TestPlanBuilderProps {
  input: PlanInput;
  plan: PlanOutput;
  onChange: (next: PlanInput) => void;
}

const PROJECT_OPTIONS: Record<ProjectType, string> = {
  web: "Producto web / SaaS",
  api: "Plataforma de APIs",
  mobile: "Aplicación móvil",
  data: "Pipelines de datos / analítica",
};

const RISK_OPTIONS: Record<RiskLevel, string> = {
  bajo: "Bajo (iteración controlada)",
  medio: "Medio (exposición moderada)",
  alto: "Alto (reglas críticas / transaccional)",
};

const CADENCE_OPTIONS: Record<DeliveryCadence, string> = {
  continua: "Entrega continua (varias veces al día)",
  semanal: "Release semanal",
  mensual: "Release mensual o dependiente de ventanas",
};

const MATURITY_OPTIONS: Record<TeamMaturity, string> = {
  incipiente: "Incipiente (poco hábito de automatizar)",
  intermedio: "Intermedio",
  avanzado: "Avanzado (alto ownership de QA)",
};

const SectionTitle = ({ title }: { title: string }) => (
  <h3 className="text-lg font-semibold text-white sm:text-xl">{title}</h3>
);

const DistributionChart = ({
  plan,
}: {
  plan: PlanOutput["distribution"];
}) => (
  <div className="mt-4 space-y-3">
    {plan.map((item) => (
      <div key={item.level} className="space-y-1">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-300">
          <span>{item.label}</span>
          <span>{item.percentage.toFixed(1)}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/10">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500"
            style={{ width: `${item.percentage}%` }}
            role="presentation"
          />
        </div>
      </div>
    ))}
  </div>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-200">
    {children}
  </span>
);

const RiskBadge = ({ score }: { score: number }) => {
  const level =
    score > 70 ? "Crítico" : score > 50 ? "Vigilado" : score > 30 ? "Controlado" : "Bajo";
  const tone =
    score > 70
      ? "from-rose-500/80 to-orange-400/80"
      : score > 50
        ? "from-amber-400/80 to-orange-400/80"
        : score > 30
          ? "from-emerald-500/70 to-sky-400/70"
          : "from-emerald-400/70 to-emerald-500/70";

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${tone} text-xl font-bold text-slate-900`}
      >
        {score}
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
          Riesgo residual
        </p>
        <p className="text-lg font-medium text-white">{level}</p>
        <p className="text-xs text-slate-400">
          Calculado según contexto ingresado y palancas de mitigación sugeridas.
        </p>
      </div>
    </div>
  );
};

export const TestPlanBuilder = ({
  input,
  plan,
  onChange,
}: TestPlanBuilderProps) => {
  const updateField = <Key extends keyof PlanInput>(
    key: Key,
    value: PlanInput[Key],
  ) => {
    if (value === input[key]) return;
    onChange({ ...input, [key]: value });
  };

  return (
    <section className="space-y-8 rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl shadow-sky-500/10 backdrop-blur-md lg:p-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-300">
          Plan interactivo
        </p>
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Ajusta el contexto y genera una estrategia de testing accionable
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-slate-300">
          Define tu realidad de entrega, riesgo y madurez. El motor calcula la
          mezcla de tipos de prueba, metas de cobertura, actividades clave y
          tácticas para ejecutar en los próximos sprints.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <SectionTitle title="Contexto del producto" />
          <label className="block text-sm font-medium text-slate-200">
            Tipo de iniciativa
            <select
              value={input.projectType}
              onChange={(event) =>
                updateField("projectType", event.target.value as ProjectType)
              }
              className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-white focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            >
              {Object.entries(PROJECT_OPTIONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Nivel de riesgo esperado
            <select
              value={input.riskLevel}
              onChange={(event) =>
                updateField("riskLevel", event.target.value as RiskLevel)
              }
              className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-white focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            >
              {Object.entries(RISK_OPTIONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="space-y-4">
          <SectionTitle title="Operación del equipo" />
          <label className="block text-sm font-medium text-slate-200">
            Cadencia de entrega
            <select
              value={input.cadence}
              onChange={(event) =>
                updateField("cadence", event.target.value as DeliveryCadence)
              }
              className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-white focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            >
              {Object.entries(CADENCE_OPTIONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Madurez del equipo
            <select
              value={input.teamMaturity}
              onChange={(event) =>
                updateField(
                  "teamMaturity",
                  event.target.value as TeamMaturity,
                )
              }
              className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-white focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            >
              {Object.entries(MATURITY_OPTIONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-white">
                ¿Hay superficie legada?
              </p>
              <p className="text-xs text-slate-400">
                Aplica si existen flujos heredados, integraciones antiguas o
                componentes críticos sin dueño claro.
              </p>
            </div>
            <button
              type="button"
              onClick={() => updateField("legacySurface", !input.legacySurface)}
              className={[
                "relative flex h-10 w-20 items-center rounded-full border border-white/10 px-1 transition-colors",
                input.legacySurface ? "bg-sky-500/40" : "bg-slate-900",
              ].join(" ")}
              aria-pressed={input.legacySurface}
            >
              <span
                className={[
                  "inline-block h-8 w-8 transform rounded-full bg-white transition-transform",
                  input.legacySurface ? "translate-x-10" : "translate-x-0",
                ].join(" ")}
              />
              <span className="sr-only">
                {input.legacySurface ? "Sí" : "No"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/70 p-6">
          <SectionTitle title="Mix recomendado de pruebas" />
          <p className="text-sm text-slate-300">
            Distribución sugerida considerando riesgo, cadencia y madurez. Ajusta
            tu inversión semanal comparando con la realidad actual del equipo.
          </p>
          <DistributionChart plan={plan.distribution} />

          <div className="mt-6 space-y-4">
            <SectionTitle title="Metas de cobertura y salud" />
            <ul className="space-y-3">
              {plan.coverageTargets.map((target) => (
                <li
                  key={target.name}
                  className="rounded-2xl border border-white/5 bg-white/[0.04] px-4 py-3 text-sm text-slate-200"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-white">{target.name}</p>
                    <Pill>{target.target}</Pill>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    {target.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <RiskBadge score={plan.riskScore} />

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <SectionTitle title="Resumen ejecutivo" />
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {plan.summary}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <SectionTitle title="Quality gates" />
            <ul className="mt-3 space-y-3 text-sm text-slate-200">
              {plan.qualityGates.map((gate) => (
                <li key={gate} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/40 text-[10px] font-semibold text-slate-900">
                    ✓
                  </span>
                  <span>{gate}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
          <SectionTitle title="Foco de automatización" />
          <ul className="mt-3 space-y-3 text-sm text-slate-200">
            {plan.automationFocus.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
          <SectionTitle title="Próximas actividades" />
          <ul className="mt-3 space-y-3 text-sm text-slate-200">
            {plan.keyActivities.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 flex-none rounded-full bg-fuchsia-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
