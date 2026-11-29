---
title: "Tạo Đề Từ Đa Nguồn (YouTube, Web, Ảnh, PDF) & Mở Khóa BYOK Trên QuizKen"
description: "Hướng dẫn tạo đề thi 30 giây từ link YouTube, URL web, 4 ảnh chụp đề cương hoặc PDF 10MB trên QuizKen; kèm cách gắn Gemini API Key (BYOK) dùng không giới hạn."
date: 2026-11-29
updated: 2026-11-29
slug: tao-de-tu-da-nguon-youtube-web-anh-chup-de-cuong
category: huong-dan
cover: /images/blog/cach-lay-transcript-tao-cau-hoi-trac-nghiem-tu-video-youtube.png
tags:
  - tạo đề từ youtube
  - tạo đề từ ảnh chụp đề cương
  - tạo đề từ pdf 10mb
  - gemini api key byok quizken
  - ôn thi chủ động active recall
author: QuizKen Team
featured: false
---

Học sinh và giáo viên hiếm khi chỉ có một định dạng tài liệu duy nhất: bài giảng thì nằm trên YouTube, tài liệu tham khảo là một đường link web, đề cương trên lớp lại là vài trang ảnh chụp vội hay file PDF giáo trình. Thay vì phải ngồi gõ lại từng dòng hay tách phụ đề thủ công, **QuizKen** cho phép nạp trực tiếp cả 4 loại nguồn dữ liệu đầu vào vào cùng một trình tạo đề AI.

> **Tóm tắt nhanh (TL;DR):** QuizKen hỗ trợ tạo đề từ chủ đề, link YouTube, URL web, tối đa 4 ảnh chụp đề cương hoặc 1 file PDF (<= 10MB). Khách có thể làm và chấm bài ngay rồi lưu bằng đăng nhập 1 chạm, còn gắn Gemini API Key (BYOK) mở khóa không giới hạn lượt tạo đề.

👉 **Thử nạp tài liệu ngay:** [Tạo đề trắc nghiệm đa nguồn trên QuizKen AI Generator](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=multi_source_byok) hoặc xem thêm [Hướng dẫn sử dụng QuizKen từ A–Z](/howtouse).

---

## 1. QuizKen AI nhận những nguồn tài liệu nào? (Giới hạn thực tế)

Để tránh lỗi quá tải khi xử lý tài liệu lớn và đảm bảo độ chính xác của câu hỏi sinh ra, bạn nên nắm rõ bảng định mức và đầu vào thực tế của hệ thống:

| Nguồn đầu vào | Quy chuẩn & Giới hạn kỹ thuật | Phù hợp cho tình huống nào? |
| :--- | :--- | :--- |
| **Chủ đề / Ghi chú (Topic/Notes)** | Nhập trực tiếp prompt hoặc dán ghi chú bài học | Muốn luyện nhanh 1 chương cụ thể chuẩn 3 phần GDPT 2018 |
| **Link bài giảng YouTube** | Dán trực tiếp URL video bài giảng có nội dung/phụ đề | Tự kiểm tra kiến thức ngay sau khi xem video ôn thi dài 1–2 tiếng |
| **Link bài viết / Tài liệu Web (URL)** | Dán URL trang web học thuật hoặc bài tổng hợp | Biến bài đọc dài thành bộ 15–30 câu kiểm tra đọc hiểu |
| **Ảnh chụp đề cương / Sách vở** | Tải lên tối đa **4 ảnh** mỗi lượt | Chụp ảnh vở ghi trên lớp, bảng tóm tắt hoặc tờ đề cương giấy |
| **Tài liệu PDF / Giáo trình** | Tối đa **1 file PDF (<= 10MB)** mỗi lượt; tối đa **3 tài liệu** trong Kho Kiến thức (gói Free) | Tạo bộ đề bám sát 100% slide hoặc tài liệu nội bộ |

Mỗi bộ đề tạo ra hỗ trợ tối đa **30 câu hỏi/đề**, kèm tùy chọn **Deep Verify** (quy trình kiểm định 2 tầng giúp rà lại câu hỏi và đáp án — **0 tốn thêm quota**). Nếu bạn muốn tìm hiểu thêm mẹo xử lý transcript thủ công cho các nguồn video đặc thù, có thể tham khảo bài [Cách lấy transcript và tạo câu hỏi trắc nghiệm từ video YouTube](/blog/cach-lay-transcript-tao-cau-hoi-trac-nghiem-tu-video-youtube).

---

## 2. Quy trình tạo đề từ đa nguồn và biến thành Mindmap + Thẻ trực quan

```mermaid
flowchart LR
    A["Chọn nguồn: Text, YouTube, Web URL, 4 Ảnh hoặc PDF <=10MB"] --> B["Chọn số câu (tối đa 30) & định dạng đề"]
    B --> C["AI sinh đề + Selective Visuals (Timeline, Compare, Canvas, Flow)"]
    C --> D["Tùy chọn Deep Verify (2 tầng, 0 tốn quota)"]
    D --> E["Làm bài, lưu Sổ tay lỗi sai & vẽ AI Mindmap Heatmap"]
```

