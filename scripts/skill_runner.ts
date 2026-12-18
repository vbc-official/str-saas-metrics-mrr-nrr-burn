import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "377",
  "slug": "str-saas-metrics-mrr-nrr-burn",
  "title": "Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple",
  "description": "Standardizes SaaS revenue, retention, and capital-efficiency calculations including MRR/ARR bridges, Gross and Net Revenue Retention (GRR/NRR), Rule of 40, and Burn Multiple.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Customer Billing Ledger",
      "detail": "Monthly subscription amounts by customer ID, plan tier, start/end dates, and discounts."
    },
    {
      "field": "Non-Recurring Revenue Tags",
      "detail": "Clear separation of setup fees, professional services, and pass-through usage."
    },
    {
      "field": "Cash Burn Statement",
      "detail": "Monthly operating cash outflow minus cash inflows (excluding financing proceeds)."
    },
    {
      "field": "Cohort Window",
      "detail": "Trailing 12-month (TTM) or quarterly evaluation period for retention and burn metrics."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Clean Recurring vs Non-Recurring Revenue",
      "actions": [
        "Exclude implementation fees, consulting, hardware, and one-off credits from MRR and ARR totals.",
        "Normalize annual or multi-year contracts into monthly recurring run-rate (Contract Value / Months)."
      ]
    },
    {
      "stepTitle": "Build the MRR Movement Bridge",
      "actions": [
        "Decompose Ending MRR into Beginning MRR + New Logo MRR + Expansion MRR - Contraction MRR - Churned MRR.",
        "Verify that Ending MRR reconciles to the penny against active billing subscriptions at period close."
      ]
    },
    {
      "stepTitle": "Compute GRR and NRR",
      "actions": [
        "Calculate Gross Revenue Retention using only starting ARR, contraction, and churn (capped at 100%).",
        "Calculate Net Revenue Retention by adding expansion ARR from that exact starting cohort over the 12-month window."
      ]
    },
    {
      "stepTitle": "Calculate Burn Multiple and Rule of 40",
      "actions": [
        "Compute Net New ARR for the period (Ending ARR minus Beginning ARR) and divide Net Cash Burn by Net New ARR.",
        "Compute Rule of 40 as YoY ARR Growth (%) + Free Cash Flow Margin (%)."
      ]
    },
    {
      "stepTitle": "Benchmark and Flag Anomalies",
      "actions": [
        "Compare NRR, GRR, and Burn Multiple against stage benchmarks (Seed vs Series A/B).",
        "Highlight any single-customer concentration (> 10% of ARR) or pending renewals distorting the bridge."
      ]
    }
  ],
  "rules": [
    "Ending MRR = Beginning MRR + New + Expansion - Contraction - Churn; ARR = Ending MRR * 12.",
    "NRR = (Starting ARR + Expansion - Contraction - Churn) / Starting ARR; GRR = (Starting ARR - Contraction - Churn) / Starting ARR.",
    "Burn Multiple = Net Burn / Net New ARR (target < 1.5x at Series A/B, < 1.0x best-in-class)."
  ],
  "pitfalls": [
    "Annualizing a lumpy month of one-time services or pilot fees and reporting it as ARR.",
    "Calculating NRR using total current ARR in the numerator, which mixes in new logos and hides churn.",
    "Ignoring logo churn when expansion from a few large accounts keeps NRR above 100%."
  ],
  "checklist": [
    "Reconciled 12-month MRR/ARR waterfall bridge table",
    "Cohort-verified GRR, NRR, and logo churn summary",
    "Capital efficiency scorecard (Burn Multiple, Rule of 40, Magic Number)",
    "Metric definitions appendix documenting exact inclusion/exclusion rules"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
