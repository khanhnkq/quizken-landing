---
title: "Tạo Đề Đọc Điền Thông Báo, Tờ Rơi & Sắp Xếp Đoạn Văn Tiếng Anh AI"
description: "Hướng dẫn tạo đề đọc điền thông báo, tờ rơi, sắp xếp hội thoại/lá thư và đọc điền khuyết chuẩn format Tiếng Anh THPT 40 câu bằng AI miễn phí trên QuizKen."
date: 2026-12-08
updated: 2026-12-08
slug: tao-de-doc-dien-thong-bao-sap-xep-doan-van-tieng-anh-ai
category: tieng-anh
cover: /images/blog/english_test_format.png
tags:
  - đề đọc điền thông báo tờ rơi
  - sắp xếp đoạn văn tiếng Anh
  - đề tiếng Anh 40 câu GDPT 2018
  - CEFR B1 B2
  - QuizKen AI
author: QuizKen Team
featured: false
---

Từ khi đề thi tốt nghiệp THPT môn Tiếng Anh theo GDPT 2018 chuyển sang **40 câu trong 50 phút**, giáo viên và học sinh không còn ôn ngữ âm, trọng âm hay câu ngữ pháp rời rạc. Thay vào đó, đề mở đầu ngay bằng **đọc điền thông báo, tờ rơi** và **sắp xếp hội thoại, lá thư, đoạn văn**.

Điểm nghẽn khi tự luyện hoặc ra đề là thiếu văn bản thực tế đúng mức CEFR B1–B2 và đáp án nhiễu dễ bị lộ hoặc có hai thứ tự cùng đúng. Bạn có thể khắc phục bằng khung prompt khóa từng chỗ trống kết hợp rà ngữ liệu trên trình duyệt trước khi giao bài.

> **Tóm tắt nhanh (TL;DR):** Đề Tiếng Anh THPT format mới gồm **40 câu (50 phút, 0,25 điểm/câu)**: 12 câu đọc điền thông báo/tờ rơi, 5 câu sắp xếp hội thoại/thư/đoạn văn, 5 câu đọc điền khuyết thông tin và 18 câu đọc hiểu (8 + 10 câu). Bài viết cung cấp khung prompt chuẩn cho từng dạng bài, bảng kiểm soát bẫy và quy trình tạo đề AI miễn phí trên QuizKen.

👉 **Tạo đề ngay:** [Mở QuizKen AI Generator để tạo đề Tiếng Anh format mới](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=tao-de-doc-dien-thong-bao-sap-xep-doan-van-tieng-anh-ai) hoặc luyện thử tại [kho đề thi thử Tiếng Anh](/de-thi/tieng-anh).

## Cấu trúc 40 câu Tiếng Anh GDPT 2018 và lỗi AI hay gặp

Theo cấu trúc đề minh họa môn Tiếng Anh tốt nghiệp THPT của Bộ GD&ĐT áp dụng từ 2025, **40 câu hỏi** tập trung vào ngữ cảnh giao tiếp và đọc hiểu, phân hóa **22,5% Nhận biết – 37,5% Thông hiểu – 40% Vận dụng**.

| Nhóm dạng bài | Số câu | Trọng tâm kiểm tra | Lỗi hay gặp khi AI soạn thiếu khung |
| :--- | :---: | :--- | :--- |
| **Thông báo (Announcement)** | **6** | Từ loại, trật tự cụm danh từ, rút gọn mệnh đề quan hệ, giới từ, collocations | Đoạn quá dài hoặc 4 đáp án lệch nghĩa lộ liễu |
| **Tờ rơi / Quảng cáo (Leaflet)** | **6** | Lượng từ, cụm động từ, liên từ, từ nối, từ vựng chủ đề | Thiếu cụm từ tự nhiên; phương án nhiễu sai ngữ pháp rõ |
| **Sắp xếp hội thoại, thư, đoạn văn** | **5** | Mạch logic, từ nối chuyển ý, đại từ thay thế (`this`, `they`, `such`) | Tồn tại 2 thứ tự đều trôi nghĩa do thiếu từ neo |
| **Đọc điền khuyết (Reading Cloze)** | **5** | Cụm từ dài, mệnh đề quan hệ, mệnh đề phân từ, câu liên kết đoạn | Mệnh đề nhiễu vẫn hợp ngữ cảnh nếu không khóa logic |
| **Đọc hiểu (8 câu & 10 câu)** | **18** | Ý chính, chi tiết, đồng nghĩa/trái nghĩa, quy chiếu, suy luận, chèn câu | Đáp án đúng chép nguyên văn thay vì paraphrase B1–B2 |

