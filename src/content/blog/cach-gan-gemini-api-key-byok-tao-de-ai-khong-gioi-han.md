---
title: "Cách Gắn Gemini API Key (BYOK) Tạo Đề AI Không Giới Hạn Trên QuizKen"
description: "Hướng dẫn lấy và gắn Gemini API Key cá nhân (BYOK) trên QuizKen, bảo mật mã hóa server-side cùng bảng ranh giới các tác vụ AI mở khóa không giới hạn."
date: 2026-11-29
updated: 2026-11-29
slug: cach-gan-gemini-api-key-byok-tao-de-ai-khong-gioi-han
category: huong-dan
cover: /images/blog/cover_software2026.png
tags:
  - cách gắn gemini api key cá nhân
  - hướng dẫn byok quizken
  - tạo đề ai không giới hạn
  - gemini api key miễn phí
  - quota quizken
author: QuizKen Team
featured: false
---

Với người dùng phổ thông, gói miễn phí hàng ngày của QuizKen đã đủ cho nhu cầu ôn luyện đều đặn mỗi tối. Tuy nhiên, vào cao điểm soạn đề kiểm tra cho nhiều lớp học hoặc tuần ôn thi nước rút, nhu cầu tạo đề và giải thích AI tăng đột biến. Tính năng **BYOK (Bring Your Own Key — gắn Gemini API Key cá nhân)** giúp bạn mở khóa không giới hạn các tác vụ sinh đề cốt lõi mà không cần trả phí đăng ký hàng tháng.

> **Tóm tắt nhanh (TL;DR):** Gắn Gemini API Key cá nhân (BYOK) trong Cài đặt QuizKen giúp bạn mở khóa không giới hạn 6 tác vụ AI: quiz, file_quiz, quick_add, explanation, check_content và mindmap. Key được mã hóa an toàn trên máy chủ, còn dung lượng lưu trữ và web_search/chat vẫn giữ theo gói tài khoản.

👉 **Kích hoạt ngay trong 2 phút:** [Mở QuizKen AI Generator & Cài đặt tài khoản BYOK](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=byok_gemini_guide) hoặc xem lại quy trình nạp tài liệu tại [Tạo đề từ đa nguồn (YouTube, Web, Ảnh chụp, PDF)](/blog/tao-de-tu-da-nguon-youtube-web-anh-chup-de-cuong).

---

## 1. BYOK trên QuizKen mở khóa những gì và giữ nguyên giới hạn nào?

Khác với nhiều bài viết giới thiệu chung chung về công cụ BYOK, người dùng QuizKen cần nắm chính xác **ranh giới hạn mức** giữa các tác vụ chạy qua key Gemini cá nhân và các dịch vụ chạy trên hạ tầng máy chủ riêng của QuizKen. Toàn bộ định mức dưới đây áp dụng thống nhất theo hệ thống và tự động làm mới lúc **00:00 nửa đêm (giờ Việt Nam, UTC+7)**:

