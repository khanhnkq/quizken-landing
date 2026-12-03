---
title: "Cách Tùy Biến (Fork) Đề Thi Công Khai Trên QuizKen Chuẩn Copy-on-Write"
description: "Hướng dẫn tùy biến (fork) đề thi công khai trên QuizKen theo cơ chế Copy-on-Write: lưu bản sao riêng, không đổi đề gốc hay bảng xếp hạng, mặc định Private."
date: 2026-12-03
updated: 2026-12-03
slug: cach-tuy-bien-fork-de-thi-cong-khai-tren-quizken
category: huong-dan
cover: /images/blog/cover_quizken_guide.png
tags:
  - tùy biến đề thi
  - fork đề thi
  - copy-on-write
  - kho đề cộng đồng
  - quizken
author: QuizKen Team
featured: false
---

Bạn tìm được một đề trắc nghiệm rất "vừa vặn" trong Kho đề cộng đồng, nhưng muốn thay vài câu cho khớp nội dung lớp đang dạy. Sửa trực tiếp thì sợ làm hỏng đề của tác giả và xáo trộn bảng xếp hạng mà hàng trăm học sinh đang tham gia. Tính năng Tùy biến đề (Fork) của QuizKen sinh ra đúng cho tình huống này: bạn có một bản sao của riêng mình, còn đề gốc vẫn nguyên vẹn.

> **Tóm tắt nhanh (TL;DR):** Tùy biến đề trên QuizKen chạy theo cơ chế Copy-on-Write tại `/quiz/edit/:quizId`: hệ thống tạo bản sao độc lập gắn `forked_from_quiz_id`, nên đề gốc và bảng xếp hạng gốc không đổi. Bản fork mặc định là Riêng tư, vẫn tính vào trần 20 bộ đề của gói Free và không cộng trùng +100 XP / ZCoin. Muốn chuyển sang Công khai, bạn cần gói Pro Supporter và vượt qua kiểm duyệt AI bảo mật.

