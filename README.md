# Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple (Chuẩn hóa cách tính MRR, ARR, Net Revenue Retention và Burn Multiple SaaS)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-saas-metrics-mrr-nrr-burn` | **License:** MIT

- **EN:** Standardizes SaaS revenue, retention, and capital-efficiency calculations including MRR/ARR bridges, Gross and Net Revenue Retention (GRR/NRR), Rule of 40, and Burn Multiple.
- **VI:** **Chuẩn hóa cách tính MRR, ARR, Net Revenue Retention và Burn Multiple SaaS** - Thống nhất phương pháp tính doanh thu, giữ chân và hiệu quả vốn SaaS gồm cầu nối MRR/ARR, tỷ lệ giữ chân GRR/NRR, quy tắc Rule of 40 và chỉ số Burn Multiple.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple** (**Chuẩn hóa cách tính MRR, ARR, Net Revenue Retention và Burn Multiple SaaS**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing monthly investor updates, board decks, or fundraising data rooms for B2B SaaS businesses.
- Reconciling discrepancies between Stripe/billing exports, CRM bookings, and GAAP recognized revenue.
- Evaluating whether growth efficiency justifies increasing sales and marketing burn.

**Sample Prompts (EN / VI):**
- *"Use `str-saas-metrics-mrr-nrr-burn` to execute Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple for my current project."*
- *"Áp dụng skill `str-saas-metrics-mrr-nrr-burn` (Chuẩn hóa cách tính MRR, ARR, Net Revenue Retention và Burn Multiple SaaS) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Distinguish contracted ARR, live recurring MRR, and one-time services so non-recurring revenue never inflates multiples.
- Measure NRR and GRR on true cohort or starting-ARR bases to prevent new logo growth from masking churn.
- Pair growth rate with Burn Multiple to evaluate how many net burn dollars are spent per dollar of Net New ARR.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Customer Billing Ledger** | Monthly subscription amounts by customer ID, plan tier, start/end dates, and discounts. |
| **Non-Recurring Revenue Tags** | Clear separation of setup fees, professional services, and pass-through usage. |
| **Cash Burn Statement** | Monthly operating cash outflow minus cash inflows (excluding financing proceeds). |
| **Cohort Window** | Trailing 12-month (TTM) or quarterly evaluation period for retention and burn metrics. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Customer Billing Ledger": "<Monthly subscription amounts by customer ID, pla>",
  "Non-Recurring Revenue Tags": "<Clear separation of setup fees, professional ser>",
  "Cash Burn Statement": "<Monthly operating cash outflow minus cash inflow>",
  "Cohort Window": "<Trailing 12-month (TTM) or quarterly evaluation >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Clean Recurring vs Non-Recurring Revenue
  - Exclude implementation fees, consulting, hardware, and one-off credits from MRR and ARR totals.
  - Normalize annual or multi-year contracts into monthly recurring run-rate (Contract Value / Months).

### Step 2: Build the MRR Movement Bridge
  - Decompose Ending MRR into Beginning MRR + New Logo MRR + Expansion MRR - Contraction MRR - Churned MRR.
  - Verify that Ending MRR reconciles to the penny against active billing subscriptions at period close.

### Step 3: Compute GRR and NRR
  - Calculate Gross Revenue Retention using only starting ARR, contraction, and churn (capped at 100%).
  - Calculate Net Revenue Retention by adding expansion ARR from that exact starting cohort over the 12-month window.

### Step 4: Calculate Burn Multiple and Rule of 40
  - Compute Net New ARR for the period (Ending ARR minus Beginning ARR) and divide Net Cash Burn by Net New ARR.
  - Compute Rule of 40 as YoY ARR Growth (%) + Free Cash Flow Margin (%).

### Step 5: Benchmark and Flag Anomalies
  - Compare NRR, GRR, and Burn Multiple against stage benchmarks (Seed vs Series A/B).
  - Highlight any single-customer concentration (> 10% of ARR) or pending renewals distorting the bridge.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Ending MRR = Beginning MRR + New + Expansion - Contraction - Churn; ARR = Ending MRR * 12.
- NRR = (Starting ARR + Expansion - Contraction - Churn) / Starting ARR; GRR = (Starting ARR - Contraction - Churn) / Starting ARR.
- Burn Multiple = Net Burn / Net New ARR (target < 1.5x at Series A/B, < 1.0x best-in-class).

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Annualizing a lumpy month of one-time services or pilot fees and reporting it as ARR.
- [!] Calculating NRR using total current ARR in the numerator, which mixes in new logos and hides churn.
- [!] Ignoring logo churn when expansion from a few large accounts keeps NRR above 100%.

### Verification Checklist
- [ ] Reconciled 12-month MRR/ARR waterfall bridge table
- [ ] Cohort-verified GRR, NRR, and logo churn summary
- [ ] Capital efficiency scorecard (Burn Multiple, Rule of 40, Magic Number)
- [ ] Metric definitions appendix documenting exact inclusion/exclusion rules

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-saas-metrics-mrr-nrr-burn.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-saas-metrics-mrr-nrr-burn` (Windows) or `~/.gemini/config/plugins/str-saas-metrics-mrr-nrr-burn` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-saas-metrics-mrr-nrr-burn/` into `.agents/skills/str-saas-metrics-mrr-nrr-burn` or `.claude/skills/str-saas-metrics-mrr-nrr-burn`.

### Repository Layout / Cấu trúc tệp
```text
str-saas-metrics-mrr-nrr-burn/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-saas-metrics-mrr-nrr-burn/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
