import type { ChecklistItem } from '../../types/curriculum';

export interface DbCaseStudyStage {
  stage: number;
  chapterRef: string;
  title: string;
  auctionOltp: string;
  auctionDw: string;
  musiciansComparison: string;
  keyLesson: string;
}

export const DB_CASESTUDY_STAGES: DbCaseStudyStage[] = [
  {
    stage: 1,
    chapterRef: 'Chapter 9 (pp. 217–257)',
    title: 'Phase 1: Analysis (Xác định WHAT từ Paper Trail & Phỏng vấn)',
    auctionOltp: '9 thực thể sơ khởi (chưa gắn PK/FK): Category_Primary/Secondary/Tertiary, Seller, Seller_History, Buyer, Buyer_History, Listing, Bid. Rút ra từ hóa đơn Invoice z0061843.',
    auctionDw: 'Tách Static Dimensions (Category_Hierarchy 1 bảng, Location, Time, Seller, Buyer) và Dynamic Fact (Listing-Bids-History). Loại bỏ bảng Product vì giá thay đổi theo từng món.',
    musiciansComparison: 'Musicians OLTP tách 3 bảng tĩnh (Instrument, Skill, Genre) khỏi 6 bảng động; DW chọn Advertisement làm Fact và Band/Show/Merchandise/Discography làm nhóm Dimension.',
    keyLesson: 'Chưa sa đà chọn Datatype hay Index ở bước Analysis; ưu tiên hiểu Business Rules & dự toán ngân sách (+50% buffer).',
  },
  {
    stage: 2,
    chapterRef: 'Chapter 10 (pp. 259–317)',
    title: 'Phase 2: Design & Refinement (Gắn PK/FK, 1NF→3NF & Denormalize)',
    auctionOltp: 'Gắn Surrogate PK/FK, Optional Parents (WITH NULL cho Secondary/Tertiary), chuẩn hóa 3NF rồi chứng minh BCNF bị JOIN 8 bảng vs. 3NF chỉ 3 bảng; gộp Category thành Self-joining CATEGORY và gộp HISTORY (giữ Seller & Buyer tách riêng tránh anti semi-join NOT IN).',
    auctionDw: 'Phát hiện lỗi nghiêm trọng nếu tách Listing và Bid thành 2 bảng Fact nối 1:N → gộp thành Fact LISTING_BIDS_HISTORY (hoặc 2 Star Schema độc lập). Chứng minh Snowflake quá rối so với Star.',
    musiciansComparison: 'Musicians OLTP tinh chỉnh từ quá nhiều bảng vụn về 9 bảng 2NF/3NF (Instrument & Genre tự nối); DW ở Ch.10 còn đặt tên Fact là Artists (để Ch.11 sửa triệt để thành 4 numeric measures).',
    keyLesson: 'Không nối 2 Fact table ở DW; tinh chỉnh OLTP dựa trên câu truy vấn ứng dụng thực tế thay vì giáo điều.',
  },
  {
    stage: 3,
    chapterRef: 'Chapter 11 (pp. 319–352)',
    title: 'Phase 3: Detailed Design (Datatypes, Materialized View & FK Indexing)',
    auctionOltp: 'Thêm CURRENCY đa tiền tệ, PROXY_BID, tách 6 cột địa chỉ, 11 cờ thanh toán BOOLEAN, chia Feedback Positive/Neutral/Negative, gán ANSI Datatypes và tạo 9 `CREATE INDEX FKX_*`.',
    auctionDw: 'Bỏ PROXY_BID & trường mô tả dài; gộp Currency vào Dimension LOCATION; tạo Materialized View `LISTINGS` giải bài toán 2 FK tới BIDDER; tạo 7 `CREATE INDEX FKX_*`.',
    musiciansComparison: 'Musicians OLTP dùng CHAR VARYING/MONEY/MEMO + 11 FK Index; DW sửa thành Star Schema 9 bảng với FACT chỉ chứa 8 FK + 4 cột tiền tệ đo lường.',
    keyLesson: 'Fact table chỉ chứa giá trị định lượng số; mọi Foreign Key trên bảng động OLTP đều bắt buộc có Index.',
  },
  {
    stage: 4,
    chapterRef: 'Chapter 12 (pp. 353–380)',
    title: 'Phase 4: Business Rules & Field Settings (CHECK, MASK, Stored Function)',
    auctionOltp: 'Gắn DEFAULT, FORMAT, Input MASK, CHECK_RESERVE / CHECK_BUY_NOW, hàm `VERIFY_BID` kiểm tra `BID > CURRENT_PRICE` và hỗ trợ PROXY_BID. Không đặt FORMAT 2 số lẻ cứng vì có ngoại tệ 0/3 số lẻ.',
    auctionDw: 'Nạp tự động qua ETL nên BỎ TOÀN BỘ MASK, CHECK constraints và UNIQUE thừa để tránh overhead, chỉ giữ FORMAT báo cáo.',
    musiciansComparison: 'Musicians OLTP giữ Schema sạch không viết Stored Function thừa, chỉ gắn UNIQUE, FORMAT, MASK cho ZIP/Price/Date/Time.',
    keyLesson: 'OLTP kiểm soát chặt đầu vào nhưng giữ logic nặng ở SDK ứng dụng; DW bỏ kiểm tra nhập tay vì dữ liệu đã qua ETL.',
  },
];

