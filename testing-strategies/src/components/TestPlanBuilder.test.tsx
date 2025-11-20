import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TestPlanBuilder } from "@/components/TestPlanBuilder";
import { buildTestPlan, type PlanInput } from "@/lib/recommendations";

const buildInput = (partial: Partial<PlanInput> = {}): PlanInput => ({
  projectType: "web",
  riskLevel: "medio",
  cadence: "semanal",
  legacySurface: false,
  teamMaturity: "intermedio",
  ...partial,
});

describe("<TestPlanBuilder />", () => {
  it("muestra el resumen y metas de cobertura", () => {
    const input = buildInput();
    const plan = buildTestPlan(input);

    render(<TestPlanBuilder input={input} plan={plan} onChange={() => {}} />);

    expect(screen.getByText(plan.summary)).toBeInTheDocument();
    plan.coverageTargets.forEach((target) => {
      expect(screen.getByText(target.name)).toBeInTheDocument();
    });
  });

  it("notifica cuando se activa superficie legada", async () => {
    const user = userEvent.setup();
    const input = buildInput({ legacySurface: false });
    const plan = buildTestPlan(input);
    const handleChange = vi.fn();

    render(
      <TestPlanBuilder input={input} plan={plan} onChange={handleChange} />,
    );

    const toggle = screen.getByRole("button", { name: /no/i });
    await user.click(toggle);

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith({
      ...input,
      legacySurface: true,
    });
  });
});
