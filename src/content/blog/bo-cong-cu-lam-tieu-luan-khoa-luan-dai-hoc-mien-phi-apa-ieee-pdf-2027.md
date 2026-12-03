---
title: "Bộ Công Cụ Làm Tiểu Luận & Khóa Luận Đại Học Miễn Phí (APA, IEEE, PDF)"
description: "7 công cụ web miễn phí giúp sinh viên làm tiểu luận, khóa luận nhanh: trích dẫn APA 7, IEEE, Harvard tự động, chuyển Excel sang LaTeX, xuất PDF A4 an toàn."
date: 2026-12-03
updated: 2026-12-03
slug: bo-cong-cu-lam-tieu-luan-khoa-luan-dai-hoc-mien-phi-apa-ieee-pdf-2027
category: cong-cu-meo
cover: /images/blog/cover_quiz_creator.png
tags:
  - trích dẫn APA 7
  - khóa luận tốt nghiệp
  - công cụ miễn phí
  - chuyển Excel sang LaTeX
  - AI tạo câu hỏi phản biện
author: QuizKen Team
featured: false
---

9 giờ tối trước hạn nộp, bạn còn 40 trang khóa luận chưa chuẩn hóa trích dẫn, bảng số liệu copy từ Excel dán sang Word vỡ tung, phụ lục là hai chục ảnh chụp rời rạc và một file PDF lệch lề. Áp lực càng lớn khi nhiều trang web yêu cầu tải cả đề tài lên máy chủ của họ — trong khi đề tài khóa luận là tài sản trí tuệ của chính bạn.

> **Tóm tắt nhanh (TL;DR):** QuizKen có **55 công cụ tiếng Việt** tại `/cong-cu` và **3 công cụ tiếng Anh** tại `/tools`, chạy 100% client-side trên trình duyệt, miễn phí không giới hạn lượt và không cần đăng nhập. Quy trình 7 bước dưới đây xử lý trích dẫn APA 7, IEEE, Harvard, bảng Excel sang LaTeX, Markdown xuất PDF A4 và ghép phụ lục; sau đó nạp file PDF khóa luận (≤ 10MB) vào `app.quizken.com` để tạo bộ câu hỏi phản biện với 3 lượt/ngày ở gói Free.

**Việc cần làm ngay:** [mở QuizKen AI và nạp PDF khóa luận để tạo bộ câu hỏi phản biện đầu tiên](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=bo-cong-cu-lam-tieu-luan-khoa-luan-dai-hoc-mien-phi-apa-ieee-pdf-2027).

## Vì sao nên xử lý tài liệu khóa luận ngay trên trình duyệt?

### Rủi ro nằm ở bước tải file lên

Phần lớn công cụ online miễn phí hoạt động theo mô hình gửi file: bạn tải .docx, .pdf hoặc bảng tính lên máy chủ, chờ xử lý rồi tải kết quả về. Với một đề tài chưa công bố, mỗi lần tải lên là một lần dữ liệu rời khỏi máy cá nhân. Nhiều trang còn giới hạn 2-3 lượt/ngày, chèn quảng cáo hoặc buộc đăng ký tài khoản mới cho xem kết quả đầy đủ.

### Client-side: tính tại chỗ, không gửi nội dung đi

Bộ công cụ của QuizKen chạy 100% client-side — toàn bộ phép tính diễn ra trong trình duyệt bằng JavaScript, không có API nào nhận văn bản hay file bạn dán vào. Bạn có thể ngắt Wi-Fi sau khi trang tải xong mà công cụ vẫn hoạt động bình thường. Không đăng nhập, không giới hạn lượt dùng, không lưu lịch sử trên máy chủ.

### 55 công cụ tiếng Việt và 3 công cụ tiếng Anh

Danh mục đầy đủ nằm tại `/cong-cu`, phiên bản tiếng Anh ở `/tools`. Ngoài nhóm công cụ học thuật bên dưới, bộ công cụ còn có nhóm xử lý file Word .docx (trộn 4-24 mã đề thành một file ZIP) và lập ma trận đề, bản đặc tả theo Công văn 7991 — hữu ích nếu bạn kiêm trợ giảng hoặc làm báo cáo thực tập tại trường.

