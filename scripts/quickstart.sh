#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="168"
SKILL_SLUG="mkt-copywriting-frameworks-vn"
REPO_URL="https://github.com/vbc-official/mkt-copywriting-frameworks-vn.git"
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
  printf '  - %s: %s\n' "Sản phẩm/Dịch vụ & Giá bán" "Tên sản phẩm, tính năng chính, giá bán, ưu đãi hiện có và chính sách bảo hành/đổi trả."
  printf '  - %s: %s\n' "Nỗi đau & Mong muốn của khách" "Khách hàng đang khó chịu điều gì nhất và họ khao khát kết quả gì sau khi dùng?"
  printf '  - %s: %s\n' "Bằng chứng tin cậy" "Số lượng đã bán, phản hồi khách hàng, chứng nhận chất lượng hoặc cam kết hoàn tiền."
  printf '  - %s: %s\n' "Vị trí sử dụng" "Bài chạy Facebook Ads, bài ghim Fanpage, hay nội dung Landing Page."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng chuyển đổi Tính năng - Lợi ích (FAB) cho sản phẩm mục tiêu."
  printf '%s\n' "2. [ ] 2-3 phiên bản bài viết hoàn chỉnh theo các cấu trúc khác nhau (ví dụ: 1 bản PAS, 1 bản AIDA hoặc BAB) để chạy A/B test."
  printf '%s\n' "3. [ ] 3 biến thể câu mở đầu (Hook) và 2 biến thể CTA tối ưu chuyển đổi."
  printf '%s\n' "4. [ ] Checklist rà soát từ ngữ tuân thủ chính sách quảng cáo và Luật Quảng cáo."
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
