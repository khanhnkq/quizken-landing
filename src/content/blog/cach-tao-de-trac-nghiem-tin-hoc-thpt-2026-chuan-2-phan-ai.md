---
title: "Cách tạo đề trắc nghiệm Tin học THPT 2026 chuẩn 2 phần bằng AI"
description: "Hướng dẫn tạo đề trắc nghiệm Tin học THPT 2026 chuẩn Quyết định 764: 24 câu 4 lựa chọn, 6 câu Đúng/Sai theo định hướng, prompt mẫu và luyện đề Guest-First."
date: 2026-12-15
updated: 2026-12-15
slug: cach-tao-de-trac-nghiem-tin-hoc-thpt-2026-chuan-2-phan-ai
category: huong-dan
cover: /images/blog/cover_thpt2026.png
tags:
  - đề trắc nghiệm Tin học THPT 2026
  - tạo đề Tin học bằng AI
  - cấu trúc đề Tin học 2 phần
  - trắc nghiệm Đúng Sai Tin học
  - QuizKen THPT 2026
author: QuizKen Team
featured: false
---

Không ít giáo viên vẫn mặc định mọi môn trắc nghiệm THPT 2026 đều có 3 phần như Vật lý hay Sinh học. Với Tin học, giả định đó làm ma trận sai ngay từ đầu. Muốn **tạo đề trắc nghiệm Tin học THPT 2026** bằng AI, bạn cần khóa đúng cấu trúc 2 phần, đúng định hướng và kiểm chứng từng đoạn mã.

> **Tóm tắt nhanh (TL;DR):** Theo Quyết định 764/QĐ-BGDĐT, môn Tin học thi 50 phút; đề in gồm 24 câu nhiều lựa chọn và 6 câu Đúng/Sai. Thí sinh làm 2 câu chung cùng 2 câu theo định hướng đã học, tức 28 câu lớn được tính điểm. Môn này **không có Phần III trả lời ngắn**. QuizKen AI hỗ trợ tạo từng phần, nhưng người ra đề vẫn phải rà đáp án và code Python/SQL.

👉 **Tạo đề ngay:** [Mở QuizKen AI Generator](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=cach-tao-de-trac-nghiem-tin-hoc-thpt-2026-chuan-2-phan-ai) và dùng prompt mẫu ở mục 4.

## 1. Cấu trúc Tin học THPT 2026 khác môn Khoa học tự nhiên thế nào?

Bộ GD&ĐT cho biết các môn trắc nghiệm từ 2025 dùng tối đa 3 dạng: nhiều lựa chọn, Đúng/Sai và trả lời ngắn trong [thông báo về cấu trúc đề thi](https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html). “Tối đa” không đồng nghĩa mọi môn đều có đủ 3 phần; kỳ thi 2026 được xác nhận giữ ổn định trong [bản tin chính thức](https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/ky-thi-tot-nghiep-thpt-nam-2026-giu-on-dinh-mot-so-dieu-chinh-khong-anh-huong-toi-thi-sinh-226.html).

| Môn thi | Thời gian | Cấu trúc in trên đề | Câu được tính trong bài làm | Điểm cần nhớ |
|---|---:|---|---:|---|
| **Tin học** | 50 phút | 24 câu Phần I + 6 câu Đúng/Sai | 28 câu lớn | Làm 2 câu chung + 2 câu theo một định hướng; không trả lời ngắn |
| **Vật lý, Hóa học, Sinh học, Địa lý** | 50 phút | 18 câu + 4 Đúng/Sai + 6 trả lời ngắn | 28 câu lớn | Có Phần III điền đáp số |
| **Lịch sử, GDKT&PL, Công nghệ** | 50 phút | 24 câu + 4 Đúng/Sai | 28 câu lớn | Không trả lời ngắn |