export interface DbCapstoneTemplate {
  id: string;
  name: string;
  trackLink: string;
  brief: string;
  starterTables: {
    name: string;
    pkType: 'surrogate_int' | 'natural_text';
    hasFkIndex: boolean;
    moneyType: 'numeric_decimal' | 'float' | 'none';
    hasNullFkBug: boolean;
    joinDepthEstimate: number;
  }[];
}

export const DB_CAPSTONE_TEMPLATES: DbCapstoneTemplate[] = [
  {
    id: 'finio-db',
    name: 'Finio — Personal Finance Backend (Liên kết Track 3 Ch.15)',
    trackLink: '#/figma/projects/finio',
    brief: 'Thiết kế CSDL OLTP cho app Finio (User, Account, Category tự nối, Transaction, Weekly Budget) chịu tải cao và tuyệt đối không sai số tiền tệ.',
    starterTables: [
      { name: 'USERS', pkType: 'surrogate_int', hasFkIndex: true, moneyType: 'none', hasNullFkBug: false, joinDepthEstimate: 1 },
      { name: 'CATEGORIES (parent_id)', pkType: 'surrogate_int', hasFkIndex: false, moneyType: 'none', hasNullFkBug: false, joinDepthEstimate: 2 },
      { name: 'TRANSACTIONS', pkType: 'natural_text', hasFkIndex: false, moneyType: 'float', hasNullFkBug: false, joinDepthEstimate: 3 },
    ],
  },
  {
    id: 'focusly-db',
    name: 'Focusly — SaaS Team Agendas & Billing (Liên kết Track 3 Ch.16)',
    trackLink: '#/figma/projects/focusly',
    brief: 'Thiết kế CSDL cho SaaS đa người dùng (Organization, Member, Plan, Meeting_Agenda, Action_Item) hỗ trợ Free Trial và tra cứu nhanh < 0.5s.',
    starterTables: [
      { name: 'ORGANIZATIONS', pkType: 'surrogate_int', hasFkIndex: true, moneyType: 'numeric_decimal', hasNullFkBug: false, joinDepthEstimate: 2 },
      { name: 'MEETINGS', pkType: 'surrogate_int', hasFkIndex: false, moneyType: 'none', hasNullFkBug: false, joinDepthEstimate: 3 },
      { name: 'ACTION_ITEMS', pkType: 'natural_text', hasFkIndex: false, moneyType: 'none', hasNullFkBug: true, joinDepthEstimate: 4 },
    ],
  },
  {
    id: 'ecommerce-db',
    name: 'E-Commerce Order & Analytics (OLTP → Data Warehouse)',
    trackLink: '#/ux101/group/journeys-state/80',
    brief: 'Thiết kế CSDL bán hàng đa kênh có Customer, Stock_Item, Sale_Order, Sale_Order_Item chuẩn 3NF + tách bảng Fact/Dim cho báo cáo doanh thu.',
    starterTables: [
      { name: 'CUSTOMERS', pkType: 'natural_text', hasFkIndex: true, moneyType: 'none', hasNullFkBug: false, joinDepthEstimate: 2 },
      { name: 'SALE_ORDERS', pkType: 'surrogate_int', hasFkIndex: false, moneyType: 'float', hasNullFkBug: false, joinDepthEstimate: 3 },
      { name: 'SALE_ORDER_ITEMS', pkType: 'surrogate_int', hasFkIndex: false, moneyType: 'numeric_decimal', hasNullFkBug: false, joinDepthEstimate: 4 },
    ],
  },
];

