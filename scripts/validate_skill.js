#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