Phần I gồm 24 câu, mỗi câu 0,25 điểm. Câu Đúng/Sai có 4 ý, chấm lũy tiến 0,1–0,25–0,5–1,0; thí sinh làm 4 câu phù hợp nên Phần II tối đa 4 điểm. [Hướng dẫn tổ chức thi 2026](https://xaydungchinhsach.chinhphu.vn/huong-dan-mot-so-noi-dung-to-chuc-ky-thi-tot-nghiep-thpt-2026-119260319122136277.htm) cảnh báo làm cả hai định hướng sẽ không được tính điểm các câu riêng.

## 2. Ba lỗi khiến đề Tin học do AI tạo bị lệch chuẩn

**Thứ nhất, AI thêm nhầm Phần III.** Prompt “tạo đề THPT format mới 3 phần” đúng với nhiều môn nhưng sai với Tin học. Nếu không ghi rõ “chỉ có 2 phần”, AI có thể tự thêm câu trả lời ngắn.

**Thứ hai, đề trộn hai định hướng.** Tin học GDPT 2018 có định hướng **Tin học ứng dụng** và **Khoa học máy tính**. Định hướng ứng dụng nhấn mạnh dùng công nghệ số trong học tập, công việc; Khoa học máy tính đi sâu vào thuật toán, lập trình và hệ thống. Đề luyện cần ghi rõ đối tượng thay vì bắt học sinh làm tất cả.

**Thứ ba, code “nhìn đúng” nhưng chạy sai.** Một khoảng thụt lề hoặc kiểu dữ liệu cũng đổi kết quả Python; câu SQL cũng có thể vô tình có hai phương án cùng đúng. Hãy chạy thử đoạn mã ngắn bằng [công cụ chạy Python online cho Tin học 10](/cong-cu/chay-code-python-online-tin-hoc-10) hoặc môi trường quen thuộc trước khi chốt đáp án.

## 3. Quy trình 5 bước tạo đề Tin học chuẩn bằng QuizKen AI

```mermaid
flowchart TD
    A["Bước 1: Chọn định hướng và phạm vi"] --> B["Bước 2: Khóa ma trận 24 câu MCQ và 4 câu Đúng/Sai"]
    B --> C["Bước 3: Tạo từng phần bằng QuizKen AI"]
    C --> D["Bước 4: Kiểm chứng code, đáp án, giải thích"]
    D --> E["Bước 5: Luyện online hoặc lưu vào kho"]
```

**Bước 1: Xác định người học.** Chốt định hướng, phạm vi lớp 10–11–12 và mục tiêu kiểm tra hay ôn tốt nghiệp. Nếu chưa có phân phối riêng, ưu tiên hệ nhị phân, mạng, an toàn thông tin và xử lý dữ liệu.

**Bước 2: Khóa ma trận theo bài làm thật.** Đề luyện cho một nhóm nên gồm **24 câu Phần I + 4 câu Phần II**. Trong 4 câu Phần II, giữ 2 câu chung và 2 câu đúng định hướng. Nếu in chung cho cả hai nhóm, phải hướng dẫn rõ mỗi thí sinh chỉ làm phần của mình.

**Bước 3: Tạo theo từng phần.** Chia prompt thành 12 câu MCQ đầu, 12 câu MCQ sau, rồi câu Đúng/Sai để giảm trùng ý và giữ cân đối nhận biết, thông hiểu, vận dụng.

**Bước 4: Kiểm chứng như người chấm đề.** Rà kiến thức, tính duy nhất của đáp án, khả năng chạy của code và lời giải loại nhiễu. Với câu Đúng/Sai, 4 ý phải cùng bám một ngữ liệu nhưng không làm lộ đáp án lẫn nhau.

**Bước 5: Luyện và phân tích câu sai.** Học sinh có thể làm thử trong [ngân hàng đề Tin học ôn thi THPT](/de-thi/tin-hoc/on-thi-thpt), khám phá [kho đề QuizKen](/kho-de), hoặc làm trước rồi đăng nhập sau để lưu điểm theo cơ chế trong bài [làm đề online không cần đăng nhập](/blog/lam-de-thi-thu-thpt-online-khong-can-dang-nhap-tu-luu-diem). Quan trọng hơn số đề đã làm là việc gom câu sai theo chủ đề để tạo vòng luyện tiếp theo.

## 4. Prompt mẫu cho từng phần đề Tin học

### Prompt Phần I: trắc nghiệm nhiều lựa chọn

```text
Tạo 12 câu trắc nghiệm Tin học THPT theo GDPT 2018, mỗi câu 4 phương án A-D và chỉ một đáp án đúng. Phạm vi: hệ nhị phân, mạng máy tính, an toàn thông tin, xử lý dữ liệu. Tỷ lệ: 5 nhận biết, 4 thông hiểu, 3 vận dụng. Viết tiếng Việt, kèm đáp án và giải thích tối đa 2 câu. Không tạo câu trả lời ngắn.
```

### Prompt Phần II: Đúng/Sai theo định hướng

```text
Tạo 2 câu Đúng/Sai môn Tin học THPT cho định hướng Khoa học máy tính. Mỗi câu có một ngữ liệu chung và 4 ý a, b, c, d. Chủ đề: thuật toán Python, danh sách/từ điển hoặc SQL cơ bản. Nếu có code, dùng Python 3, không cần thư viện ngoài. Ghi Đúng/Sai và giải thích ngắn từng ý; không trộn Tin học ứng dụng.
```

Với Tin học ứng dụng, đổi chủ đề sang bảng tính, bảo vệ dữ liệu, quản lý dự án số hoặc ứng dụng AI trong công việc.

## 5. Checklist trước khi phát đề

- **Ma trận:** 24 câu MCQ, đúng số câu Đúng/Sai theo định hướng, không Phần III.
- **Ngữ liệu:** sát học tập, dữ liệu và an toàn số; không bịa luật hay thông số kỹ thuật.
- **Code:** chạy được trên Python 3, đúng thụt lề, không phụ thuộc thư viện ngoài.
- **Đáp án:** mỗi câu MCQ chỉ một phương án đúng; mỗi ý Đúng/Sai có giải thích riêng.
- **Thời gian:** 50 phút cho bài mô phỏng đầy đủ; giảm tương ứng nếu chỉ luyện một phần.

## 6. Hạn mức QuizKen Free, BYOK và Pro cần biết

Hạn mức QuizKen App làm mới lúc **00:00 giờ Việt Nam (UTC+7)**. Gói Free/ngày: `quiz` 5, `file_quiz` 3, `prompt_enhance` 10, `quick_add` 10, `explanation` 5, `check_content` 5, `web_search` 3, `mindmap` 3, `chat` 10. Lưu trữ Free: 3 tài liệu, 20 quiz, 10 lượt lịch sử làm bài, 30 câu/đề, tệp 10 MB.

BYOK mở khóa `quiz`, `file_quiz`, `explanation`, `quick_add`, `check_content`, `mindmap`, `prompt_enhance`; không mở khóa `web_search`, `chat` hoặc lưu trữ. Nếu cần tạo nhiều vòng đề cho cả hai định hướng, giáo viên có thể cân nhắc [Pro Trial 14–42 ngày miễn phí](/pro-mien-phi), không cần thẻ tín dụng và không tự gia hạn.

Muốn **tạo đề trắc nghiệm Tin học THPT 2026** sát cấu trúc thật, hãy bắt đầu từ ma trận 2 phần, dùng AI tăng tốc soạn thảo nhưng giữ kiểm chứng code và đáp án như bước bắt buộc.

👉 **Thực hành ngay:** [Tạo đề Tin học THPT bằng QuizKen AI](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=cach-tao-de-trac-nghiem-tin-hoc-thpt-2026-chuan-2-phan-ai), rồi đối chiếu checklist ở mục 5 trước khi phát cho lớp.

## Câu hỏi thường gặp (FAQ)

### 1. Đề thi Tin học THPT 2026 có bao nhiêu câu?
Đề in có 24 câu Phần I và 6 câu Đúng/Sai Phần II. Thí sinh làm 2 câu chung và 2 câu theo định hướng đã học, nên bài làm tính điểm gồm 28 câu lớn trong 50 phút.

### 2. Môn Tin học có phần trả lời ngắn như Vật lý không?
Không. Tin học chỉ có trắc nghiệm nhiều lựa chọn và Đúng/Sai. Nếu AI tạo thêm Phần III trả lời ngắn, người ra đề cần loại phần đó khỏi ma trận mô phỏng chính thức.

### 3. Học sinh được trộn câu Khoa học máy tính và Tin học ứng dụng không?
Không nên hiểu là được trộn tự do. Trong 6 câu Phần II, có 2 câu chung, 2 câu cho Khoa học máy tính và 2 câu cho Tin học ứng dụng; thí sinh làm theo định hướng đã học.

### 4. Làm sao kiểm tra câu hỏi có đoạn code Python?
Chạy thử đoạn code trong Python 3, kiểm tra thụt lề, kiểu dữ liệu và kết quả đầu ra. Sau đó đối chiếu đáp án, đồng thời đảm bảo các phương án nhiễu không vô tình cho cùng một kết quả.
