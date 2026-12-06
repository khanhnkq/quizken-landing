---
title: "Tạo đề trắc nghiệm từ PDF dài bằng AI, bám sát nguồn gốc"
description: "Tạo đề trắc nghiệm từ PDF dài bằng AI: chuẩn hóa file dưới 10MB, dùng Knowledge Base và Smart Bypass để bám tài liệu, rồi kiểm tra kết quả theo chương."
date: 2026-12-06
updated: 2026-12-06
slug: xu-ly-pdf-giao-trinh-dai-tao-de-trac-nghiem-va-mindmap-ai
category: cong-cu-meo
cover: /images/blog/cover_rag_ai_quiz.jpg
tags:
  - tạo đề từ PDF
  - giáo trình AI
  - Knowledge Base
  - mindmap AI
  - giáo viên
author: QuizKen Team
featured: false
---

Giáo trình dài thường có nhiều chương, bảng, công thức và phần giải thích không liên quan đến mục tiêu kiểm tra hôm nay. Nạp cả tài liệu rồi yêu cầu “tạo đề” có thể khiến câu hỏi loãng hoặc khó xác định nguồn. Chuẩn hóa tài liệu và nói rõ phạm vi giúp quy trình có kiểm soát hơn.

QuizKen hỗ trợ file PDF tối đa 10MB cho tác vụ tạo đề từ tệp. Các cải tiến gần đây tập trung xử lý PDF dài tốt hơn, truy vấn lại tài liệu cho AI Mindmap và Mastery Heatmap, và bỏ cảnh báo prompt ngắn khi đã có nguồn gắn kèm.

> **Tóm tắt nhanh (TL;DR):** Chọn một PDF dưới 10MB, chuẩn hóa hoặc tách chương bằng công cụ trình duyệt nếu cần, rồi đính kèm nguồn và nêu mục tiêu câu hỏi. Prompt Coach có Smart Bypass cho URL, tài liệu RAG và văn bản dài; vẫn cần rà đề với trang gốc.

👉 **Bắt đầu:** [Mở QuizKen để tạo đề từ tài liệu](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=xu-ly-pdf-giao-trinh-dai-tao-de-trac-nghiem-va-mindmap-ai).

## Chuẩn bị PDF trước khi tải lên

Trước hết, xác định phần tài liệu cần dùng: chương, bài, mục tiêu hoặc trang tham chiếu. Sau đó kiểm tra file có đọc được, có thứ tự trang hợp lý và nằm trong giới hạn kích thước. File scan nặng hoặc ghép cả quyển thường cần tối ưu trước để rút ngắn thời gian xử lý.

Free cho phép tối đa 3 lượt `file_quiz` mỗi ngày; một lượt file có giới hạn dung lượng 10MB, tối đa bốn ảnh hoặc một PDF. Vì vậy, không nên đưa nhiều bản chụp rời rạc vào một yêu cầu nếu bạn đã có PDF gộp. Hãy cắt file thành chương hoặc bỏ trang bìa/phụ lục không cần thiết trước khi sử dụng.

| Tình trạng tài liệu | Chuẩn bị nên làm | Điều cần lưu ý |
| --- | --- | --- |
| PDF giáo trình lớn | Tách theo chương hoặc chủ đề | Giữ số trang và tiêu đề để đối chiếu |
| PDF scan mờ | Chạy OCR hoặc thay bằng bản rõ hơn | Rà ký hiệu và công thức sau khi nhận dạng |
| File vượt 10MB | Nén hoặc tách tài liệu | Không làm mờ nội dung cần đọc |
| Nhiều ảnh bài học | Chọn tối đa bốn ảnh liên quan | Chụp đủ mép trang và không lẫn ảnh ngoài chủ đề |
| Văn bản có bảng/biểu đồ | Giữ chú thích và đơn vị | Kiểm tra dữ liệu được diễn giải đúng |

Các công cụ miễn phí ở `/cong-cu` chạy cục bộ trên trình duyệt, hữu ích khi chuẩn hóa PDF/Word trước khi nạp vào ứng dụng AI. Do xử lý ở phía trình duyệt, file dùng cho nhóm công cụ này không cần gửi lên máy chủ. Đây là luồng riêng với chức năng AI trong ứng dụng: khi bạn gửi PDF để tạo quiz, nội dung được xử lý theo chính sách của dịch vụ và nhà cung cấp AI.

## Gắn tài liệu và hỏi đúng phạm vi

Sau khi chọn file, mô tả rõ nội dung cần khai thác. Ví dụ: “Dựa trên chương 3 về hô hấp tế bào, tạo 8 câu trắc nghiệm mức hiểu và vận dụng; không dùng kiến thức ngoài tài liệu; giải thích đáp án bằng mục liên quan.” Nếu ứng dụng cho phép thêm tài liệu vào Knowledge Base, đặt tên dễ nhận biết theo môn, chương hoặc học kỳ để chọn đúng nguồn sau này.

Gói Free cho phép lưu tối đa 3 tài liệu Knowledge Base và có 5 lượt nhúng tài liệu mỗi ngày. Các giới hạn này khác với quota `file_quiz`; nên kiểm tra thông báo quota trước khi gửi yêu cầu. Nếu cần tạo nhiều phiên bản đề, hãy xác định trước số câu và mục tiêu để tận dụng lượt hợp lý.

