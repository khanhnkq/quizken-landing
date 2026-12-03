import { SITE } from "@/lib/site";

export const PRIVACY_POLICY_VERSION = "2026-12-03" as const;
export const PRIVACY_POLICY_EFFECTIVE_DATE = "2026-12-03" as const;

export type PrivacyPolicySection = {
  id: string;
  number: number;
  title: string;
  paragraphs: string[];
  bullets: string[];
};

export type PrivacySubProcessor = {
  name: string;
  region: string;
  purpose: string;
  data: string;
};

export type PrivacyHighlight = {
  title: string;
  description: string;
};

export const PRIVACY_POLICY_CONTENT = {
  badge: "Quyền riêng tư & dữ liệu",
  title: "Chính sách bảo mật",
  subtitle:
    "Chính sách này giải thích dữ liệu nào được xử lý, vì sao cần dữ liệu đó và cách bạn có thể thực hiện quyền của mình khi dùng QuizKen.",
  effectiveDateLabel: "Ngày có hiệu lực",
  versionLabel: "Phiên bản",
  tocTitle: "Mục lục",
  highlightsTitle: "Tóm tắt nhanh",
  subProcessorsCaption:
    "Các nhà cung cấp dưới đây xử lý dữ liệu thay mặt QuizKen để vận hành các chức năng tương ứng.",
  contactCta: "Gửi yêu cầu hoặc câu hỏi về quyền riêng tư",
  highlights: [
    {
      title: "Minh bạch, không bán dữ liệu",
      description:
        "QuizKen không bán dữ liệu cá nhân. Dữ liệu chỉ được dùng để vận hành, bảo vệ và cải thiện dịch vụ.",
    },
    {
      title: "AI rõ ràng, BYOK được mã hóa",
      description:
        "Nội dung gửi tới tính năng AI được xử lý để tạo kết quả; khóa API cá nhân được mã hóa khi lưu trữ.",
    },
    {
      title: "Bạn có quyền kiểm soát",
      description:
        "Bạn có thể yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân qua kênh liên hệ chính thức.",
    },
    {
      title: "Nền tảng độc lập, liên hệ rõ ràng",
      description:
        "QuizKen do QuizKen team phát triển và vận hành độc lập; chúng tôi công khai email hỗ trợ quyền riêng tư.",
    },
  ] satisfies PrivacyHighlight[],
  subProcessors: [
    {
      name: "Supabase",
      region: "ap-southeast-1, Singapore",
      purpose: "Xác thực, cơ sở dữ liệu PostgreSQL, lưu trữ tệp và Edge Functions.",
      data: "Thông tin tài khoản, dữ liệu hồ sơ, nội dung học tập, tệp và dữ liệu cần thiết để xử lý yêu cầu.",
    },
    {
      name: "Google (Google OAuth & Gemini API)",
      region: "Theo khu vực dịch vụ của Google",
      purpose:
        "Đăng nhập tài khoản; tạo câu hỏi, lời giải thích, mindmap và nội dung RAG bằng AI.",
      data: "Thông tin cần cho OAuth; nội dung, câu lệnh và tệp bạn chọn gửi tới tính năng AI.",
    },
    {
      name: "Vercel",
      region: "Theo khu vực mạng lưới Vercel",
      purpose:
        "Lưu trữ ứng dụng, CDN, Vercel Analytics và Speed Insights tại app.quizken.com.",
      data: "Yêu cầu truy cập và dữ liệu kỹ thuật, hiệu năng tổng hợp cần để phân phối và cải thiện ứng dụng.",
    },
    {
      name: "Google Analytics & Microsoft Clarity — www.quizken.com",
      region: "Theo khu vực dịch vụ của từng nhà cung cấp",
      purpose: `Phân tích lưu lượng và trải nghiệm người dùng tổng hợp trên ${SITE.url}.`,
      data: "Dữ liệu sử dụng và tương tác trang web được các công cụ phân tích ghi nhận.",
    },
    {
      name: "SePay",
      region: "Việt Nam",
      purpose: "Đối soát webhook chuyển khoản ngân hàng khi nâng cấp gói Pro.",
      data: "Mã giao dịch và trạng thái giao dịch; QuizKen không lưu thông tin thẻ thanh toán.",
    },
    {
      name: "Cloudinary",
      region: "Theo khu vực lưu trữ Cloudinary",
      purpose: "Lưu trữ và phân phối phương tiện, hình ảnh.",
      data: "Tệp phương tiện và thông tin kỹ thuật cần thiết để lưu trữ, phân phối.",
    },
    {
      name: "Email Delivery Provider",
      region: "Theo khu vực dịch vụ của nhà cung cấp",
      purpose: "Gửi email giao dịch và bản tin mà người dùng đã chọn đăng ký.",
      data: "Địa chỉ email và nội dung cần thiết cho email; thông tin trong danh sách đăng ký bản tin.",
    },
  ] satisfies PrivacySubProcessor[],
  sections: [
    {
      id: "scope",
      number: 1,
      title: "Giới thiệu & phạm vi áp dụng",
      paragraphs: [
        `QuizKen là nền tảng giáo dục độc lập do QuizKen team phát triển và vận hành, phục vụ việc tạo đề, học tập và ôn luyện. Chính sách này áp dụng khi bạn truy cập ${SITE.url}, dùng ứng dụng ${SITE.appUrl} và các tính năng liên quan.`,
        "Chúng tôi xử lý dữ liệu theo nguyên tắc minh bạch, đúng mục đích và giới hạn ở mức cần thiết. Chính sách được xây dựng theo các nguyên tắc bảo vệ dữ liệu của Nghị định 13/2023/NĐ-CP và các nguyên tắc minh bạch của GDPR trong phạm vi phù hợp.",
      ],
      bullets: [
        `Trang thông tin: ${SITE.url}`,
        `Ứng dụng học tập: ${SITE.appUrl}`,
        "Chính sách này có hiệu lực từ ngày 03/12/2026.",
      ],
    },
    {
      id: "data-collected",
      number: 2,
      title: "Dữ liệu cá nhân chúng tôi thu thập",
      paragraphs: [
        "Loại dữ liệu phụ thuộc vào tính năng bạn sử dụng và thông tin bạn chủ động cung cấp. Vui lòng không đưa dữ liệu nhạy cảm của bản thân hoặc người khác vào câu hỏi, tệp tải lên hay nội dung gửi cho AI nếu không cần thiết.",
      ],
      bullets: [
        "Tài khoản: email, tên hiển thị, ảnh hồ sơ và mã định danh tài khoản do Google hoặc Supabase cung cấp khi đăng nhập.",
        "Nội dung học tập: đề, câu trả lời, kết quả luyện tập, ghi chú, tài liệu/hình ảnh tải lên, tin nhắn và yêu cầu tạo nội dung mà bạn gửi.",
        "Hồ sơ và hoạt động: lựa chọn cài đặt, tiến độ học tập, lượt sử dụng tính năng, trạng thái gói dịch vụ và mã/trạng thái giao dịch chuyển khoản cần cho việc hỗ trợ.",
        "Dữ liệu kỹ thuật: thông tin trình duyệt/thiết bị, nhật ký truy cập, chẩn đoán lỗi và số liệu hiệu năng do dịch vụ vận hành ghi nhận.",
        "Bản tin: địa chỉ email nếu bạn chủ động đăng ký nhận email cập nhật.",
      ],
    },
    {
      id: "purpose-and-legal-basis",
      number: 3,
      title: "Mục đích & cơ sở xử lý dữ liệu",
      paragraphs: [
        "QuizKen chỉ xử lý dữ liệu khi cần để cung cấp chức năng bạn yêu cầu, bảo vệ dịch vụ hoặc đáp ứng nghĩa vụ pháp lý. Tùy bối cảnh, cơ sở xử lý có thể là sự đồng ý của bạn, việc thực hiện dịch vụ theo yêu cầu, lợi ích chính đáng về an toàn/vận hành hoặc nghĩa vụ theo pháp luật.",
      ],
      bullets: [
        "Tạo và quản lý tài khoản, xác thực đăng nhập, lưu hồ sơ và đồng bộ tiến độ học.",
        "Tạo đề, giải thích, mindmap, tìm kiếm theo tài liệu và cung cấp các công cụ học tập bạn sử dụng.",
        "Xử lý chuyển khoản, xác nhận trạng thái gói và gửi thông báo dịch vụ cần thiết.",
        "Phát hiện lạm dụng, bảo vệ tài khoản, khắc phục lỗi và cải thiện độ ổn định, hiệu năng.",
        "Đo lường lưu lượng ở mức tổng hợp và gửi bản tin chỉ khi bạn chọn đăng ký.",
      ],
    },
    {
      id: "ai-and-byok",
      number: 4,
      title: "Xử lý dữ liệu bằng AI & khóa API cá nhân (BYOK)",
      paragraphs: [
        "Khi bạn dùng tính năng AI, câu lệnh, văn bản, tài liệu hoặc hình ảnh bạn chọn gửi có thể được chuyển tới Google Gemini API để tạo câu hỏi, lời giải thích, mindmap hoặc kết quả tìm kiếm tăng cường truy xuất (RAG). Nội dung cần được xử lý để trả kết quả cho bạn.",
        "Nếu bạn tự nhập khóa API cá nhân (BYOK), khóa đó được mã hóa khi lưu trữ và dùng để kết nối tính năng tương ứng theo lựa chọn của bạn. Không chia sẻ khóa API trong nội dung công khai hoặc gửi khóa cho người khác.",
        "QuizKen không tuyên bố rằng mọi nhà cung cấp AI đều có cùng chính sách lưu giữ dữ liệu. Việc xử lý tiếp theo bởi nhà cung cấp tuân theo điều khoản và chính sách riêng của họ.",
      ],
      bullets: [
        "Chỉ gửi lên AI nội dung bạn có quyền sử dụng và thật sự cần cho yêu cầu.",
        "Không gửi mật khẩu, thông tin thanh toán, dữ liệu sức khỏe hoặc thông tin nhạy cảm khác vào prompt.",
        "Bạn có thể chọn không dùng tính năng AI; một số chức năng tạo nội dung sẽ không hoạt động khi đó.",
      ],
    },
    {
      id: "sub-processors",
      number: 5,
      title: "Chia sẻ dữ liệu & nhà cung cấp dịch vụ",
      paragraphs: [
        "QuizKen không bán dữ liệu cá nhân. Chúng tôi chỉ chia sẻ lượng dữ liệu cần thiết với các nhà cung cấp dưới đây để vận hành dịch vụ, xử lý yêu cầu của bạn hoặc đo lường hoạt động theo mô tả.",
      ],
      bullets: [
        "Nhà cung cấp chỉ xử lý dữ liệu trong phạm vi chức năng được giao và theo điều khoản dịch vụ tương ứng.",
        "QuizKen có thể cung cấp dữ liệu khi pháp luật yêu cầu hợp lệ hoặc cần thiết để bảo vệ người dùng, dịch vụ và quyền hợp pháp.",
      ],
    },
    {
      id: "cookies-and-storage",
      number: 6,
      title: "Cookie, LocalStorage & lưu trữ trên trình duyệt",
      paragraphs: [
        "Ứng dụng sử dụng cookie hoặc bộ nhớ trình duyệt để duy trì phiên đăng nhập, lưu lựa chọn cần thiết và giúp các chức năng hoạt động. Một số dịch vụ phân tích có thể dùng công nghệ tương tự để đo lường tương tác trên trang thông tin.",
        "Bạn có thể xóa cookie và dữ liệu trang web qua cài đặt trình duyệt. Việc chặn bộ nhớ thiết yếu có thể khiến đăng nhập, cài đặt hoặc một số tính năng không hoạt động đúng.",
      ],
      bullets: [
        "Bộ nhớ xác thực và trạng thái phiên giúp bạn tiếp tục sử dụng tài khoản.",
        "Bộ nhớ tùy chọn có thể lưu giao diện, cài đặt hoặc dữ liệu học tập trên thiết bị.",
        "Google Analytics và Microsoft Clarity được sử dụng cho phân tích tổng hợp, trải nghiệm trên www.quizken.com.",
      ],
    },
    {
      id: "retention-and-deletion",
      number: 7,
      title: "Lưu trữ dữ liệu & yêu cầu xóa",
      paragraphs: [
        "Chúng tôi lưu dữ liệu trong thời gian cần thiết để cung cấp dịch vụ, duy trì hồ sơ giao dịch/đồng ý, giải quyết tranh chấp và tuân thủ nghĩa vụ pháp lý. Thời hạn cụ thể có thể khác nhau theo loại dữ liệu và yêu cầu của pháp luật.",
        `QuizKen chưa cung cấp quy trình tự phục vụ để xóa toàn bộ tài khoản. Bạn có thể gửi yêu cầu xác minh danh tính tới ${SITE.email}; chúng tôi hướng tới xử lý yêu cầu hợp lệ trong vòng 15 ngày làm việc, trừ khi cần thêm thời gian vì lý do pháp lý hoặc bảo mật.`,
      ],
      bullets: [
        "Nêu email tài khoản và dữ liệu/yêu cầu bạn muốn thực hiện; không gửi mật khẩu.",
        "Một số hồ sơ có thể được giữ lại ở mức cần thiết để hoàn thành giao dịch, giải quyết khiếu nại hoặc tuân thủ pháp luật.",
        "Bản sao lưu có thể còn tồn tại trong thời gian giới hạn trước khi được ghi đè theo chu kỳ vận hành.",
      ],
    },
    {
      id: "security",
      number: 8,
      title: "Biện pháp bảo mật",
      paragraphs: [
        "QuizKen áp dụng biện pháp kỹ thuật và tổ chức phù hợp để hạn chế truy cập trái phép, mất mát hoặc sử dụng sai dữ liệu. Không có dịch vụ trực tuyến nào có thể bảo đảm an toàn tuyệt đối; nếu phát hiện sự cố ảnh hưởng dữ liệu, chúng tôi sẽ xử lý và thông báo theo yêu cầu pháp luật.",
      ],
      bullets: [
        "Phân quyền truy cập theo chức năng và sử dụng các cơ chế bảo vệ do nhà cung cấp hạ tầng hỗ trợ.",
        "Sử dụng kết nối HTTPS cho các điểm truy cập web được cung cấp qua nền tảng.",
        "Mã hóa khóa API cá nhân khi lưu trữ; không yêu cầu bạn gửi mật khẩu tài khoản cho đội ngũ QuizKen.",
        "Bạn nên dùng mật khẩu Google mạnh, bảo vệ thiết bị và không chia sẻ mã xác thực.",
      ],
    },
    {
      id: "user-rights",
      number: 9,
      title: "Quyền của bạn đối với dữ liệu cá nhân",
      paragraphs: [
        "Theo quy định áp dụng, trong đó có Nghị định 13/2023/NĐ-CP và các nguyên tắc GDPR khi phù hợp, bạn có thể thực hiện quyền liên quan đến dữ liệu cá nhân của mình. Một số quyền có thể chịu giới hạn theo pháp luật hoặc ảnh hưởng đến khả năng cung cấp dịch vụ.",
      ],
      bullets: [
        "Được biết về hoạt động xử lý và yêu cầu truy cập hoặc cung cấp thông tin dữ liệu.",
        "Yêu cầu chỉnh sửa, cập nhật, xóa, hạn chế hoặc phản đối việc xử lý trong trường hợp pháp luật cho phép.",
        "Rút lại sự đồng ý hoặc yêu cầu ngừng xử lý khi cơ sở xử lý là sự đồng ý; việc này không làm mất hiệu lực xử lý trước đó.",
        "Gửi khiếu nại, phản ánh hoặc yêu cầu bồi thường theo quy định áp dụng.",
        `Gửi yêu cầu đến ${SITE.email}; chúng tôi có thể cần xác minh danh tính trước khi phản hồi.`,
      ],
    },
    {
      id: "students-and-minors",
      number: 10,
      title: "Học sinh & người chưa thành niên",
      paragraphs: [
        "QuizKen hướng tới cộng đồng học tập, bao gồm học sinh. Người dưới 16 tuổi cần sử dụng dịch vụ với sự hướng dẫn của cha mẹ hoặc người giám hộ. Khi pháp luật yêu cầu, việc xử lý dữ liệu trẻ em phải có sự đồng ý cần thiết của trẻ từ đủ 7 tuổi và cha mẹ/người giám hộ.",
        "Cha mẹ hoặc người giám hộ có thể liên hệ với chúng tôi để hỏi về dữ liệu của trẻ hoặc yêu cầu xử lý phù hợp. Nếu bạn cho rằng dữ liệu trẻ em được cung cấp không phù hợp, vui lòng liên hệ để chúng tôi xem xét.",
      ],
      bullets: [
        "Không tải lên thông tin nhận dạng, hình ảnh hoặc hồ sơ của học sinh khác nếu không có quyền và căn cứ phù hợp.",
        "Nhà trường, giáo viên và người giám hộ nên hướng dẫn học sinh không chia sẻ dữ liệu nhạy cảm trong prompt hoặc nội dung công khai.",
      ],
    },
    {
      id: "cross-border",
      number: 11,
      title: "Lưu trữ & chuyển dữ liệu xuyên biên giới",
      paragraphs: [
        "QuizKen và các nhà cung cấp hạ tầng có thể xử lý hoặc lưu trữ dữ liệu tại Việt Nam, Singapore hoặc các quốc gia nơi nhà cung cấp vận hành hệ thống. Ví dụ, cơ sở dữ liệu Supabase của ứng dụng được đặt tại ap-southeast-1 (Singapore); các nhà cung cấp khác có thể định tuyến dữ liệu qua khu vực riêng của họ.",
        "Việc chuyển dữ liệu xuyên biên giới được thực hiện trong phạm vi cần thiết cho dịch vụ và theo yêu cầu pháp luật áp dụng, bao gồm hồ sơ đánh giá tác động khi pháp luật yêu cầu.",
      ],
      bullets: [
        "Dữ liệu có thể chịu sự điều chỉnh của pháp luật tại nơi nhà cung cấp hoặc hạ tầng của họ hoạt động.",
        "Chúng tôi không khẳng định mọi nhà cung cấp đều xử lý dữ liệu tại cùng một quốc gia hoặc khu vực.",
      ],
    },
    {
      id: "updates-and-contact",
      number: 12,
      title: "Cập nhật chính sách & liên hệ",
      paragraphs: [
        "Chúng tôi có thể cập nhật chính sách khi chức năng, nhà cung cấp hoặc quy định thay đổi. Bản mới sẽ được đăng tại trang này cùng ngày hiệu lực và phiên bản. Nếu thay đổi quan trọng ảnh hưởng đến quyền của bạn, QuizKen sẽ thông báo bằng phương thức phù hợp.",
        "QuizKen là nền tảng độc lập do QuizKen team phát triển và vận hành. Mọi câu hỏi, yêu cầu về dữ liệu cá nhân hoặc phản ánh quyền riêng tư có thể gửi tới email chính thức dưới đây.",
      ],
      bullets: [
        `Email: ${SITE.email}`,
        `Trang thông tin: ${SITE.url}`,
        `Ứng dụng: ${SITE.appUrl}`,
        "Cộng đồng Discord chính thức: https://discord.gg/gv44yUZU95",
        `Phiên bản chính sách: ${PRIVACY_POLICY_VERSION}.`,
      ],
    },
  ] satisfies PrivacyPolicySection[],
};