| Tác vụ / Tài nguyên trên QuizKen | Gói Free mặc định | Khi gắn Gemini API Key cá nhân (BYOK) | Ghi chú kỹ thuật & Giới hạn |
| :--- | :--- | :--- | :--- |
| **Tạo đề từ chủ đề (`quiz`)** | 5 lượt/ngày | **Không giới hạn** | Tối đa **30 câu hỏi/đề** |
| **Tạo đề từ file / ảnh / PDF (`file_quiz`)** | 3 lượt/ngày | **Không giới hạn** | Tối đa 4 ảnh hoặc 1 PDF **<= 10MB** |
| **Thêm nhanh câu hỏi (`quick_add`)** | 10 lượt/ngày | **Không giới hạn** | Dùng trong AI Co-Editor khi chỉnh đề |
| **Giải thích đáp án AI (`explanation`)** | 5 lượt/ngày | **Không giới hạn** | Sinh lời giải chi tiết từng câu |
| **Kiểm tra nội dung (`check_content`)** | 5 lượt/ngày | **Không giới hạn** | Rà soát, chuẩn hóa câu hỏi trong trình soạn |
| **Tạo sơ đồ tư duy (`mindmap`)** | 3 lượt/ngày | **Không giới hạn** | Vẫn tuân theo giới hạn lưu trữ mindmap của gói |
| **Tìm kiếm web AI (`web_search`)** | 3 lượt/ngày (Pro: 10) | **Giữ theo gói (3 Free / 10 Pro)** | Chạy bằng tín dụng tìm kiếm phía server |
| **Chat gia sư AI (`chat`)** | 10 lượt/ngày | **Giữ theo gói (10 lượt/ngày)** | Quản lý theo hạ tầng phiên chat server |
| **Lưu trữ (Knowledge Base / Quiz / Mindmap)** | 3 tài liệu KB, 20 quiz, 10 mindmap | **Giữ theo gói tài khoản** | Đề tạo xong vẫn xuất Word/PDF hoặc mở Live bình thường |

Ngoài ra, tính năng kiểm định chất lượng 2 tầng **Deep Verify** khi tạo đề tiêu tốn **0 lượt quota bổ sung**, giúp bạn yên tâm kiểm tra lại độ chính xác mà không lo hao hụt lượt dùng.

---

## 2. Cơ chế mã hóa và luồng xử lý BYOK bảo mật trên QuizKen

```mermaid
flowchart LR
    A["Bước 1: Lấy API Key từ Google AI Studio"] --> B["Bước 2: Dán & Test Key trong Cài đặt QuizKen"]
    B --> C["Bước 3: Mã hóa lưu trên máy chủ (Server-side Encryption)"]
    C --> D["Bước 4: Gọi tạo đề / Mindmap / Giải thích qua key cá nhân"]
    D --> E["Mở khóa không giới hạn 6 tác vụ Gemini AI"]
```

Khi bạn lưu API Key vào QuizKen, khóa không bị phơi lộ dạng văn bản thuần khi người dùng thao tác hàng ngày:
- **Kiểm tra định dạng & khoảng trắng trước khi lưu:** Giao diện tự động cảnh báo nếu key dính khoảng trắng thừa hoặc quá ngắn.
- **Nút Test Key xác thực kết nối:** Bạn có thể kiểm tra ngay xem key từ Google AI Studio có đang hoạt động bình thường hay đang hết hạn mức miễn phí của Google hay không.
- **Mã hóa phía máy chủ (server-side encryption):** Key được mã hóa an toàn trên máy chủ và chỉ hiển thị dạng che ký tự (masked) trong trang quản lý tài khoản; bạn có thể xóa hoặc thay key bất cứ lúc nào chỉ với 1 bấm.

---

## 3. Hướng dẫn 4 bước lấy và gắn Gemini API Key (BYOK) từ A–Z

### Bước 1: Tạo Gemini API Key miễn phí tại Google AI Studio

1. Truy cập Google AI Studio (`aistudio.google.com`) và đăng nhập bằng tài khoản Google cá nhân (nên dùng Gmail cá nhân vì một số tài khoản `.edu.vn` do nhà trường quản trị có thể bị tắt quyền tạo API).
2. Chọn mục **Get API key** -> **Create API key**.
3. Sao chép chuỗi ký tự vừa tạo (thường bắt đầu bằng `AIza...`) và lưu tạm ở nơi riêng tư, không chia sẻ lên mạng xã hội hay ảnh chụp màn hình công khai.

### Bước 2: Mở mục Cài đặt API Key trên QuizKen

1. Đăng nhập tài khoản của bạn trên [QuizKen](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=byok_gemini_guide).
2. Vào trang **Hồ sơ / Cài đặt (Profile & Settings)** và tìm thẻ **Quản lý API Key cá nhân (Gemini BYOK)**.