Việc đầu tiên nên làm: [mở QuizKen, chọn một đề trong Kho đề và bấm "Tùy biến đề"](https://app.quizken.com/?invite=1&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=cach-tuy-bien-fork-de-thi-cong-khai-tren-quizken) để thấy bản sao xuất hiện trong thư viện cá nhân.

## 1. Tùy biến đề (Fork) trên QuizKen là gì?

Fork là thao tác tạo ra một bản sao độc lập từ một đề đã có, để bạn chỉnh sửa theo ý mình mà không đụng đến bản gốc. QuizKen triển khai theo mô hình Copy-on-Write: đề gốc chỉ được đọc, dữ liệu mới chỉ sinh ra khi bạn thực sự thay đổi nội dung.

### Cơ chế Copy-on-Write diễn ra trong ba bước

1. Bạn bấm "Chỉnh sửa đề / Tùy biến đề" trên đề của mình hoặc trên một đề Công khai.
2. QuizKen tạo một bản ghi đề mới và lưu liên kết `forked_from_quiz_id` trỏ về đề gốc để truy vết nguồn.
3. Mọi chỉnh sửa — sửa câu, đổi đáp án, thêm bớt câu — chỉ ghi lên bản sao. Đề gốc, lượt làm bài và bảng xếp hạng của đề gốc giữ nguyên.

Vì là một đề riêng, bản fork cho bạn toàn quyền sắp xếp lại câu hỏi, đổi mức Bloom, thêm câu mới hoặc cắt phần chưa dạy. Nhiều giáo viên còn dùng nó như một "khuôn" để tạo nhanh các phiên bản khác nhau cho từng lớp.

### Đề gốc và bản fork khác nhau ở đâu?

| Tiêu chí | Đề gốc | Bản tùy biến (fork) |
|---|---|---|
| Quyền chỉnh sửa | Chỉ tác giả đề gốc | Bạn toàn quyền trên bản sao |
| Phạm vi ảnh hưởng khi sửa | Trực tiếp lên đề gốc | Chỉ trên bản sao |
| Bảng xếp hạng | Giữ nguyên | Dữ liệu làm bài riêng của bản sao |
| Chế độ hiển thị mặc định | Theo trạng thái của đề gốc | Riêng tư (Private) |
| XP / ZCoin | Tính theo lượt làm hợp lệ | Không cộng trùng +100 XP / ZCoin |
| Giới hạn lưu trữ | Thuộc tài khoản tác giả | Tính vào trần 20 bộ đề gói Free |

Điểm dễ nhầm nhất là bảng xếp hạng. Khi bạn fork, hệ thống không chép lượt làm bài của người khác sang bản sao, cũng không đẩy kết quả mới vào bảng xếp hạng gốc. Hai đề là hai "vũ trụ" dữ liệu tách biệt.

## 2. Năm điểm mở nút "Tùy biến đề"

Nút Tùy biến đề không nằm ở một chỗ duy nhất. Tùy vị trí bạn đang đứng, có thể mở tính năng này từ:

1. **Kho đề cộng đồng** tại `/kho-de`: tìm đề phù hợp, mở đề và chọn Tùy biến để tạo bản riêng.
2. **Trang làm bài** `/quiz/play/:quizId`: khi đang xem hoặc vừa làm đề, dùng nút chỉnh sửa để fork ngay.
3. **Bảng điều khiển** `/user/dashboard?tab=quizzes`: mở danh sách đề của bạn và tùy biến bất kỳ đề nào.
4. **Hộp thoại Xem trước** trong `/quiz/library`: xem nhanh nội dung rồi quyết định fork mà không cần vào trình soạn thảo.
5. **Trang kết quả** `/quiz/result/:attemptId`: làm xong thấy đề chưa ổn, fork lại và chỉnh trước khi giao cho lớp khác.

Cả năm đường vào đều dẫn tới cùng một đích: `/quiz/edit/:quizId`. Nếu chưa quen giao diện tổng thể, nên đọc hướng dẫn tại `/howtouse` trước để nắm luồng tạo đề, làm bài và xem kết quả.

```mermaid
flowchart LR
    A["Chọn đề tại /kho-de hoặc /quiz/library"] --> B["Bấm Tùy biến đề"]
    B --> C["Hệ thống tạo bản sao mới gắn forked_from_quiz_id"]
    C --> D["Bản fork mặc định Riêng tư"]
    D --> E{"Muốn chuyển Công khai?"}
    E -- "Không" --> F["Giữ Riêng tư, dùng nội bộ"]
    E -- "Có" --> G["Cần gói Pro Supporter"]
    G --> H["Vượt kiểm duyệt AI bảo mật"]
    H --> I["Bản fork hiển thị Công khai"]
```

## 3. Ba quy tắc lưu bản sao cần nhớ trước khi bấm

### 1. Bản fork mặc định là Riêng tư

Hệ thống lưu với `is_public = false`. Nghĩa là bản sao được lưu nhanh, không phải chờ AI duyệt, và không xuất hiện công khai trong Kho đề. Bạn có thể chỉnh bao nhiêu lần cũng được mà không ai thấy nội dung đang viết dở.

### 2. Bản fork vẫn tính vào trần 20 bộ đề của gói Free

Mỗi bản tùy biến là một bộ đề riêng trong kho lưu trữ, nên vẫn bị tính vào giới hạn 20 bộ đề của gói Free. Cùng nhóm giới hạn này còn có 3 tài liệu Knowledge Base (chỉ nhận `.pdf`, `.txt`, `.md` tối đa 10MB mỗi file) và 10 lịch sử làm bài. Nếu đã chạm trần, bạn cần xoá bớt đề cũ hoặc nâng cấp gói.

### 3. Không cộng trùng +100 XP / ZCoin

Cơ chế thưởng chỉ ghi nhận một lần cho nội dung gốc. Fork không nhân đôi XP hay ZCoin — đây là chủ ý thiết kế để tránh việc tạo hàng loạt bản sao nhằm trục lợi điểm thưởng.

## 4. Chuyển bản fork sang Công khai: hai điều kiện bắt buộc

Bản tùy biến mặc định ở chế độ Riêng tư. Nếu muốn chia sẻ cho cộng đồng, bạn phải đáp ứng đồng thời hai điều kiện.

### Điều kiện 1: có gói Pro Supporter

Tính năng bật Công khai cho bản fork chỉ mở với gói Pro Supporter tại `/pricing`. Đây là lớp bảo vệ để hạn chế việc phát tán ồ ạt các bản sao kém chất lượng vào Kho đề.

### Điều kiện 2: vượt kiểm duyệt AI bảo mật và an toàn

Trước khi xuất bản, hệ thống quét toàn bộ nội dung nhằm chống lộ số điện thoại, email, số CCCD, dữ liệu cá nhân của học sinh và nội dung không phù hợp. Nếu bị chặn, bạn chỉnh lại phần bị đánh dấu rồi gửi duyệt lại. Chỉ khi qua bước này, bản fork mới thực sự hiển thị Công khai.

Nếu chưa có Pro, bạn có thể dùng chương trình PRO TRIAL PASS tại `/pro-mien-phi`: mời một bạn mới tạo tài khoản trong vòng 24 giờ, cả hai nhận ngay +14 ngày QuizKen Pro; mời tối đa 3 bạn hợp lệ để có 42 ngày (6 tuần) Pro miễn phí. Không cần thẻ tín dụng, không tự động gia hạn, hết hạn tự về gói Free và dữ liệu đã tạo được giữ nguyên. Cách tính chi tiết có trong bài [cách nhận 2 tuần đến 42 ngày QuizKen Pro miễn phí](/blog/cach-nhan-2-tuan-den-42-ngay-quizken-pro-mien-phi).

## 5. Fork hay "Góp ý câu hỏi"? Chọn đúng công cụ

Hai tính năng nghe na ná nhau nhưng phục vụ hai mục đích khác hẳn.

| Tình huống | Công cụ nên dùng | Kết quả |
|---|---|---|
| Muốn chỉnh đề theo giáo án riêng, thêm bớt câu, đổi độ khó | Tùy biến đề (Fork) | Tạo bản sao độc lập, không đụng đề gốc |
| Phát hiện một câu sai đáp án, sai chính tả trên đề gốc | Góp ý câu hỏi / Báo lỗi câu hỏi | Gửi phản hồi tới tác giả, không tạo bản sao |
| Muốn dùng lại đề nhưng đổi số liệu, đổi ngữ cảnh | Tùy biến đề + AI Co-Editor | Bản sao mới với nội dung đã điều chỉnh |

Nói ngắn gọn: fork là "tạo đề của tôi", còn góp ý câu hỏi là "báo cho tác giả biết đề đang sai". Nếu chỉ muốn sửa lỗi từng câu trên đề gốc mà không tạo bản sao, hãy dùng Góp ý câu hỏi hoặc Báo lỗi câu hỏi — cách này giúp cộng đồng cùng hưởng lợi.

### Kết hợp AI Co-Editor khi tùy biến

Sau khi đã có bản fork, AI Co-Editor (quick_add) giúp bạn sửa câu, chuyển đổi định dạng, tăng hoặc giảm mức Bloom và mở rộng thêm 1-10 câu ngay trong trình soạn thảo. Gói Free có 10 lượt/ngày cho nhóm tác vụ này. Quy trình chi tiết có ở bài [AI Co-Editor: chuyển đổi câu hỏi và nâng mức Bloom](/blog/ai-co-editor-chuyen-doi-cau-hoi-va-nang-muc-bloom).

Một lưu ý về hạn mức: nếu gắn Gemini API Key cá nhân (BYOK), bạn mở khóa không giới hạn cho 6 tác vụ chạy qua key gồm quiz, file_quiz, explanation, quick_add, check_content và mindmap; Speaking AI tại English Hub cũng bắt buộc cần key này. Tuy nhiên BYOK không mở khóa chat Quít Quít, tìm kiếm web AI hay tăng dung lượng lưu trữ — các giới hạn 20 bộ đề, 3 tài liệu Knowledge Base, 10 mindmap và 10 lịch sử làm bài vẫn theo hạng gói.

Đã nắm đủ quy tắc? [Vào QuizKen, fork một đề từ Kho đề cộng đồng và biến nó thành phiên bản dành riêng cho lớp bạn](https://app.quizken.com/?invite=1&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=cach-tuy-bien-fork-de-thi-cong-khai-tren-quizken) — bản gốc vẫn an toàn, bảng xếp hạng vẫn nguyên vẹn.

## Câu hỏi thường gặp (FAQ)

### 1. Tùy biến đề có làm thay đổi đề gốc hoặc bảng xếp hạng không?

Không. Cơ chế Copy-on-Write tạo một bản sao độc lập gắn `forked_from_quiz_id`, nên mọi chỉnh sửa chỉ nằm trên bản sao. Đề gốc, lượt làm bài và bảng xếp hạng gốc giữ nguyên.

### 2. Bản fork có tốn thêm lượt AI hay phí không?

Việc fork và lưu bản sao không phát sinh phí. Bản fork mặc định là Riêng tư nên được lưu nhanh, không cần AI duyệt. Chỉ khi bạn dùng các tác vụ AI như tạo đề hay AI Co-Editor thì mới tính lượt theo hạn mức gói.

### 3. Vì sao nút chuyển bản fork sang Công khai bị khóa?

Vì bản tùy biến chỉ được xuất bản khi có gói Pro Supporter và vượt qua kiểm duyệt AI bảo mật, an toàn. Bước kiểm duyệt nhằm chống lộ số điện thoại, email, CCCD, dữ liệu cá nhân và nội dung không phù hợp.

### 4. Tôi chỉ muốn sửa một câu sai trên đề gốc thì làm sao?

Đừng fork. Hãy dùng "Góp ý câu hỏi" hoặc "Báo lỗi câu hỏi" để gửi phản hồi tới tác giả. Cách này không tạo bản sao, không tốn thêm dung lượng lưu trữ và giúp đề gốc tốt lên cho mọi người.

### 5. Hết hạn Pro Trial Pass thì bản fork có mất không?

Không. Khi gói Pro hết hạn, tài khoản tự động về gói Free và toàn bộ dữ liệu đã tạo được giữ nguyên. Bạn chỉ mất các quyền dành riêng cho Pro, ví dụ khả năng bật Công khai cho bản fork mới.
