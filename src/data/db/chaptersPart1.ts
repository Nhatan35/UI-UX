import type { DbChapter } from '../../types/curriculum';

export const DB_CHAPTERS_PART1: DbChapter[] = [
  {
    id: 1,
    partNumber: 1,
    partTitle: 'Part I: Approaching Relational Database Modeling',
    title: 'Database Modeling Past and Present',
    vietnameseTitle: 'Lịch sử 6 Thế hệ CSDL, Kiến trúc Ứng dụng & Quy trình Thiết kế + BNF',
    pages: 'Book pp. xvii–xxiii, 3–21 | PDF pp. 19–49',
    readingMinutes: 12,
    objectives: [
      'Phân biệt chính xác Database (Data + Metadata), Database Model (ERD trên giấy) và tính minh bạch (Transparency) của Application.',
      'Nắm vững toàn bộ 6 thế hệ tiến hóa CSDL từ File Systems → Hierarchical → Network → Relational → Object → Object-Relational.',
      'Phân biệt rạch ròi Client-Server, OLTP, Decision Support (Data Warehouse, Data Mart, Reporting DB) và Hybrid.',
      'Áp dụng 8 Mục tiêu thiết kế, Quy trình 5 bước (Requirements → Conceptual → Logical → Physical → Tuning) và cú pháp chuẩn BNF.',
    ],
    summary:
      'Bao phủ trọn vẹn phần Introduction (BNF & Academic vs. Easy Way) và Chương 1: đặt nền móng tư duy "It’s all about the applications" — mọi thiết kế bảng phải phục vụ đúng đặc thù đọc/ghi của ứng dụng và luôn bắt đầu bằng bản vẽ ERD trên giấy trước khi viết DDL.',
    sections: [
      {
        id: '1.1',
        heading: '1.1 Database (Data + Metadata), Database Model & Tính Minh bạch (Transparency)',
        paragraphs: [
          'Database là nơi lưu trữ vật lý có tổ chức gồm 2 thành phần: Data (dữ liệu thô thực tế như tên, địa chỉ khách hàng) và Metadata (cấu trúc mô tả tên bảng, danh sách cột, độ dài và datatype — tức "data about data").',
          'Database Model là bản thiết kế kiến trúc khái niệm/logic ("a database on paper" thường vẽ dưới dạng Entity Relationship Diagram — ERD) đóng vai trò bản vẽ kỹ thuật trước khi tạo bảng vật lý trên máy tính.',
          'Application là phần mềm giao diện giúp end-user thao tác hoàn toàn minh bạch (Transparency) — người dùng chỉ thấy các form/màn hình đẹp đẽ mà không phải biết bảng dữ liệu nào nằm phía sau. Chính nhu cầu của Application quyết định kiến trúc Database ("It’s all about the applications").',
        ],
        bullets: [
          'Sửa một sai sót trên giấy (ERD) gần như miễn phí; sửa cấu trúc bảng sau khi đã viết code ứng dụng buộc phải sửa hàng loạt câu SQL và API.',
          'Không có khái niệm một thiết kế duy nhất đúng cho mọi hệ thống: OLTP ưu tiên xử lý đồng thời (concurrency); Data Warehouse ưu tiên đọc quét dữ liệu lịch sử (throughput).',
        ],
        modernBridge:
          'Trong stack hiện đại (React + Node/Go + PostgreSQL/MySQL), mỗi thay đổi schema đều đi qua Migration có phiên bản (Prisma/Drizzle/Flyway/Alembic) và phải khớp chặt với hợp đồng API.',
      },
      {
        id: '1.2',
        heading: '1.2 Tiến hóa 6 Thế hệ Mô hình CSDL (Pre-1950 → Y2K+)',
        paragraphs: [
          'Mỗi thế hệ CSDL ra đời để giải quyết điểm nghẽn của thế hệ trước đó qua hơn 50 năm lịch sử:',
          '1. File Systems (Flat files): Tệp văn bản thô không có cấu trúc quan hệ; mọi logic tìm kiếm hay kiểm tra hợp lệ đều phải lập trình thủ công bằng tay (lưu ý: file CSV có dấu phẩy đã mang cấu trúc cơ bản nên khác với flat file thuần chuỗi cố định vị trí byte).',
          '2. Hierarchical Database Model (1960s, như IBM IMS): Cấu trúc cây đảo ngược 1:N. Mỗi bảng con chỉ có đúng 1 bảng cha, muốn đọc bảng cháu (Employee) BẮT BUỘC phải đi tuần tự từ gốc (Company → Department → Manager → Employee). Không hỗ trợ quan hệ Nhiều-Nhiều (M:N).',
          '3. Network Database Model (1970s, như IDMS): Cho phép 1 bảng con có nhiều bảng cha và thêm bảng trung gian (ví dụ Assignment) để biểu diễn quan hệ M:N, nhưng vẫn phải duyệt con trỏ cứng nhắc.',
          '4. Relational Database Model (1970+, Dr. E.F. Codd — IBM): Sắp xếp dữ liệu thành bảng hai chiều (hàng & cột) có khóa liên kết, cho phép truy cập TRỰC TIẾP bất kỳ bảng nào không cần đi từ gốc. Hai nhánh lịch sử lớn gồm IBM System R (→ DB2) và UC Berkeley Ingres (→ PostgreSQL, Sybase, Microsoft SQL Server; cùng với Oracle).',
          '5. Object Database Model (1990s): Lưu dữ liệu theo không gian 3 chiều gồm Class, Object, Collections và Inheritance — lấy 1 đối tượng phức tạp cực nhanh nhưng truy vấn tổng hợp nhiều dòng (báo cáo) rất chậm.',
          '6. Object-Relational Database Model (ORDBMS): Đưa một số cấu trúc đối tượng (UDT, mảng, LOB) vào lõi Relational để phục vụ ứng dụng OO hiện đại.',
        ],
        bullets: [
          'Hạn chế cố hữu của Object DB khi làm báo cáo là lý do ngày nay RDBMS (PostgreSQL, MySQL, Oracle, SQL Server) vẫn thống trị tuyệt đối mảng dữ liệu có cấu trúc.',
          'Object-Relational Impedance Mismatch là nút thắt cổ chai khi lập trình viên map object OOP sang bảng quan hệ 2 chiều qua ORM.',
        ],
      },
      {
        id: '1.3',
        heading: '1.3 Phân loại CSDL theo Chức năng: Transactional (Client-Server vs. OLTP), DSS & Hybrid',
        paragraphs: [
          'Transactional Databases phục vụ hoạt động tác nghiệp hàng ngày với hai quy mô rất khác nhau:',
          '• Client-Server Database: Hệ thống nội bộ một doanh nghiệp (<1.000 nhân viên, giờ hành chính), độ đồng thời (concurrency) thấp và lưu lượng (throughput) vừa phải.',
          '• OLTP (Online Transaction Processing): Hệ thống Internet chạy 24/7/365 phục vụ hàng nghìn đến hàng triệu người truy cập đồng thời (>1.000 kết nối/mili-giây), yêu cầu phản hồi tức thì dưới 1–7 giây trên các giao dịch nhỏ gọn.',
          'Decision Support Systems (DSS) hỗ trợ phân tích & ra quyết định cấp quản lý:',
          '• Data Warehouse: Kho dữ liệu lịch sử (inactive data chuyển sang từ OLTP), kích thước khổng lồ gấp hàng triệu lần OLTP, chấp nhận thời gian chạy truy vấn lâu hơn.',
          '• Data Mart: Tập con của Data Warehouse phục vụ riêng một phòng ban hoặc 1 chủ đề (thường tương ứng 1 Star Schema / 1 Fact table).',
          '• Reporting Database: Bản sao chứa dữ liệu đang hoạt động (active data) tách riêng để chạy báo cáo nặng mà không làm treo OLTP.',
          '• Hybrid Database: Gộp cả OLTP và DW trên cùng hệ thống ở quy mô vừa/nhỏ nhằm tiết kiệm chi phí bản quyền và phần cứng.',
        ],
      },
      {
        id: '1.4',
        heading: '1.4 8 Mục tiêu Thiết kế CSDL & Cảnh báo Ad-Hoc Queries',
        paragraphs: [
          'Gavin Powell liệt kê 8 mục tiêu cốt lõi để đánh giá một bản thiết kế tốt:',
        ],
        bullets: [
          '1. Mạch lạc, trực quan (Easy to understand): Sơ đồ ERD phải rõ ràng để dev và BA mới vào đọc hiểu nhanh.',
          '2. Đảm bảo Data Integrity: Không mất dữ liệu, không bản ghi mồ côi, đúng ràng buộc kiểu và khóa.',
          '3. Hỗ trợ truy vấn đã hoạch định (Planned queries): Cấm tuyệt đối người dùng/BI chạy ad-hoc queries tự phát lên OLTP đang chạy khách thật.',
          '4. Phản ánh đúng Business Rules của tổ chức thực tế (không bê nguyên mẫu chung chung trên mạng).',
          '5. Tốc độ cập nhật/ghi tốt (không đánh quá nhiều index thừa hoặc chuẩn hóa quá mảnh).',
          '6. Single Subject per Table: Mỗi bảng chỉ mô tả 1 đối tượng hoặc 1 sự kiện rõ ràng.',
          '7. Scalability: Mở rộng được khi dữ liệu tăng gấp 10–100 lần.',
          '8. Black-box Modularity: Tách biệt schema và mã ứng dụng qua interface rõ ràng để thay đổi bên trong không làm sập bên ngoài.',
        ],
      },
      {
        id: '1.5',
        heading: '1.5 Quy trình 5 Bước Thiết kế CSDL',
        paragraphs: [
          'Chu trình bài bản gồm 5 bước nối tiếp nhau: (1) Requirements Analysis (lấy yêu cầu nghiệp vụ & kiểm tra paper trail) → (2) Conceptual Design (vẽ ERD sơ khởi & chuẩn hóa 1NF–3NF) → (3) Logical Design (ánh xạ thành cấu trúc bảng, khóa chính/ngoại, datatype bằng DDL độc lập vendor) → (4) Physical Design (tính toán index, partitioning, dung lượng đĩa & phần cứng) → (5) Tuning Phase (tối ưu truy vấn, giải chuẩn chọn lọc khi chạy tải thật).',
        ],
      },
      {
        id: '1.6',
        heading: '1.6 Quy ước Sách (Academic vs. Easy Way) & Cú pháp Backus-Naur Form (BNF, pp. xvii–xxiii)',
        paragraphs: [
          'Sách theo đuổi hai nguyên tắc độc đáo: (1) Trình bày song song Định nghĩa Hàn lâm (Academic Way) và Quy tắc Thực dụng (Easy Way) để người mới dễ nắm bắt nhưng vẫn chuẩn toán học; (2) Giữ tính độc lập hãng (Vendor-neutral ANSI SQL) áp dụng chung cho Oracle, SQL Server, PostgreSQL, MySQL, DB2 và Microsoft Access.',
          'Mọi mẫu cú pháp lệnh trong sách dùng ký hiệu Backus-Naur Form (BNF): Từ khóa IN HOA giữ nguyên; `<...>` là biến thay thế; `[...]` là thành phần tùy chọn; `{ ... | ... }` (lưu ý quy ước riêng của sách) bắt buộc chọn ÍT NHẤT 1 nhánh; `|` biểu thị phép HOẶC (OR).',
        ],
        sqlSnippet:
          '-- Đọc chuẩn BNF (Book p. xxii):\n-- SELECT { * | { <field>, ... } } FROM <table> [ WHERE <field> = <value> ];\n-- Nghĩa là: BẮT BUỘC chọn * hoặc ≥1 cột; mệnh đề WHERE là tùy chọn.\nSELECT author_id, name FROM AUTHOR WHERE country = \'UK\';',
      },
    ],
    authorWarning:
      'Đừng chuẩn hóa máy móc nếu khiến ERD khổng lồ mất 20 phút mới dò xong, và tuyệt đối cấm chạy truy vấn báo cáo ad-hoc trực tiếp lên CSDL OLTP phục vụ khách hàng.',
    recommendedLabId: 1,
    crossLink: { label: 'Xem Tư duy lấy yêu cầu (Sonowal Ch.1–2)', targetHash: '#/chapter/1/lesson/1.1' },
  },
  {
    id: 2,
    partNumber: 1,
    partTitle: 'Part I: Approaching Relational Database Modeling',
    title: 'Database Modeling in the Workplace',
    vietnameseTitle: 'Business Rules, Yếu tố Con người, 95% Abstraction & 5 Kịch bản Thực tế Khó',
    pages: 'Book pp. 23–34 | PDF pp. 51–62',
    readingMinutes: 8,
    objectives: [
      'Nắm 3 tầng cài đặt Business Rules (ERD Relationships, Column Constraints, Stored Code vs. Application Code) và cảnh báo Trigger.',
      'Thực hành kỹ thuật Abstraction (95% trách nhiệm của nhà thiết kế) và chiến lược phỏng vấn Quản lý vs. Nhân viên.',
      'Xử lý trọn vẹn 5 kịch bản thực tế: Giấy tờ chồng chất, Legacy DB, Hệ thống dị thể qua Gateways, Excel Spreadsheets & DB hỏng (Orphaned Records).',
    ],
    summary:
      'Một bản thiết kế chuẩn toán học 100% vẫn sẽ phá sản nếu bạn không lấy đúng yêu cầu từ con người hoặc không xử lý được dữ liệu kế thừa hỗn độn. Chương 2 trang bị kỹ năng làm việc tại doanh nghiệp thật.',
    sections: [
      {
        id: '2.1',
        heading: '2.1 Business Rules là gì & 3 Cơ chế Cài đặt (Tránh lạm dụng Triggers)',
        paragraphs: [
          'Business Rules là quy trình vận hành, công thức tính toán, chính sách giá và quy định pháp lý hàng ngày của doanh nghiệp. Trong DB Design, chúng được thể hiện ở 3 tầng: (1) Cấu trúc bảng & Quan hệ ERD (VD: mỗi Publication bắt buộc phải thuộc về ít nhất 1 Author); (2) Ràng buộc mức cột/bảng (`NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`); (3) Code xử lý nghiệp vụ.',
          'Cả hai thái cực cực đoan ("cấm sạch business rules trong DB" hoặc "nhồi tất cả vào Stored Procedure/Trigger") đều sai lầm. Quy tắc thực dụng của Gavin Powell: Dùng Constraints + FK cho toàn vẹn cấu trúc, nhưng TRÁNH nhét logic nghiệp vụ phức tạp vào Event Triggers hoặc Stored Procedures trên RDBMS vì rất khó debug, khóa dòng và làm tụt hiệu năng nghiêm trọng — hãy đặt chúng ở tầng Application Code!',
        ],
      },
      {
        id: '2.2',
        heading: '2.2 Yếu tố Con người: Phỏng vấn Quản lý vs. Nhân viên & Vượt qua Chính trị Nội bộ',
        paragraphs: [
          'Hệ thống luôn xây cho người dùng cuối (end-users). Nhà thiết kế phải biết hỏi ĐÚNG NGƯỜI ĐÚNG VIỆC:',
          '• Phỏng vấn Quản lý (Managers): Cho bạn bức tranh toàn cảnh (bird’s-eye view) và mục tiêu chiến lược công ty, nhưng thường KHÔNG nắm chi tiết thao tác hàng ngày.',
          '• Phỏng vấn Nhân viên vận hành (Operational Staff): Nắm cực chắc từng ngoại lệ chi tiết (nitty-gritty details), nhưng lại có góc nhìn cục bộ (microcosmic) và dễ mang tâm lý phòng thủ vì sợ phần mềm mới thay thế công việc của mình.',
          'Hãy lắng nghe kiên nhẫn, tôn trọng kinh nghiệm của nhân sự lâu năm và tránh thái độ tự phụ kỹ thuật — vì nhân viên ghét hệ thống mới có thể cố tình nhập sai hoặc phá hỏng việc triển khai.',
        ],
      },
      {
        id: '2.3',
        heading: '2.3 Kỹ thuật 95% Trừu tượng hóa (Abstraction — Ford & Chevy → Automobile)',
        paragraphs: [
          'Người dùng chỉ hiểu công việc cụ thể của họ, còn nhà thiết kế chịu trách nhiệm 95% công việc trừu tượng hóa (Abstraction) để gom các trường hợp giống nhau thành thực thể chung.',
          'Ví dụ kinh điển của sách: Nhân viên showroom kể với bạn rằng quy trình bán xe Ford và quy trình bán xe Chevy là hai nghiệp vụ hoàn toàn khác biệt. Nếu nghe y nguyên bạn sẽ tạo 2 bảng riêng thừa thãi; với tư duy Abstraction, bạn trừu tượng hóa chúng thành một thực thể duy nhất là `Automobile` (có cột `make = Ford | Chevy`).',
        ],
      },
      {
        id: '2.4',
        heading: '2.4 Giải cứu 5 Kịch bản Thực tế Khó Nhằn (Unfavorable Scenarios)',
        paragraphs: [
          'Trong sự nghiệp thật, bạn hiếm khi được thiết kế từ trang giấy trắng. Dưới đây là phương pháp xử lý chuẩn cho 5 tình huống khắc nghiệt nhất:',
        ],
        bullets: [
          '1. Computerizing a Pile of Papers (Số hóa giấy tờ chồng chất): Đừng đọc từng tờ vô định. Thu thập toàn bộ các mẫu hóa đơn/biên lai/phiếu kho (Paper Trail), phân nhóm theo loại quy trình, lập mô hình nháp rồi ngồi đối chiếu trực tiếp với MỘT nhân sự am hiểu nhất.',
          '2. Converting Legacy Databases (Chuyển đổi hệ thống 20–40 năm tuổi): Tìm người còn hiểu hệ thống Hierarchical/Network/COBOL cũ; nếu người đó đã nghỉ việc, phải dịch ngược (reverse-engineer) trực tiếp từ mã nguồn ứng dụng cũ và dữ liệu thực.',
          '3. Homogenous Integration of Heterogeneous Databases (Tích hợp dị thể): Khi công ty sáp nhập và đang chạy song song Access + Oracle + SQL Server, cân nhắc dùng Gateways/ETL làm cầu nối tạm thời, hoặc tính bài toán chi phí bảo trì để viết lại (rewrite) thống nhất nếu gateway quá chậm.',
          '4. Converting from Spreadsheets (Chuyển đổi từ file Excel): Nguy hiểm nhất là các công thức ẩn (hidden macros/formulas) và liên kết chéo hàng chục sheet/file. Bắt buộc phỏng vấn trực tiếp người tạo ra bảng tính đó để giải mã logic.',
          '5. Sorting Out a Messed-up Database (Sửa CSDL đã hỏng chứa Orphaned Records): TUYỆT ĐỐI không vá chắp vá trực tiếp trên đống dữ liệu lỗi! Phải tách 2 bước: (a) Thiết kế một Schema mới chuẩn sạch có PK/FK đầy đủ ở môi trường riêng; (b) Viết script ETL trích xuất, lọc bỏ hoặc sửa bản ghi mồ côi (orphan rows) rồi mới đổ sang Schema mới.',
        ],
        modernBridge:
          'Trong các dự án chuyển đổi số SME hiện nay, kịch bản #4 (Excel nhiều sheet + công thức ẩn) và #5 (DB cũ thiếu Foreign Key gây hàng nghìn orphan records) xuất hiện gần như ở mọi dự án nâng cấp.',
      },
    ],
    authorWarning:
      'Một thiết kế kỹ thuật xuất sắc vẫn sẽ thất bại hoàn toàn nếu bạn tỏ ra tự phụ khiến nhân viên ghét và không hợp tác sử dụng hệ thống.',
    recommendedLabId: 1,
    crossLink: { label: 'Xem Phỏng vấn Người dùng & Empathy Map (Sonowal Ch.2.4)', targetHash: '#/chapter/2/lesson/2.4' },
  },
  {
    id: 3,
    partNumber: 1,
    partTitle: 'Part I: Approaching Relational Database Modeling',
    title: 'Database Modeling Building Blocks',
    vietnameseTitle: 'Tables, Datatypes Đầy đủ, Crow’s Foot ERD, Keys, 4 Quy tắc RI, 7 Loại Index & Views',
    pages: 'Book pp. 35–70 | PDF pp. 63–98',
    readingMinutes: 16,
    objectives: [
      'Nắm chắc giải phẫu bảng (Entity/Table, Row/Tuple/Record, Column/Field/Attribute) và nguyên tắc Data Integrity.',
      'Thành thạo toàn bộ nhóm Simple, Complex & Specialized Datatypes (kèm bẫy sai số FLOAT và tách BLOB khỏi block 2KB).',
      'Đọc/vẽ chuẩn mọi ký hiệu Crow’s Foot (1:1, 1:N, M:N Junction, Zero/One/Many Optionality, Identifying vs. Non-identifying).',
      'Phân biệt Primary/Unique/Foreign/Surrogate Keys, 4 quy tắc Referential Integrity, 7 loại Index (BTree, Bitmap, ISAM, Hash, IOT, Reverse Key, Compressed), Views & Materialized Views.',
    ],
    summary:
      'Chương nền tảng quan trọng nhất Phần I (36 trang): mổ xẻ toàn bộ các "viên gạch" tạo nên CSDL quan hệ chuẩn mực, giải thích rõ khi nào dùng từng kiểu dữ liệu, từng ký hiệu ERD và tại sao RDBMS đòi hỏi phải tạo Index thủ công cho Foreign Key.',
    sections: [
      {
        id: '3.1',
        heading: '3.1 Data Integrity, Tables (Entities), Tuples (Rows) & Attributes (Fields)',
        paragraphs: [
          'Data Integrity (toàn vẹn dữ liệu) không chỉ là chống mất điện — nó đòi hỏi tư duy phòng ngừa ngay từ đầu qua Backup, Security phân quyền, Datatypes chính xác và Validation ở cả giao diện lẫn DB.',
          'Trong cấu trúc 2 chiều: `Table` (mô hình gọi là `Entity`) là "chiếc xô" đại diện 1 chủ đề; hàng ngang là `Record / Row / Tuple`; cột dọc là `Field / Column / Attribute` áp đặt kiểu dữ liệu và độ dài lên mọi ô.',
        ],
      },
      {
        id: '3.2',
        heading: '3.2 Hệ thống Datatypes Đầy đủ: Simple, Complex & Specialized',
        paragraphs: [
          'Chọn sai Datatype dẫn đến sai lệch tính toán tài chính hoặc phình dung lượng ổ đĩa:',
          '• Strings (Chuỗi): `CHAR(n)` cố định độ dài, tự đệm khoảng trắng bên phải (`"ABC"` trong `CHAR(5)` thành `"ABC  "`) — chỉ hợp mã cố định ngắn (State code `CA`). `VARCHAR(n)` / `CHAR VARYING(n)` lưu đúng độ dài thật (0..n ký tự) giúp tiết kiệm I/O.',
          '• Numbers (Số): `INTEGER` (số nguyên tốc độ cao cho PK/ID), `DECIMAL(p,s)` / `NUMERIC(p,s)` cố định số lẻ thập phân (bắt buộc cho tiền tệ!). Tuyệt đối tránh `FLOAT` / `REAL` cho tiền vì sai số dấu phẩy động nhị phân và tự chuyển ký hiệu khoa học (VD: `4.000000000000000E+20`).',
          '• Dates & Timestamps: Lưu ngầm dưới dạng con số (như Julian Date) để cộng trừ ngày chính xác; hiển thị theo format (`TO_CHAR` / `FORMAT`).',
          '• Complex & Specialized Datatypes: `BLOB / CLOB / LOB` (lưu ảnh, âm thanh, video — PHẢI tách khỏi block dữ liệu 2KB–32KB chuẩn của hàng để không làm chậm truy vấn đọc chữ!), `Reference Pointers` (lưu URL/đường dẫn file ngoài đĩa thay cho BLOB), `Collection Arrays` (hỗ trợ nhóm giá trị trong ORDBMS), `User-Defined Types (UDT)`, `XML` và `Spatial` (tọa độ địa lý).',
        ],
        sqlSnippet:
          "SELECT isbn, print_date AS Printed,\n       TO_CHAR(print_date, 'DD/MM/YYYY HH24:MI:SS') AS TimeStamp\nFROM edition WHERE print_date IS NOT NULL;",
        modernBridge:
          'PostgreSQL/MySQL 8: dùng `BIGINT` hoặc `INT GENERATED ALWAYS AS IDENTITY` cho khóa chính, `NUMERIC(12,2)` cho tiền tệ, `TEXT`/`VARCHAR` cho chuỗi, `TIMESTAMPTZ` cho múi giờ chuẩn UTC, và lưu ảnh lên S3/Cloudflare R2 rồi giữ URL trong DB.',
      },
      {
        id: '3.3',
        heading: '3.3 Constraints, Validation & Lợi ích vs. Rủi ro của Normalization',
        paragraphs: [
          'Constraints (`NOT NULL`, `PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`, `CHECK`, `DEFAULT`) tự động chặn dữ liệu rác ngay ở cửa database bất kể ứng dụng nào ghi vào.',
          'Normalization chia nhỏ bảng lớn để loại bỏ trùng lặp và NULL thừa; nhưng nếu chuẩn hóa quá mức (over-normalization) sẽ sinh ra quá nhiều bảng nhỏ khiến 1 câu SQL phải JOIN chục bảng gây nghẽn hiệu năng.',
        ],
      },
      {
        id: '3.4',
        heading: '3.4 Quan hệ ERD & Ký hiệu Crow’s Foot (1:1, 1:N, M:N, Optionality, Identifying)',
        paragraphs: [
          'Ký hiệu Crow’s Foot (chân quạ 3 nhánh) đặt ở đầu "Nhiều (Many)". Mỗi đầu đường nối mang 2 thông tin: Bản số tối đa (`1` hoặc `Many`) và Tính tùy chọn tối thiểu (Optionality: vòng tròn `o` = Zero/có thể NULL; gạch thẳng `|` = Bắt buộc ≥ 1).',
          '• One-to-One (1:1): Rất hiếm khi nên dùng ở DBMS hiện đại vì bản ghi có độ dài động (variable-length), tách 1:1 chỉ làm tăng JOIN vô ích.',
          '• One-to-Many (1:N): Quan hệ chuẩn mực nhất (`AUTHOR` `||——o<` `PUBLICATION`: 1 tác giả viết 0 hoặc nhiều ấn phẩm; 1 ấn phẩm bắt buộc có 1 tác giả).',
          '• Many-to-Many (M:N): Không cài đặt trực tiếp được trong RDBMS! Phải tách thành 2 quan hệ 1:N qua Bảng Trung gian (Junction/Associative Table), ví dụ `PUBLISHER` (N) ↔ `PUBLICATION` (M) tách thành `EDITION` (với PK `ISBN`).',
          '• Identifying vs. Non-Identifying: Identifying (vẽ ĐƯỜNG LIỀN, bảng con bo góc như `COAUTHOR`) đưa PK bảng cha vào làm một phần PK ghép của bảng con (FK ở con KHÔNG ĐƯỢC NULL). Non-identifying (vẽ ĐƯỜNG NÉT ĐỨT, bảng vuông góc) chỉ đặt FK làm cột thường (có thể `NULL` nếu cha tùy chọn).',
        ],
      },
      {
        id: '3.5',
        heading: '3.5 Primary Keys, Unique Keys, Foreign Keys & Lợi ích của Surrogate Keys',
        paragraphs: [
          '• Primary Key (PK): Định danh duy nhất từng dòng (`NOT NULL` + `UNIQUE`). Có thể là 1 cột hoặc ghép nhiều cột (Composite PK).',
          '• Surrogate Key: Số nguyên tăng tuần tự (`author_id`, `track_id`) không mang ý nghĩa nghiệp vụ, giúp JOIN nhỏ gọn và nhanh gấp nhiều lần so với Composite PK bằng chuỗi `VARCHAR` dài; khi dùng Surrogate PK ta gắn thêm `UNIQUE` constraint lên cột nghiệp vụ (như `band_name`) để chống trùng.',
          '• Foreign Key (FK): Cột ở bảng con chứa bản sao giá trị PK của bảng cha để liên kết giữa 2 bảng.',
        ],
        sqlSnippet:
          'CREATE TABLE Publication (\n  publication_id INTEGER NOT NULL,\n  subject_id INTEGER NOT NULL,\n  author_id INTEGER NOT NULL,\n  title VARCHAR(64) NULL,\n  CONSTRAINT XPK_Publication PRIMARY KEY (publication_id),\n  CONSTRAINT FK_P_Subject FOREIGN KEY (subject_id) REFERENCES Subject,\n  CONSTRAINT FK_P_Author FOREIGN KEY (author_id) REFERENCES Author,\n  CONSTRAINT XUK_P_Title UNIQUE (title)\n);',
      },
      {
        id: '3.6',
        heading: '3.6 Referential Integrity (RI) & 4 Quy tắc Sống còn',
        paragraphs: [
          'Referential Integrity ngăn chặn hoàn toàn bản ghi mồ côi (Orphaned Records) thông qua 4 quy tắc kiểm tra tự động trên cặp Cha–Con:',
        ],
        bullets: [
          '1. INSERT vào bảng con: Mọi giá trị FK khác NULL bắt buộc phải đã tồn tại trong PK của bảng cha.',
          '2. UPDATE PK ở bảng cha: RDBMS phải chặn sửa (`RESTRICT`) hoặc tự cập nhật dây chuyền (`CASCADE UPDATE`) xuống tất cả bảng con — vì thế dùng Surrogate PK bất biến giúp tránh hoàn toàn bài toán này!',
          '3. UPDATE FK ở bảng con: Giá trị FK mới khác NULL vẫn phải tồn tại ở PK bảng cha.',
          '4. DELETE ở bảng cha: Hoặc chặn xóa khi còn dòng con (`RESTRICT`), hoặc đặt FK con về NULL (`SET NULL`), hoặc xóa dây chuyền toàn bộ dòng con (`CASCADE DELETE` — cực kỳ nguy hiểm nếu dùng nhầm trên hóa đơn/lịch sử giao dịch!).',
        ],
      },
      {
        id: '3.7',
        heading: '3.7 Kiến trúc 7 Loại Index, Manual FK Indexing & Views / MV / Clusters / Sequences / Partitioning',
        paragraphs: [
          'RDBMS tự tạo Index cho PK và UNIQUE, nhưng ĐA SỐ KHÔNG tự tạo Index cho Foreign Key → Bắt buộc tự chạy `CREATE INDEX XFK_...` thủ công, nếu không mọi câu JOIN cha–con và kiểm tra xóa dòng cha đều kích hoạt Full Table Scan + Table Lock!',
          '7 loại Index trong sách: (1) **BTree** (cây nhị phân cân bằng Root → Branch → Leaf, chuẩn vàng cho OLTP); (2) **Bitmap** (chuỗi bit 0/1 cực nhỏ cho cột ít giá trị ở DW đọc nhiều, tránh dùng ở OLTP nhiều UPDATE); (3) **ISAM** (danh sách tuần tự cố định — dễ Overflow); (4) **Hash** (băm số nguyên truy cập O(1), cũng dễ Overflow nếu bảng tăng nhanh); (5) **IOT / Clustered Index** (sắp dữ liệu vật lý của bảng thành hình cây BTree); (6) **Reverse Key Index** (đảo ngược byte khóa tuần tự như `1001, 1002` thành `1001, 2001` để phân tán ghi đều sang nhiều block, chống Hot Block); (7) **Compressed Index** (nén khóa trùng lặp tiết kiệm RAM).',
          'Các đối tượng đặc biệt khác: **Views** (truy vấn ảo không lưu dữ liệu, nên đặt điều kiện lọc ngay trong view và tránh lồng nhiều view phức tạp); **Materialized Views** (lưu bản sao vật lý + Query Rewrite); **Clusters** (lưu chung dòng nhiều bảng hay join — dần bị MV thay thế); **Sequences** (tạo số thứ tự an toàn); **Partitioning & Parallel Processing** (chia nhỏ bảng lớn xử lý đa luồng).',
        ],
        modernBridge:
          'Trong PostgreSQL, lệnh `FOREIGN KEY` KHÔNG tự động tạo B-Tree index cho cột con (MySQL InnoDB tự tạo nếu chưa có). Luôn tạo index cho mọi cột FK trên PostgreSQL!',
      },
    ],
    tryItOut: {
      title: 'Try It Out: Tách dữ liệu Band & Track — So sánh Option 1, 2 và 3 (Figures 3-23 → 3-24)',
      steps: [
        'Từ bảng thô lặp tên ban nhạc Nirvana/Pearl Jam (`BAND NAME, TRACK, DESCRIPTION`), tách thành bảng cha `Band` và bảng con `Track` (1:N).',
        'Option 1 (Identifying dùng chuỗi): `Band(band_name PK)` → `Track(band_name + track_name Composite PK)` — JOIN và Index chuỗi vừa nặng vừa khó đổi tên band.',
        'Option 2 (Non-identifying dùng chuỗi): Thêm `UNIQUE` riêng, vẫn dùng tên chuỗi làm PK/FK.',
        'Option 3 (Tối ưu nhất — Appendix A): Dùng Surrogate Keys số nguyên `band_id`, `track_id` làm PK/FK, kết hợp `UNIQUE` cho `band_name` và `track_name`.',
      ],
    },
    authorWarning:
      'Hạn chế tạo quan hệ 1:1 chỉ để tách cột hay mang NULL (vì DBMS hiện đại hỗ trợ độ dài bản ghi động và ổ đĩa rất rẻ — tách bảng chỉ làm tăng JOIN), và luôn tự tạo Index cho Foreign Key!',
    recommendedLabId: 2,
    exercises: [
      {
        question: 'Ex 1 (Book p. 70): Viết 2 lệnh CREATE TABLE cho Option 3 trong Figure 3-24 (Band & Track) dùng out-of-line constraints kèm PK, FK và Unique key.',
        answer: 'Đáp án chuẩn Appendix A (Book p. 421): Tạo bảng cha Band trước, rồi mới tạo bảng con Track tham chiếu Band.',
        sql: 'CREATE TABLE Band (\n  band_id INTEGER NOT NULL,\n  band_name VARCHAR(32) NULL,\n  CONSTRAINT XPK_Band PRIMARY KEY (band_id),\n  CONSTRAINT XUK_B_Name UNIQUE (band_name)\n);\nCREATE TABLE Track (\n  track_id INTEGER NOT NULL,\n  band_id INTEGER NOT NULL,\n  track_name VARCHAR(32) NULL,\n  description VARCHAR(256) NULL,\n  CONSTRAINT XPK_Track PRIMARY KEY (track_id),\n  CONSTRAINT FK_T_Band FOREIGN KEY (band_id) REFERENCES Band,\n  CONSTRAINT XUK_T_Name UNIQUE (track_name)\n);',
      },
      {
        question: 'Ex 2 (Book p. 70): Viết lệnh CREATE INDEX cho Foreign Key của bảng Track.',
        answer: 'Đáp án chuẩn Appendix A (Book p. 421): Tạo thủ công index cho cột band_id trên bảng Track.',
        sql: 'CREATE INDEX XFK_T_Band ON Track(band_id);',
      },
    ],
    crossLink: { label: 'Liên kết UI nhập SĐT/Tiền tệ & Datatypes (101 UX #55, #59)', targetHash: '#/ux101/group/user-data/59' },
  },
  {
    id: 4,
    partNumber: 2,
    partTitle: 'Part II: Designing Relational Database Models',
    title: 'Understanding Normalization',
    vietnameseTitle: 'Chuẩn hóa Toàn diện (1NF → 2NF → 3NF → BCNF → 4NF → 5NF → DKNF)',
    pages: 'Book pp. 73–122 | PDF pp. 101–150',
    readingMinutes: 18,
    objectives: [
      'Nhận diện triệt để 3 Anomalies (Insert, Delete, Update) và 6 loại Dependency / Determinant / Candidate Key.',
      'Thành thạo chuẩn hóa 1NF → 2NF → 3NF theo cả hai trường phái Academic Way và Easy Way kèm bài toán Author/Book & Sales.',
      'Hiểu tận gốc 1:1 NULL, BCNF, 4NF (Trivial vs. Non-trivial MVD), 5NF/PJNF (Chứng minh nối 3 bảng ra đúng 8 dòng) và DKNF.',
    ],
    summary:
      'Chương đồ sộ và giá trị nhất Phần II (50 trang): Gavin Powell lần đầu đặt song song định nghĩa toán học chặt chẽ (Academic Way) bên cạnh quy tắc thực hành trực giác (Easy Way), giải thích tính tích lũy (cumulative) của 7 Normal Forms và ranh giới dừng ở 3NF.',
    sections: [
      {
        id: '4.1',
        heading: '4.1 3 Loại Anomalies, Determinants & 6 Khái niệm Phụ thuộc',
        paragraphs: [
          'Thiết kế chưa chuẩn hóa tạo ra 3 lỗi dị thường phá hỏng dữ liệu:',
          '• Insert Anomaly: Không thể thêm một bản ghi mới vào bảng con (vd: một quyển sách hoặc dòng đơn hàng) khi chưa có bản ghi cha tương ứng, hoặc không lưu được thông tin danh mục nếu chưa có giao dịch.',
          '• Delete Anomaly: Xóa bản ghi ở bảng cha để lại bản ghi mồ côi ở bảng con, hoặc xóa dòng giao dịch cuối cùng làm biến mất luôn thông tin khách hàng/danh mục.',
          '• Update Anomaly: Sửa khóa hoặc thuộc tính lặp ở 1 nơi nhưng quên sửa ở các dòng trùng lặp khác gây dữ liệu "hai mặt" mâu thuẫn.',
          '6 khái niệm nền: Functional Dependency (X → Y, trong đó X là Determinant quyết định Y), Full Functional Dependence (Y phụ thuộc vào TOÀN BỘ X chứ không phải 1 phần của X), Candidate Key (tập cột tối thiểu có thể làm PK), Transitive Dependency (X → Y → Z dẫn đến Z phụ thuộc gián tiếp X), Multi-valued Dependency (cột danh sách ngăn cách dấu phẩy), và Cyclic Dependency (phụ thuộc vòng tròn X ↔ Y ↔ Z trên composite PK ≥ 3 cột).',
        ],
      },
      {
        id: '4.2',
        heading: '4.2 Nguyên tắc Tích lũy (Cumulative) & Triết lý Academic vs. Easy Way',
        paragraphs: [
          'Các dạng chuẩn mang tính tích lũy (Cumulative): Một bảng đạt chuẩn 3NF mặc nhiên đã đạt 2NF và 1NF. Tuy nhiên thực tế thương mại thường chuẩn hóa tối đa đến 3NF rồi rà soát cân bằng với hiệu năng JOIN.',
        ],
        academicVsEasy: {
          academic: 'Dựa trên đại số quan hệ chặt chẽ (Codd/Date): định nghĩa từng bước bằng Functional, Partial, Transitive, Multi-Valued và Join Dependencies để bao phủ 100% trường hợp biên.',
          easy: 'Diễn giải bình dân của Gavin Powell: (1NF) Tách cột lặp ngang ra bảng con 1:N → (2NF) Tách giá trị tĩnh lặp dọc ra bảng tra cứu N:1 → (3NF) Cắt phụ thuộc bắc cầu, N:N và cột tính toán.',
        },
      },
      {
        id: '4.3',
        heading: '4.3 1st Normal Form (1NF) — Ví dụ Author/Books (title_01..11) & Sales 1NF',
        paragraphs: [
          'Khi gặp bảng thiết kế kiểu `Author(author_name, title_01, title_02, ..., title_11)` hoặc `Sales(order#, customer, stock#_1..n)`: nếu tác giả viết 12 cuốn thì hết slot, còn viết 1 cuốn thì lãng phí 10 cột NULL.',
          'Giải pháp 1NF tách bảng lặp thành quan hệ Master–Detail (1:N): `Author(author_id, ...)` và `Book(author_id, book_id, title)` (hoặc `Sales_Order` & `Sales_Order_Item`), đảm bảo mỗi ô chỉ chứa 1 giá trị nguyên tử và bảng con dùng PK cha làm tiền tố của Composite PK.',
        ],
        academicVsEasy: {
          academic: 'Loại bỏ Repeating Groups; mọi thuộc tính nguyên tử; mọi dòng xác định duy nhất bởi Primary Key.',
          easy: 'Tách các cột lặp ngang sang một bảng con Master–Detail (1:N), bảng con mang PK của bảng cha làm prefix của Composite PK.',
        },
      },
      {
        id: '4.4',
        heading: '4.4 2nd Normal Form (2NF) — Tách Dữ liệu Tĩnh Lặp Lại Khỏi Giao dịch Động',
        paragraphs: [
          'Sau 1NF, bảng `Book` hoặc `Sales_Order_Item` vẫn lặp đi lặp lại giá trị văn bản giống hệt nhau (tên Nhà xuất bản `Wiley`, Chủ đề `Database`, tên Khách hàng, mô tả Hàng tồn kho) hoặc chứa cột chỉ phụ thuộc vào 1 phần của Composite PK (VD: trong `(order#, stock#)`, `stock_description` chỉ phụ thuộc `stock#`, không phụ thuộc `order#`).',
          'Chuẩn 2NF tách riêng dữ liệu tĩnh ra các bảng cha (`Publisher`, `Subject`, `Customer`, `Stock_Item`) liên kết ngược N:1 thông qua Foreign Key (non-identifying — FK không nằm trong PK của bảng gốc).',
        ],
        academicVsEasy: {
          academic: 'Đạt 1NF và mọi cột non-key phải phụ thuộc hàm HOÀN TOÀN vào toàn bộ Primary Key (xóa sạch Partial Dependency).',
          easy: 'Tách dữ liệu tĩnh lặp giá trị (repeating values) khỏi bảng giao dịch động, tạo bảng mới có PK đơn và nối N:1 bằng FK.',
        },
      },
      {
        id: '4.5',
        heading: '4.5 3rd Normal Form (3NF) — Bắc cầu, N:N, Shared Lookup & Cột Tính toán',
        paragraphs: [
          'Gavin Powell chỉ ra 4 bước thực chiến đưa mô hình về 3NF sạch đẹp:',
          '1. Loại bỏ Transitive Dependency: Trong `Employee(emp_id, dept_id, dept_city)` hay `Stock_Item(..., stock_source_department, stock_source_city)`, thành phố phụ thuộc gián tiếp qua phòng ban → tách `Department` / `Stock_Source_Department`.',
          '2. Giải quyết quan hệ N:N bằng bảng trung gian: `Employee` (1) ——< `Assignment` >—— (1) `Task`.',
          '3. Gom dữ liệu dùng chung giữa các bảng không liên quan: Cả `Customer` và `Supplier` đều cần tỷ giá → gom chung bảng `Foreign_Exchange`.',
          '4. Xóa toàn bộ cột tính toán (Derived/Calculated Columns): Loại bỏ `totalvalue`, `total_price = qty * unit_price`, `total_amount` vì có thể tính chính xác lúc truy vấn SQL mà không lo sai lệch khi giá/số lượng thay đổi.',
        ],
        academicVsEasy: {
          academic: 'Đạt 2NF và loại bỏ mọi Transitive Dependency: "The key, the whole key, and nothing but the key!".',
          easy: 'Xóa phụ thuộc gián tiếp qua cột khác, phân giải N:N qua bảng trung gian và gỡ các cột tính toán suy ra được.',
        },
      },
      {
        id: '4.6',
        heading: '4.6 Practical Beyond 3NF: 1:1 NULL Tables (Di sản Bản ghi Cố định)',
        paragraphs: [
          'Nếu một bảng 3NF vẫn còn các cột tùy chọn hay mang giá trị `NULL` (như `middle_name`, `fax`), trường phái hàn lâm tách chúng thành các bảng phụ 1:1 để bảng chính hoàn toàn `NOT NULL`.',
          'Cách nhìn thực dụng: Kỹ thuật này chỉ có ích trên các máy CSDL cổ dùng fixed-length records (lãng phí dung lượng byte cho `NULL`). Trên RDBMS hiện đại dùng variable-length records và ổ đĩa rẻ, việc xé thành bảng 1:1 `NULL` chỉ khiến câu query phải JOIN thêm vô ích.',
        ],
      },
      {
        id: '4.7',
        heading: '4.7 Academic Beyond 3NF: BCNF, 4NF (Trivial/Non-Trivial MVD), 5NF (8-Row Proof) & DKNF',
        paragraphs: [
          '4 dạng chuẩn nâng cao hiếm khi áp dụng triệt để trên OLTP thương mại nhưng cần nắm bản chất để thiết kế chuẩn:',
          '• Boyce-Codd Normal Form (BCNF): Mọi Determinant đều phải là Candidate Key. Nếu một bảng chỉ có đúng 1 Candidate Key thì 3NF = BCNF. Nếu cố tách từng Candidate Key (như `Customer`: ID, Tên, SĐT, Email...) thành 6 bảng nhỏ nối 1:1 hay tách `Projects` sẽ làm SQL JOIN cực chậm.',
          '• 4th Normal Form (4NF): Loại bỏ nhiều tập phụ thuộc đa trị độc lập nhau (Multi-Valued Dependency). Trivial MVD chỉ có 2 cột (`Employee_Skill`); Non-trivial MVD có ≥ 3 cột (`Employee` × `Skills` × `Certifications` gây tích Đề-các) → tách làm 2 bảng `Employee_Skill` và `Employee_Certification`.',
          '• 5th Normal Form (5NF / PJNF — Projection Join Normal Form): Phá vỡ Cyclic Dependency trên Composite PK 3 cột (`Employees(project, manager, employee)`) bằng cách chiếu thành 3 bảng 2 cột (`Project_Employee`, `Project_Manager`, `Manager_Employee`). Khi `NATURAL JOIN` 3 bảng này phải trả về ĐÚNG 8 dòng dữ liệu gốc không sinh dòng giả (lossless join)!',
          '• Domain Key Normal Form (DKNF): Trạng thái lý tưởng tối thượng nơi toàn bộ mọi quy tắc nghiệp vụ và ràng buộc miền đều nằm trong mô hình CSDL — thực tế gần như bất khả thi và chậm nếu nhồi vào RDBMS.',
        ],
        sqlSnippet:
          '-- Kiểm chứng 5NF Lossless Join (Figure 4-44, Book p. 120): Kết quả phải ra ĐÚNG 8 dòng gốc!\nSELECT project, manager, employee\nFROM Project_Employee\nNATURAL JOIN Project_Manager\nNATURAL JOIN Manager_Employee\nORDER BY project, manager, employee;',
        modernBridge:
          'Dùng 1 Surrogate Key (`id BIGINT GENERATED ALWAYS AS IDENTITY`) + các `UNIQUE` constraint giúp đạt 3NF/BCNF tự nhiên mà không cần xé bảng kiểu 1:1. Xem trực tiếp kết quả phép nối 5NF trong DB Lab 3!',
      },
    ],
    tryItOut: {
      title: 'Try It Out: Chuẩn hóa hoàn chỉnh bài toán Sales (0NF → 1NF → 2NF → 3NF, Book pp. 87–103)',
      steps: [
        '0NF → 1NF (Fig. 4-13 → 4-14): Bỏ các cột lặp `stock#_1..n`, `stock_description_1..n`, `stock_quantity_1..n` bằng cách tách bảng `Sales_Order` (PK `order#`) và `Sales_Order_Item` (Composite PK `order#, stock#`).',
        '1NF → 2NF (Fig. 4-21 → 4-22): Loại bỏ lặp giá trị tĩnh theo chiều dọc: tách thông tin khách hàng sang bảng `Customer` và thông tin hàng hóa sang bảng `Stock_Item`.',
        '2NF → 3NF (Fig. 4-28 → 4-29): Tách phụ thuộc bắc cầu `stock_source_department → stock_source_city` thành bảng `Stock_Source_Department`, đổi cột tính thuế `sales_tax` thành `sales_tax_percentage` và xóa bỏ hai cột tính toán `total_price`, `total_amount`.',
      ],
    },
    authorWarning:
      'Chuẩn hóa vượt quá 3NF thường "thân thiện với toán học nhưng thù địch với hiệu năng SQL" vì đẻ ra hàng loạt phép JOIN chậm chạp; logic kiểm tra tinh vi nên để tầng ứng dụng xử lý.',
    recommendedLabId: 3,
    exercises: [
      {
        question: 'Ex 1 (Book p. 122): Viết 5 lệnh CREATE TABLE chuẩn 3NF từ Figure 4-29 dùng Inline Constraints (chú ý thứ tự tạo bảng cha → con).',
        answer: 'Đáp án chuẩn Appendix A (Book p. 422): Phải tạo bảng cha trước (`Customer`, `Stock_Source_Department`), rồi đến `Stock_Item` và `Sale_Order`, cuối cùng `Sale_Order_Item`. Lưu ý `Inline Constraints` chỉ viết ngay cạnh tên cột cho khóa đơn cột; khóa chính ghép nhiều cột bắt buộc viết `Out-of-line` ở cuối `CREATE TABLE`.',
        sql: 'CREATE TABLE Customer (\n  customer_name VARCHAR(32) PRIMARY KEY,\n  customer_address VARCHAR(256),\n  customer_phone VARCHAR(32)\n);\nCREATE TABLE Stock_Source_Department (\n  stock_source_department VARCHAR(32) PRIMARY KEY,\n  stock_source_city VARCHAR(32) NOT NULL\n);\nCREATE TABLE Stock_Item (\n  stock# INTEGER PRIMARY KEY,\n  stock_source_department VARCHAR(32) NOT NULL REFERENCES Stock_Source_Department,\n  stock_description VARCHAR(256),\n  stock_unit_price FLOAT\n);\nCREATE TABLE Sale_Order (\n  order# INTEGER PRIMARY KEY,\n  customer_name VARCHAR(32) REFERENCES Customer,\n  dte DATE,\n  sales_tax_percentage FLOAT\n);\nCREATE TABLE Sale_Order_Item (\n  order# INTEGER REFERENCES Sale_Order,\n  stock# INTEGER NOT NULL REFERENCES Stock_Item,\n  stock_quantity INTEGER,\n  PRIMARY KEY (order#, stock#)\n);',
      },
      {
        question: 'Ex 2 (Book p. 122): Viết 3 lệnh CREATE INDEX cho toàn bộ Foreign Keys trong 5 bảng vừa tạo.',
        answer: 'Đáp án chuẩn Appendix A (Book p. 423): Đánh index thủ công cho 3 cột FK ở 3 bảng con để tăng tốc JOIN và kiểm tra toàn vẹn tham chiếu.',
        sql: 'CREATE INDEX XFK_SI_SSD ON Stock_Item (stock_source_department);\nCREATE INDEX XFK_SO_C ON Sale_Order (customer_name);\nCREATE INDEX XFK_SOI_SI ON Sale_Order_Item (stock#);',
      },
    ],
    crossLink: { label: 'Xem kiến trúc phân nhóm Card Sorting (Sonowal Ch.4.6)', targetHash: '#/chapter/4/lab' },
  },
];