Nếu chỉ nhập lệnh chung như *"Tạo đề tiếng Anh 40 câu THPT"*, AI dễ quay về dạng phát âm, trọng âm cũ. Cách hiệu quả hơn là tách prompt theo từng cụm dạng bài và khóa rõ mục tiêu ngữ pháp tại mỗi ô trống.

## Quy trình 5 bước tạo đề đọc điền và sắp xếp bằng AI

Thay vì ép AI sinh cả 40 câu một lượt dễ loãng ngữ cảnh, hãy tạo theo từng phần rồi ghép lại để kiểm soát sát trình độ lớp học.

```mermaid
flowchart TD
    A["Chọn cụm dạng bài và mức CEFR B1-B2"] --> B["Đặt chế độ en trên AI Prompt Enhancer"]
    B --> C["Chốt ngữ liệu thông báo, tờ rơi hoặc hội thoại"]
    C --> D["Khóa điểm ngữ pháp từng chỗ trống và bẫy nhiễu"]
    D --> E["Rà tính duy nhất của đáp án trước khi giao bài"]
```

Trên QuizKen, đặt đầu ra `en` (hoặc `auto` nếu prompt viết hoàn toàn bằng tiếng Anh) để giữ nguyên ngôn ngữ câu hỏi; xem thêm tại [cách viết prompt tạo đề tiếng Anh CEFR đọc hiểu bằng AI](/blog/cach-viet-prompt-tao-de-tieng-anh-cefr-doc-hieu-bang-ai).

## Bộ khung prompt thực chiến cho 3 dạng bài mới

Ba mẫu dưới đây dùng cho các phần hay mất điểm nhất; chỉ cần đổi chủ đề (*Green Living*, *AI in Classrooms*) và căn chỉnh vốn từ theo [bảng cấp độ từ vựng tiếng Anh CEFR A1–C2](/blog/tu-vung-tieng-anh-theo-cap-do-cefr).

### 1. Đọc điền Thông báo và Tờ rơi (12 câu)

Với Announcement và Leaflet, cần khóa độ dài 110–130 từ và chỉ định rõ từng ô trống:

```text
Create a 6-question Announcement Cloze (110-130 words, CEFR B1-B2) for Vietnamese Grade 12 students about a school green workshop. Test strictly:
(1) noun/adjective word form,
(2) noun phrase word order,
(3) reduced relative clause,
(4) preposition collocation,
(5) gerund or to-infinitive,
(6) contextual collocation.
Give 4 options (A-D) per blank with plausible distractors and short Vietnamese explanations.
```

Với Tờ rơi (Leaflet), giữ nguyên khung 6 ô nhưng đổi điểm kiểm tra sang **lượng từ (`other/another/the others`), cụm động từ, liên từ (`regardless of`, `instead of`) và từ vựng chủ đề**.

### 2. Sắp xếp hội thoại, lá thư và đoạn văn (5 câu)

Để tránh hai thứ tự cùng đúng, prompt cần ép AI gài **tín hiệu liên kết** như từ nối thứ tự, đại từ hồi chỉ hoặc cặp hỏi – đáp:

```text
Create 3 English ordering questions (CEFR B1-B2):
- Q1: a 3-turn or 5-turn dialogue (a-c or a-e).
- Q2: a semi-formal email (a-e, with greeting and sign-off).
- Q3: a 5-sentence paragraph on lifelong learning (a-e).
Ensure ONLY ONE order is valid using transitions, pronoun references, and cause-effect links. Provide 4 options (A-D) and explain anchor clues in Vietnamese.
```

Sau khi tạo xong, đọc thử **2 phương án nhiễu sát nhất** để chắc chắn không có hai câu thân bài hoán đổi được cho nhau. Khi cần luyện phản xạ điền từ tại chỗ, kết hợp [công cụ tạo bài tập điền từ Cloze Test tiếng Anh](/cong-cu/tao-bai-tap-dien-tu-cloze-test-tieng-anh) trên trình duyệt.

### 3. Đọc điền khuyết thông tin (5 câu)

