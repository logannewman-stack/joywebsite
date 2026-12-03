import type { Scope } from "@/lib/behaviour";

/**
 * The illustrative operating picture ("Try the numbers"). A port of the approved
 * design's script: same inputs, limits, formula, rounding and wording. It is an
 * education-only illustration; nothing is submitted or stored.
 */
export function initCalculator(root: HTMLElement, scope: Scope) {
  const model = root.querySelector<HTMLFormElement>("#hygieneModel");
  if (!model) return;

  const byId = (id: string) => root.querySelector<HTMLElement>(`#${id}`);
  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));
  const val = (id: string, min: number, max: number) => clamp(parseFloat((byId(id) as HTMLInputElement | null)?.value ?? ""), min, max);
  const currency = (v: number) => (v < 0 ? "-$" : "$") + Math.round(Math.abs(v)).toLocaleString("en-US");

  function updateModel() {
    const weekly = val("weekly", 0, 5000),
      avg = val("avg", 0, 10000),
      weeks = val("weeks", 1, 52),
      cost = val("cost", 0, 120) / 100;
    const additional = val("growthCollections", 0, 10000000),
      additionalExpense = val("growthExpenses", 0, 10000000);
    const flow = val("flowPct", 0, 100) / 100,
      multiple = val("multiple", 1, 15);
    const currentCollections = weekly * avg * weeks;
    const currentExpense = currentCollections * cost;
    const currentContribution = currentCollections - currentExpense;
    const improvedCollections = currentCollections + additional;
    const improvedExpenses = currentExpense + additionalExpense;
    const improvedContribution = improvedCollections - improvedExpenses;
    const delta = improvedContribution - currentContribution;
    const changeEBITDA = delta * flow;
    const valueSensitivity = changeEBITDA * multiple;
    const margin = (a: number, b: number) => (a > 0 ? ((100 * b) / a).toFixed(1) + "% contribution" : "Not meaningful");
    const signedMoney = (n: number) => (n > 0 ? "+" : n < 0 ? "-" : "") + currency(Math.abs(n));
    // Only touch text that changes, so the live region announces real changes and nothing else.
    const assign = (id: string, value: string) => {
      const el = byId(id);
      if (el && el.textContent !== value) el.textContent = value;
    };
    assign("annualCollections", currency(currentCollections));
    assign("annualExpenses", currency(currentExpense));
    assign("deptContribution", currency(currentContribution));
    assign("currentMargin", margin(currentCollections, currentContribution));
    assign("improvedCollections", currency(improvedCollections));
    assign("improvedExpenses", currency(improvedExpenses));
    assign("improvedContribution", currency(improvedContribution));
    assign("improvedMargin", margin(improvedCollections, improvedContribution));
    assign("contributionChange", signedMoney(delta));
    root.querySelector(".gain-highlight")?.classList.toggle("negative", delta < 0);
    assign(
      "growthExplanation",
      signedMoney(additional) + " collections with " + signedMoney(additionalExpense) + " in additional operating expenses.",
    );
    assign("ebitdaChange", signedMoney(changeEBITDA));
    assign("valueChange", signedMoney(valueSensitivity));
    assign(
      "evSensitivity",
      "Assuming " +
        (flow * 100).toFixed(0) +
        "% of the departmental contribution change translates into sustainable practice adjusted EBITDA and a hypothetical " +
        multiple.toFixed(multiple % 1 ? 1 : 0) +
        "x multiple. This is a sensitivity illustration, not a valuation, forecast, or guaranteed outcome.",
    );
  }

  scope.on(model, "input", updateModel);
  scope.on(model, "submit", (e: Event) => e.preventDefault());
  updateModel();
}
