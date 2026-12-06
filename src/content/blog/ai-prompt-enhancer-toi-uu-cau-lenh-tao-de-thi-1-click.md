---
title: "AI tối ưu prompt tạo đề thi: viết lại câu lệnh chỉ một chạm"
description: "AI tối ưu prompt tạo đề thi từ ý tưởng ngắn, gợi ý cấu hình và tối đa 3 phương án. Dùng thử Prompt Enhancer trên QuizKen, không cần viết lại từ đầu."
date: 2026-12-06
updated: 2026-12-06
slug: ai-prompt-enhancer-toi-uu-cau-lenh-tao-de-thi-1-click
category: ai-giao-duc
cover: /images/blog/cover_ai_edu.png
tags:
  - AI Prompt Enhancer
  - prompt tạo đề thi
  - AI giáo dục
  - tạo đề trắc nghiệm
  - quota QuizKen
author: QuizKen Team
featured: false
---

Bạn chỉ có một ý tưởng như “Toán 12” nhưng chưa biết viết thành yêu cầu đủ rõ? AI Prompt Enhancer giúp biến đầu vào ngắn thành một câu lệnh có mục tiêu và phạm vi cụ thể hơn, thay vì để bạn phải tự nhớ mọi thành phần cần điền.

Tính năng này nằm cạnh quy trình tạo đề của QuizKen. Bạn có thể xem nội dung được viết lại, lựa chọn một phương án thay thế hoặc áp dụng cùng cấu hình đề thi trước khi bắt đầu.

> **Tóm tắt nhanh (TL;DR):** AI Prompt Enhancer 1-Click phân tích ý tưởng thô, viết lại prompt, trả tối đa ba phương án thay thế và gợi ý định dạng đề, độ khó cùng trọng tâm Bloom. Free có 10 lượt/ngày; Pro và BYOK không giới hạn lượt cho tác vụ này.

👉 **Thử ngay:** [Mở bộ tạo đề QuizKen và tối ưu prompt bằng AI](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=ai-prompt-enhancer-toi-uu-cau-lenh-tao-de-thi-1-click).

## AI Prompt Enhancer xử lý điều gì?

Prompt Enhancer nhận đầu vào ngắn hoặc chưa hoàn chỉnh, chẳng hạn tên môn, chủ điểm hay kỳ thi. Công cụ phân tích phần còn thiếu rồi đề xuất một prompt có bối cảnh tốt hơn để bước tạo đề tiếp theo hiểu nhiệm vụ. Đây là bước tối ưu câu lệnh; không phải bước sinh câu hỏi hoàn chỉnh thay cho người dùng.

Kết quả gồm câu lệnh được viết lại và tối đa **3 phương án thay thế** trong trường `alternatives`. Các phương án có thể đưa ra hướng triển khai khác nhau, chẳng hạn thiên về kiến thức nền, vận dụng hoặc một kiểu câu hỏi cụ thể. Hãy xem chúng như lựa chọn để bắt đầu, không phải ba đáp án đúng tuyệt đối cho mục tiêu của bạn.

| Đầu vào | Enhancer có thể bổ sung | Bạn nên kiểm tra |
| --- | --- | --- |
| “Toán 12” | Phạm vi, trình độ và hướng hỏi phù hợp | Chương đang dạy và loại bẫy |
| “IELTS B2 reading” | Kỹ năng đọc hiểu và mục tiêu ngôn ngữ | Chủ đề, độ dài và cấp độ mong muốn |
| “Kiểm tra lịch sử” | Bối cảnh học tập và dạng câu hỏi | Giai đoạn, sự kiện và tài liệu lớp |

Để giữ quyền quyết định, giao diện cho phép đọc lại câu lệnh trước khi áp dụng. Nút **Áp dụng kèm cài đặt** dùng một lần chạm để đưa prompt đã chọn cùng cấu hình gợi ý vào luồng tạo đề. Nếu cấu hình chưa khớp, bạn có thể sửa prompt hoặc đổi lựa chọn trước khi gửi tiếp.

## Cấu hình đề thi được gợi ý tự động

Ngoài câu lệnh, Enhancer có thể đưa ra các giá trị cấu hình để người dùng đỡ bắt đầu từ trang trắng:

- **Định dạng đề:** dạng chuẩn thông thường hoặc định dạng ba phần GDPT 2018.
- **Độ khó (`difficulty`):** dễ, trung bình, khó hoặc kết hợp.
- **Trọng tâm Bloom (`bloomFocus`):** nền tảng, nâng cao hoặc cân bằng.

Đây là các gợi ý dựa trên prompt và bối cảnh, không phải kết luận rằng đề đã bao phủ đầy đủ ma trận của lớp học. Chẳng hạn, khi bạn viết “Toán 12 ôn chương đạo hàm”, hãy xác nhận đề cần nhiều câu nhận biết công thức, bài tính toán hay câu vận dụng vào tình huống. Cấu hình đúng giúp bản nháp gần mục tiêu hơn, nhưng giáo viên vẫn cần rà soát từng câu.

```mermaid
flowchart LR
    A["Nhập ý tưởng ngắn"] --> B["AI phân tích phần còn thiếu"]
    B --> C["Nhận prompt tối ưu"]
    B --> D["Nhận tối đa ba lựa chọn"]
    C --> E["Xem cấu hình đề gợi ý"]
    D --> E
    E --> F["Áp dụng kèm cài đặt"]
    F --> G["Rà soát và tạo đề"]
```

