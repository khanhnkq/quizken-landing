---
title: "Prompt tạo đề tiếng Anh AI theo CEFR, đọc hiểu đúng cấp độ"
description: "Viết prompt tạo đề tiếng Anh AI đúng ngôn ngữ, cấp CEFR và kỹ năng đọc hiểu. Dùng gợi ý english_lang, tránh lệch ngôn ngữ và tạo quiz ngay hôm nay."
date: 2026-12-06
updated: 2026-12-06
slug: cach-viet-prompt-tao-de-tieng-anh-cefr-doc-hieu-bang-ai
category: tieng-anh
cover: /images/blog/cover_english.png
tags:
  - prompt tiếng Anh
  - CEFR
  - đọc hiểu tiếng Anh
  - AI tạo đề
  - IELTS
author: QuizKen Team
featured: false
---

Bạn nhập “IELTS B2 reading” hoặc “English grammar conditionals” nhưng không muốn nhận câu lệnh viết lại bằng tiếng Việt? Khi luyện ngoại ngữ, việc giữ đúng ngôn ngữ đầu vào giúp prompt, câu hỏi và phương án lựa chọn nhất quán hơn.

AI Prompt Enhancer của QuizKen có cơ chế nhận diện ngôn ngữ xác định khi chọn `auto`; nếu bạn chọn `en`, công cụ đặt rõ tiếng Anh là ngôn ngữ đầu ra. Prompt Coach còn nhận diện nhóm `english_lang` để gợi ý phạm vi và kiểu câu hỏi phù hợp.

> **Tóm tắt nhanh (TL;DR):** Với đề tiếng Anh, ghi cấp độ CEFR hoặc mục tiêu, kỹ năng cần luyện, chủ điểm và dạng câu hỏi. Chọn `auto` để nhận diện ngôn ngữ prompt hoặc `en` để yêu cầu tiếng Anh tường minh; sau đó kiểm tra ngữ liệu và phương án nhiễu.

👉 **Thử ngay:** [Mở QuizKen và tạo đề tiếng Anh bằng AI](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=cach-viet-prompt-tao-de-tieng-anh-cefr-doc-hieu-bang-ai).

## Viết prompt theo cấp độ và kỹ năng, không chỉ ghi tên kỳ thi

Một yêu cầu như “IELTS B2 reading” có thể được làm rõ bằng cách nêu chủ đề văn bản, loại câu hỏi và độ dài mong muốn. Từ “reading” chỉ cho biết kỹ năng, còn mục tiêu đọc hiểu ý chính, tìm chi tiết hay suy luận sẽ dẫn đến bộ câu hỏi khác nhau.

Khung CEFR mô tả năng lực ngôn ngữ qua sáu mức A1 đến C2, được chia thành người dùng cơ bản, độc lập và thành thạo. [Hệ thống mức độ chính thức của Hội đồng Châu Âu](https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions) dùng các mô tả năng lực có thể làm được, chứ không quy định một số lượng từ vựng duy nhất cho từng người học. Vì vậy, hãy dùng cấp độ để định hướng độ khó, rồi ghi rõ yêu cầu bài tập.

| Mục đích | Prompt nên nêu | Ví dụ hướng câu hỏi |
| --- | --- | --- |
| Đọc hiểu ý chính | Cấp độ, chủ đề và thông tin trọng tâm | Chọn tiêu đề phù hợp với đoạn văn |
| Tìm chi tiết | Vị trí dữ kiện và cách diễn đạt lại | Chọn câu diễn đạt đúng thông tin |
| Suy luận | Cơ sở suy luận và giới hạn suy đoán | Kết luận nào được hỗ trợ bởi văn bản |
| Tìm lỗi sai | Chủ điểm ngữ pháp và kiểu lỗi | Chọn phần sai trong câu |
| Collocations | Chủ đề, ngữ cảnh và từ loại | Chọn cụm từ tự nhiên trong câu |

