---
name: str-saas-metrics-mrr-nrr-burn
description: >-
  Use when: Preparing monthly investor updates, board decks, or fundraising data rooms for B2B SaaS businesses. Standardizes SaaS revenue, retention, and capital-efficiency calculations including MRR/ARR bridges, Gross and Net Revenue Retention (GRR/NRR), Rule of 40, and Burn Multiple. Produces: Reconciled 12-month MRR/ARR waterfall bridge table. | Kích hoạt khi cần: Chuẩn hóa cách tính MRR, ARR, Net Revenue Retention và Burn Multiple SaaS - Thống nhất phương pháp tính doanh thu, giữ chân và hiệu quả vốn SaaS gồm cầu nối MRR/ARR, tỷ lệ giữ chân GRR/NRR, quy tắc Rule of 40 và chỉ số Burn Multiple..
---

# Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple (Chuẩn hóa cách tính MRR, ARR, Net Revenue Retention và Burn Multiple SaaS)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-saas-metrics-mrr-nrr-burn`
> **VI Summary:** Thống nhất phương pháp tính doanh thu, giữ chân và hiệu quả vốn SaaS gồm cầu nối MRR/ARR, tỷ lệ giữ chân GRR/NRR, quy tắc Rule of 40 và chỉ số Burn Multiple.

## 1. When to Use / Khi nào kích hoạt
- Preparing monthly investor updates, board decks, or fundraising data rooms for B2B SaaS businesses.
- Reconciling discrepancies between Stripe/billing exports, CRM bookings, and GAAP recognized revenue.
- Evaluating whether growth efficiency justifies increasing sales and marketing burn.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Distinguish contracted ARR, live recurring MRR, and one-time services so non-recurring revenue never inflates multiples.
- Measure NRR and GRR on true cohort or starting-ARR bases to prevent new logo growth from masking churn.
- Pair growth rate with Burn Multiple to evaluate how many net burn dollars are spent per dollar of Net New ARR.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Customer Billing Ledger** | Monthly subscription amounts by customer ID, plan tier, start/end dates, and discounts. |
| **Non-Recurring Revenue Tags** | Clear separation of setup fees, professional services, and pass-through usage. |
| **Cash Burn Statement** | Monthly operating cash outflow minus cash inflows (excluding financing proceeds). |
| **Cohort Window** | Trailing 12-month (TTM) or quarterly evaluation period for retention and burn metrics. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Ending MRR = Beginning MRR + New + Expansion - Contraction - Churn; ARR = Ending MRR * 12.
- NRR = (Starting ARR + Expansion - Contraction - Churn) / Starting ARR; GRR = (Starting ARR - Contraction - Churn) / Starting ARR.
- Burn Multiple = Net Burn / Net New ARR (target < 1.5x at Series A/B, < 1.0x best-in-class).

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Annualizing a lumpy month of one-time services or pilot fees and reporting it as ARR.
- [!] Calculating NRR using total current ARR in the numerator, which mixes in new logos and hides churn.
- [!] Ignoring logo churn when expansion from a few large accounts keeps NRR above 100%.

### Verification Checklist
- [ ] Reconciled 12-month MRR/ARR waterfall bridge table
- [ ] Cohort-verified GRR, NRR, and logo churn summary
- [ ] Capital efficiency scorecard (Burn Multiple, Rule of 40, Magic Number)
- [ ] Metric definitions appendix documenting exact inclusion/exclusion rules
