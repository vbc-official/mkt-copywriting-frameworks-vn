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