Khác với Cloze 1 từ, dạng này kiểm tra mệnh đề hoàn chỉnh hoặc cụm từ dài. Hãy yêu cầu AI viết đoạn 180–200 từ trước rồi rút ra 5 chỗ trống:

```text
Write a 190-word passage (CEFR B2) about urban green spaces, then extract 5 blanks testing:
(1) active/passive clause,
(2) non-defining relative clause,
(3) participial or appositive phrase,
(4) cause-effect sentence link,
(5) main-clause completion matching subject agreement.
Provide 4 options (A-D) and Vietnamese notes explaining why distractors fail.
```

## Checklist rà đề và phân bổ 50 phút làm bài

Trước khi in đề hoặc giao bài online, kiểm tra nhanh 4 điểm sau:

1. **Tính duy nhất của đáp án:** Rà lại câu sắp xếp và mệnh đề điền khuyết để loại bẫy vô tình hợp nghĩa.
2. **Độ khó CEFR B1–B2:** Hạn chế từ hiếm C2 xuất hiện dày trong thông báo hay tờ rơi phổ thông.
3. **Phân bổ 50 phút:** Dành **8–10 phút** cho 12 câu thông báo/tờ rơi, **5–6 phút** cho 5 câu sắp xếp, **7–8 phút** cho 5 câu điền khuyết và **25 phút** cho 18 câu đọc hiểu.
4. **Hạn mức miễn phí và BYOK:** Tài khoản miễn phí trên QuizKen có **5 lượt tạo quiz**, **3 lượt tạo từ file**, **10 lượt AI Prompt Enhancer** và **5 lượt kiểm tra nội dung** mỗi ngày (làm mới lúc **00:00 UTC+7**). Cần soạn nhiều mã đề, bạn có thể gắn khóa Gemini API cá nhân (BYOK) để mở khóa **7 tác vụ AI** (`quiz`, `file_quiz`, `explanation`, `quick_add`, `check_content`, `mindmap`, `prompt_enhance`), hoặc dùng thử Pro miễn phí **14–42 ngày** không cần thẻ tín dụng.

👉 **Xem thêm bài trụ cột:** Tham khảo cách tạo câu hỏi đọc hiểu và tìm lỗi sai tại [Cách dùng AI tạo đề kiểm tra tiếng Anh chuẩn theo format minh họa mới](/blog/ai-tao-de-tieng-anh-format-moi).

## Câu hỏi thường gặp (FAQ)

### 1. Đề Tiếng Anh THPT format mới có còn câu phát âm và trọng âm không?
Từ năm 2025 theo GDPT 2018, đề thi 40 câu (50 phút) đã bỏ câu phát âm, trọng âm và lỗi sai đơn lẻ, chuyển sang thông báo, tờ rơi, sắp xếp hội thoại/văn bản và đọc hiểu.

### 2. Vì sao AI tạo câu sắp xếp đoạn văn hay bị hai đáp án đều đúng?
Do prompt thiếu yêu cầu gài từ nối hoặc đại từ thay thế giữa các câu thân bài. Hãy chỉ định mỗi câu có dấu hiệu liên kết hình thức và rà lại hai phương án nhiễu sát nhất.

### 3. Nên tạo cùng lúc 40 câu hay tách theo từng cụm dạng bài?
Nên tách theo từng cụm nhiệm vụ (Thông báo/Tờ rơi 12 câu, Sắp xếp 5 câu, Đọc điền khuyết 5 câu, Đọc hiểu 8 và 10 câu) để kiểm soát ngữ pháp từng ô và tránh lệch mức CEFR.

### 4. Tài khoản miễn phí trên QuizKen tạo được bao nhiêu đề tiếng Anh mỗi ngày?
Gói miễn phí có 5 lượt tạo quiz từ prompt, 3 lượt tạo từ file và 10 lượt tối ưu prompt mỗi ngày, tự động làm mới lúc 00:00 giờ Việt Nam (UTC+7). Giáo viên cần tạo nhiều hơn có thể gắn khóa Gemini API cá nhân (BYOK) để mở khóa 7 tác vụ AI.

### 5. Công cụ điền từ Cloze Test trình duyệt có giới hạn lượt dùng không?
Không. Công cụ tạo bài tập điền từ Cloze Test chạy trực tiếp trên trình duyệt, không tải dữ liệu lên máy chủ và không giới hạn số lượt sử dụng.