### Bước 3: Dán key, bấm Kiểm tra (Test) và Lưu

1. Dán mã API Key vừa sao chép vào ô nhập liệu dành cho nhà cung cấp **Google Gemini** (đảm bảo không thừa dấu cách ở đầu hoặc cuối chuỗi).
2. Nhấn nút **Kiểm tra (Test)** để xác nhận hệ thống kết nối thành công tới Gemini API.
3. Nhấn **Lưu API Key**. Từ lúc này, mỗi khi bạn tạo đề từ chủ đề, tải file PDF/ảnh, thêm nhanh câu hỏi trong Co-Editor, tạo lời giải hay vẽ AI Mindmap, hệ thống tự động sử dụng key cá nhân đã mã hóa của bạn và không còn đếm trừ vào hạn mức ngày Free nữa.

### Bước 4: Tối ưu quy trình khi kho lưu trữ Free đạt ngưỡng 20 đề

Do giới hạn lưu trữ gói Free là **20 bộ đề**, **10 sơ đồ tư duy** và **3 tài liệu Knowledge Base**, mẹo hay cho giáo viên dùng BYOK là:
- Xuất các bộ đề đã soạn xong ra file Word/PDF hoặc dùng [Công cụ trộn đề Word (.docx)](/cong-cu/chuyen-de-word-docx-sang-trac-nghiem) lưu trữ về máy tính sau khi giảng dạy xong để nhường chỗ trống cho chuyên đề tuần mới.
- Tham khảo thêm tổng quan các tính năng quản lý tài khoản và công cụ hỗ trợ tại [Trang Hướng dẫn sử dụng QuizKen](/howtouse) và [Kho đề cộng đồng](/kho-de).

👉 **Sẵn sàng tạo đề không giới hạn?** [Mở QuizKen AI Studio ngay](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=byok_gemini_guide) để gắn key và xuất bộ đề đầu tiên trong 30 giây.

---

## Câu hỏi thường gặp (FAQ)

### 1. Gắn Gemini API Key cá nhân trên QuizKen có an toàn không?
Có. API Key của bạn được kiểm tra hợp lệ và mã hóa ở phía máy chủ (server-side), không hiển thị lại chuỗi key gốc trên giao diện sau khi lưu và bạn có thể bấm xóa key khỏi tài khoản bất cứ lúc nào.

### 2. Sau khi gắn BYOK thì tôi có được dùng Web Search và Chat AI không giới hạn không?
Không. BYOK mở khóa không giới hạn 6 tác vụ AI chạy qua Gemini key của bạn gồm `quiz`, `file_quiz`, `quick_add`, `explanation`, `check_content` và `mindmap`. Các dịch vụ dùng hạ tầng server riêng là `web_search` (3 lượt/ngày ở Free, 10 lượt/ngày ở Pro), `chat` (10 lượt/ngày) và dung lượng lưu trữ (3 tài liệu KB, 20 quiz, 10 mindmap) vẫn giữ theo gói tài khoản.

### 3. Tại sao tôi gắn API Key từ email trường học (.edu.vn) lại báo lỗi không tạo được đề?
Một số quản trị viên Google Workspace giáo dục hoặc doanh nghiệp chặn quyền truy cập Google AI Studio đối với tài khoản nội bộ. Bạn chỉ cần dùng tài khoản Gmail cá nhân (`@gmail.com`) để tạo API Key mới rồi bấm nút Test trong Cài đặt QuizKen.

### 4. Tôi có bị giới hạn số câu mỗi đề hoặc dung lượng file PDF khi bật BYOK không?
Mỗi đề vẫn giữ giới hạn tối đa 30 câu hỏi/đề và file tải lên tối đa 10MB (hoặc 4 ảnh/lượt) để đảm bảo AI sinh câu hỏi ổn định, chuẩn cấu trúc 3 phần GDPT 2018 và không bị lỗi cắt ngang nội dung.
