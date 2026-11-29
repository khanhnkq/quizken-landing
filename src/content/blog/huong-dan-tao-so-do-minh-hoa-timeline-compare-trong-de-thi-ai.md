---
title: "Tạo Sơ Đồ Minh Họa Timeline, Compare & Flow Trong Đề Thi AI QuizKen"
description: "Hướng dẫn tạo câu hỏi trắc nghiệm có sơ đồ trực quan AI trên QuizKen: chọn layout Timeline, Compare, Canvas, Flow cho Lịch sử, Địa lý, Sinh học, Tin học."
date: 2026-11-29
updated: 2026-11-29
slug: huong-dan-tao-so-do-minh-hoa-timeline-compare-trong-de-thi-ai
category: ai-giao-duc
cover: /images/blog/cover_item_analysis_ai.jpg
tags:
  - câu hỏi trắc nghiệm có sơ đồ trực quan AI
  - tạo sơ đồ timeline so sánh trong đề thi
  - VisualScene QuizKen
  - đề thi Lịch sử Sinh học Địa lý
  - chống lộ đáp án AI
author: QuizKen Team
featured: false
---

Nhiều công cụ tạo đề AI khi gặp yêu cầu "kèm hình minh họa" thường ép mọi câu hỏi vào biểu đồ cột giả hoặc vẽ hình minh họa rời rạc không gắn với câu hỏi. Trên QuizKen, chế độ **Kèm hình AI** tự động chọn đúng định dạng sơ đồ theo từng bộ môn như **Timeline**, **Compare**, **Flow** hay **Canvas** mà vẫn giấu kín đáp án.

> **Tóm tắt nhanh (TL;DR):** Khi bật **Kèm hình AI** trên QuizKen, hệ thống chọn lọc thông minh giữa 5 layout trực quan (**Timeline**, **Compare**, **Flow**, **Canvas**, **Chart**) phù hợp với Lịch sử, Địa lý, Sinh học, Tin học và Toán–Lý, đồng thời tự động ẩn vị trí cần hỏi bằng dấu `?` để chống lộ đáp án.

👉 **Tạo đề kèm sơ đồ trực quan ngay:** [Bật chế độ Kèm hình AI miễn phí trên QuizKen](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=visual_questions_ai&prompt=T%E1%BA%A1o+10+c%C3%A2u+L%E1%BB%8Bch+s%E1%BB%AD+12+v%C3%A0+Sinh+h%E1%BB%8Dc+12+c%C3%B3+s%C6%A1+%C4%91%E1%BB%93+Timeline+v%C3%A0+b%E1%BA%A3ng+Compare+minh+h%E1%BB%8Da) hoặc xem các cấu trúc môn thi tại [Kho đề thi QuizKen](/de-thi).

---

## Tại sao câu hỏi trắc nghiệm có sơ đồ chọn lọc lại hiệu quả hơn câu chỉ có chữ?

Trong chương trình GDPT 2018, đề thi các môn Khoa học tự nhiên, Khoa học xã hội và Tin học ngày càng ưu tiên kỹ năng đọc hiểu dữ liệu trực quan: xử lý trục tiến trình sự kiện, đối chiếu bảng tiêu chí, phân tích chu trình sinh học hoặc sơ đồ kiến trúc hệ thống.

Nếu giáo viên tự vẽ từng sơ đồ trên PowerPoint rồi chụp ảnh dán vào đề, một bộ đề 15 câu có thể mất cả buổi tối. Ngược lại, nếu dùng AI sinh ảnh đại trà kiểu ảnh nghệ thuật, chữ tiếng Việt trên hình thường bị biến dạng và không thể căn chỉnh câu hỏi. Kiến trúc **VisualScene** trên QuizKen kết xuất trực tiếp sơ đồ vector sắc nét ngay trong đề thi, vừa tự động chạy chuyển động minh họa vừa bảo toàn 100% độ rõ nét của thuật ngữ tiếng Việt.

---

## Bảng 5 định dạng sơ đồ trực quan (Selective Visual Layouts) trên QuizKen

Điểm cốt lõi của QuizKen là **chọn đúng layout cho đúng môn học** — tuyệt đối không ép câu hỏi Lịch sử hay Pháp luật lên trục tọa độ `Ox/Oy` và không tự bịa số liệu giả cho biểu đồ tròn/cột khi đề bài không có con số thật.

