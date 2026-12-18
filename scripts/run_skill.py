#!/usr/bin/env python3
"""Python runner and input validator for mkt-copywriting-frameworks-vn."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "168",
  "slug": "mkt-copywriting-frameworks-vn",
  "title": "Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt",
  "description": "Biên soạn nội dung bán hàng (Sales Copy) cho bài đăng mạng xã hội, quảng cáo Facebook/Google và trang đích (Landing Page) tiếng Việt bằng các cấu trúc kinh điển PAS, AIDA, BAB, 4P với văn phong tự nhiên, đánh trúng tâm lý mua hàng.",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Sản phẩm/Dịch vụ & Giá bán",
      "detail": "Tên sản phẩm, tính năng chính, giá bán, ưu đãi hiện có và chính sách bảo hành/đổi trả."
    },
    {
      "field": "Nỗi đau & Mong muốn của khách",
      "detail": "Khách hàng đang khó chịu điều gì nhất và họ khao khát kết quả gì sau khi dùng?"
    },
    {
      "field": "Bằng chứng tin cậy",
      "detail": "Số lượng đã bán, phản hồi khách hàng, chứng nhận chất lượng hoặc cam kết hoàn tiền."
    },
    {
      "field": "Vị trí sử dụng",
      "detail": "Bài chạy Facebook Ads, bài ghim Fanpage, hay nội dung Landing Page."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Chuyển hóa Tính năng thành Lợi ích thực tế (FAB)",
      "actions": [
        "Liệt kê 3 tính năng cốt lõi (Feature) -> Cơ chế hoạt động (Advantage) -> Lợi ích chạm vào cuộc sống khách hàng (Benefit: tiết kiệm tiền, tiết kiệm thời gian, an tâm, đẹp hơn).",
        "Gắn mỗi lợi ích với một tình huống đời thực cụ thể của khách hàng Việt Nam để người đọc dễ hình dung giá trị nhận được."
      ]
    },
    {
      "stepTitle": "Chọn cấu trúc phù hợp với Mức độ nhận thức khách hàng",
      "actions": [
        "Chọn PAS (Problem - Agitate - Solve) khi khách đang có nỗi đau cấp bách cần giải quyết ngay.",
        "Chọn AIDA khi giới thiệu sản phẩm mới/chạy Ads tiếp cận khách lạnh; chọn BAB (Before - After - Bridge) cho sản phẩm tạo sự biến đổi rõ rệt (làm đẹp, giáo dục, nội thất, phần mềm)."
      ]
    },
    {
      "stepTitle": "Viết Tiêu đề mở bài (Hook) và Thân bài mượt mà kiểu Việt Nam",
      "actions": [
        "Viết 3 phương án 2 dòng đầu (Trước nút 'Xem thêm') đánh vào: Câu hỏi trúng tim đen, Con số bất ngờ hoặc Sự thật ít người biết.",
        "Viết thân bài tự nhiên như đang trò chuyện tư vấn 1-1, tránh dịch sát nghĩa từ tiếng Anh gây sượng."
      ]
    },
    {
      "stepTitle": "Chèn Bằng chứng xã hội, Xử lý rào cản và CTA rõ ràng",
      "actions": [
        "Đặt bằng chứng tin cậy (số liệu thực, trích dẫn khách hàng, chính sách dùng thử/bảo hành) ngay trước nút kêu gọi hành động để giảm rủi ro tâm lý.",
        "Viết CTA cụ thể 1 hành động duy nhất (ví dụ: 'Nhắn tin ngay mã [X] để nhận tư vấn miễn phí' hoặc 'Đặt hàng tại link bên dưới')."
      ]
    },
    {
      "stepTitle": "Rà soát ngôn từ pháp lý và Tinh gọn câu chữ",
      "actions": [
        "Cắt bỏ 20% từ thừa; kiểm tra lỗi chính tả, ngắt dòng thoáng mắt bằng gạch đầu dòng ASCII (`-`).",
        "Rà soát thay thế các từ cấm quảng cáo ('dứt điểm 100%', 'tốt nhất thị trường', 'chữa khỏi') bằng cách diễn đạt trung thực đúng quy định."
      ]
    }
  ],
  "rules": [
    "Công thức Chuyển đổi Tính năng -> Lợi ích: '[Tính năng kỹ thuật] giúp bạn [Kết quả cụ thể] mà không cần [Nỗi khổ/Rào cản cũ]'.",
    "Quy tắc 2 Dòng đầu Facebook Ads: 100-140 ký tự đầu tiên quyết định 80% việc người dùng có bấm 'Xem thêm' hay lướt qua.",
    "Quy tắc 1 CTA duy nhất: Không bắt khách hàng vừa 'Nhắn tin' vừa 'Gọi hotline' vừa 'Bấm link web' vừa 'Đến cửa hàng' trong cùng 1 bài ngắn."
  ],
  "pitfalls": [
    "Khuấy sâu nỗi đau (Agitate) quá mức thành chê bai, miệt thị ngoại hình hoặc hù dọa người đọc (dễ bị khách ghét và vi phạm chính sách Ads).",
    "Lạm dụng quá nhiều biểu tượng cảm xúc (icon/emoji) chớp nháy dày đặc làm bài viết trông thiếu chuyên nghiệp.",
    "Viết toàn chữ hoa (ALL CAPS) cả đoạn dài gây cảm giác bị quát vào mặt."
  ],
  "checklist": [
    "Bảng chuyển đổi Tính năng - Lợi ích (FAB) cho sản phẩm mục tiêu.",
    "2-3 phiên bản bài viết hoàn chỉnh theo các cấu trúc khác nhau (ví dụ: 1 bản PAS, 1 bản AIDA hoặc BAB) để chạy A/B test.",
    "3 biến thể câu mở đầu (Hook) và 2 biến thể CTA tối ưu chuyển đổi.",
    "Checklist rà soát từ ngữ tuân thủ chính sách quảng cáo và Luật Quảng cáo."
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