Prompt Coach hỗ trợ **Smart Bypass** khi đã dán URL YouTube/Web, gắn tài liệu RAG hoặc đưa văn bản dài. Lúc đó, công cụ không ép người dùng làm prompt thật dài chỉ để vượt cảnh báo ngắn; Booster Chips vẫn có thể gợi ý cách bám định nghĩa, tạo câu vận dụng hoặc câu tình huống từ nguồn.

## Từ PDF sang đề, Mindmap và Heatmap

Quy trình thực tế nên đi theo thứ tự từ nguồn đến mục tiêu:

1. Chuẩn hóa file và xác nhận đúng chương.
2. Đính kèm PDF hoặc chọn tài liệu Knowledge Base cần dùng.
3. Ghi rõ dạng câu hỏi, mức độ và nội dung không được suy diễn thêm.
4. Tạo bộ đề, đối chiếu câu hỏi với trang nguồn và rà đáp án.
5. Nếu cần sơ đồ, tạo AI Mindmap rồi kiểm tra nhánh và thuật ngữ.
6. Dùng Mastery Heatmap để xem vùng kiến thức cần ôn lại, không xem đây là kết luận thay cho đánh giá chuyên môn.

Các cập nhật truy vấn tài liệu nhằm sửa lỗi khi dựng Mindmap và Heatmap từ Knowledge Base. Nếu kết quả thiếu nhánh hoặc nguồn, hãy thử chia nhỏ theo chương, làm rõ yêu cầu hoặc kiểm tra lại tài liệu được chọn. Không nên nối nhiều tài liệu có chủ đề khác nhau rồi kỳ vọng hệ thống tự phân biệt phần nào cần dùng.

```mermaid
flowchart TD
    A["Chọn chương cần khai thác"] --> B["Nén hoặc tách PDF dưới 10MB"]
    B --> C["Đính kèm PDF hoặc Knowledge Base"]
    C --> D["Prompt Coach nhận diện nguồn"]
    D --> E["Tạo quiz hoặc Mindmap"]
    E --> F["Đối chiếu kết quả với tài liệu"]
    F --> G["Sửa phạm vi nếu còn lệch"]
```

## Rà soát nguồn trước khi giao đề

AI có thể diễn giải sai ký hiệu, đơn vị hoặc nội dung nằm trong bảng, nhất là khi PDF là ảnh scan. Hãy mở trang nguồn bên cạnh câu hỏi và kiểm tra từng đáp án. Với câu trích số liệu, đối chiếu giá trị và đơn vị; với khái niệm, bảo đảm câu hỏi không đổi định nghĩa.

Nếu tài liệu có thông tin học sinh hoặc dữ liệu riêng, tối thiểu hóa phần gửi đi và tuân thủ quy định của trường. Xem [chính sách bảo mật QuizKen](/privacy) để hiểu dữ liệu được xử lý thế nào. Nếu câu hỏi chỉ cần dựa vào tài liệu công khai, có thể dùng URL nguồn thay vì tải file cá nhân.

👉 [Tạo quiz từ PDF hoặc Knowledge Base](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=xu-ly-pdf-giao-trinh-dai-tao-de-trac-nghiem-va-mindmap-ai). Xem [55+ công cụ học tập và giáo viên](/cong-cu), [hướng dẫn QuizKen](/howtouse), [cách viết prompt bám mục tiêu](/blog/cach-viet-prompt-tao-de-trac-nghiem-ai-chuan-y-quizken) và [mẫu prompt năm nhóm môn](/blog/bo-mau-prompt-tao-de-trac-nghiem-ai-5-nhom-mon-2027).

## Câu hỏi thường gặp (FAQ)

### 1. PDF tải lên tạo đề QuizKen được phép tối đa bao nhiêu MB?
Tác vụ file quiz hỗ trợ PDF tối đa 10MB. Free có quota 3 lượt file quiz mỗi ngày; giới hạn tải lên của file và số lượt sử dụng là hai giới hạn riêng.

### 2. Có thể gửi nhiều ảnh cùng lúc thay cho PDF không?
Có thể dùng tối đa bốn ảnh trong một lượt file quiz theo giới hạn được nêu. Chọn ảnh rõ, cùng chủ đề và giữ đầy đủ thông tin cần thiết để AI đọc đúng nội dung.

### 3. Smart Bypass có bỏ qua việc kiểm tra câu hỏi theo nguồn không?
Không. Smart Bypass bỏ cảnh báo prompt ngắn khi đã có URL, tài liệu RAG hoặc văn bản dài; người dùng vẫn cần rà câu hỏi, đáp án và nguồn trích.

### 4. Công cụ chuẩn hóa PDF ở `/cong-cu` có tải file lên máy chủ không?
Nhóm công cụ web được mô tả xử lý cục bộ 100% trên trình duyệt, không gửi file lên máy chủ. Luồng này tách biệt với lúc bạn chủ động tải tài liệu vào ứng dụng AI để tạo câu hỏi.

### 5. Vì sao Mindmap hoặc Heatmap thiếu một phần tài liệu?
Kiểm tra đúng tài liệu Knowledge Base, giới hạn chương và khả năng trích xuất văn bản. Tách nguồn dài theo chủ đề rồi tạo lại thường giúp xác định phạm vi rõ hơn; sau đó đối chiếu sơ đồ với nội dung gốc.