| Layout trên QuizKen | Bản chất hiển thị trực quan | Môn học & dạng bài phù hợp nhất | Cơ chế ẩn đáp án (Anti-Spoiler) |
| :--- | :--- | :--- | :--- |
| **Timeline** (`ngang` / `dọc`) | Trục thời gian 3–6 cột mốc kèm ngày/năm và chú thích ngắn | **Lịch sử** (tiến trình khởi nghĩa, hiệp định), **Sinh học** (kỷ địa chất), **Địa lý** (giai đoạn phát triển) | Gắn nhãn `?` vào sự kiện hoặc mốc thời gian đang cần thí sinh xác định |
| **Compare** (2–3 cột × 2–5 hàng) | Bảng ma trận đối chiếu song song theo từng tiêu chí rõ ràng | **Sinh học** (hô hấp hiếu khí vs lên men), **Tin học** (ngăn xếp vs hàng đợi), **Địa lý/GDKT&PL** | Đặt `?` tại ô kết quả hoặc tiêu chí phân biệt trọng tâm |
| **Flow** (`ngang` / `dọc` / `vòng lặp` / `cây` / `2×2`) | Sơ đồ quy trình, chu trình khép kín, cây phân cấp hoặc kiến trúc luồng dữ liệu | **Tin học** (luồng Client–Server, thuật toán), **Sinh học** (chu trình Krebs, trao đổi chất), **Pháp luật** | Làm nổi bật nút `?` tại bước trung gian hoặc điều kiện chuyển nhánh |
| **Canvas** (Hình học / Cơ chế / Đồ thị `Ox/Oy`) | Hình vẽ phẳng kết hợp chuyển động mô phỏng hoặc hệ trục hàm số | **Toán & Vật lý** (đồ thị hàm số, lực, mạch điện), **Sinh học** (màng tế bào, kênh ion), **Địa lý** (vòng tuần hoàn nước) | Dùng chuyển động minh họa hiện tượng nhưng không in kết luận đáp án |
| **Chart** (`bars`, `donut`, `funnel`, `pyramid`, `spectrum`) | Biểu đồ định lượng, tháp sinh thái, phễu hoặc thang mức độ | **Địa lý** (cơ cấu số liệu thật), **Sinh học** (tháp năng lượng), **Toán thống kê** | Chỉ kích hoạt khi đề bài có số liệu định lượng thực tế |

Bạn có thể đọc thêm về các nâng cấp đồng bộ của hệ thống tạo đề trực quan trong bài [QuizKen cập nhật mới](/blog/quizken-cap-nhat-moi) và tài liệu [Hướng dẫn sử dụng QuizKen từ A-Z](/howtouse).

---

## Kiến trúc đa dạng layout & kiểm tra chống lộ đáp án

Một lỗi phổ biến khi AI tự sinh hình minh họa là: 10 câu hỏi liên tiếp đều ra cùng một kiểu sơ đồ giống nhau, hoặc vô tình in luôn đáp án đúng vào tiêu đề hình (`title`/`alt`). QuizKen xử lý vấn đề này bằng hai lớp kiểm soát tự động trước khi trả đề cho người dùng:

```mermaid
flowchart TD
    A["Bật chế độ Kèm hình AI trên thanh điều khiển"] --> B["Bộ lập kế hoạch chọn layout theo môn (Timeline / Compare / Flow / Canvas / Chart)"]
    B --> C["Đa dạng hóa layout giữa các câu liên tiếp (tránh lặp khuôn)"]
    C --> D["Kiểm tra Anti-Spoiler: đặt dấu ? đúng ô cần hỏi, không lộ từ khóa đáp án"]
    D --> E["Kết xuất sơ đồ vector sắc nét kèm chuyển động minh họa trong bài Quiz"]
```

---

## Hướng dẫn 4 bước tạo đề thi có sơ đồ Timeline, Compare, Flow trên QuizKen

### Bước 1: Kích hoạt chế độ "Kèm hình AI" khi tạo đề
Tại giao diện tạo đề trên QuizKen App, nhấp vào nút chuyển chế độ để đổi từ *Nhanh · Không hình* sang **Kèm hình AI**. Ở gói miễn phí, bạn có **5 lượt `quiz`/ngày** (tối đa **30 câu/quiz**) và **3 lượt `file_quiz`/ngày** (tải PDF/ảnh tối đa **10MB**), hạn mức làm mới lúc **00:00 UTC+7**.