export const DB_PRODUCTION_CHECKLIST: ChecklistItem[] = [
  { id: 'db-c1', group: '1. Kiến trúc & Phân tích (Ch.1–2)', chapterId: 1, title: 'Vẽ hoàn chỉnh ERD trước khi chạy DDL tạo bảng', description: 'Chốt toàn bộ thực thể, khóa và quan hệ trên giấy/ERD trước khi viết code Backend.', priority: 'P0' },
  { id: 'db-c2', group: '1. Kiến trúc & Phân tích (Ch.1–2)', chapterId: 1, title: 'Tách biệt hoàn toàn báo cáo nặng (DW/BI) khỏi OLTP', description: 'Không cho truy vấn ad-hoc hay báo cáo toàn cục chạy trực tiếp lên CSDL phục vụ người dùng 24/7.', priority: 'P0' },
  { id: 'db-c3', group: '1. Kiến trúc & Phân tích (Ch.1–2)', chapterId: 2, title: 'Giữ Business Logic phức tạp ở tầng Application SDK', description: 'Không nhồi nhét logic nặng hay tính toán phức tạp vào Triggers/Stored Procedures trên RDBMS.', priority: 'P1' },
  { id: 'db-c4', group: '2. Keys, Datatypes & RI (Ch.3, 11)', chapterId: 3, title: 'Dùng Surrogate Primary Key số nguyên cho bảng chính', description: 'Dùng INT/BIGINT tự tăng làm PK để JOIN nhanh; vẫn gắn UNIQUE cho mã tự nhiên (email, SKU).', priority: 'P0' },
  { id: 'db-c5', group: '2. Keys, Datatypes & RI (Ch.3, 11)', chapterId: 3, title: 'Tuyệt đối không dùng FLOAT cho tiền tệ / số chính xác', description: 'Luôn dùng DECIMAL(p,s) / NUMERIC(12,2) thay vì FLOAT để tránh sai số làm tròn.', priority: 'P0' },
  { id: 'db-c6', group: '2. Keys, Datatypes & RI (Ch.3, 11)', chapterId: 3, title: 'Tạo Index thủ công cho 100% Foreign Key trên bảng động', description: 'PostgreSQL/một số RDBMS không tự tạo index cho FK — thiếu FK Index gây khóa bảng & Full Scan.', priority: 'P0' },
  { id: 'db-c7', group: '2. Keys, Datatypes & RI (Ch.3, 11)', chapterId: 10, title: 'Hạn chế CASCADE DELETE tùy tiện trên bảng cha quan trọng', description: 'Ưu tiên xóa mềm (soft delete / status) hoặc kiểm tra chặn xóa để tránh mất dữ liệu dây chuyền.', priority: 'P1' },
  { id: 'db-c8', group: '3. Chuẩn hóa & Tinh chỉnh (Ch.4, 6, 10)', chapterId: 4, title: 'Đạt tối thiểu 3NF cho OLTP (bỏ nhóm lặp & cột tính toán thừa)', description: 'Không lưu title_01..11, tách dữ liệu tĩnh lặp lại và xóa phụ thuộc bắc cầu không cần thiết.', priority: 'P0' },
  { id: 'db-c9', group: '3. Chuẩn hóa & Tinh chỉnh (Ch.4, 6, 10)', chapterId: 6, title: 'Tránh Over-Normalization (BCNF tách 1:1 vô ích)', description: 'Không tách bảng 1:1 chỉ để né NULL hoặc xé 1 bảng thành 6 bảng làm JOIN chậm web.', priority: 'P1' },
  { id: 'db-c10', group: '3. Chuẩn hóa & Tinh chỉnh (Ch.4, 6, 10)', chapterId: 10, title: 'Dùng Self-Joining Table cho cây phân cấp N tầng', description: 'Gộp Category_Primary/Secondary/Tertiary thành 1 bảng CATEGORY(id, parent_id).', priority: 'P1' },
  { id: 'db-c11', group: '4. SQL & Performance Tuning (Ch.5, 8)', chapterId: 5, title: 'Kiểm soát đủ Transaction (BEGIN / COMMIT / ROLLBACK)', description: 'Mọi tác vụ cập nhật nhiều bảng (ví dụ tạo Order + trừ Kho + ghi Giao dịch) phải nằm trong Transaction.', priority: 'P0' },
  { id: 'db-c12', group: '4. SQL & Performance Tuning (Ch.5, 8)', chapterId: 8, title: 'Đảm bảo thời gian phản hồi OLTP Web < 0.5s (tối đa < 7s)', description: 'Giảm số bảng JOIN trên mỗi màn hình chính; tránh JOIN >10 bảng cho 1 API.', priority: 'P0' },
  { id: 'db-c13', group: '4. SQL & Performance Tuning (Ch.5, 8)', chapterId: 8, title: 'Không bọc hàm lên cột đang đánh Index trong WHERE', description: 'Chuyển hàm sang vế hằng số (`created_at >= ...`) và tránh dùng `!=` hay `LIKE "%..."` bừa bãi.', priority: 'P0' },
  { id: 'db-c14', group: '4. SQL & Performance Tuning (Ch.5, 8)', chapterId: 8, title: 'Đặt điều kiện lọc dòng đơn trong WHERE thay vì HAVING', description: 'Chỉ dùng HAVING để lọc sau khi đã GROUP BY; không dùng SELECT * trong API production.', priority: 'P1' },
  { id: 'db-c15', group: '4. SQL & Performance Tuning (Ch.5, 8)', chapterId: 8, title: 'Tuân thủ thứ tự Left-Prefix khi thiết kế Composite Index', description: 'Đặt cột lọc đẳng thức (=) có độ chọn lọc cao ở đầu Composite Index; tránh Over-Indexing bảng ghi nhiều.', priority: 'P1' },
  { id: 'db-c16', group: '5. Data Warehouse, Rules & HA (Ch.7, 12, 13)', chapterId: 7, title: 'Dùng Star Schema (1 tầng Dimension) & Cấm nối 2 Fact table', description: 'Tránh Snowflake đa tầng ở DW và đảm bảo bảng Fact chỉ chứa khóa ngoại + chỉ số định lượng.', priority: 'P0' },
  { id: 'db-c17', group: '5. Data Warehouse, Rules & HA (Ch.7, 12, 13)', chapterId: 12, title: 'Không chứa COMMIT/ROLLBACK hay đệ quy trong Event Trigger', description: 'Kiểm tra kỹ mọi Trigger; không đặt MASK/CHECK thừa làm chậm quá trình nạp ETL của DW.', priority: 'P0' },
  { id: 'db-c18', group: '5. Data Warehouse, Rules & HA (Ch.7, 12, 13)', chapterId: 13, title: 'Dùng Materialized View + Query Rewrite cho báo cáo lớn', description: 'Tổng hợp sẵn theo ngày/tháng/năm thay vì quét trực tiếp hàng chục triệu dòng giao dịch.', priority: 'P1' },
  { id: 'db-c19', group: '5. Data Warehouse, Rules & HA (Ch.7, 12, 13)', chapterId: 13, title: 'Áp dụng Application Caching cho dữ liệu tĩnh trên OLTP', description: 'Cache danh mục/cấu hình ít đổi trên RAM server, nhưng không cache toàn bộ Fact DW.', priority: 'P1' },
  { id: 'db-c20', group: '5. Data Warehouse, Rules & HA (Ch.7, 12, 13)', chapterId: 13, title: 'Có phương án Backup, Standby Failover & RAID phù hợp', description: 'OLTP tránh RAID 0 (không dự phòng) & cân nhắc Hot Block trên RAID 1; ưu tiên RAID 0+1/10.', priority: 'P0' },
];
