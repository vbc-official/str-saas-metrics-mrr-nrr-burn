#!/usr/bin/env python3
"""Python runner and input validator for str-saas-metrics-mrr-nrr-burn."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