Ví dụ cụ thể: “Create a B1 reading quiz about sustainable travel, with one short passage and 8 multiple-choice questions on main idea, detail and inference. Use paraphrased distractors, keep the vocabulary suitable for B1, and include a concise explanation for each answer.” Câu này khóa cấp độ, kỹ năng, chủ đề, số câu và cách tạo đáp án nhiễu.

## AI giữ nguyên ngôn ngữ đầu vào như thế nào?

Khi chọn `auto`, hệ thống phân tích văn bản prompt để xác định ngôn ngữ hiệu lực trước khi gọi mô hình. Nếu nội dung tiếng Anh ngắn không có dấu hiệu đặc biệt như “IELTS B2 reading”, cơ chế xác định hướng đầu ra sang tiếng Anh thay vì để mô hình tự suy đoán và dịch sang tiếng Việt. Với các chuỗi có ký tự tiếng Hàn, Nhật hoặc Trung, hệ thống cũng có thể chọn ngôn ngữ tương ứng.

Bạn có thể chọn `en` khi muốn ghi rõ yêu cầu đầu ra. Chọn `vi` nếu đang viết hướng dẫn bằng tiếng Việt nhưng cần dùng thuật ngữ tiếng Anh ở ví dụ, hoặc dùng ngôn ngữ khác khi tạo câu hỏi ngoại ngữ tương ứng. Dù chọn chế độ nào, hãy đọc lại phần preview trước khi áp dụng; mã ngôn ngữ không bảo đảm mọi thuật ngữ chuyên ngành đều chính xác.

| Đầu vào mẫu | Cấp độ/ngôn ngữ nên chỉ rõ | Điểm cần rà |
| --- | --- | --- |
| “IELTS B2 reading” | `en`, B2, chủ đề và dạng đọc | Độ dài văn bản, từ đồng nghĩa |
| “English grammar conditionals” | `en`, cấp lớp hoặc CEFR | Điều kiện loại 1, 2 hay 3 |
| “CEFR A2 vocabulary” | `en`, A2 và chủ đề | Từ vựng có đúng ngữ cảnh không |
| “Đề tiếng Anh lớp 10” | `vi` hoặc `en`, kỹ năng cụ thể | Ngôn ngữ hướng dẫn và ngôn ngữ câu hỏi |

## Gợi ý chuyên biệt cho nhóm `english_lang`

Prompt Coach chia một số miền nội dung để đưa Booster Chips tương ứng. Với `english_lang`, gợi ý tập trung vào chủ điểm ngữ pháp và từ vựng, đọc hiểu hoặc tìm lỗi sai. Chip giúp bổ sung phạm vi và dạng câu hỏi còn thiếu, nhưng bạn vẫn nên chọn theo mục tiêu bài học.

Để tạo một đề CEFR hữu ích, mô tả ngữ liệu và đáp án nhiễu một cách kiểm soát:

- **Đọc hiểu ý chính:** yêu cầu một đoạn văn có chủ đề rõ, rồi hỏi ý bao quát, không hỏi chi tiết rời rạc.
- **Tìm lỗi sai:** nêu điểm ngữ pháp cần kiểm tra và yêu cầu chỉ có một lỗi trọng tâm.
- **Collocations và từ vựng:** yêu cầu câu mẫu có ngữ cảnh, tránh danh sách từ dịch nghĩa đơn lẻ.
- **Bẫy từ đồng nghĩa:** dùng paraphrase hợp lý nhưng không đổi ý của câu gốc.
- **Cấp độ CEFR:** ghi A1–C2 theo mục tiêu lớp học; không suy ra trình độ chỉ từ số lượng từ.

Với đề dùng để đánh giá chính thức, đối chiếu yêu cầu với chương trình hoặc ma trận của lớp. Một bài đọc có từ mới không tự động là bài ở cấp độ cao hơn; độ khó còn đến từ độ dài, cấu trúc câu, ý ẩn và thao tác suy luận.

## Kết hợp chuyển giao diện VI/EN một chạm

