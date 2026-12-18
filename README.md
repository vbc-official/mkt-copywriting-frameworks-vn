# Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-copywriting-frameworks-vn` | **Giấy phép:** MIT

Biên soạn nội dung bán hàng (Sales Copy) cho bài đăng mạng xã hội, quảng cáo Facebook/Google và trang đích (Landing Page) tiếng Việt bằng các cấu trúc kinh điển PAS, AIDA, BAB, 4P với văn phong tự nhiên, đánh trúng tâm lý mua hàng.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Cần viết bài quảng cáo (Ads Copy), bài bán hàng trên Fanpage hoặc nội dung Landing Page có tỷ lệ chuyển đổi cao.
- Bài viết hiện tại chỉ liệt kê tính năng kỹ thuật khô khan khiến khách hàng đọc lướt qua mà không cảm thấy cần mua.
- Cần tạo nhiều biến thể bài viết (A/B Testing) cho cùng một sản phẩm để tối ưu chi phí quảng cáo.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-copywriting-frameworks-vn` để thực hiện: Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Các mô hình tâm lý thuyết phục kinh điển: PAS (Problem - Agitate - Solve), AIDA (Attention - Interest - Desire - Action), BAB (Before - After - Bridge), FAB (Feature - Advantage - Benefit).
- Luật Quảng cáo 2012 và Luật sửa đổi 75/2025/QH15 (không nói quá công dụng, không gây hiểu nhầm thuốc/thực phẩm chức năng, minh bạch giá và điều kiện ưu đãi).
- Chính sách quảng cáo Meta Ads / Google Ads (hạn chế tuyên bố cam kết kết quả cá nhân, không công kích đặc điểm người dùng).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Sản phẩm/Dịch vụ & Giá bán** | Tên sản phẩm, tính năng chính, giá bán, ưu đãi hiện có và chính sách bảo hành/đổi trả. |
| **Nỗi đau & Mong muốn của khách** | Khách hàng đang khó chịu điều gì nhất và họ khao khát kết quả gì sau khi dùng? |
| **Bằng chứng tin cậy** | Số lượng đã bán, phản hồi khách hàng, chứng nhận chất lượng hoặc cam kết hoàn tiền. |
| **Vị trí sử dụng** | Bài chạy Facebook Ads, bài ghim Fanpage, hay nội dung Landing Page. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Sản phẩm/Dịch vụ & Giá bán": "<Tên sản phẩm, tính năng chính, giá bán, ưu đãi h>",
  "Nỗi đau & Mong muốn của khách": "<Khách hàng đang khó chịu điều gì nhất và họ khao>",
  "Bằng chứng tin cậy": "<Số lượng đã bán, phản hồi khách hàng, chứng nhận>",
  "Vị trí sử dụng": "<Bài chạy Facebook Ads, bài ghim Fanpage, hay nội>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Chuyển hóa Tính năng thành Lợi ích thực tế (FAB)
  - Liệt kê 3 tính năng cốt lõi (Feature) -> Cơ chế hoạt động (Advantage) -> Lợi ích chạm vào cuộc sống khách hàng (Benefit: tiết kiệm tiền, tiết kiệm thời gian, an tâm, đẹp hơn).
  - Gắn mỗi lợi ích với một tình huống đời thực cụ thể của khách hàng Việt Nam để người đọc dễ hình dung giá trị nhận được.

### Bước 2: Chọn cấu trúc phù hợp với Mức độ nhận thức khách hàng
  - Chọn PAS (Problem - Agitate - Solve) khi khách đang có nỗi đau cấp bách cần giải quyết ngay.
  - Chọn AIDA khi giới thiệu sản phẩm mới/chạy Ads tiếp cận khách lạnh; chọn BAB (Before - After - Bridge) cho sản phẩm tạo sự biến đổi rõ rệt (làm đẹp, giáo dục, nội thất, phần mềm).

### Bước 3: Viết Tiêu đề mở bài (Hook) và Thân bài mượt mà kiểu Việt Nam
  - Viết 3 phương án 2 dòng đầu (Trước nút 'Xem thêm') đánh vào: Câu hỏi trúng tim đen, Con số bất ngờ hoặc Sự thật ít người biết.
  - Viết thân bài tự nhiên như đang trò chuyện tư vấn 1-1, tránh dịch sát nghĩa từ tiếng Anh gây sượng.

### Bước 4: Chèn Bằng chứng xã hội, Xử lý rào cản và CTA rõ ràng
  - Đặt bằng chứng tin cậy (số liệu thực, trích dẫn khách hàng, chính sách dùng thử/bảo hành) ngay trước nút kêu gọi hành động để giảm rủi ro tâm lý.
  - Viết CTA cụ thể 1 hành động duy nhất (ví dụ: 'Nhắn tin ngay mã [X] để nhận tư vấn miễn phí' hoặc 'Đặt hàng tại link bên dưới').

### Bước 5: Rà soát ngôn từ pháp lý và Tinh gọn câu chữ
  - Cắt bỏ 20% từ thừa; kiểm tra lỗi chính tả, ngắt dòng thoáng mắt bằng gạch đầu dòng ASCII (`-`).
  - Rà soát thay thế các từ cấm quảng cáo ('dứt điểm 100%', 'tốt nhất thị trường', 'chữa khỏi') bằng cách diễn đạt trung thực đúng quy định.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Công thức Chuyển đổi Tính năng -> Lợi ích: '[Tính năng kỹ thuật] giúp bạn [Kết quả cụ thể] mà không cần [Nỗi khổ/Rào cản cũ]'.
- Quy tắc 2 Dòng đầu Facebook Ads: 100-140 ký tự đầu tiên quyết định 80% việc người dùng có bấm 'Xem thêm' hay lướt qua.
- Quy tắc 1 CTA duy nhất: Không bắt khách hàng vừa 'Nhắn tin' vừa 'Gọi hotline' vừa 'Bấm link web' vừa 'Đến cửa hàng' trong cùng 1 bài ngắn.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Khuấy sâu nỗi đau (Agitate) quá mức thành chê bai, miệt thị ngoại hình hoặc hù dọa người đọc (dễ bị khách ghét và vi phạm chính sách Ads).
- [!] Lạm dụng quá nhiều biểu tượng cảm xúc (icon/emoji) chớp nháy dày đặc làm bài viết trông thiếu chuyên nghiệp.
- [!] Viết toàn chữ hoa (ALL CAPS) cả đoạn dài gây cảm giác bị quát vào mặt.

### Checklist đầu ra bắt buộc
- [ ] Bảng chuyển đổi Tính năng - Lợi ích (FAB) cho sản phẩm mục tiêu.
- [ ] 2-3 phiên bản bài viết hoàn chỉnh theo các cấu trúc khác nhau (ví dụ: 1 bản PAS, 1 bản AIDA hoặc BAB) để chạy A/B test.
- [ ] 3 biến thể câu mở đầu (Hook) và 2 biến thể CTA tối ưu chuyển đổi.
- [ ] Checklist rà soát từ ngữ tuân thủ chính sách quảng cáo và Luật Quảng cáo.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-copywriting-frameworks-vn.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-copywriting-frameworks-vn` (Windows) hoặc `~/.gemini/config/plugins/mkt-copywriting-frameworks-vn` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-copywriting-frameworks-vn/` vào `.agents/skills/mkt-copywriting-frameworks-vn` hoặc `.claude/skills/mkt-copywriting-frameworks-vn`.

### Cấu trúc tệp trong Repository
```text
mkt-copywriting-frameworks-vn/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-copywriting-frameworks-vn/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
