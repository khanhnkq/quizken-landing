---
title: "Bảo mật dữ liệu học sinh khi dùng AI giáo dục: checklist"
description: "Bảo mật dữ liệu học sinh khi dùng AI: hiểu chính sách song ngữ, công cụ xử lý tại máy và bảo vệ API Key để giảm dữ liệu cần gửi khi tạo đề QuizKen."
date: 2026-12-06
updated: 2026-12-06
slug: bao-mat-du-lieu-hoc-sinh-va-de-thi-khi-dung-ai-giao-duc
category: ai-giao-duc
cover: /images/blog/cover_digcomp_ai.jpg
tags:
  - bảo mật dữ liệu học sinh
  - AI giáo dục
  - quyền riêng tư
  - BYOK
  - giáo viên
author: QuizKen Team
featured: false
---

Khi dùng AI soạn đề, giáo viên có thể đưa câu lệnh, tài liệu, ảnh hoặc dữ liệu lớp học vào. Hãy cân nhắc phần nào thật sự cần gửi, công cụ nào xử lý tại máy và cách xem lại lựa chọn.

QuizKen cập nhật trang bảo mật song ngữ, luồng xác nhận đồng ý, công cụ web xử lý cục bộ và cơ chế bảo vệ các tính năng AI. Không có biện pháp nào thay thế việc giảm dữ liệu nhạy cảm trước khi tải lên; hãy chọn đúng công cụ cho từng tác vụ.

> **Tóm tắt nhanh (TL;DR):** Đọc `/privacy` trước khi gửi nội dung cho AI; chỉ tải tài liệu cần thiết; dùng 55+ công cụ `/cong-cu` khi muốn xử lý Word/PDF trực tiếp trên trình duyệt; bảo vệ khóa BYOK và rà quyền truy cập, nội dung công khai trước khi chia sẻ.

👉 **Xem chính sách:** [Đọc trang bảo mật QuizKen](/privacy) hoặc [mở phiên bản tiếng Việt](/chinh-sach-bao-mat).

## QuizKen do ai vận hành?

QuizKen do **nhà phát triển cá nhân** vận hành, không phải công ty; liên hệ quyền riêng tư tại **khanhnkq@quizken.com**. Không suy diễn tên doanh nghiệp, mã số thuế hoặc địa chỉ trụ sở từ thương hiệu. Trang chính sách công khai kênh nhận yêu cầu dữ liệu cá nhân.

Nội dung, tài liệu hoặc hình ảnh bạn gửi tới tính năng AI có thể được chuyển tới Google Gemini API để tạo kết quả. Việc xử lý tiếp theo tuân theo chính sách của nhà cung cấp; không gửi dữ liệu nhạy cảm nếu không cần.

| Tác vụ | Luồng xử lý | Cân nhắc trước khi dùng |
| --- | --- | --- |
| Tạo đề bằng AI | Nội dung được gửi xử lý để sinh câu hỏi | Chỉ đưa phần giáo trình cần thiết |
| Công cụ web tại `/cong-cu` | Xử lý cục bộ 100% trên trình duyệt | Phù hợp khi file không cần rời thiết bị |
| Lưu khóa BYOK | Khóa cá nhân được mã hóa khi lưu | Không dán khóa vào câu hỏi công khai |
| Chia sẻ bộ đề | Nội dung có thể được người khác xem | Rà thông tin riêng và quyền sử dụng |
| Quít Quít AI | Tin nhắn được kiểm duyệt theo chính sách | Tránh gửi thông tin nhận dạng học sinh |

## Chính sách bảo mật và xác nhận đồng ý

Trang `/privacy` và `/chinh-sach-bao-mat` cung cấp chính sách tiếng Anh và tiếng Việt. Cổng đồng ý xuất hiện trước đăng ký hoặc sau đăng nhập; trạng thái chấp thuận được ghi nhận để đối chiếu lịch sử.

Đọc chính sách để biết dữ liệu, mục đích, nhà cung cấp AI, cách lưu trữ và kênh yêu cầu truy cập, chỉnh sửa hoặc xóa thông tin.

Người dưới 16 tuổi cần sử dụng dịch vụ với sự hướng dẫn của cha mẹ hoặc người giám hộ. Giáo viên nên tuân thủ quy định của nhà trường khi dùng tài liệu có thông tin học sinh, và tránh đưa tên, email, điểm số gắn danh tính hoặc hồ sơ cá nhân vào prompt nếu bài tập không cần tới chúng.

## Công cụ web xử lý file trực tiếp trên trình duyệt

Trang `/cong-cu` có hơn 55 công cụ học tập và hỗ trợ giáo viên, xử lý cục bộ 100% trên trình duyệt; file không gửi lên máy chủ. Có thể dùng chúng để chuẩn hóa Word/PDF, tạo ma trận hoặc trộn mã đề.

Đây là luồng khác với tải file vào app AI để sinh câu hỏi. Trước khi nạp đề chưa công bố hoặc tài liệu riêng, hãy phân biệt rõ hai cách xử lý.

| Câu hỏi trước khi tải file | Hướng xử lý thận trọng |
| --- | --- |
| Có cần đưa toàn bộ tài liệu không? | Tách đúng chương hoặc phần cần khai thác |
| File có chứa tên/điểm học sinh? | Xóa hoặc ẩn thông tin không cần thiết |
| Chỉ cần chỉnh định dạng Word/PDF? | Dùng công cụ cục bộ tại `/cong-cu` |
| Muốn AI tạo câu hỏi từ file? | Đọc chính sách và chỉ gửi nguồn được phép |
| Đề cần chia sẻ công khai? | Kiểm tra bản quyền và thông tin nhận dạng trước |