Nút chuyển đổi cờ SVG trên Navbar đổi giao diện giữa tiếng Việt và tiếng Anh. Đây là thao tác đổi ngôn ngữ UI, khác với lựa chọn ngôn ngữ đầu ra của AI Prompt Enhancer. Giáo viên có thể chuyển giao diện khi trình bày hướng dẫn, trong khi vẫn đặt ngôn ngữ câu hỏi bằng `en` hoặc `auto`.

Sau khi áp dụng prompt, xem câu hỏi có đồng nhất về ngôn ngữ hướng dẫn, ngữ liệu, đáp án và lời giải hay không. Nếu bạn dạy lớp tích hợp, hãy quyết định phần nào nên để tiếng Anh và phần nào cần giải thích tiếng Việt, thay vì để AI pha trộn ngoài ý muốn. Tạo đề là bước hỗ trợ soạn thảo; người dạy vẫn chịu trách nhiệm chọn nội dung phù hợp.

```mermaid
flowchart TD
    A["Nhập prompt tiếng Anh"] --> B["Chọn auto hoặc English"]
    B --> C["AI xác định ngôn ngữ đầu ra"]
    C --> D["Prompt Coach gợi ý english_lang"]
    D --> E["Chọn cấp CEFR và dạng câu hỏi"]
    E --> F["Rà ngữ liệu và tạo đề"]
```

👉 [Tạo đề đọc hiểu tiếng Anh theo mục tiêu của bạn](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=cach-viet-prompt-tao-de-tieng-anh-cefr-doc-hieu-bang-ai). Xem thêm [từ vựng tiếng Anh theo cấp độ CEFR](/blog/tu-vung-tieng-anh-theo-cap-do-cefr), [AI tạo đề tiếng Anh format mới](/blog/ai-tao-de-tieng-anh-format-moi), [mẫu prompt theo nhóm môn](/blog/bo-mau-prompt-tao-de-trac-nghiem-ai-5-nhom-mon-2027) và [hướng dẫn sử dụng QuizKen](/howtouse).

## Câu hỏi thường gặp (FAQ)

### 1. Vì sao prompt “IELTS B2 reading” trước đây có thể bị viết lại bằng tiếng Việt?
Chế độ `auto` trước đây có thể để mô hình diễn giải ngôn ngữ từ một đầu vào ngắn. Cơ chế nhận diện mới xác định ngôn ngữ hiệu lực từ prompt trước khi tạo hướng dẫn, giúp giữ tiếng Anh với đầu vào tiếng Anh.

### 2. Nên chọn `auto` hay `en` khi tạo đề tiếng Anh?
Chọn `auto` nếu muốn hệ thống nhận diện ngôn ngữ của prompt. Chọn `en` khi cần đặt rõ tiếng Anh là ngôn ngữ đầu ra, đặc biệt khi câu lệnh có nhiều ngôn ngữ hoặc thuật ngữ trộn lẫn.

### 3. CEFR B2 có đồng nghĩa mọi câu hỏi phải dùng từ vựng nâng cao không?
Không. CEFR có mô tả kỹ năng và khả năng sử dụng ngôn ngữ; cấp độ câu hỏi còn phụ thuộc văn bản, nhiệm vụ, cấu trúc câu và độ suy luận. Hãy mô tả kỹ năng cụ thể thay vì chỉ ghi nhãn B2.

### 4. Nút cờ trên Navbar có đổi ngôn ngữ câu hỏi do AI tạo không?
Không. Nút đổi ngôn ngữ giao diện VI/EN. Muốn chọn ngôn ngữ đầu ra của prompt, dùng lựa chọn ngôn ngữ trong bộ tạo hoặc AI Prompt Enhancer.

### 5. Làm sao tránh câu hỏi đọc hiểu có nhiều đáp án hợp lý?
Hãy đưa nguồn văn bản, chỉ rõ kỹ năng kiểm tra và yêu cầu giải thích đáp án. Sau khi tạo, đối chiếu từng phương án với văn bản để bảo đảm chỉ có một đáp án được hỗ trợ.