## Quy trình 7 bước hoàn thiện khóa luận từ trích dẫn đến phản biện

Thứ tự dưới đây đi từ khâu chuẩn hóa nguồn đến khâu đóng gói file nộp, mỗi bước dùng một công cụ riêng và đều miễn phí.

```mermaid
flowchart LR
    A["Bước 1: Tạo trích dẫn APA 7, IEEE, Harvard"] --> B["Bước 2: Chuyển bảng Excel sang Markdown hoặc LaTeX"]
    B --> C["Bước 3: Soạn Markdown và xuất PDF A4"]
    C --> D["Bước 4: Ghép ảnh phụ lục thành PDF A4"]
    D --> E["Bước 5: So sánh bản nháp bằng Diff Checker"]
    E --> F["Bước 6: Đếm từ và kiểm tra độ dài"]
    F --> G["Bước 7: Nạp PDF vào QuizKen AI luyện phản biện"]
```

### Bước 1: Tạo trích dẫn chuẩn APA 7, IEEE, Harvard và TCVN

Mở [công cụ tạo trích dẫn tài liệu APA/IEEE](/cong-cu/tao-trich-dan-tai-lieu-apa-ieee), chọn loại nguồn (sách, bài báo khoa học, website, luận văn), nhập tác giả, năm, nhà xuất bản, DOI hoặc URL. Công cụ sinh đồng thời trích dẫn trong bài (in-text) và mục tài liệu tham khảo theo đúng định dạng bạn chọn.

Ba lỗi sinh viên hay mắc nhất: viết hoa tên riêng không thống nhất, thiếu năm xuất bản của nguồn web, và trộn lẫn hai chuẩn trong cùng một danh mục. Với APA 7, nguồn có DOI ổn định thì không cần ghi "Retrieved from"; với IEEE, số thứ tự phải theo đúng thứ tự xuất hiện trong bài.

### Bước 2: Chuyển bảng Excel/Google Sheets sang Markdown, HTML, LaTeX

Dùng [công cụ chuyển bảng Excel sang Markdown, HTML, LaTeX](/cong-cu/chuyen-bang-excel-sang-markdown-html-latex): copy vùng dữ liệu từ Excel hoặc Google Sheets, dán vào ô nhập, chọn định dạng đích. Khóa luận kỹ thuật thường cần LaTeX để bảng nằm gọn trong môi trường `tabular`; báo cáo nộp bằng Word thì Markdown dễ dán lại; HTML phù hợp khi đăng báo cáo lên web.

Lưu ý: công cụ chuyển đổi định dạng, không sửa lỗi số học. Hãy bỏ dòng tổng tạm, thống nhất đơn vị đo và dấu thập phân trước khi chuyển, nếu không bảng ra đẹp nhưng số liệu vẫn sai.

### Bước 3: Soạn Markdown, xem trước trực tiếp và xuất PDF A4

Với [trình soạn thảo Markdown xuất PDF A4](/cong-cu/soan-thao-markdown-xuat-pdf-a4), bạn gõ ở khung bên trái và thấy kết quả ngay ở khung bên phải. Đặt `##` cho cấp chương, `###` cho cấp mục để bố cục PDF rõ ràng; dùng bảng cho số liệu ngắn; kiểm tra số trang và chỗ ngắt trang trước khi xuất.

Cách làm này đặc biệt hợp với người viết nhiều phiên bản: nội dung vẫn là văn bản thuần, không bị định dạng rối như khi copy qua lại giữa các phiên bản Word.

### Bước 4: Ghép ảnh minh chứng và phụ lục thành một PDF A4

Ảnh biên bản phỏng vấn, ảnh chụp màn hình, sơ đồ vẽ tay, ảnh phiếu khảo sát — tất cả có thể gộp bằng [công cụ chuyển ảnh sang PDF A4](/cong-cu/chuyen-anh-sang-pdf-a4-online). Kéo ảnh vào, sắp lại thứ tự, xuất một file PDF duy nhất đúng khổ A4.