👉 [Mở QuizKen để tạo đề từ nguồn bạn được phép sử dụng](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=bao-mat-du-lieu-hoc-sinh-va-de-thi-khi-dung-ai-giao-duc).

## Bảo vệ API Key cá nhân và quyền truy cập

BYOK cho phép người dùng kết nối khóa API Gemini cá nhân với các tác vụ đủ điều kiện. Khóa được mã hóa khi lưu trữ theo thông tin chính sách; điều đó không có nghĩa khóa nên được chia sẻ công khai. Không dán API Key vào nội dung bộ đề, câu hỏi công khai, ảnh chụp màn hình hoặc tin nhắn gửi hỗ trợ.

Backend siết chính sách RLS và RPC để kiểm soát quyền truy cập. Người dùng nên bảo vệ tài khoản Google, thiết bị, mã xác thực và rà nội dung trước khi công khai bộ đề.

BYOK mở không giới hạn bảy tác vụ AI đủ điều kiện: `quiz`, `file_quiz`, `explanation`, `quick_add`, `check_content`, `mindmap` và `prompt_enhance`. Nó không mở khóa `web_search`, `chat` hoặc các giới hạn lưu trữ theo gói. [Bài hướng dẫn tạo đề từ PDF dài](/blog/xu-ly-pdf-giao-trinh-dai-tao-de-trac-nghiem-va-mindmap-ai) giải thích cách chọn nguồn và dùng quota hợp lý.

## Kiểm duyệt nội dung trong cộng đồng học tập

Quít Quít AI và các luồng có nội dung người dùng áp dụng kiểm duyệt AI **3 lớp**, gồm Gemini Decision, nhằm hạn chế nội dung không phù hợp trong chat, đề công khai và file tải lên. Đây không phải cam kết phát hiện mọi trường hợp.

Quít Quít AI đồng bộ hai chiều với Discord. Không đăng dữ liệu nhận dạng học sinh hay khóa cá nhân; giáo viên cần rà đề trước khi phát cho lớp dù đã có kiểm duyệt tự động.

```mermaid
flowchart TD
    A["Chọn dữ liệu tối thiểu"] --> B["Chọn công cụ cục bộ hoặc AI"]
    B --> C["Đọc chính sách và xác nhận đồng ý"]
    C --> D["AI kiểm duyệt nội dung theo lớp"]
    D --> E["Người dùng rà đề và đáp án"]
    E --> F["Chia sẻ hoặc lưu trong phạm vi phù hợp"]
```

## Checklist nhanh cho giáo viên

Tách đúng phần cần dùng; ưu tiên công cụ local nếu chỉ cần đổi định dạng. Trước khi chia sẻ, xóa dữ liệu học sinh không cần thiết, bảo vệ khóa BYOK và rà quyền truy cập. Gửi yêu cầu quyền riêng tư tới `khanhnkq@quizken.com`.

👉 [Mở QuizKen để tìm hiểu và chọn tính năng phù hợp](https://app.quizken.com/?utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=bao-mat-du-lieu-hoc-sinh-va-de-thi-khi-dung-ai-giao-duc). Xem thêm [trang chính sách tiếng Việt](/chinh-sach-bao-mat), [bộ công cụ xử lý tại trình duyệt](/cong-cu), [quy trình PDF và Knowledge Base](/blog/xu-ly-pdf-giao-trinh-dai-tao-de-trac-nghiem-va-mindmap-ai) và [cập nhật Prompt Coach, quota và quyền riêng tư](/blog/quizken-cap-nhat-moi).

## Câu hỏi thường gặp (FAQ)

### 1. QuizKen do công ty hay cá nhân vận hành?
QuizKen do nhà phát triển cá nhân vận hành. Kênh liên hệ về dữ liệu cá nhân và quyền riêng tư là `khanhnkq@quizken.com`; xem `/privacy` để đọc thông tin hiện hành.

### 2. Dùng công cụ `/cong-cu` có gửi file Word hoặc PDF lên máy chủ không?
Các công cụ web tại `/cong-cu` được mô tả xử lý cục bộ 100% trên trình duyệt, không gửi file lên máy chủ. Khi chủ động nạp file vào app AI để sinh câu hỏi, đó là luồng xử lý khác.

### 3. Khóa API cá nhân BYOK có được bảo vệ không?
Chính sách nêu khóa API cá nhân được mã hóa khi lưu trữ. Người dùng vẫn cần giữ khóa riêng tư, không dán vào nội dung công khai và bảo vệ tài khoản Google cùng thiết bị.

### 4. BYOK có bỏ mọi quota và giới hạn lưu trữ không?
Không. BYOK mở không giới hạn bảy tác vụ AI đủ điều kiện, nhưng không mở khóa `web_search`, `chat` hay giới hạn lưu trữ theo gói.

### 5. Nội dung AI có được kiểm duyệt tuyệt đối không?
QuizKen có các lớp kiểm duyệt nội dung gồm Gemini Decision để hỗ trợ giữ cộng đồng học tập an toàn. Không có hệ thống tự động nào bảo đảm phát hiện mọi trường hợp; người dùng và giáo viên cần rà soát trước khi chia sẻ.
