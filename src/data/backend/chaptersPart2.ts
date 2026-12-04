import type { BackendChapter } from '../../types/curriculum';

export const BACKEND_CHAPTERS_PART2: BackendChapter[] = [
  {
    id: 5,
    partNumber: 2,
    partTitle: 'Phần 2: Chất lượng, Bảo mật & Frameworks',
    title: 'Automating Application Testing',
    vietnameseTitle: 'Tự động hóa Kiểm thử: Manual, Unit/Test Doubles, TDD, Selenium & Non-functional',
    pages: 'PDF pp. 190–233',
    readingMinutes: 16,
    objectives: [
      'Nắm vững 6 loại Manual Testing, quy trình 5 bước chuẩn, 3 ưu thế không thể thay thế của con người và cách vận hành Manual Testing trong Agile.',
      'Viết Automated Unit Tests nhanh và tất định bằng JUnit 5 / Python unittest cùng phân biệt chính xác 4 Test Doubles (Stub, Mock, Fake, Spy).',
      'Áp dụng ngưỡng Code Coverage thực tế 80–90%, chu trình TDD (Red-Green-Refactor) và 3 quy tắc vàng để tránh test mong manh.',
      'Kết hợp Integration Testing (Selenium + CI/CD), Static Analyzers (ESLint, Checkstyle, FindBugs) và 4 nhóm Non-functional Testing.',
    ],
    summary:
      'Kiểm thử không phải bước kiểm tra hình thức trước ngày phát hành mà là tấm lưới an toàn cho phép đội kỹ sư tự tin refactor và deploy mỗi ngày. Chương 5 kết hợp sức mạnh khám phá của Manual Testing với tốc độ kỷ luật của Unit Test, Test Doubles, TDD, Selenium và kiểm thử phi chức năng.',
    sections: [
      {
        id: '5.1',
        heading: '5.1 Manual Testing: 6 Loại, Quy trình 5 Bước, Agile & "Let Others Test Your Code"',
        paragraphs: [
          'Dù tự động hóa rất mạnh, Manual Testing vẫn không bao giờ biến mất vì mang lại 3 giá trị con người mà máy móc không thể thay thế: **Explorability** (tự do khám phá các luồng bất ngờ ngoài kịch bản), **Horizontal Validation** (đối chiếu tổng thể chéo nhiều màn hình/ngữ cảnh kinh doanh), và **User-centered Vision** (cảm nhận trực tiếp sự khó hiểu hay bất tiện như một người dùng thật).',
          'Trong quy trình **Agile**, Manual Testing không bị dồn vào cuối dự án mà diễn ra song song trong từng sprint ngay khi tính năng hoàn thiện. Tác giả đặc biệt nhấn mạnh quy tắc **"Let others test your code"**: chính lập trình viên viết code luôn có điểm mù nhận thức vì vô thức chỉ nhập đúng những dữ liệu mình đã dự liệu sẵn.',
        ],
        bullets: [
          '6 loại Manual Testing: Unit/Component testing thủ công, Integration testing, Black-box / White-box / Grey-box testing, System testing, Acceptance testing (Alpha nội bộ & Beta với người dùng thật), và Regression testing.',
          'Quy trình 5 bước chuẩn: (1) Lập Test Plan có sắp xếp ưu tiên luồng cốt lõi → (2) Thực thi kiểm thử → (3) Viết Bug Report đủ chất lượng (Steps to reproduce + Expected vs. Actual + ảnh/video) → (4) Xác nhận bản sửa lỗi (chạy lại cả luồng liên quan chống hồi quy) → (5) Cập nhật lại Test Plan với các ca biên mới phát hiện.',
        ],
      },
      {
        id: '5.2',
        heading: '5.2 Automated Unit Testing (JUnit 5 / Python unittest) & 4 Test Doubles',
        paragraphs: [
          'Unit Test kiểm tra độc lập từng đơn vị logic nhỏ nhất (hàm hoặc class) mà không chạm vào mạng, ổ đĩa hay database thật. Mọi dependency trong Unit Test phải đạt hai tiêu chuẩn: **Fast** (chạy hàng nghìn test trong vài giây) và **Deterministic** (chạy 100 lần đều ra đúng 1 kết quả, không phụ thuộc đồng hồ hệ thống hay API ngoài).',
          'Để cô lập mã nguồn khỏi dependency thật (DB, cổng thanh toán), kỹ sư dùng **4 loại Test Doubles** với mục đích khác nhau:',
        ],
        bullets: [
          'Stub: Đối tượng giả chỉ trả về dữ liệu định sẵn cứng (ví dụ luôn trả danh sách 2 pizza cố định) để phục vụ luồng chạy của hàm đang test.',
          'Mock: Đối tượng giả kiểm chứng HÀNH VI tương tác — khẳng định dependency đã được gọi đúng số lần (`call_count`), đúng thứ tự và đúng tham số (Python `@patch`/`MagicMock`, Java Mockito).',
          'Fake: Bản cài đặt rút gọn nhưng có logic hoạt động thật (ví dụ In-memory HashMap DB thay cho PostgreSQL).',
          'Spy: Bọc lấy đối tượng thật để vừa thực thi hành vi thật vừa âm thầm ghi lại nhật ký các lời gọi phục vụ kiểm tra.',
        ],
        codeSnippet: {
          language: 'python',
          title: 'Python unittest với setUp/tearDown và Mock (@patch / MagicMock) cho OrderService',
          code: `import unittest
from unittest.mock import patch, MagicMock
from order_service import OrderService

class TestOrderService(unittest.TestCase):
    def setUp(self):
        self.db_fake = {} # Fake in-memory DB nhanh và tất định
        self.service = OrderService(db=self.db_fake)

    def tearDown(self):
        self.db_fake.clear()

    @patch('order_service.PaymentGateway')
    def test_place_order_charges_exact_amount(self, MockGateway):
        gateway = MagicMock()
        gateway.charge.return_value = True
        MockGateway.return_value = gateway

        order_id = self.service.place_order(member_id='m1', total=24.50)

        self.assertIsNotNone(order_id)
        # Kiểm chứng hành vi Mock: gọi đúng 1 lần với đúng số tiền
        gateway.charge.assert_called_once_with('m1', 24.50)`,
        },
      },
      {
        id: '5.3',
        heading: '5.3 Code Coverage (80–90%), TDD Red-Green-Refactor & 3 Quy tắc Vàng',
        paragraphs: [
          'Code Coverage đo tỷ lệ dòng code/nhánh điều kiện được test đi qua, nhưng tác giả cảnh báo mạnh mẽ hiệu ứng **diminishing returns (lợi ích giảm dần)**: mức mục tiêu thực tế và lành mạnh nhất là **80%–90%**. Cố ép lên 100% thường dẫn đến việc viết hàng trăm test vô nghĩa cho getter/setter hoặc code cấu hình đơn giản, tốn công bảo trì mà không tăng độ an toàn thực sự.',
          '**TDD (Test-Driven Development)** đảo ngược thói quen lập trình qua vòng lặp 3 bước kỷ luật: **(1) Red** — viết một unit test mô tả yêu cầu mới và chạy thấy ĐỎ (fail) → **(2) Green** — viết lượng code tối thiểu nhất để test chuyển XANH (pass) → **(3) Refactor & Repeat** — dọn dẹp thiết kế code sạch sẽ trong khi test vẫn xanh rồi lặp lại.',
        ],
        bullets: [
          'Quy tắc vàng 1 — 1 Use Case / 1 Test: Mỗi bài test chỉ kiểm tra đúng một kịch bản/hành vi cụ thể; khi test fail ta biết ngay lỗi ở đâu.',
          'Quy tắc vàng 2 — Không Mock mọi thứ: Nếu một hàm cần tạo tới 7–8 Mock object mới test được, đó là code smell rõ rệt của Tight Coupling — hãy tách hàm/refactor kiến trúc thay vì nhồi thêm mock.',
          'Quy tắc vàng 3 — Ưu tiên Unit hơn Integration khi điều kiện ngang nhau: Unit Test nhanh gấp hàng chục lần, rẻ hơn và định vị lỗi chính xác tới từng dòng code.',
        ],
        tradeOffTable: {
          title: 'So sánh Unit Testing vs. Integration Testing',
          leftHeader: 'Unit Testing',
          rightHeader: 'Integration Testing',
          rows: [
            {
              aspect: 'Phạm vi kiểm tra',
              left: 'Cô lập 1 hàm/class, thay dependency bằng Test Doubles.',
              right: 'Kiểm tra phối hợp thật giữa Web App, API, Database và trình duyệt.',
            },
            {
              aspect: 'Tốc độ & Chi phí',
              left: 'Cực nhanh (mili-giây), chạy liên tục sau mỗi lần lưu file.',
              right: 'Chậm hơn nhiều (giây đến phút), cần môi trường staging sát production.',
            },
            {
              aspect: 'Độ chính xác lỗi',
              left: 'Chỉ đích danh hàm và nhánh logic sai.',
              right: 'Phát hiện lỗi tích hợp (SQL sai, cấu hình CORS, UI broken) mà Unit Test bỏ lọt.',
            },
            {
              aspect: 'Tỷ trọng trong Test Pyramid',
              left: 'Nền đáy rộng nhất (chiếm đa số bộ test).',
              right: 'Tầng giữa/trên gọn gàng cho các luồng nghiệp vụ trọng yếu.',
            },
          ],
        },
      },
      {
        id: '5.4',
        heading: '5.4 Integration Testing (Selenium + CI/CD), Static Analyzers & 4 Non-functional Tests',
        paragraphs: [
          'Integration Testing xác minh các khối thật ghép lại có hoạt động trơn tru trên môi trường càng sát production càng tốt. Tác giả minh họa dùng **Python + Selenium** tự động mở trình duyệt, điền form đặt pizza và kiểm tra kết quả hiển thị, sau đó gắn toàn bộ bộ test (Unit + Integration) vào **CI/CD pipeline** để tự động chặn mọi commit làm gãy hệ thống.',
          'Bổ trợ ngay trước khi chạy test là nhóm **Static Code Analyzers** (**ESLint** cho JS/TS, **Checkstyle** và **FindBugs/SpotBugs** cho Java) giúp quét lỗi cú pháp, chuẩn format, biến không dùng và lỗ hổng kinh điển (như null dereference) mà không cần thực thi chương trình.',
          'Cuối cùng, chất lượng sản phẩm production không thể thiếu **4 nhóm Non-functional Testing**:',
        ],
        bullets: [
          '1. Penetration Testing & Threat Modeling: Giả lập tấn công tìm lỗ hổng bảo mật trước tin tặc.',
          '2. Load Testing: Bơm lưu lượng QPS tăng dần để đo ngưỡng chịu tải cực đại và kiểm tra khả năng Graceful Degradation (giảm cấp nhẹ nhàng thay vì sập trắng).',
          '3. Performance Testing: Đo độ trễ phản hồi (latency), mức tiêu thụ CPU/RAM và tìm nút thắt cổ chai.',
          '4. Accessibility Testing (A11y): Đảm bảo ứng dụng dùng được với bàn phím, screen reader và đạt chuẩn tương phản cho người khuyết tật.',
        ],
        caseNote:
          'Trong Pizza Place, bộ test hoàn chỉnh kết hợp: JUnit 5/unittest cho tính giá & giảm giá (85% coverage), Selenium kiểm tra luồng chọn bánh → xác nhận đơn trên CI, và Load Test mô phỏng khung giờ vàng 19:00 tối thứ Sáu.',
      },
    ],
    productionPitfall:
      'Chạy đua đạt 100% Code Coverage bằng cách mock toàn bộ Database và HTTP client nhưng bỏ qua Integration Test: mọi bài test đều xanh rực rỡ trên CI, nhưng khi deploy lên production hệ thống sập ngay lập tức vì sai tên cột SQL hoặc lỗi cấu hình biến môi trường.',
    recommendedLabId: 3,
  },
  {
    id: 6,
    partNumber: 2,
    partTitle: 'Phần 2: Chất lượng, Bảo mật & Frameworks',
    title: 'Securing Applications',
    vietnameseTitle: 'Bảo mật Ứng dụng: CIA Triad, NIST Password, RBAC, OAuth2/OIDC, STRIDE & OWASP',
    pages: 'PDF pp. 234–277',
    readingMinutes: 18,
    objectives: [
      'Nắm vững tam giác bảo mật CIA Triad, 14 quy chuẩn mật khẩu NIST hiện đại, cách băm SHA-256 + Salt (Java) cùng vai trò của MFA và SSO.',
      'Thiết kế phân quyền RBAC & Scopes theo nguyên tắc Least Privilege và tư duy API-level Zero-Trust trên 4 vai trò của Pizza Place.',
      'Phân biệt sâu Federated Auth: SAML, OAuth2 (Authorization Code Flow vs. Implicit Flow) và OpenID Connect (OIDC).',
      'Thực hành Security by Design qua Threat Modeling 3 bước (STRIDE + DREAD 1–10) và phòng chống trọn bộ OWASP Top 10 (2021).',
    ],
    summary:
      'Bảo mật không thể "vá" vào phút cuối sau khi đã viết xong tính năng. Chương 6 cung cấp bộ giáp phòng thủ toàn diện cho Backend Engineer: từ lưu trữ mật khẩu đúng chuẩn NIST, phân quyền đa lớp, đăng nhập liên kết OAuth2/OIDC cho đến phân tích mối đe dọa STRIDE/DREAD và OWASP Top 10.',
    diagram: 'be-oauth2-flow',
    sections: [
      {
        id: '6.1',
        heading: '6.1 CIA Triad, 14 Quy tắc Mật khẩu NIST, Java SHA-256 + Salt & MFA/SSO',
        paragraphs: [
          'Mọi quyết định bảo mật đều xoay quanh **CIA Triad**: **Confidentiality** (bảo mật thông tin — một vụ rò rỉ dữ liệu trung bình tiêu tốn trên $1.6 triệu và uy tín doanh nghiệp), **Integrity** (toàn vẹn dữ liệu — như câu chuyện "một viên kẹo độc làm mất niềm tin cả túi kẹo"), và **Availability** (tính sẵn sàng — duy trì dịch vụ trước tấn công DDoS hoặc lỗi hạ tầng).',
          'Về xác thực mật khẩu, tác giả liệt kê **14 khuyến nghị chuẩn NIST** phá bỏ nhiều thói quen cũ phản tác dụng: dài tối thiểu **8 ký tự**, chấp nhận khoảng trắng và Unicode, đối chiếu với danh sách mật khẩu bị lộ (deny-list), **BẮT BUỘC cho phép Copy-Paste** để hỗ trợ Password Manager, **KHÔNG ép các luật ký tự đặc biệt phức tạp hay ép đổi mật khẩu định kỳ** (vì khiến người dùng đặt mật khẩu yếu dễ đoán), ưu tiên cụm từ dài (passphrases), mã hóa in-transit (HTTPS) & at-rest, giới hạn thử sai tối đa ≤100 lần kèm khóa chờ tăng dần (30 giây → 1 giờ), và bổ sung **MFA** (2 yếu tố) cùng **SSO** cho doanh nghiệp.',
          'Trong Database, TUYỆT ĐỐI không lưu mật khẩu dạng plain-text hay mã hóa hai chiều. Bắt buộc lưu **One-way Hash kết hợp Salt ngẫu nhiên riêng cho từng user** để vô hiệu hóa bảng tra cứu Rainbow Table.',
        ],
        codeSnippet: {
          language: 'java',
          title: 'Băm mật khẩu một chiều với SHA-256 + Random Salt trong Java (Minh họa chuẩn sách)',
          code: `import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

public class PasswordHasher {
  public static byte[] generateSalt() {
    byte[] salt = new byte[16];
    new SecureRandom().nextBytes(salt); // Salt ngẫu nhiên riêng biệt cho mỗi user
    return salt;
  }

  public static String hashPassword(String plainPassword, byte[] salt) throws Exception {
    MessageDigest md = MessageDigest.getInstance("SHA-256");
    md.update(salt); // Trộn salt trước khi băm để chống Rainbow Table
    byte[] hashed = md.digest(plainPassword.getBytes("UTF-8"));
    return Base64.getEncoder().encodeToString(hashed);
  }
  // Lưu ý production: ưu tiên thuật toán slow-hash có work-factor như Argon2id / bcrypt
}`,
        },
      },
      {
        id: '6.2',
        heading: '6.2 Phân quyền RBAC & Scopes (Pizza Place 4 Roles) & API-Level Zero-Trust',
        paragraphs: [
          'Sau khi biết người dùng LÀ AI (Authentication), hệ thống phải quyết định họ ĐƯỢC LÀM GÌ (Authorization) theo nguyên tắc **Least Privilege** (chỉ cấp đúng quyền tối thiểu để hoàn thành công việc). Với Pizza Place, mô hình **RBAC (Role-Based Access Control)** chia thành 4 vai trò rõ rệt:',
        ],
        bullets: [
          'Anonymous: Chỉ xem thực đơn công khai (`GET /menu`) và đăng ký/đăng nhập.',
          'Registered: Đặt pizza, xem lịch sử đơn của CHÍNH MÌNH, cập nhật hồ sơ cá nhân.',
          'Admin (Quản lý cửa hàng): Cập nhật thực đơn (`PUT /menu`), xác nhận và đổi trạng thái đơn hàng.',
          'Executive (Ban giám đốc): Xem báo cáo doanh thu tổng hợp toàn chuỗi nhưng không cần quyền chỉnh sửa thực đơn trực tiếp.',
          'Scopes (Quyền hạt mịn): Cho phép cấp hoặc ghi đè một quyền đơn lẻ (ví dụ `orders:refund`) mà không cần tạo thêm một role mới cồng kềnh.',
        ],
        caseNote:
          'Phòng thủ nhiều lớp (Defense in Depth): kiểm tra quyền ở URL-level (XML/Gateway config), Code-level (như `user.has_perm()` trong Django) và đặc biệt là **API-level Zero-Trust** — Backend API luôn coi MỌI request gửi đến là chưa tin cậy kể cả khi xuất phát từ Frontend của chính mình, phải xác minh lại token và quyền sở hữu tài nguyên trước khi trả dữ liệu.',
      },
      {
        id: '6.3',
        heading: '6.3 Federated Auth & Identity Providers: SAML, OAuth2 (Code vs. Implicit) & OIDC',
        paragraphs: [
          'Thay vì tự xây và tự bảo mật kho mật khẩu cho từng ứng dụng, doanh nghiệp ủy thác cho **Identity Providers (IdP)** chuyên nghiệp như **Keycloak, WSO2, Okta, Auth0** thông qua 3 chuẩn công nghiệp:',
        ],
        bullets: [
          'SAML (Security Assertion Markup Language): Dùng tài liệu XML ký số để thực hiện Enterprise Single Sign-On (SSO) giữa các hệ thống nội bộ doanh nghiệp.',
          'OAuth 2.0 (Delegated Authorization): Cho phép người dùng ủy quyền ứng dụng thứ ba truy cập giới hạn tài nguyên của mình mà KHÔNG chia sẻ mật khẩu gốc. Cần phân biệt rạch ròi Authorization Code Flow và Implicit Flow.',
          'OpenID Connect (OIDC): Xây dựng một lớp định danh mỏng ngay trên nền OAuth 2.0 (thêm scope `openid` trả về `ID Token` chuẩn JWT) để chuẩn hóa cả Federated Authentication lẫn Authorization cho Web/Mobile hiện đại.',
        ],
        tradeOffTable: {
          title: 'So sánh OAuth 2.0 Authorization Code Flow vs. Implicit Flow',
          leftHeader: 'Authorization Code Flow (Chuẩn an toàn)',
          rightHeader: 'Implicit Flow (Legacy SPA thuần)',
          rows: [
            {
              aspect: 'Cách nhận Access Token',
              left: 'Trình duyệt chỉ nhận mã tạm `auth_code`; Backend gọi kênh bí mật kèm `client_id` + `client_secret` để đổi lấy `access_token`.',
              right: 'IdP trả thẳng `access_token` trên URL fragment (`#access_token=...`) của trình duyệt.',
            },
            {
              aspect: 'Mức độ bảo mật',
              left: 'Cao — `access_token` không lộ ra lịch sử trình duyệt hay script phía client.',
              right: 'Thấp hơn — dễ bị đánh cắp qua XSS, lịch sử trình duyệt hoặc referrer.',
            },
            {
              aspect: 'Phạm vi sử dụng',
              left: 'Ứng dụng Web có Backend (và bản nâng cấp PKCE cho Mobile/SPA hiện đại).',
              right: 'SPA tĩnh không có Backend trước đây (hiện được khuyến nghị thay bằng Code Flow + PKCE).',
            },
          ],
        },
      },
      {
        id: '6.4',
        heading: '6.4 Security by Design: Threat Modeling (STRIDE + DREAD) & OWASP Top 10 (2021)',
        paragraphs: [
          '**Threat Modeling** là quy trình chủ động tìm lỗ hổng ngay trên bản vẽ kiến trúc gồm 3 bước: (1) **Decompose** hệ thống thành luồng dữ liệu và vùng tin cậy → (2) Phân loại mối đe dọa bằng **STRIDE** (*Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege*) và chấm điểm mức độ ưu tiên từ 1–10 bằng **DREAD** (*Damage, Reproducibility, Exploitability, Affected users, Discoverability*) → (3) Ra quyết định **Fix** (sửa triệt để), **Mitigate** (giảm thiểu rủi ro) hoặc **Accept** (chấp nhận rủi ro nhỏ có kiểm soát).',
          'Song hành cùng Threat Modeling là danh sách **OWASP Top 10 (2021)** mọi kỹ sư Backend phải thuộc lòng:',
        ],
        bullets: [
          'A01 Broken Access Control (thiếu kiểm tra quyền sở hữu IDOR) & A02 Cryptographic Failures (dữ liệu truyền/lưu không mã hóa hoặc thuật toán yếu).',
          'A03 Injection (SQL/NoSQL/OS Command Injection — chống bằng Parameterized Queries) & A04 Insecure Design (lỗi thiết kế nghiệp vụ thiếu kiểm soát).',
          'A05 Security Misconfiguration (mở port thừa, để bật debug/stack trace ở prod) & A06 Vulnerable and Outdated Components (thư viện bên thứ ba có CVE).',
          'A07 Identification and Authentication Failures (brute-force, session yếu) & A08 Software and Data Integrity Failures (CI/CD hoặc deserialization không kiểm chứng chữ ký).',
          'A09 Security Logging and Monitoring Failures (bị xâm nhập mà không có log cảnh báo) & A10 Server-Side Request Forgery — SSRF (kẻ tấn công lừa server gọi vào mạng nội bộ/metadata cloud).',
        ],
      },
    ],
    productionPitfall:
      'Chỉ ẩn nút "Xóa thực đơn" ở giao diện Frontend mà quên kiểm tra Role `Admin` ở API `PUT /menu` (A01 Broken Access Control), hoặc tự sáng tạo thuật toán mã hóa mật khẩu riêng không dùng Salt và tắt nút Paste trên ô nhập mật khẩu khiến người dùng không thể dùng Password Manager.',
    recommendedLabId: 4,
    bookQuestions: [
      {
        question:
          '1. (p.275) Vì sao chuẩn NIST hiện đại khuyến nghị KHÔNG ép người dùng đổi mật khẩu định kỳ và BẮT BUỘC cho phép Copy-Paste vào ô mật khẩu?',
        answer:
          'Ép đổi mật khẩu mỗi 30–90 ngày khiến người dùng chỉ tăng số đuôi dễ đoán (`Summer2024!` → `Summer2025!`) và ghi ra giấy dán màn hình. Ngược lại, cho phép Copy-Paste giúp họ sử dụng Password Manager để tạo và lưu mật khẩu dài, ngẫu nhiên, duy nhất cho mỗi trang web.',
      },
      {
        question:
          '2. (p.275) Trong Threat Modeling, STRIDE và DREAD đảm nhiệm hai vai trò khác nhau như thế nào?',
        answer:
          'STRIDE giúp NHẬN DIỆN và PHÂN LOẠI các mối đe dọa có thể xảy ra (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege); còn DREAD chấm điểm định lượng (1–10) trên 5 tiêu chí để XẾP HẠNG ƯU TIÊN lỗ hổng nào nguy hiểm nhất cần vá trước.',
      },
    ],
    crossLink: {
      label: 'Track 6 Ch.4: OWASP API Security Top 10 & DDD',
      targetHash: '#/restapi/chapter/4',
    },
  },
  {
    id: 7,
    partNumber: 2,
    partTitle: 'Phần 2: Chất lượng, Bảo mật & Frameworks',
    title: 'Handling Errors',
    vietnameseTitle: 'Xử lý Lỗi & Giám sát: Error Models, Catch-Log-Recover, ELK Stack & Gradual Rollout',
    pages: 'PDF pp. 278–319',
    readingMinutes: 16,
    objectives: [
      'Phân loại Recoverable vs. Non-recoverable Errors và so sánh 3 mô hình xử lý lỗi ngôn ngữ (Exceptions/Stack Traces, Compile-time/Rust Option/Kotlin nullable, Go Return Values).',
      'Thực thi kỷ luật Catch → Log → Recover (Retry, Fallback, Bubble-up) và loại bỏ hoàn toàn anti-pattern Error Swallowing.',
      'Thiết kế Structured Logging chuẩn OWASP (tuyệt đối cấm log PII) và dựng trọn bộ pipeline ELK Stack (Logstash Grok/Multiline + Elasticsearch + Kibana).',
      'Giảm bán kính nổ của lỗi trên production bằng A/B Testing và Gradual Rollout (10% → 50% → 100%).',
    ],
    summary:
      'Phần mềm chạy thật chắc chắn sẽ gặp lỗi — từ mạng chập chờn đến dữ liệu bẩn. Chương 7 dạy cách biến sự cố từ thảm họa âm thầm thành tín hiệu có thể phục hồi và quan sát được thông qua tư duy Error Handling đa ngôn ngữ, Logging tập trung bằng ELK Stack và triển khai tăng dần.',
    diagram: 'be-elk-pipeline',
    sections: [
      {
        id: '7.1',
        heading: '7.1 Recoverable vs. Non-recoverable & 3 Mô hình Xử lý Lỗi Đa ngôn ngữ',
        paragraphs: [
          'Lỗi trong hệ thống Backend chia làm 2 nhóm căn bản: **Recoverable Errors** (lỗi có thể phục hồi như timeout tạm thời khi gọi cổng thanh toán, người dùng nhập sai mã giảm giá) và **Non-recoverable Errors** (lỗi không thể tự cứu như tràn bộ nhớ `OutOfMemoryError`, hỏng ổ đĩa phần cứng, sai cấu hình khóa mã hóa khởi động).',
          'Các ngôn ngữ lập trình tiếp cận việc báo hiệu và xử lý lỗi qua **3 mô hình lớn**:',
        ],
        bullets: [
          '1. Exceptions & Stack Traces (Java, Python, JS): Trong Java, cây `Throwable` tách rõ `Exception` (Checked buộc phải khai báo/bắt vs. Unchecked như `NullPointerException`) và `Error` (nghiêm trọng ở tầng JVM). Stack trace giúp lần ngược chính xác chuỗi lời gọi hàm gây lỗi.',
          '2. Compile-time Type Safety (Rust, Kotlin): Triệt tiêu hàng loạt lỗi runtime ngay từ lúc biên dịch nhờ kiểu **`Option<T>` / `Result<T, E>` của Rust** hoặc hệ thống **Nullable Types (`String?` vs `String`) của Kotlin** ép lập trình viên xử lý trường hợp vắng giá trị.',
          '3. Errors as Return Values (Golang): Không dùng cơ chế `try/catch` nhảy luồng ngầm; hàm trả về cặp `(result, err)` tường minh và kiểm tra ngay bằng `if err != nil`, giúp luồng kiểm soát cực kỳ minh bạch và dễ đọc.',
        ],
        codeSnippet: {
          language: 'go',
          title: 'Mô hình Errors as Return Values tường minh trong Golang (if err != nil)',
          code: `package order

import (
  "errors"
  "fmt"
)

func FindPizzaPrice(menu map[string]float64, name string) (float64, error) {
  price, ok := menu[name]
  if !ok {
    return 0, fmt.Errorf("pizza %q not found: %w", name, errors.New("NOT_FOUND"))
  }
  return price, nil
}

func Checkout(menu map[string]float64, name string) {
  price, err := FindPizzaPrice(menu, name)
  if err != nil {
    // Bắt buộc đối mặt với lỗi ngay tại chỗ — không thể vô tình bỏ quên!
    fmt.Printf("Recoverable checkout error: %v\\n", err)
    return
  }
  fmt.Printf("Charging $%.2f\\n", price)
}`,
        },
        tradeOffTable: {
          title: 'So sánh Exceptions (Java/Python) vs. Errors as Return Values (Go)',
          leftHeader: 'Exceptions & Stack Traces',
          rightHeader: 'Errors as Return Values (Go)',
          rows: [
            {
              aspect: 'Luồng thực thi',
              left: 'Tách biệt nhánh chạy chuẩn và nhánh xử lý lỗi qua `try/catch/finally`.',
              right: 'Lỗi là giá trị bình thường, kiểm tra tuần tự ngay sau mỗi lời gọi (`if err != nil`).',
            },
            {
              aspect: 'Rủi ro bỏ sót',
              left: 'Unchecked exceptions dễ trượt qua nhiều tầng nếu lập trình viên không biết hàm con có thể ném lỗi.',
              right: 'Khó bỏ sót vì chữ ký hàm công khai ngay giá trị `error` phải nhận.',
            },
            {
              aspect: 'Độ dài mã nguồn',
              left: 'Code đường chính (happy path) gọn gàng nhưng dễ ẩn chi phí hiệu năng unwind stack.',
              right: 'Lặp lại nhiều khối `if err != nil` nhưng luồng thực thi cực kỳ dễ đoán và nhanh.',
            },
          ],
        },
      },
      {
        id: '7.2',
        heading: '7.2 Phòng ngừa (Pareto 80/20 + Six Sigma) & Chiến lược Catch → Log → Recover',
        paragraphs: [
          'Theo **quy tắc Pareto 80/20**, 80% sự cố production thường đến từ 20% mô-đun cốt lõi/thường xuyên thay đổi; kết hợp tư duy **Six Sigma** (giảm thiểu biến thiên và sai sót ngay từ khâu kiểm định input) giúp chặn phần lớn lỗi trước khi chúng xảy ra.',
          'Khi lỗi phát sinh tại runtime, nguyên tắc vàng là xử lý **càng gần nơi phát sinh càng tốt** theo chuỗi 3 bước **Catch → Log → Recover**:',
        ],
        bullets: [
          'Retry (Thử lại có giới hạn & backoff): Phù hợp cho lỗi thoáng qua (transient errors) như rớt gói mạng hoặc timeout DB tạm thời.',
          'Fallback (Chế độ suy giảm — Degraded Mode): Nếu dịch vụ gợi ý món ăn gặp lỗi, trả về danh sách món bán chạy cache sẵn thay vì đánh sập toàn bộ trang chủ.',
          'Skip & Thông báo thân thiện / Bubble-up: Nếu tầng hiện tại không đủ ngữ cảnh để sửa, ghi nhận ngữ cảnh rồi để lỗi nổi lên (bubble-up) tầng trên xử lý và trả thông báo lịch sự cho người dùng (KHÔNG lộ raw stack trace ra ngoài).',
          'CẤM TUYỆT ĐỐI Error Swallowing: Viết khối `catch (Exception e) {}` rỗng tuếch nuốt chửng lỗi là anti-pattern nguy hiểm nhất — hệ thống chết ngầm với dữ liệu sai lệch mà không để lại một dấu vết log nào.',
        ],
      },
      {
        id: '7.3',
        heading: '7.3 Structured Logging (Cấm PII) & Pipeline ELK Stack Thực chiến',
        paragraphs: [
          'Khi hệ thống có hàng chục container chạy song song, không thể SSH vào từng máy đọc file text thủ công. Mọi dịch vụ cần xuất **Structured Logs** gồm đủ thành phần: **Mức độ (`DEBUG`, `INFO`, `WARNING`, `ERROR`) + Timestamp UTC + Tên file/Service + Message ngữ cảnh + Stack trace (`exc_info=True` trong Python `logging`)**. Phân tích chuỗi thời gian trên log còn giúp phát hiện sớm tấn công **brute-force** đăng nhập.',
          'Theo **OWASP Logging Cheat Sheet**, **TUYỆT ĐỐI CẤM ghi PII và dữ liệu nhạy cảm vào log**: không bao giờ log mật khẩu, số thẻ tín dụng, session token, JWT hay số CCCD — vì file log thường được lưu dài hạn và nhiều nhân sự vận hành có quyền đọc.',
          'Giải pháp tập trung hóa log kinh điển trong sách là **ELK Stack**: ứng dụng đẩy log vào **Logstash** (dùng codec `multiline` gom nhiều dòng stack trace thành 1 sự kiện duy nhất và bộ lọc **Grok** tách trường có cấu trúc) → lưu và đánh chỉ mục toàn văn trong **Elasticsearch** (`:9200`) → tìm kiếm, trực quan hóa biểu đồ lỗi theo thời gian thực trên **Kibana** (`:5601`).',
        ],
        codeSnippet: {
          language: 'conf',
          title: 'Cấu hình Logstash Pipeline (multiline stack trace + Grok filter → Elasticsearch)',
          code: `input {
  file {
    path => "/var/log/pizzaplace/app.log"
    start_position => "beginning"
    codec => multiline {
      # Gom toàn bộ các dòng Traceback/Stack trace không bắt đầu bằng timestamp vào 1 log event
      pattern => "^%{TIMESTAMP_ISO8601}"
      negate => true
      what => "previous"
    }
  }
}

filter {
  grok {
    match => {
      "message" => "%{TIMESTAMP_ISO8601:log_ts} %{LOGLEVEL:level} \\[%{DATA:module}\\] %{GREEDYDATA:msg}"
    }
  }
}

output {
  elasticsearch {
    hosts => ["http://localhost:9200"]
    index => "pizzaplace-logs-%{+YYYY.MM.dd}"
  }
}`,
        },
      },
      {
        id: '7.4',
        heading: '7.4 Giảm Bán kính Nổ (Blast Radius): A/B Testing & Gradual Rollout 10 → 50 → 100%',
        paragraphs: [
          'Dù kiểm thử kỹ đến đâu, vẫn có những lỗi chỉ xuất hiện dưới lưu lượng và dữ liệu thật trên production. Thay vì phát hành phiên bản mới 100% cùng một lúc cho toàn bộ khách hàng ("Big Bang deployment"), các đội Backend hiện đại kiểm soát bán kính nổ (blast radius) bằng hai kỹ thuật:',
        ],
        bullets: [
          'A/B Testing: Chia lưu lượng thành nhóm đối chứng A (bản cũ) và nhóm thử nghiệm B (bản mới) để so sánh cả tỷ lệ chuyển đổi nghiệp vụ lẫn tỷ lệ lỗi kỹ thuật trên thực tế.',
          'Gradual Rollout / Canary Deployment (10% → 50% → 100%): Bật bản mới cho 10% người dùng đầu tiên, mở Dashboard Kibana theo dõi chặt biểu đồ `ERROR` và độ trễ; nếu ổn định mới nâng lên 50% rồi 100%. Nếu phát hiện spike lỗi bất thường ở mốc 10%, lập tức rollback tức thì — 90% khách hàng còn lại hoàn toàn không hay biết sự cố xảy ra.',
        ],
        caseNote:
          'Khi Pizza Place triển khai công thức tính phí giao hàng mới, nhóm phát hành dùng Gradual Rollout 10% trong 2 giờ đầu và giám sát biểu đồ lỗi thanh toán trên Kibana `:5601` trước khi mở rộng ra toàn bộ chi nhánh.',
      },
    ],
    productionPitfall:
      'Nuốt lỗi âm thầm bằng `catch (e) {}` rỗng hoặc vô tình in nguyên `req.body` (chứa `password` và số thẻ thanh toán) ra log file đẩy lên Elasticsearch — vừa tạo mù lòa vận hành vừa vi phạm nghiêm trọng luật bảo vệ dữ liệu cá nhân (PII leak).',
    recommendedLabId: 5,
    crossLink: {
      label: 'Track 6 Ch.10: RFC 9457 Problem Details Error Standard',
      targetHash: '#/restapi/chapter/10',
    },
  },
  {
    id: 8,
    partNumber: 2,
    partTitle: 'Phần 2: Chất lượng, Bảo mật & Frameworks',
    title: 'Adopting Frameworks',
    vietnameseTitle: 'Làm chủ Frameworks: Build Tools, Spring IoC/DI, MVC vs. SPA, ORMs & Zero-Cost',
    pages: 'PDF pp. 320–367',
    readingMinutes: 17,
    objectives: [
      'Phân biệt chính xác Library, Design Pattern và Framework cùng hệ sinh thái Build/Package Managers (Gradle, Maven, Cargo, NPM, pip).',
      'Hiểu bản chất Inversion of Control (IoC) & Spring DI (XML, @Bean, @Autowired), phân biệt Spring MVC vs. WebFlux (Netty), Express/Handlebars và sự suy thoái của server-side MVC.',
      'Giải quyết Object-Relational Impedance Mismatch bằng ORM (JPA/Hibernate EAGER vs. LAZY và bẫy N+1, Django ORM) cùng các nhược điểm cần cảnh giác.',
      'Đánh giá cộng đồng khi chọn framework và nhận biết chính xác khi KHÔNG nên dùng framework (Zero-cost abstractions).',
    ],
    summary:
      'Framework giúp đội ngũ không phải "phát minh lại bánh xe" cho các bài toán phi chức năng lặp đi lặp lại. Chương 8 giải mã cơ chế bên dưới Spring DI, WebFlux, Express và ORM (Hibernate/Django), đồng thời vạch rõ ranh giới khi nào framework trở thành gánh nặng thay vì trợ lực.',
    sections: [
      {
        id: '8.1',
        heading: '8.1 Library vs. Pattern vs. Framework & Build / Package Managers',
        paragraphs: [
          'Tác giả dùng ẩn dụ **làm bánh**: khi mở tiệm bánh, phần cốt bánh tiêu chuẩn (tương đương các yêu cầu phi chức năng như routing, parse HTTP, bảo mật, kết nối DB) đã có công thức/khuôn chuẩn — bạn không nên tự nghiền lúa mì từ đầu (*reinventing the wheel*) mà hãy tập trung sáng tạo phần hương vị riêng (business logic).',
          'Đi cùng hệ sinh thái framework là các công cụ **Build & Package Managers** quản lý thư viện phụ thuộc (dependencies), biên dịch và đóng gói tự động: **Gradle** (`build.gradle` kết nối Maven Central — rất linh hoạt cho Java/Kotlin), **Maven** (`pom.xml`), **Cargo** (Rust), **NPM** (`package.json` cho Node.js) và **pip** (Python).',
        ],
        tradeOffTable: {
          title: 'Phân biệt Library vs. Framework (Nguyên lý Hollywood: "Don’t call us, we’ll call you")',
          leftHeader: 'Library (Thư viện)',
          rightHeader: 'Framework (Bộ khung)',
          rows: [
            {
              aspect: 'Quyền kiểm soát luồng (IoC)',
              left: 'Code của BẠN làm chủ và chủ động gọi hàm của thư viện khi cần.',
              right: 'Framework làm chủ vòng đời và tự động gọi vào code của bạn (Inversion of Control).',
            },
            {
              aspect: 'Độ ràng buộc kiến trúc',
              left: 'Thấp — dễ thay thế 1 thư viện (như đổi thư viện nén ảnh) mà ít ảnh hưởng xung quanh.',
              right: 'Cao — định hình cấu trúc thư mục, vòng đời request và cách tổ chức toàn dự án.',
            },
            {
              aspect: 'Ví dụ tiêu biểu',
              left: 'Jedis, Lodash, Gson, Requests.',
              right: 'Spring Boot, Django, NestJS, Ruby on Rails.',
            },
          ],
        },
        bullets: [
          'Design Pattern khác cả hai: đó không phải code cài đặt sẵn mà là bản thiết kế khái niệm lặp lại (như Singleton, Factory, Proxy) áp dụng được trên mọi ngôn ngữ.',
        ],
      },
      {
        id: '8.2',
        heading: '8.2 IoC & Spring DI, Spring MVC vs. WebFlux (Netty) & The Downfall of MVC',
        paragraphs: [
          'Thay vì để `OrderController` tự `new OrderService(new MySQLRepo())` gây ràng buộc cứng, **IoC Container** đứng ra khởi tạo và tiêm (inject) phụ thuộc vào đúng chỗ cần thiết. **Spring DI** hỗ trợ tiến hóa qua 3 cách cấu hình: file **XML** truyền thống, Java Config dùng **`@Configuration` + `@Bean`**, và tự động quét bằng **`@Component` / `@Service` + `@Autowired`** (khuyến nghị tiêm qua Constructor).',
          'Ở tầng Web, **Spring MVC** hoạt động theo mô hình thread-per-request (blocking I/O, kết hợp template engine như Thymeleaf), trong khi **Spring WebFlux** vận hành theo mô hình **non-blocking reactive trên Netty** giúp xử lý lượng lớn kết nối đồng thời với rất ít luồng. Tương tự ở Node.js, **Express + Handlebars** minh họa mô hình render HTML phía server gọn nhẹ.',
          'Tuy nhiên, chương sách phân tích hiện tượng **"The Downfall of MVC"** trên server: sự trỗi dậy của Single-Page Applications (**React, Angular, Vue**) và Mobile Apps đã tách hoàn toàn tầng **View** sang phía Client. Backend ngày nay không còn render HTML bằng MVC cổ điển nữa mà chủ yếu đóng vai trò cung cấp JSON/GraphQL/gRPC API thuần túy.',
        ],
        codeSnippet: {
          language: 'java',
          title: 'Spring Dependency Injection: kết hợp @Configuration/@Bean và @Autowired (Constructor)',
          code: `@Configuration
public class AppConfig {
  @Bean
  public MenuRepository menuRepository() {
    return new PostgresMenuRepository(); // Đổi sang Mongo chỉ cần sửa đúng 1 dòng tại đây
  }
}

@Service
public class MenuService {
  private final MenuRepository repo;

  @Autowired // Spring IoC Container tự động tiêm MenuRepository
  public MenuService(MenuRepository repo) {
    this.repo = repo;
  }

  public List<Pizza> getActiveMenu() {
    return repo.findAllAvailable();
  }
}`,
        },
      },
      {
        id: '8.3',
        heading: '8.3 ORMs (JPA/Hibernate EAGER vs. LAZY, Django ORM) & Mặt trái cần cảnh giác',
        paragraphs: [
          '**ORM (Object-Relational Mapping)** như **JPA/Hibernate** (Java) hay **Django ORM** (Python) sinh ra để bắc cầu qua **Object-Relational Impedance Mismatch** — sự lệch pha giữa mô hình đối tượng OOP (kế thừa, tham chiếu lồng nhau) và bảng quan hệ 2 chiều (khóa ngoại, JOIN). Lập trình viên làm việc với class `@Entity`, quan hệ `@OneToMany`/`@ManyToOne` và ngôn ngữ truy vấn hướng đối tượng **JPQL** thay vì viết tay hàng trăm dòng ánh xạ `ResultSet`.',
          'Nhưng ORM có những **nhược điểm chí mạng** nếu lạm dụng mù quáng: lớp "magic" ẩn bên dưới khiến việc debug cực khó, câu SQL tự động sinh ra thường rườm rà kém tối ưu hơn SQL viết tay, và đặc biệt là bẫy chọn sai chiến lược tải **`FetchType.EAGER`** (tải tràn lan toàn bộ bảng con dù không cần) hoặc **`FetchType.LAZY`** gây ra **lỗi N+1 Queries** kinh điển (1 câu SELECT lấy 100 đơn hàng + 100 câu SELECT lẻ tẻ chạy trong vòng lặp để lấy danh sách pizza của từng đơn!).',
        ],
        codeSnippet: {
          language: 'java',
          title: 'JPA/Hibernate: Tránh bẫy FetchType.EAGER và N+1 Queries bằng LAZY + JOIN FETCH',
          code: `@Entity
public class Order {
  @Id private Long id;

  // TRÁNH FetchType.EAGER vì mọi truy vấn Order đều kéo theo toàn bộ items dư thừa!
  @OneToMany(mappedBy = "order", fetch = FetchType.LAZY)
  private List<OrderItem> items;
}

// Khi thực sự cần cả Order lẫn items -> dùng JPQL JOIN FETCH trong 1 query duy nhất (tránh N+1):
// @Query("SELECT o FROM Order o JOIN FETCH o.items WHERE o.memberId = :memberId")
// List<Order> findOrdersWithItems(@Param("memberId") Long memberId);`,
        },
      },
      {
        id: '8.4',
        heading: '8.4 Chọn Framework, Cộng đồng & Khi KHÔNG Nên Dùng Framework',
        paragraphs: [
          'Khi đánh giá chọn một framework cho dự án dài hạn, ngoài tính năng kỹ thuật cần soi kỹ **sức khỏe cộng đồng (Community & Ecosystem)**: số lượng tài liệu/câu hỏi giải đáp, tần suất vá lỗi bảo mật, lịch hỗ trợ dài hạn (LTS) và khả năng tuyển dụng kỹ sư trên thị trường.',
          'Quan trọng không kém là biết **khi nào KHÔNG nên dùng framework**:',
        ],
        bullets: [
          'Chưa vững ngôn ngữ nền tảng: Học Spring hay Django trước khi nắm chắc Java/Python thuần, HTTP và SQL khiến bạn trở thành "framework operator" bó tay ngay khi gặp lỗi sâu bên dưới.',
          'Overkill cho bài toán nhỏ: Kéo cả bộ Hibernate nặng nề vào một microservice nhỏ chỉ đọc/ghi đúng 1 bảng đơn giản là lãng phí RAM và thời gian khởi động.',
          'Đánh đổi hiệu năng & Zero-cost Abstractions: Các framework cấp cao thường tốn chi phí phản chiếu (reflection), bộ nhớ và thời gian debug lớp trừu tượng. Ở các hệ thống yêu cầu hiệu năng sát phần cứng (game engine, HFT, hạ tầng lõi), kỹ sư ưu tiên ngôn ngữ có **Zero-cost abstractions** như **C++ hoặc Rust** — nơi lớp trừu tượng đẹp lúc viết code không tốn thêm bất kỳ chu kỳ CPU nào lúc chạy.',
        ],
      },
    ],
    productionPitfall:
      'Mặc định dùng `FetchType.EAGER` khắp các entity JPA/Hibernate hoặc lặp qua danh sách `LAZY` mà không dùng `JOIN FETCH`: ứng dụng chạy mượt với 10 bản ghi ở máy dev nhưng bắn tới 1.001 câu SQL cho một trang danh sách trên production làm treo toàn bộ kết nối Database!',
    recommendedLabId: 6,
  },
];