Kinh nghiệm thực chiến: đổi tên file theo "Phụ lục 1", "Phụ lục 2" từ trước, xoay ảnh đúng chiều, và kiểm tra ảnh chụp có bị mờ chữ sau khi nén sang PDF hay không.

### Bước 5: So sánh hai phiên bản văn bản trước khi gửi giảng viên

Khi nhận lại file có góp ý, rất khó nhớ mình đã sửa những đoạn nào. [Diff Checker so sánh hai văn bản](/cong-cu/so-sanh-hai-van-ban-diff-checker) đặt bản cũ và bản mới cạnh nhau, đánh dấu phần thêm, xóa, thay thế. Bạn kiểm tra được mình có vô tình làm mất một ý giảng viên đã bổ sung hay không.

### Bước 6: Đếm từ, kiểm tra độ dài đúng quy định

Nhiều đề cương giới hạn 3.000 từ hoặc 15 trang. [Công cụ đếm từ bài luận](/cong-cu/dem-tu-bai-luan-ielts-ngu-van) cho số từ, số ký tự và số đoạn ngay lập tức. Hãy xác nhận với giảng viên hướng dẫn một câu quan trọng: phần Tài liệu tham khảo và Phụ lục có được tính vào giới hạn hay không, vì mỗi khoa quy định một kiểu.

### Bước 7: Nạp PDF vào QuizKen AI để luyện phản biện

Khi bản PDF đã hoàn chỉnh, đừng chỉ đọc lại — hãy để AI sinh câu hỏi và tự kiểm tra mình. Phần tiếp theo mô tả chi tiết cách làm này cùng hạn mức cụ thể của gói Free.

## Bảng so sánh nhanh 6 công cụ theo từng đầu việc

| Công cụ | Đầu việc chính | Kết quả đầu ra | Lưu ý thực chiến |
|---|---|---|---|
| Tạo trích dẫn APA/IEEE | Chuẩn hóa nguồn tham khảo | In-text + danh mục tham khảo | Đối chiếu lại tên riêng, năm, DOI |
| Chuyển bảng Excel | Bảng số liệu, biểu mẫu | Markdown, HTML, LaTeX | Làm sạch số liệu trước khi chuyển |
| Soạn thảo Markdown | Viết chương, mục | PDF khổ A4 | Đặt heading đúng cấp để bố cục rõ |
| Ghép ảnh thành PDF | Phụ lục, minh chứng | Một file PDF A4 | Sắp thứ tự ảnh trước khi xuất |
| Diff Checker | So bản nháp | Danh sách khác biệt | Lưu bản gốc trước khi sửa |
| Đếm từ | Kiểm tra giới hạn | Số từ, ký tự, đoạn | Xác nhận có tính References hay không |

## Đưa PDF khóa luận vào QuizKen AI để luyện phản biện trước hội đồng

Bước này dùng ứng dụng tại `app.quizken.com`, không phải bộ công cụ trên landing. Bạn chọn tạo đề từ file, tải lên **một file PDF ≤ 10MB** (hoặc tối đa 4 ảnh trong cùng một lượt), AI đọc nội dung và sinh bộ câu hỏi bám theo chính lập luận, số liệu và kết luận trong bài của bạn.

Cách dùng hiệu quả nhất là chia theo chương: nạp cả file để có bộ câu hỏi tổng quát về lý do chọn đề tài, phương pháp nghiên cứu, cỡ mẫu, tính đại diện, hạn chế và hướng phát triển. Đây đúng là những câu hội đồng hỏi nhiều nhất, và cũng là những chỗ sinh viên thường trả lời lan man vì chưa từng diễn đạt thành lời.

### Hạn mức gói Free cần biết

Toàn bộ hạn mức tự làm mới lúc 00:00 nửa đêm giờ Việt Nam (UTC+7).

