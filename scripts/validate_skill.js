#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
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