### Bước 2: Viết prompt nêu rõ môn học và yêu cầu so sánh hoặc tiến trình
Dù hệ thống tự chọn layout thông minh, việc mô tả rõ trọng tâm trong prompt giúp AI phân bổ sơ đồ sát ý đồ giảng dạy hơn:
- **Với môn Lịch sử / Địa lý:** *"Tạo 10 câu trắc nghiệm Lịch sử 12 giai đoạn 1945–1954 kết hợp các mốc thời gian và bảng so sánh chiến dịch."* → AI ưu tiên **Timeline** và **Compare**.
- **Với môn Sinh học / Tin học:** *"Tạo 12 câu Sinh học 12 cơ chế phiên mã – dịch mã và so sánh ADN với ARN."* → AI kết hợp **Flow** (chu trình/luồng), **Canvas** (mô phỏng màng/tế bào) và **Compare**.

### Bước 3: Bật thêm Kiểm định sâu (0 quota cộng thêm) nếu đề có số liệu
Khi tạo đề có biểu đồ định lượng hoặc bảng so sánh nhiều thông số khoa học, hãy bật thêm **Kiểm định sâu (Deep Verify)** ngay cạnh thanh điều khiển. AI sẽ tự kiểm tra lại tính chính xác của dữ kiện và đáp án với **0 lượt quota cộng thêm**.

### Bước 4: Dùng AI Co-Editor nếu muốn điều chỉnh câu hỏi đi kèm sơ đồ
Sau khi đề được tạo, nếu muốn tăng độ khó của câu hỏi đọc hiểu sơ đồ từ *Thông hiểu* lên *Vận dụng*, hoặc chuyển đổi câu hỏi sang định dạng **Đúng/Sai 4 ý**, bạn chỉ cần mở `/quiz/edit/:id` và dùng **AI Co-Editor** (**10 lượt `quick_add`/ngày** miễn phí).

👉 **Biến đề thi chữ thuần túy thành đề trực quan sinh động:** [Tạo ngay bộ câu hỏi có sơ đồ Timeline, Compare và Flow trên QuizKen](https://app.quizken.com/?scrollTo=generator&utm_source=quizken_landing&utm_medium=blog_inline_link&utm_campaign=visual_questions_ai_end&prompt=T%E1%BA%A1o+10+c%C3%A2u+Tin+h%E1%BB%8Dc+11+v%E1%BB%81+c%C6%A1+s%E1%BB%9F+d%E1%BB%AF+li%E1%BB%87u+quan+h%E1%BB%87+v%C3%A0+thu%E1%BA%ADt+to%C3%A1n+s%E1%BA%AFp+x%E1%BA%BFp+c%C3%B3+s%C6%A1+%C4%91%E1%BB%93+Flow+v%C3%A0+Compare).

---

## Câu hỏi thường gặp (FAQ)

### Bật "Kèm hình AI" có làm đề thi môn Lịch sử hay Giáo dục kinh tế bị ép vào đồ thị Toán học không?
Không. Bộ lập kế hoạch sơ đồ của QuizKen phân tích ngữ cảnh từng câu hỏi để chọn đúng định dạng tự nhiên nhất: **Timeline** cho các cột mốc lịch sử, **Compare** cho đối chiếu khái niệm/điều luật, **Flow** cho quy trình/chu trình và chỉ dùng **Canvas có trục Ox/Oy** hay **Chart** khi bài toán thực sự có hàm số hoặc số liệu định lượng.

### Sơ đồ AI có vô tình hiển thị luôn đáp án đúng trên hình khiến học sinh nhìn ra ngay không?
Hệ thống có bước kiểm tra **Anti-Spoiler** tự động: từ khóa, con số hoặc kết luận của đáp án đúng không được phép xuất hiện trên nhãn sơ đồ, và vị trí kiến thức đang hỏi được đánh dấu bằng ký hiệu `?` để học sinh phải suy luận trước khi chọn.

### Tôi có thể bật Kèm hình AI trên tài khoản miễn phí không?
Có. Tài khoản miễn phí sử dụng bình thường tính năng **Kèm hình AI** trong hạn mức **5 lượt `quiz`/ngày** (làm mới vào **00:00 UTC+7**), giúp giáo viên và học sinh tạo nhanh các bộ đề trực quan để tự ôn hoặc chiếu trên lớp.

### Nếu cần xem sơ đồ tổng quát toàn chương thay vì sơ đồ từng câu hỏi thì dùng tính năng nào?
Sơ đồ trong từng câu hỏi phục vụ việc giải quyết tình huống tại câu đó; còn nếu bạn muốn hệ thống hóa toàn bộ chương học hoặc giáo trình PDF thành cây kiến thức kèm tỷ lệ đúng/sai, hãy mở tính năng **Mindmap AI & Mastery Heatmap** (3 lượt/ngày miễn phí) được hướng dẫn chi tiết tại [Hướng dẫn sử dụng QuizKen](/howtouse).