| Tác vụ trên app.quizken.com | Hạn mức gói Free |
|---|---|
| Tạo đề theo chủ đề/văn bản (quiz) | 5 lượt/ngày, tối đa 30 câu/đề |
| Tạo đề từ file/ảnh (file_quiz) | 3 lượt/ngày, 1 PDF ≤ 10MB hoặc 4 ảnh/lượt |
| Giải thích AI (explanation) | 5 lượt/ngày |
| Kiểm tra nội dung (check_content) | 5 lượt/ngày |
| AI Co-Editor (quick_add) | 10 lượt/ngày |
| Mindmap | 3 lượt/ngày, lưu tối đa 10 sơ đồ |
| Chat Quít Quít (chat) | 10 lượt/ngày |
| Tìm kiếm web AI (web_search) | 3 lượt/ngày (Pro: 10 lượt/ngày) |
| Kho lưu trữ | 20 bộ đề, 3 tài liệu Knowledge Base, 10 lịch sử làm bài |
| Deep Verify | Miễn phí, không tốn quota riêng |

Một chi tiết dễ bỏ qua: VisualScene (hình minh họa do AI tạo) chỉ bật khi đề có **tối đa 15 câu**. Nếu bạn cần hình cho phần thuyết trình, hãy tạo đề ngắn thay vì đề 30 câu.

### Deep Verify và AI Co-Editor hỗ trợ gì

Deep Verify là bước kiểm định sâu hai giai đoạn nhằm chống ảo giác AI, chạy miễn phí kèm mỗi lượt tạo đề. Với khóa luận, đây là lớp bảo vệ quan trọng: câu hỏi phải bám nội dung thật trong file, không phải con số AI tự nghĩ ra.

Sau khi có bộ đề, AI Co-Editor giúp sửa từng câu, chuyển đổi định dạng, tăng hoặc giảm mức Bloom, hoặc mở rộng thêm 1-10 câu — 10 lượt/ngày ở gói Free. Bạn có thể biến một câu hỏi ghi nhớ đơn giản thành câu hỏi vận dụng, sát kiểu hội đồng hỏi "vì sao em chọn cách này mà không chọn cách kia".

### Khi nào nên gắn Gemini API Key cá nhân (BYOK)

Nếu bạn ôn tập nhiều ngày liên tục, gắn Gemini API Key cá nhân sẽ mở khóa không giới hạn 6 tác vụ chạy qua key: quiz, file_quiz, explanation, quick_add, check_content và mindmap. Key này cũng **bắt buộc** nếu bạn muốn dùng Speaking AI tại English Hub (`/english`).

Cần nói rõ để tránh hiểu nhầm: BYOK **không** mở khóa chat Quít Quít, không tăng lượt web_search và không tăng dung lượng lưu trữ — 20 bộ đề, 3 tài liệu Knowledge Base, 10 mindmap và 10 lịch sử làm bài vẫn theo hạng gói.

### PRO TRIAL PASS: 14 ngày cho mỗi lời mời hợp lệ

Nếu chỉ cần thêm thời gian trước ngày bảo vệ, chương trình tại `/pro-mien-phi` phù hợp hơn: mời một bạn mới tạo tài khoản trong vòng 24 giờ, cả hai nhận ngay 14 ngày QuizKen Pro. Mời tối đa 3 bạn hợp lệ, tổng cộng 42 ngày (6 tuần).

Không cần thẻ tín dụng, không tự động gia hạn hay trừ tiền; hết hạn thì tài khoản về gói Free và toàn bộ dữ liệu đã tạo vẫn được giữ nguyên. Gói Pro mở khóa không giới hạn lượt AI, 10 lượt web_search/ngày, hơn 100 bộ đề, 100 lịch sử làm bài và không giới hạn số tài liệu Knowledge Base (tối đa 10MB mỗi file).