### Bước 1: Chọn đúng tab nguồn dữ liệu tại AI Generator

Truy cập [QuizKen AI Generator](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=multi_source_byok) và chọn một trong các nguồn phù hợp:
- **Gõ chủ đề hoặc dán ghi chú:** Phù hợp khi bạn cần AI tự xây dựng câu hỏi theo ma trận môn học (ví dụ: *"Hóa 12 Este - Lipit, 20 câu gồm 4 câu Đúng/Sai 4 ý"*).
- **Dán link YouTube hoặc Web URL:** Hệ thống đọc nội dung chính từ đường dẫn để chuyển hóa thành câu hỏi kiểm tra trí nhớ chủ động (Active Recall).
- **Tải ảnh chụp hoặc file PDF:** Kéo thả tối đa **4 ảnh chụp đề cương** hoặc **1 file PDF dung lượng <= 10MB**. Với ảnh chụp vở viết tay hay sách giáo khoa, nên chụp thẳng góc và đủ sáng để OCR đọc chính xác công thức và số liệu.

### Bước 2: Tùy chỉnh cấu trúc và kích hoạt Selective Visuals

Khi tạo câu hỏi, bạn có thể chọn số câu (tối đa **30 câu/đề**) và dạng thức câu hỏi (Nhiều lựa chọn, Đúng/Sai 4 ý, Trả lời ngắn). Điểm mới giúp bài ôn thi đỡ nhàm chán là **Selective Question Visuals**: hệ thống chọn lọc tự động các câu phù hợp để kèm sơ đồ trực quan gồm **Timeline** (dòng thời gian cho Lịch sử/Văn học), **Compare** (bảng đối chiếu 2 khái niệm), **Canvas** (hình minh họa trực quan) và **Flow** (luồng quy trình cho Sinh học/Tin học/Hóa học).

### Bước 3: Kiểm định đáp án với Deep Verify (0 extra quota)

Sau khi đề xuất hiện, nếu là đề có tính toán hoặc mệnh đề Đúng/Sai nhiều tầng bẫy, hãy bật **Deep Verify**. Cơ chế **2-stage critic** sẽ đối chiếu chéo câu hỏi với đáp án đã sinh để phát hiện lỗi logic hoặc câu tối nghĩa mà **không trừ thêm lượt quota** trong ngày của bạn.

### Bước 4: Chơi thử ngay cả khi chưa đăng nhập & chuyển sang AI Mindmap

- **Trải nghiệm Khách (Guest) & lưu kết quả 1 chạm:** Với các đề công khai hoặc đề mẫu (demo) trên [Kho đề cộng đồng QuizKen](/kho-de) và [Ngân hàng đề thi](/de-thi), bạn có thể vào làm bài và chấm điểm ngay mà không bị chặn tường đăng nhập. Sau khi xem điểm, chỉ cần **đăng nhập 1 chạm**, toàn bộ kết quả chấm và các câu làm sai sẽ được tự động lưu về tài khoản để đưa vào Sổ tay lỗi sai.
- **Vẽ AI Mindmap kèm Mastery Heatmap:** Từ cùng nguồn tài liệu hoặc sau khi làm bài xong, bạn có thể tạo sơ đồ tư duy AI (gói Free có **3 lượt mindmap/ngày**). Bản đồ sẽ tô màu **Mastery Heatmap** dựa trên tỷ lệ đúng/sai ở từng nhánh kiến thức để bạn biết ngay mảng nào đang yếu. Xem chi tiết tại [Cách tạo sơ đồ tư duy Mindmap từ PDF bằng AI miễn phí](/blog/cach-tao-so-do-tu-duy-mindmap-tu-pdf-ai-mien-phi-2026).

---

## 3. Hạn mức Free hàng ngày và Cách mở khóa không giới hạn bằng BYOK

Mọi tài khoản miễn phí trên QuizKen đều nhận gói hạn mức hàng ngày khá rộng rãi và **reset tự động lúc 00:00 (UTC+7 — giờ Việt Nam)**. Tuy nhiên, vào giai đoạn ôn thi nước rút hoặc khi giáo viên soạn đề cho nhiều khối lớp cùng lúc, tính năng **BYOK (Bring Your Own Key — gắn Gemini API Key cá nhân)** là lựa chọn cực kỳ kinh tế.

Bảng đối chiếu chính xác giữa **Gói Free** và **Free + BYOK** trên QuizKen:

| Tính năng / Tác vụ | Gói Free (Reset 00:00 UTC+7) | Khi gắn Gemini API Key cá nhân (BYOK) |
| :--- | :--- | :--- |
| **Tạo đề từ chủ đề (`quiz`)** | 5 lượt/ngày | **Không giới hạn** |
| **Tạo đề từ file / PDF / ảnh (`file_quiz`)** | 3 lượt/ngày | **Không giới hạn** |
| **Thêm nhanh câu hỏi (`quick_add`)** | 10 lượt/ngày | **Không giới hạn** |
| **Giải thích chi tiết AI (`explanation`)** | 5 lượt/ngày | **Không giới hạn** |
| **Kiểm tra nội dung (`check_content`)** | 5 lượt/ngày | **Không giới hạn** |
| **Tạo sơ đồ tư duy (`mindmap`)** | 3 lượt/ngày | **Không giới hạn** |
| **Tìm kiếm web AI (`web_search`)** | 3 lượt/ngày (Pro: 10 lượt/ngày) | Giữ theo gói tài khoản (3 Free / 10 Pro) |
| **Chat gia sư AI (`chat`)** | 10 lượt/ngày | Giữ theo gói tài khoản |
| **Kho Kiến thức (Knowledge Base)** | Tối đa 3 tài liệu (<= 10MB/file) | Giữ theo gói tài khoản |

### Lưu ý bảo mật và cách gắn BYOK đúng chuẩn

1. **Bảo mật mã hóa trên máy chủ:** Gemini API Key cá nhân bạn nhập vào phần Cài đặt được **mã hóa phía server-side** (không lộ key dạng văn bản thuần khi gọi API trên trình duyệt).
2. **Phần nào vẫn giữ định mức gói?** Các tác vụ sử dụng hạ tầng tìm kiếm web (`web_search`), chat phiên máy chủ (`chat`) và dung lượng lưu trữ Kho Kiến thức (3 tài liệu ở gói Free) vẫn tính theo gói tài khoản hiện tại. Mọi tác vụ chạy trực tiếp qua key Gemini của bạn (`quiz`, `file_quiz`, `quick_add`, `explanation`, `check_content`, `mindmap`) được mở khóa không giới hạn.

Nếu bạn muốn xem thêm các nền tảng khác hỗ trợ nhập khóa API cá nhân và mẹo lấy key từ Google AI Studio, đọc thêm bài [Top 6 web tạo trắc nghiệm AI hỗ trợ gắn Gemini API Key cá nhân](/blog/top-6-web-tao-trac-nghiem-ai-ho-tro-gan-gemini-api-key-ca-nhan-2026).

👉 **Bắt đầu ngay:** [Dán link YouTube, Web hoặc tải PDF lên QuizKen AI Generator](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=multi_source_byok) và kết hợp thêm [Công cụ trộn đề trắc nghiệm online](/cong-cu/tron-de-trac-nghiem-online) khi cần xuất nhiều mã đề cho lớp học.

---

## Câu hỏi thường gặp (FAQ)

### 1. Tôi có thể tải tối đa bao nhiêu ảnh chụp đề cương hoặc dung lượng PDF bao nhiêu mỗi lần tạo đề?
Mỗi lượt tạo đề từ tài liệu, QuizKen hỗ trợ tối đa 4 hình ảnh chụp đề cương/vở ghi hoặc 1 file PDF có dung lượng không quá 10MB, tạo ra tối đa 30 câu hỏi cho mỗi đề.

### 2. Gắn Gemini API Key cá nhân (BYOK) có mở khóa cả Web Search và Chat AI không?
Không. BYOK mở khóa không giới hạn 6 tác vụ chạy qua Gemini key của bạn gồm: tạo đề từ chủ đề (`quiz`), tạo đề từ file (`file_quiz`), thêm nhanh câu hỏi (`quick_add`), giải thích AI (`explanation`), kiểm tra nội dung (`check_content`) và tạo Mindmap (`mindmap`). Các tác vụ chạy trên hạ tầng máy chủ riêng như `web_search` (3 lượt Free / 10 lượt Pro mỗi ngày), `chat` (10 lượt/ngày) và giới hạn 3 tài liệu Knowledge Base vẫn giữ theo gói tài khoản.

### 3. Người dùng chưa đăng nhập (Guest) có làm bài và lưu điểm được không?
Có. Khách vãng lai có thể làm bài và xem điểm chấm ngay lập tức với các đề công khai hoặc đề mẫu (demo). Ngay sau khi chấm xong, bạn chỉ cần đăng nhập 1 chạm là hệ thống tự động lưu lại lịch sử lần làm bài và đồng bộ câu sai vào tài khoản.

### 4. Hạn mức miễn phí hàng ngày trên QuizKen được làm mới vào lúc mấy giờ?
Toàn bộ các lượt hạn mức ngày (`quiz`, `file_quiz`, `quick_add`, `explanation`, `check_content`, `web_search`, `chat`, `mindmap`) được hệ thống reset tự động vào lúc 00:00 nửa đêm theo múi giờ Việt Nam (UTC+7).

### 5. Tính năng Deep Verify kiểm tra lại đáp án có làm tốn thêm lượt tạo đề không?
Không. Deep Verify sử dụng quy trình kiểm định 2 tầng (2-stage critic) để rà soát lỗi logic và độ chính xác đáp án với mức tiêu hao là 0 lượt quota bổ sung.
