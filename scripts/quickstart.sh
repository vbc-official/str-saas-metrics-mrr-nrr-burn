#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="377"
SKILL_SLUG="str-saas-metrics-mrr-nrr-burn"
REPO_URL="https://github.com/vbc-official/str-saas-metrics-mrr-nrr-burn.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Customer Billing Ledger" "Monthly subscription amounts by customer ID, plan tier, start/end dates, and discounts."
  printf '  - %s: %s\n' "Non-Recurring Revenue Tags" "Clear separation of setup fees, professional services, and pass-through usage."
  printf '  - %s: %s\n' "Cash Burn Statement" "Monthly operating cash outflow minus cash inflows (excluding financing proceeds)."
  printf '  - %s: %s\n' "Cohort Window" "Trailing 12-month (TTM) or quarterly evaluation period for retention and burn metrics."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Reconciled 12-month MRR/ARR waterfall bridge table"
  printf '%s\n' "2. [ ] Cohort-verified GRR, NRR, and logo churn summary"
  printf '%s\n' "3. [ ] Capital efficiency scorecard (Burn Multiple, Rule of 40, Magic Number)"
  printf '%s\n' "4. [ ] Metric definitions appendix documenting exact inclusion/exclusion rules"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