Một lưu ý về tùy biến đề: nếu bạn thấy một đề hay trong `/kho-de` và muốn chỉnh theo đề tài của mình, nút "Chỉnh sửa đề / Tùy biến đề" sẽ tạo bản sao độc lập theo cơ chế Copy-on-Write, không làm thay đổi đề gốc hay bảng xếp hạng gốc. Bản tùy biến mặc định là Riêng tư, vẫn tính vào giới hạn 20 đề của gói Free; muốn chuyển sang Công khai cần gói Pro Supporter và phải qua kiểm duyệt an toàn của AI.

## Checklist trước khi xuất PDF nộp bài

1. Trích dẫn trong bài khớp một-một với danh mục tài liệu tham khảo.
2. Mọi bảng, biểu đồ có số hiệu và ghi rõ nguồn.
3. Đếm từ lại lần cuối, đối chiếu đúng quy định của khoa.
4. Phụ lục đã gộp thành một PDF, đánh số trang liên tục.
5. Kiểm tra font, giãn dòng, lề, chính tả ở chế độ xem toàn trang.
6. Lưu song song bản PDF nộp bài và bản Markdown gốc để sửa nhanh khi cần.

Bạn đã có bản PDF hoàn chỉnh trong tay? Đừng để buổi bảo vệ là lần đầu bạn nói thành lời về đề tài của mình. [Tạo bộ câu hỏi phản biện từ PDF khóa luận ngay trên QuizKen AI](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=bo-cong-cu-lam-tieu-luan-khoa-luan-dai-hoc-mien-phi-apa-ieee-pdf-2027) với 3 lượt miễn phí mỗi ngày, hoặc xem thêm các mẹo học tập khác tại `/meo` và `/blog`.

## Câu hỏi thường gặp (FAQ)

### 1. Các công cụ này có thực sự miễn phí và không cần đăng nhập không?

Có. 55 công cụ tiếng Việt tại `/cong-cu` và 3 công cụ tiếng Anh tại `/tools` chạy hoàn toàn client-side trong trình duyệt, miễn phí không giới hạn lượt dùng và không yêu cầu tài khoản. Dữ liệu bạn dán vào không được gửi lên máy chủ, nên có thể dùng cho cả đề tài chưa công bố.

### 2. Dùng công cụ tạo trích dẫn tự động có bị coi là đạo văn không?

Không. Công cụ chỉ định dạng lại thông tin nguồn bạn cung cấp theo chuẩn APA 7, IEEE, Harvard hoặc TCVN; việc trích dẫn trung thực vẫn là trách nhiệm của người viết. Điều bắt buộc là bạn phải thực sự đọc tài liệu và ghi đúng nguồn, không lấy nội dung mà bỏ qua phần tham khảo.

### 3. File PDF khóa luận của tôi lớn hơn 10MB thì xử lý thế nào?

Gói Free nhận 1 file PDF tối đa 10MB mỗi lượt, hoặc tối đa 4 ảnh/lượt. Với khóa luận dày, cách thực tế nhất là tách theo chương, nén ảnh trong file hoặc xuất riêng phần nội dung chính để tạo bộ câu hỏi cho từng chương rồi ghép lại khi ôn.

### 4. Gói Free có đủ để luyện phản biện cho một khóa luận không?

Thường là đủ nếu bạn chia nhỏ theo chương: 3 lượt tạo đề từ file mỗi ngày, 5 lượt tạo đề theo chủ đề với tối đa 30 câu/đề, 5 lượt giải thích AI và Deep Verify miễn phí. Nếu cần ôn dồn trong thời gian ngắn, hãy dùng PRO TRIAL PASS để có 14 ngày Pro cho mỗi lời mời hợp lệ, tối đa 42 ngày.

### 5. Khi nào tôi thực sự cần đến Gemini API Key cá nhân?

Khi bạn muốn không giới hạn 6 tác vụ quiz, file_quiz, explanation, quick_add, check_content, mindmap, hoặc khi cần dùng Speaking AI tại English Hub. Nếu chỉ ôn phản biện vài ngày với khối lượng vừa phải, hạn mức gói Free cùng chương trình Pro Trial đã đủ dùng mà không cần cấu hình key.