## Hạn mức minh bạch: Free, Pro và BYOK

Tác vụ `prompt_enhance` có hạn mức riêng, tách biệt với lượt tạo quiz thông thường. Tài khoản Free có **10 lượt mỗi ngày**, đặt lại lúc **00:00 giờ Việt Nam (UTC+7)**. Người dùng Pro và BYOK không giới hạn lượt Prompt Enhancer theo hạn mức gói nêu cho tác vụ này.

Trước khi trừ lượt, yêu cầu đi qua bước kiểm duyệt an toàn Pre-Gate. Khi phát sinh lỗi mạng hoặc máy chủ tạm thời, lượt có thể được tự động hoàn lại để bạn không mất lượt vì sự cố kỹ thuật. Hệ thống cũng áp dụng thời gian chờ **5 giây giữa hai lần gọi**; nếu vừa thao tác xong, hãy chờ một chút trước lần tiếp theo.

| Tình huống | Free | Pro | BYOK |
| --- | --- | --- | --- |
| AI Prompt Enhancer | 10 lượt/ngày | Không giới hạn | Không giới hạn |
| Thời điểm reset Free | 00:00 UTC+7 | Không áp dụng quota này | Không áp dụng quota này |
| Sự cố mạng/máy chủ tạm thời | Tự hoàn lượt theo cơ chế hỗ trợ | Tự hoàn lượt theo cơ chế hỗ trợ | Tự hoàn lượt theo cơ chế hỗ trợ |
| Khoảng chờ giữa hai lần gọi | 5 giây | 5 giây | 5 giây |

BYOK là dùng khóa Gemini cá nhân để mở không giới hạn **bảy tác vụ AI đủ điều kiện**, trong đó có Prompt Enhancer. BYOK không mở khóa `web_search`, `chat` hoặc giới hạn lưu trữ theo hạng gói. Nếu muốn tìm hiểu phần quyền riêng tư và khóa cá nhân, xem [trang chính sách bảo mật](/privacy); nếu muốn tham khảo quyền lợi Pro Trial Pass, xem [cách nhận Pro miễn phí](/pro-mien-phi).

## Cách dùng trong một phút

1. Mở bộ tạo đề, nhập ý tưởng ngắn bằng ngôn ngữ bạn muốn dùng.
2. Chọn AI Prompt Enhancer và đọc prompt đã được viết lại.
3. So sánh tối đa ba phương án thay thế nếu muốn đổi hướng.
4. Kiểm tra định dạng, độ khó và trọng tâm Bloom được gợi ý.
5. Nhấn **Áp dụng kèm cài đặt**, rồi rà lại trước khi tạo đề.

Bạn có thể bắt đầu với “Toán 12”, sau đó quyết định muốn tập trung vào phần hàm số nào và học sinh cần làm câu tính toán hay giải thích. Với “IELTS B2 reading”, hãy xác nhận văn bản có nên dùng chủ đề quen thuộc không và câu hỏi cần kiểm tra ý chính, suy luận hay từ vựng trong ngữ cảnh.

Nếu đề xuất chưa đúng ý, hãy sửa nội dung hoặc chạy lại với chỉ dẫn rõ hơn. Không cần cố chấp dùng prompt do AI tạo ra. Với các tình huống có nguồn sẵn như tài liệu đính kèm, [công thức prompt bốn phần và Prompt Coach](/blog/cach-viet-prompt-tao-de-trac-nghiem-ai-chuan-y-quizken) là cách giúp bạn xác định chủ đề, trình độ, phạm vi và dạng câu hỏi trước khi áp dụng.

👉 [Mở QuizKen để thử AI Prompt Enhancer 1-Click](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=ai-prompt-enhancer-toi-uu-cau-lenh-tao-de-thi-1-click).

## Câu hỏi thường gặp (FAQ)

### 1. AI Prompt Enhancer có tự tạo câu hỏi trắc nghiệm không?
Không. Enhancer cải thiện prompt và gợi ý cấu hình để bạn dùng ở bước tạo đề. Bạn vẫn cần áp dụng yêu cầu, tạo đề và kiểm tra nội dung, đáp án trước khi dùng trong lớp.

### 2. Free có bao nhiêu lượt Prompt Enhancer mỗi ngày?
Free có 10 lượt `prompt_enhance` mỗi ngày, reset lúc 00:00 theo giờ Việt Nam UTC+7. Hạn mức này riêng với lượt tạo quiz, còn Pro và BYOK không giới hạn lượt cho tác vụ Prompt Enhancer.

### 3. Nếu mạng lỗi sau khi gọi Enhancer thì có mất lượt không?
Khi gặp lỗi mạng hoặc máy chủ tạm thời, cơ chế hỗ trợ tự động hoàn lượt. Một số thao tác cũng có khoảng chờ 5 giây giữa hai lần gọi, vì vậy hãy kiểm tra thông báo và chờ đủ thời gian trước khi thử lại.

### 4. BYOK có mở khóa mọi giới hạn của QuizKen không?
Không. BYOK mở không giới hạn bảy tác vụ AI đủ điều kiện, bao gồm `prompt_enhance`, nhưng không mở khóa `web_search`, `chat` và giới hạn dung lượng lưu trữ theo hạng gói.

### 5. Có thể chỉnh prompt sau khi AI viết lại không?
Có. Hãy xem prompt và cấu hình trước khi áp dụng; nếu phạm vi, đối tượng hoặc độ khó chưa đúng, sửa yêu cầu rồi mới tiếp tục tạo đề.
