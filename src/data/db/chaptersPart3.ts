import type { DbChapter } from '../../types/curriculum';

export const DB_CHAPTERS_PART3: DbChapter[] = [
  {
    id: 9,
    partNumber: 3,
    partTitle: 'Part III: A Case Study in Relational Database Modeling',
    title: 'Planning and Preparation Through Analysis',
    vietnameseTitle: 'Bước 1 Analysis: Hóa đơn z0061843, Sàn Đấu Giá + Nhạc sĩ (OLTP/DW) & Dự toán (+50% Buffer)',
    pages: 'Book pp. 217–257 | PDF pp. 245–285',
    readingMinutes: 14,
    objectives: [
      'Phân biệt rạch ròi 4 bước dự án (Analysis / Design / Construction / Implementation) & 4 ngộ nhận nguy hiểm khi thiết kế.',
      'Thực hành đọc chứng từ thực tế (Paper Trail: Hóa đơn z0061843) để rút trích đầy đủ thực thể & Business Rules.',
      'Phân tích hai bài toán thực tế song song (Online Auction House & Musicians Classifieds) cho cả OLTP và Data Warehouse.',
      'Lập kế hoạch Gantt Chart (Task dependencies), ISO 9000-3 và dự toán ngân sách phần cứng/nhân sự (+50% buffer).',
    ],
    summary:
      'Mở đầu Phần III thực chiến (41 trang): đi từ tờ hóa đơn bán hàng thực tế đến mô hình phân tích WHAT (chưa cần PK/FK) cho Sàn Đấu Giá Trực Tuyến và Website Nhạc sĩ ở cả OLTP lẫn Data Warehouse, kèm kỹ năng lập tiến độ & ngân sách.',
    sections: [
      {
        id: '9.1',
        heading: '9.1 Quy trình 4 Bước Part III & 4 Ngộ nhận Phổ biến Khi Phân tích',
        paragraphs: [
          'Chu trình thực chiến 4 giai đoạn: (1) **Analysis** (khám phá WHAT — doanh nghiệp vận hành thế nào, cần dữ liệu gì); (2) **Design** (thiết kế HOW — bảng chuẩn, PK/FK, chuẩn hóa/phi chuẩn hóa, kiểu dữ liệu, chỉ mục); (3) **Construction** (viết DDL/SQL/Procedures và test); (4) **Implementation** (triển khai production & người dùng thật).',
          '4 ngộ nhận tai hại tác giả cảnh báo: (1) Chuẩn hóa luôn tự động bảo vệ Data Integrity (sai — vẫn cần Constraints & app validation); (2) Càng chuẩn hóa sâu thì SQL càng nhanh (sai — nhiều JOIN làm chậm hệ thống); (3) Chỉ cần phần cứng mạnh là giải quyết được hiệu năng (sai — Schema tệ thì nâng CPU vẫn nghẽn); (4) Bê nguyên "Generic / Standardized DB Models" có sẵn trên mạng về dùng (rất nguy hiểm vì thừa bảng rỗng và lệch nghiệp vụ công ty).',
        ],
      },
      {
        id: '9.2',
        heading: '9.2 Khám nghiệm Paper Trail: Giải phẫu Hóa đơn Invoice z0061843 (Figure 9-1)',
        paragraphs: [
          'Từ duy nhất một tờ hóa đơn bán phụ kiện guitar trong sách (Invoice z0061843), nhà phân tích bóc tách ra 8 lớp thông tin nghiệp vụ quan trọng:',
        ],
        bullets: [
          'Số hóa đơn (`z0061843`) & Ngày giao dịch → Bảng Transaction/Order chính.',
          'Thông tin cửa hàng & Website/SĐT liên hệ → Metadata tổ chức hoặc Chi nhánh bán.',
          'Hai cụm địa chỉ tách biệt (`Sold To` vs `Ship To`) → Cho thấy một khách hàng có thể đặt giao tới địa chỉ khác nơi thanh toán.',
          'Nhiều dòng mặt hàng (`Item`, `Description`, `Qty`, `Unit Price`, `Total`) → Quan hệ 1:N giữa Hóa đơn và Chi tiết Đơn hàng.',
          'Dòng Thuế (`Sales Tax`) & Vận chuyển (`Shipping`) → Cần quy tắc tính thuế địa phương vs. quốc tế và phí ship.',
          'Mô tả mặt hàng (`Fender Picks`, `D’Addario Strings`) → Hé lộ cây phân loại Danh mục & Sản phẩm (Nhạc cụ / Phụ kiện).',
        ],
      },
      {
        id: '9.3',
        heading: '9.3 Case Study: Online Auction House — Phân tích OLTP (9 Thực thể Sơ khởi)',
        paragraphs: [
          'Tập trung trả lời WHAT (chưa gắn PK/FK hay chuẩn hóa): Hệ thống eBay-style cần quản lý Người bán (`Seller`, kèm `Seller_History` đánh giá uy tín), Người mua (`Buyer`, kèm `Buyer_History`), Danh mục 3 cấp sơ khởi (`Category_Primary`, `Category_Secondary`, `Category_Tertiary`), Món hàng niêm yết (`Listing` với giá khởi điểm, giá sàn dự trữ, ngày đóng), và Lượt đặt giá (`Bid`).',
          'Quy tắc nghiệp vụ trọng yếu rút từ phân tích: Một người có thể vừa là Seller vừa là Buyer ở các phiên khác nhau, nhưng **TUYỆT ĐỐI KHÔNG được tự đặt giá (bid) vào phiên của chính mình**; người thắng là người đặt giá hợp lệ cao nhất khi phiên kết thúc.',
        ],
      },
      {
        id: '9.4',
        heading: '9.4 Case Study: Online Auction House — Phân tích Data Warehouse (Static vs. Dynamic)',
        paragraphs: [
          'Ở bước phân tích DW, ta chia toàn bộ đối tượng thành 2 nhóm: Dữ liệu tĩnh ít đổi (trở thành Dimensions: `Category_Hierarchy` gộp 1 bảng tự nối, `Location`, `Time` [Year/Quarter/Month], `Seller`, `Buyer`) và Dữ liệu động (trở thành Fact: gom `Listing`, `Bid`, `History`). Lưu ý loại bỏ bảng `Product` truyền thống vì hàng đấu giá có giá biến động theo từng phiên cụ thể chứ không có giá bán lẻ cố định.',
        ],
      },
      {
        id: '9.5',
        heading: '9.5 Quản lý Tiến độ (Gantt Chart, ISO 9000-3) & Dự toán Ngân sách (+50% Buffer)',
        paragraphs: [
          'Phần mềm có tính vô hình (**intangibility**) nên rất dễ ước lượng sai tiến độ. Lập Gantt Chart chú ý **Task Dependencies** (việc B phụ thuộc việc A thì không thể chạy song song). ISO 9000-3 giúp chuẩn hóa quy trình kiểm định chất lượng nhưng không làm thay việc phân tích chuyên môn.',
          'Quy tắc vàng dự toán ngân sách: Sau khi tính đủ giờ công chuyên gia phân tích/dev, hãy **cộng thêm dự phòng tối thiểu +50%** cho rủi ro phát sinh, đồng thời tính riêng chi phí phần cứng cho OLTP (RAM/CPU/RAID) vs. DW (dung lượng đĩa khổng lồ), chi phí thuê chuyên gia hỗ trợ và đào tạo người dùng.',
        ],
      },
    ],
    tryItOut: {
      title: 'Try It Out: Phân tích Website Rao vặt Nhạc sĩ & Ban nhạc (Figures 9-17 → 9-19, 9-29)',
      steps: [
        'OLTP (9 bảng sơ khởi): Tách 3 bảng danh mục tĩnh (`INSTRUMENT`, `SKILL`, `GENRE`) khỏi 6 bảng hoạt động (`MUSICIAN`, `BAND`, `ADVERTISEMENT`, `SHOWS`, `MERCHANDISE`, `DISCOGRAPHY`).',
        'Data Warehouse (6 bảng sơ khởi): Lấy `ADVERTISEMENT` (hoạt động cốt lõi cần phân tích) làm trung tâm, gắn `MUSICIAN` trực tiếp 1 tầng và nhóm `BAND` + `SHOWS/MERCHANDISE/DISCOGRAPHY` làm nhóm Dimension nhiều tầng sơ khởi.',
      ],
    },
    authorWarning:
      'Cảnh giác với các "Generic / Standardized Database Models" có sẵn trên mạng: chúng thường thừa hàng loạt bảng rỗng gây nhiễu và không khớp quy trình thật của công ty bạn.',
    recommendedLabId: 1,
    exercises: [
      {
        question: 'Ex 1 (Book p. 257): Viết script SQL sơ khởi (chưa cần PK/FK) tạo 9 bảng OLTP cho Musicians Classifieds (Figure 9-19).',
        answer: 'Đáp án chuẩn Appendix A (Book p. 427): Toàn bộ các cột đều cho phép `NULL` ở bước phân tích thô.',
        sql: 'CREATE TABLE INSTRUMENT(INSTRUMENT VARCHAR(32) NULL);\nCREATE TABLE SKILL(SKILL VARCHAR(32) NULL);\nCREATE TABLE GENRE(GENRE VARCHAR(32) NULL);\nCREATE TABLE MUSICIAN (NAME VARCHAR(32) NULL, PHONE VARCHAR(32) NULL, EMAIL VARCHAR(32) NULL);\nCREATE TABLE SHOWS (LOCATION VARCHAR(32) NULL, ADDRESS VARCHAR(32) NULL, DIRECTIONS VARCHAR(32) NULL, PHONE VARCHAR(32) NULL, SHOW_DATE DATE NULL, SHOW_TIMES VARCHAR(32) NULL);\nCREATE TABLE MERCHANDISE (TYPE VARCHAR(32) NULL, PRICE FLOAT NULL);\nCREATE TABLE DISCOGRAPHY (CD_NAME VARCHAR(32) NULL, RELEASE_DATE DATE NULL, PRICE FLOAT NULL);\nCREATE TABLE BAND (NAME VARCHAR(32) NULL, MEMBERS VARCHAR(32) NULL, FOUNDING_DATE DATE NULL);\nCREATE TABLE ADVERTISEMENT (AD_DATE DATE NULL, AD_TEXT VARCHAR(1000) NULL, PHONE VARCHAR(32) NULL, EMAIL VARCHAR(32) NULL, REQUIREMENTS VARCHAR(1000) NULL);',
      },
      {
        question: 'Ex 2 (Book p. 257): Viết script SQL sơ khởi tạo 6 bảng Data Warehouse cho Musicians Classifieds (Figure 9-29).',
        answer: 'Đáp án chuẩn Appendix A (Book p. 428): Các danh mục `INSTRUMENTS`, `SKILLS`, `GENRES` lúc này nằm tạm trên bảng Musician/Band dạng phi chuẩn hóa sơ khởi.',
        sql: 'CREATE TABLE MUSICIAN (NAME VARCHAR(32) NULL, PHONE VARCHAR(32) NULL, EMAIL VARCHAR(32) NULL, INSTRUMENTS VARCHAR(32) NULL, SKILLS VARCHAR(32) NULL);\nCREATE TABLE SHOWS (LOCATION VARCHAR(32) NULL, ADDRESS VARCHAR(32) NULL, DIRECTIONS VARCHAR(32) NULL, PHONE VARCHAR(32) NULL, SHOW_DATE DATE NULL, SHOW_TIMES VARCHAR(32) NULL);\nCREATE TABLE MERCHANDISE (TYPE VARCHAR(32) NULL, PRICE FLOAT NULL);\nCREATE TABLE DISCOGRAPHY (CD_NAME VARCHAR(32) NULL, RELEASE_DATE DATE NULL, PRICE FLOAT NULL);\nCREATE TABLE BAND (NAME VARCHAR(32) NULL, FOUNDING_DATE DATE NULL, GENRES VARCHAR(32) NULL);\nCREATE TABLE ADVERTISEMENT (AD_DATE DATE NULL, AD_TEXT VARCHAR(1000) NULL, AD_PHONE VARCHAR(32) NULL, AD_EMAIL VARCHAR(32) NULL, AD_REQUIREMENTS VARCHAR(1000) NULL);',
      },
    ],
    crossLink: { label: 'Xem Phân tích Điểm chạm & User Journey (Sonowal Ch.2.4)', targetHash: '#/chapter/2/lesson/2.4' },
  },
  {
    id: 10,
    partNumber: 3,
    partTitle: 'Part III: A Case Study in Relational Database Modeling',
    title: 'Creating and Refining Tables During the Design Phase',
    vietnameseTitle: 'Bước 2 Design: Top-Down DDL, Optional Parents, BCNF 8-Join vs 3NF 3-Join & Tinh chỉnh OLTP/DW',
    pages: 'Book pp. 259–317 | PDF pp. 287–345',
    readingMinutes: 16,
    objectives: [
      'Thực hiện tạo bảng Top-Down (Cha trước Con sau), chuyển sang Surrogate PK/FK và xử lý Parent without Children / Optional Parents (`WITH NULL` FK).',
      'Trực tiếp chứng kiến BCNF xé Auction House khiến 1 câu SQL phải JOIN 8 bảng thay vì 3 bảng ở 3NF.',
      'Áp dụng 3 thử nghiệm tinh chỉnh OLTP (giữ Self-joining `CATEGORY`, giữ gộp `HISTORY`, bác bỏ gộp `SELLER+BUYER` vì lỗi `NOT IN`) và tránh lỗi nối 2 Fact trong DW.',
    ],
    summary:
      'Chương dày nhất sách (59 trang): chuyển bản phân tích thô sang kiến trúc bảng hoàn chỉnh có Referential Integrity, đi trọn vòng Chuẩn hóa 1NF → 5NF rồi thực hiện "Backtracking & Refinement" dựa trên các câu SQL ứng dụng thật.',
    sections: [
      {
        id: '10.1',
        heading: '10.1 Tạo bảng Top-Down (Creation Order) & Quản lý Thay đổi',
        paragraphs: [
          'Bước sang giai đoạn Design (HOW), thứ tự tạo bảng vật lý phải đi **Top-Down**: tạo các bảng cha/tĩnh độc lập trước (`Category_Primary`, `Seller`, `Buyer`), sau đó mới tới bảng phụ thuộc mức 2 (`Category_Secondary`, `Listing`, `Seller_History`), cuối cùng là bảng con lá (`Bid`). Khi cần `DROP TABLE` để làm lại phải đi ngược chính xác chiều Bottom-Up.',
        ],
      },
      {
        id: '10.2',
        heading: '10.2 Gắn Surrogate PK/FK, Identifying vs. Non-Identifying & Optional Parents (`WITH NULL`)',
        paragraphs: [
          'Thay toàn bộ khóa chuỗi bằng Surrogate Integer PK (`SELLER_ID`, `BUYER_ID`, `LISTING#`) để biến các liên kết thành **Non-identifying** gọn nhẹ (trừ khi bảng con thực sự cần thừa kế PK cha).',
          'Hai tình huống biên quan trọng của RI:',
          '• **Parent Records without Children**: Một người đăng ký `SELLER` hoàn toàn hợp lệ dù chưa đăng bán món hàng nào (`LISTING` có thể là 0 dòng — đầu chân quạ vòng tròn `0..N`).',
          '• **Child Records with Optional Parents (`NULL` FK)**: Một `LISTING` có thể chỉ thuộc danh mục cấp 2 (`CATEGORY_SECONDARY_ID`) mà không có cấp 3 (`CATEGORY_TERTIARY_ID`), hoặc ngược lại → các cột FK tùy chọn này BẮT BUỘC khai báo `WITH NULL`!',
        ],
      },
      {
        id: '10.3',
        heading: '10.3 Chuẩn hóa Auction House (1NF → 3NF) & Chứng minh BCNF JOIN 8 Bảng vs. 3NF 3 Bảng',
        paragraphs: [
          'Sau khi đưa Online Auction House lên 3NF sạch đẹp (Figure 10-18), Gavin Powell thử nghiệm đẩy mô hình lên BCNF (Figure 10-19) bằng cách tách từng Candidate Key & thuộc tính phụ (`SELLER_NAME`, `SELLER_ADDRESS`, `LISTING_DESCRIPTION`, `LISTING_IMAGE`...) thành bảng 1:1 riêng. Kết quả khi viết một câu `SELECT` lấy thông tin người bán theo rating và ngày đăng:',
        ],
        sqlSnippet:
          "-- ✅ Mô hình 3NF (Chỉ cần JOIN 3 bảng — chạy cực nhanh):\nSELECT * FROM SELLER S\nJOIN SELLER_HISTORY SH USING (SELLER_ID)\nJOIN LISTING L USING (SELLER_ID)\nWHERE S.POPULARITY_RATING BETWEEN 5 AND 8\n  AND L.START_DATE = '12-DEC-2004';\n\n-- ❌ Mô hình BCNF tương đương (Phải JOIN tới 8 BẢNG chỉ cho 1 màn hình tìm kiếm!):",
      },
      {
        id: '10.4',
        heading: '10.4 3 Thử nghiệm Backtracking & Refining OLTP (Tại sao bác bỏ gộp SELLER + BUYER)',
        paragraphs: [
          'Dựa trên câu SQL thực tế của website đấu giá, tác giả kiểm chứng 3 ý tưởng gộp bảng:',
          '1. Gộp 3 bảng `Category_Primary / Secondary / Tertiary` thành **1 bảng tự nối `CATEGORY(category_id, parent_id, category)`** → **CHẤP NHẬN!** Cho phép mở rộng phân cấp N tầng vô hạn và xóa bỏ 3 phép JOIN thừa.',
          '2. Gộp `SELLER_HISTORY` và `BUYER_HISTORY` thành **1 bảng chung `HISTORY`** (giữ `SELLER_ID NULL`, `BUYER_ID NULL`) → **CHẤP NHẬN!** Giảm bảng dư thừa và dễ truy vấn lịch sử tổng hợp.',
          '3. Gộp `SELLER` và `BUYER` thành **1 bảng `USER`** → **BÁC BỎ!** Vì mỗi lần muốn liệt kê riêng người bán hoặc người mua lại phát sinh truy vấn phủ định `NOT IN (SELECT ...)` hoặc thêm cờ rắc rối dễ buộc Optimizer quét Full Table Scan.',
        ],
      },
      {
        id: '10.5',
        heading: '10.5 Tinh chỉnh Data Warehouse: Cấm Nối 2 Bảng Fact (`LISTING_BIDS_HISTORY`)',
        paragraphs: [
          'Trong giai đoạn phân tích, DW có hai bảng động `LISTING` và `BID` nối nhau 1:N. Ở giai đoạn Design, tác giả chỉ rõ: **Nối hai bảng Fact hàng tỷ dòng trong DW là thảm họa hiệu năng!** Giải pháp đúng là gộp chúng thành 1 bảng Fact duy nhất `LISTING_BIDS_HISTORY` (hoặc tách thành 2 Star Schemas độc lập không nối với nhau: `Listing-Bids` và `History`), đồng thời chuyển nhánh phân cấp sang dạng Star Schema phẳng thay vì Snowflake.',
        ],
      },
    ],
    tryItOut: {
      title: 'Try It Out: Thiết kế Musicians Classifieds OLTP & DW qua 5 bước (Figs. 10-27 → 10-39)',
      steps: [
        'OLTP: (1) Gắn Surrogate PK cho mọi bảng → (2) Bổ sung FK và tách `VENUE` khỏi `SHOW` → (3) Biến `INSTRUMENT(section_id)` và `GENRE(parent_id)` thành bảng tự nối Self-Join → (4) Giải quyết M:N → (5) Phi chuẩn hóa giữ 9 bảng sạch đẹp (Figure 10-32).',
        'DW: Gom các thực thể động về Star Schema trung tâm `ARTISTS` nối với `INSTRUMENT`, `MERCHANDISE`, `GENRE` (lưu ý ở Chương 11 sẽ tiếp tục sửa lại bảng Fact này vì `ARTISTS` đang chứa quá nhiều text mô tả!).',
      ],
    },
    authorWarning:
      'Không bao giờ nối 2 bảng Fact với nhau trong Data Warehouse, và cẩn thận với thiết kế gộp bảng (như gộp Seller + Buyer) làm phát sinh câu truy vấn phủ định `NOT IN` gây quét toàn bảng!',
    recommendedLabId: 5,
    exercises: [
      {
        question: 'Ex 1 (Book p. 317): Viết đầy đủ script CREATE TABLE (có PK/FK, Self-Join WITH NULL) cho Musicians OLTP (Figure 10-32).',
        answer: 'Đáp án chuẩn Appendix A (Book pp. 429–430): 9 bảng theo thứ tự `INSTRUMENT`, `GENRE`, `VENUE`, `BAND`, `MERCHANDISE`, `DISCOGRAPHY`, `SHOW`, `MUSICIAN`, `ADVERTISEMENT`.',
        sql: 'CREATE TABLE INSTRUMENT (INSTRUMENT_ID INTEGER PRIMARY KEY, SECTION_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT WITH NULL, INSTRUMENT STRING NOT NULL);\nCREATE TABLE GENRE (GENRE_ID INTEGER PRIMARY KEY, PARENT_ID INTEGER FOREIGN KEY REFERENCES GENRE WITH NULL, GENRE STRING NOT NULL);\nCREATE TABLE VENUE (VENUE_ID INTEGER PRIMARY KEY, VENUE STRING NOT NULL, ADDRESS STRING NULL, DIRECTIONS STRING NULL, PHONE STRING NULL);\nCREATE TABLE BAND (BAND_ID INTEGER PRIMARY KEY, GENRE_ID INTEGER FOREIGN KEY REFERENCES GENRE, BAND STRING NOT NULL, FOUNDING_DATE DATE NULL);\nCREATE TABLE MERCHANDISE (MERCHANDISE_ID INTEGER PRIMARY KEY, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND, TYPE STRING NOT NULL, PRICE MONEY NULL);\nCREATE TABLE DISCOGRAPHY (DISCOGRAPHY_ID INTEGER PRIMARY KEY, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND, CD_NAME STRING NOT NULL, RELEASE_DATE DATE NULL, PRICE MONEY NULL);\nCREATE TABLE SHOW (SHOW_ID INTEGER PRIMARY KEY, VENUE_ID INTEGER FOREIGN KEY REFERENCES VENUE, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND, DATE DATE NULL, TIME STRING NULL);\nCREATE TABLE MUSICIAN (MUSICIAN_ID INTEGER PRIMARY KEY, INSTRUMENT_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND, MUSICIAN STRING NOT NULL, PHONE STRING NULL, EMAIL STRING NULL, SKILLS STRING NULL);\nCREATE TABLE ADVERTISEMENT (ADVERTISEMENT_ID INTEGER PRIMARY KEY, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND, MUSICIAN_ID INTEGER FOREIGN KEY REFERENCES MUSICIAN, AD_DATE DATE NULL, AD_TEXT BIGSTRING NULL);',
      },
      {
        question: 'Ex 2 (Book p. 317): Viết script CREATE TABLE cho Star Schema Musicians DW ở Figure 10-39 (`ARTISTS` + 3 Dimensions).',
        answer: 'Đáp án chuẩn Appendix A (Book pp. 430–431): Chú ý 3 cột FK trên `ARTISTS` khai báo `WITH NULL`.',
        sql: 'CREATE TABLE INSTRUMENT (INSTRUMENT_ID INTEGER PRIMARY KEY, SECTION_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT WITH NULL, INSTRUMENT STRING NOT NULL);\nCREATE TABLE GENRE (GENRE_ID INTEGER PRIMARY KEY, PARENT_ID INTEGER FOREIGN KEY REFERENCES GENRE WITH NULL, GENRE STRING NOT NULL);\nCREATE TABLE MERCHANDISE (MERCHANDISE_ID INTEGER PRIMARY KEY, TYPE STRING NOT NULL, PRICE MONEY NULL);\nCREATE TABLE ARTISTS (ARTIST_ID INTEGER PRIMARY KEY, MERCHANDISE_ID INTEGER FOREIGN KEY REFERENCES MERCHANDISE WITH NULL, GENRE_ID INTEGER FOREIGN KEY REFERENCES GENRE WITH NULL, INSTRUMENT_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT WITH NULL, MUSICIAN_NAME STRING NULL, MUSICIAN_PHONE STRING NULL, MUSICIAN_EMAIL STRING NULL, BAND_NAME STRING NULL, BAND_FOUNDING_DATE DATE NULL, DISCOGRAPHY_CD_NAME STRING NULL, DISCOGRAPHY_RELEASE_DATE DATE NULL, DISCOGRAPHY_PRICE MONEY NULL, SHOW_DATE DATE NULL, SHOW_TIME STRING NULL, VENUE_NAME STRING NULL, VENUE_ADDRESS STRING NULL, VENUE_DIRECTIONS BIGSTRING NULL, VENUE_PHONE STRING NULL, ADVERTISEMENT_DATE DATE NULL, ADVERTISEMENT_TEXT BIGSTRING NULL);',
      },
    ],
    crossLink: { label: 'Xem Kiến trúc Phân cấp Danh mục IA (Sonowal Ch.4.2)', targetHash: '#/chapter/4/lesson/4.2' },
  },
  {
    id: 11,
    partNumber: 3,
    partTitle: 'Part III: A Case Study in Relational Database Modeling',
    title: 'Filling in the Details with a Detailed Design',
    vietnameseTitle: 'Detailed Design: 6 Cột Địa chỉ, 11 Cờ Thanh toán, MV_LISTINGS, ANSI/Access Datatypes & FKX_*',
    pages: 'Book pp. 319–352 | PDF pp. 347–380',
    readingMinutes: 14,
    objectives: [
      'Hoàn tất Addition & Structural Refinement trên OLTP (Currency 0/2/3 số lẻ, Proxy Bid, 6 trường địa chỉ, 11 cờ thanh toán, 3 bộ đếm feedback).',
      'Xử lý bài toán 2 liên kết tới BIDDER trong Data Warehouse bằng Materialized View `LISTINGS` và giữ Fact thuần định lượng.',
      'So sánh bảng Datatypes chuẩn ANSI (`CHAR VARYING`, `MONEY`) vs. Access (`MEMO`, `POINTER` vs `BLOB`) và đánh toàn bộ `CREATE INDEX FKX_*`.',
    ],
    summary:
      'Bước Detailed Design (pp. 319–352) biến sơ đồ bảng thành bản đặc tả kỹ thuật cấp từng cột sẵn sàng bàn giao cho lập trình viên: chi tiết từng trường địa chỉ/tiền tệ, sửa triệt để thiết kế Fact DW và lập kịch bản Index đầy đủ.',
    sections: [
      {
        id: '11.1',
        heading: '11.1 Tinh chỉnh Trường OLTP: Currency, Proxy Bid, 6 Cột Địa chỉ & 11 Cờ Thanh toán',
        paragraphs: [
          'Bốn bổ sung cấu trúc cốt lõi cho Online Auction House OLTP:',
          '• Đa tiền tệ (`CURRENCY`): Lưu `TICKER` (USD, JPY, VND...), `EXCHANGE_RATE`, và `DECIMALS` (0, 2 hoặc 3 số lẻ — lưu ý tiền Yên Nhật có 0 số lẻ nên không được hard-code `.99`).',
          '• Đấu giá tự động (`PROXY_BID`): Lưu mức trần bí mật của người mua trên bảng `BID` để hệ thống tự đấu giá hộ.',
          '• Phân tách Địa chỉ thành 6 cột chuẩn: `ADDRESS_LINE_1`, `ADDRESS_LINE_2`, `TOWN`, `ZIP` (5 số US), `POSTAL_CODE` (chuỗi quốc tế), `COUNTRY` để tìm kiếm/lọc theo vùng địa lý chính xác.',
          '• Phân tách 11 cờ thanh toán Boolean (Visa, MasterCard, Amex, PayPal, Check, COD, Escrow...) + tách `COMMENTS` thành 3 bộ đếm `POSITIVE / NEUTRAL / NEGATIVE_COMMENTS`.',
        ],
      },
      {
        id: '11.2',
        heading: '11.2 Tinh chỉnh DW: Bỏ Proxy Bid, Gộp Currency vào Location & Materialized View `LISTINGS`',
        paragraphs: [
          'Trên Data Warehouse, loại bỏ hoàn toàn `PROXY_BID` (dữ liệu nội bộ chưa chắc thành giao dịch thật) và gỡ toàn bộ text mô tả dài/ảnh khỏi Fact. Đẩy biến đếm feedback về Dimensions `SELLER`/`BIDDER`; gộp `CURRENCY` vào Dimension `LOCATION` (dùng surrogate `LOCATION_ID`) giữ 1 tầng phẳng Star Schema.',
          'Cách giải bài toán 2 FK trỏ tới `BIDDER` (`WINNER_ID` người thắng vs. `BIDDER_ID` người ra giá) mà không tạo 2 bảng Fact: Chỉ giữ `BIDDER_ID` (chính xác từng lượt bid) trên bảng Fact `LISTING_BIDS`, đồng thời tạo một **Materialized View tên `LISTINGS`** tổng hợp sẵn cấp phiên đấu giá kèm `WINNER_ID`!',
        ],
      },
      {
        id: '11.3',
        heading: '11.3 Bảng Ánh xạ Datatypes: Simple vs. ANSI SQL vs. Microsoft Access & POINTER vs. BLOB',
        paragraphs: [
          '• Chuẩn ANSI: Dùng `CHAR VARYING(n)` (chuỗi động), `CHAR(n)` (chuỗi cố định), `INTEGER`, `DECIMAL(p,s)` / `MONEY`, `DATE`, `BOOLEAN`, `BINARY` (lưu ảnh/blob).',
          '• Microsoft Access: Dùng `TEXT`, `MEMO` (văn bản dài), `NUMBER`, `CURRENCY`, `YES/NO`, `OLE OBJECT`, `HYPERLINK` (lưu đường dẫn ảnh ngoài đĩa).',
          '• Lưu ảnh/video (`POINTER` vs. `BLOB`): Tác giả khuyên ưu tiên lưu chuỗi đường dẫn `POINTER` (hoặc URL CDN) trỏ ra hệ thống file thay vì nhồi `BLOB` trực tiếp vào bảng OLTP bận rộn.',
        ],
        modernBridge:
          'Ngày nay tuyệt đối không lưu file ảnh nhị phân vào DB quan hệ nếu không thật sự cần ACID cho file — hãy upload lên Object Storage (S3/R2) và chỉ lưu `image_url TEXT` (Pointer) trong PostgreSQL/MySQL.',
      },
      {
        id: '11.4',
        heading: '11.4 Chiến lược Alternate Indexing & Lệnh `CREATE INDEX FKX_*` cho OLTP',
        paragraphs: [
          'Đánh `UNIQUE` lên cột nghiệp vụ (như `CATEGORY.CATEGORY`, `SELLER.NAME`), và đánh Index thủ công cho **TẤT CẢ Foreign Keys** trên các bảng giao dịch lớn (`LISTING`, `BID`, `HISTORY`, `SELLER`, `BUYER` — 9 lệnh `FKX_*`). Các Alternate Index phục vụ sort/search phụ (như `COMMENT_DATE`) nên đánh theo nhu cầu thực tế của câu query trong giai đoạn lập trình.',
        ],
        sqlSnippet:
          '-- 9 Foreign Key Indexes cho Online Auction OLTP (Book pp. 346–348):\nCREATE INDEX FKX_L_SELLER ON LISTING (SELLER_ID);\nCREATE INDEX FKX_L_BUYER ON LISTING (BUYER_ID);\nCREATE INDEX FKX_L_CURRENCY ON LISTING (CURRENCY_ID);\nCREATE INDEX FKX_B_LISTING ON BID (LISTING#);\nCREATE INDEX FKX_B_BUYER ON BID (BUYER_ID);\nCREATE INDEX FKX_H_SELLER ON HISTORY (SELLER_ID);\nCREATE INDEX FKX_H_BUYER ON HISTORY (BUYER_ID);',
      },
      {
        id: '11.5',
        heading: '11.5 DW Bitmap/FK Indexing & Tinh chỉnh Lược đồ Musicians Classifieds (Figures 11-10 → 11-15)',
        paragraphs: [
          'Trên DW, tạo Bitmap Index cho các cột Dimension ít giá trị (Country, State, Category) và giữ Index trên các FK của Fact. Ở bài tập Musicians DW, tác giả sửa sai lầm ở Ch.10 bằng cách trả toàn bộ Dimension về đúng vai trò của nó (gộp `SHOW + VENUE` thành `SHOW_VENUE` giữ 1 tầng Star Schema) và rút `FACT` xuống chỉ còn 8 FK `WITH NULL` + 4 cột tiền đo lường (`cd_sale_amount`, `merchandise_sale_amount`, `advertising_cost_amount`, `show_ticket_sales_amount`).',
        ],
      },
    ],
    tryItOut: {
      title: 'Try It Out: Hoàn thiện Musicians OLTP (9 bảng) & Star Schema DW 9 bảng có 4 Measures (pp. 346–352)',
      steps: [
        'OLTP: Tách `VENUE.ADDRESS` thành 6 cột (`ADDRESS_LINE_1`, `ADDRESS_LINE_2`, `TOWN`, `ZIP`, `POSTAL_CODE`, `COUNTRY`), gán chuẩn `CHAR VARYING / MONEY / MEMO` và tạo đủ `CREATE INDEX FKX_*`.',
        'DW: Tách bỏ văn bản mô tả khỏi bảng Fact ở Ch.10, xây 8 Dimensions (`INSTRUMENT`, `MUSICIAN`, `GENRE`, `BAND`, `ADVERTISEMENT`, `DISCOGRAPHY`, `MERCHANDISE`, `SHOW_VENUE`) nối tới `FACT` 4 Measures.',
      ],
    },
    authorWarning:
      'Trên OLTP truy cập web concurrency cao, thiếu Index trên một Foreign Key có thể làm trang web treo > 7 giây gây timeout trình duyệt do xung đột khóa kiểm tra RI.',
    recommendedLabId: 8,
    exercises: [
      {
        question: 'Ex 1 (Book p. 352): Viết đầy đủ DDL (đúng thứ tự, NULL/NOT NULL, PK, FK, `CHAR VARYING`, `MONEY`, `MEMO`) cho 9 bảng Musicians OLTP (Figure 11-11).',
        answer: 'Đáp án chuẩn Appendix A (Book pp. 431–433): Sử dụng kiểu dữ liệu ANSI (`CHAR VARYING`, `MONEY`, `DATE`, `INTEGER`) kết hợp Access `MEMO` cho đoạn văn bản dài.',
        sql: 'CREATE TABLE INSTRUMENT (INSTRUMENT_ID INTEGER PRIMARY KEY NOT NULL, SECTION_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT WITH NULL, INSTRUMENT CHAR VARYING(32) NOT NULL);\nCREATE TABLE GENRE (GENRE_ID INTEGER PRIMARY KEY NOT NULL, PARENT_ID INTEGER FOREIGN KEY REFERENCES GENRE WITH NULL, GENRE CHAR VARYING(32) NOT NULL);\nCREATE TABLE VENUE (VENUE_ID INTEGER PRIMARY KEY NOT NULL, LOCATION CHAR VARYING(32) NOT NULL, ADDRESS_LINE_1 CHAR VARYING(32) NOT NULL, ADDRESS_LINE_2 CHAR VARYING(32) NULL, TOWN CHAR VARYING(32) NOT NULL, ZIP NUMBER(5) NULL, POSTAL_CODE CHAR VARYING(32) NULL, COUNTRY CHAR VARYING(32) NULL, DIRECTIONS MEMO NULL, PHONE CHAR VARYING(32) NULL);\nCREATE TABLE BAND (BAND_ID INTEGER PRIMARY KEY NOT NULL, GENRE_ID INTEGER FOREIGN KEY REFERENCES GENRE NOT NULL, BAND CHAR VARYING(32) NOT NULL, FOUNDING_DATE DATE NOT NULL);\nCREATE TABLE MERCHANDISE (MERCHANDISE_ID INTEGER PRIMARY KEY NOT NULL, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND NOT NULL, TYPE CHAR VARYING(32) NOT NULL, PRICE MONEY NOT NULL);\nCREATE TABLE DISCOGRAPHY (DISCOGRAPHY_ID INTEGER PRIMARY KEY NOT NULL, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND NOT NULL, CD_NAME CHAR VARYING(32) NOT NULL, RELEASE_DATE DATE NULL, PRICE MONEY NULL);\nCREATE TABLE SHOW (SHOW_ID INTEGER PRIMARY KEY NOT NULL, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND NOT NULL, VENUE_ID INTEGER FOREIGN KEY REFERENCES VENUE NOT NULL, DATE DATE NOT NULL, TIME CHAR VARYING(16) NOT NULL);\nCREATE TABLE MUSICIAN (MUSICIAN_ID INTEGER PRIMARY KEY NOT NULL, INSTRUMENT_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT NOT NULL, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND WITH NULL, MUSICIAN CHAR VARYING(32) NOT NULL, PHONE CHAR VARYING(32) NULL, EMAIL CHAR VARYING(32) NULL, SKILLS CHAR VARYING(256) NULL);\nCREATE TABLE ADVERTISEMENT (ADVERTISEMENT_ID INTEGER PRIMARY KEY NOT NULL, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND WITH NULL, MUSICIAN_ID INTEGER FOREIGN KEY REFERENCES MUSICIAN WITH NULL, DATE DATE NOT NULL, TEXT MEMO NOT NULL);',
      },
      {
        question: 'Ex 2 (Book p. 352): Viết đầy đủ DDL tạo Star Schema 9 bảng Musicians DW (8 Dimensions + 1 FACT với 4 cột tiền tệ, Figure 11-14).',
        answer: 'Đáp án chuẩn Appendix A (Book pp. 433–434): Toàn bộ 8 khóa ngoại trên bảng `FACT` đều cho phép `WITH NULL` vì một sự kiện doanh thu có thể chỉ liên quan đĩa nhạc hoặc chỉ liên quan vé diễn.',
        sql: 'CREATE TABLE INSTRUMENT (INSTRUMENT_ID INTEGER PRIMARY KEY NOT NULL, SECTION_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT WITH NULL, INSTRUMENT CHAR VARYING(32) NOT NULL);\nCREATE TABLE MUSICIAN (MUSICIAN_ID INTEGER PRIMARY KEY NOT NULL, MUSICIAN CHAR VARYING(32) NOT NULL, PHONE CHAR VARYING(32) NULL, EMAIL CHAR VARYING(32) NULL);\nCREATE TABLE GENRE (GENRE_ID INTEGER PRIMARY KEY NOT NULL, PARENT_ID INTEGER FOREIGN KEY REFERENCES GENRE WITH NULL, GENRE CHAR VARYING(32) NOT NULL);\nCREATE TABLE BAND (BAND_ID INTEGER PRIMARY KEY NOT NULL, BAND CHAR VARYING(32) NOT NULL, FOUNDING_DATE DATE NOT NULL);\nCREATE TABLE ADVERTISEMENT (ADVERTISEMENT_ID INTEGER PRIMARY KEY NOT NULL, DATE DATE NOT NULL, TEXT MEMO NOT NULL);\nCREATE TABLE DISCOGRAPHY (DISCOGRAPHY_ID INTEGER PRIMARY KEY NOT NULL, CD_NAME CHAR VARYING(32) NOT NULL, RELEASE_DATE DATE NULL, PRICE MONEY NULL);\nCREATE TABLE MERCHANDISE (MERCHANDISE_ID INTEGER PRIMARY KEY NOT NULL, TYPE CHAR VARYING(32) NOT NULL, PRICE MONEY NOT NULL);\nCREATE TABLE SHOW_VENUE (SHOW_ID INTEGER PRIMARY KEY NOT NULL, LOCATION CHAR VARYING(32) NOT NULL, ADDRESS_LINE_1 CHAR VARYING(32) NOT NULL, ADDRESS_LINE_2 CHAR VARYING(32) NULL, TOWN CHAR VARYING(32) NOT NULL, ZIP NUMBER(5) NULL, POSTAL_CODE CHAR VARYING(32) NULL, COUNTRY CHAR VARYING(32) NULL, DIRECTIONS MEMO NULL, PHONE CHAR VARYING(32) NULL, SHOW_DATE DATE NOT NULL, SHOW_TIME CHAR VARYING(16) NOT NULL);\nCREATE TABLE FACT (FACT_ID INTEGER NOT NULL, SHOW_ID INTEGER FOREIGN KEY REFERENCES SHOW_VENUE WITH NULL, MUSICIAN_ID INTEGER FOREIGN KEY REFERENCES MUSICIAN WITH NULL, BAND_ID INTEGER FOREIGN KEY REFERENCES BAND WITH NULL, ADVERTISEMENT_ID INTEGER FOREIGN KEY REFERENCES ADVERTISEMENT WITH NULL, DISCOGRAPHY_ID INTEGER FOREIGN KEY REFERENCES DISCOGRAPHY WITH NULL, MERCHANDISE_ID INTEGER FOREIGN KEY REFERENCES MERCHANDISE WITH NULL, GENRE_ID INTEGER FOREIGN KEY REFERENCES GENRE WITH NULL, INSTRUMENT_ID INTEGER FOREIGN KEY REFERENCES INSTRUMENT WITH NULL, CD_SALE_AMOUNT MONEY NULL, MERCHANDISE_SALE_AMOUNT MONEY NULL, ADVERTISING_COST_AMOUNT MONEY NULL, SHOW_TICKET_SALES_AMOUNT MONEY NULL);',
      },
    ],
    crossLink: { label: 'Xem Chuẩn nhập Địa chỉ, SĐT & Tiền tệ trên Form (101 UX #55–#60)', targetHash: '#/ux101/group/user-data/58' },
  },
  {
    id: 12,
    partNumber: 3,
    partTitle: 'Part III: A Case Study in Relational Database Modeling',
    title: 'Business Rules and Field Settings',
    vietnameseTitle: 'Cài đặt Trường: DEFAULT, FORMAT, MASK, CHECK_RESERVE, VERIFY_BID, Trigger & OLTP vs. DW',
    pages: 'Book pp. 353–380 | PDF pp. 381–408',
    readingMinutes: 13,
    objectives: [
      'Phân loại 3 lớp Business Rules trong DB (Normalization, Relationship Cardinality, Explicit Field Settings).',
      'Phân biệt chính xác `DEFAULT`, `FORMAT` (hiển thị), Input `MASK` (nhập liệu — tránh bẫy `.99` đa tiền tệ) và `CHECK` liên trường.',
      'So sánh 5 dạng Code lưu trong DB: Stored Procedure, Stored Function (`VERIFY_BID`), Event Trigger (CẤM `COMMIT`), External Proc & Macro.',
      'Giải thích triệt để vì sao OLTP bật đủ MASK/CHECK/UNIQUE còn Data Warehouse lại gỡ bỏ chúng.',
    ],
    summary:
      'Chương cuối Phần III đi sâu tới mức từng cột dữ liệu và đoạn code lưu trong DB: từ ràng buộc giá đấu giá `CHECK_RESERVE`, thuật toán `PROXY_BID`/`VERIFY_BID` đến ranh giới giữa logic đặt trong RDBMS vs. Application SDK.',
    sections: [
      {
        id: '12.1',
        heading: '12.1 3 Lớp Business Rules: Normalization, Relationships & Field Settings',
        paragraphs: [
          'Business rules không chỉ là câu `if/else` trong code: (1) Normalization tự loại bỏ mâu thuẫn dữ liệu; (2) Relationship Types (`1:1`, `1:N`, `Identifying` hay `NULL`) chính là luật nghiệp vụ cứng; (3) Explicit Field Settings kiểm soát giá trị hợp lệ trên từng ô.',
        ],
      },
      {
        id: '12.2',
        heading: '12.2 Explicit Field Settings: DEFAULT, FORMAT, Input MASK & Bẫy Đa tiền tệ',
        paragraphs: [
          '• `DEFAULT`: Giá trị mặc định khi không truyền lúc `INSERT` (Cảnh báo: KHÔNG đặt DEFAULT tùy tiện cho Auto-counter / Surrogate PK).',
          '• `FORMAT`: Quy định cách HIỂN THỊ ra báo cáo/màn hình (VD: `$9,999,990.99`), không làm thay đổi giá trị lưu trữ thật.',
          '• `INPUT MASK`: Kiểm soát định dạng NHẬP LIỆU đầu vào (VD: `INTEGER $990.99` sẽ từ chối `5000` nhưng nhận `500`).',
          '• Lưu ý đa tiền tệ: Tuyệt đối không khóa cứng MASK/FORMAT `999.99` (2 số lẻ) lên cột tiền khi hỗ trợ nhiều quốc gia — vì Yên Nhật có 0 số lẻ còn Dinar có 3 số lẻ (`CHECK (DECIMALS IN (0, 2, 3))`)!',
        ],
      },
      {
        id: '12.3',
        heading: '12.3 5 Dạng Stored Code trong RDBMS & Quy tắc CẤM COMMIT trong Trigger',
        paragraphs: [
          '1. **Stored Procedure**: Cụm lệnh lưu trong DB có thể thực hiện DML và gọi `COMMIT` / `ROLLBACK`.',
          '2. **Stored Function**: Giống Stored Procedure nhưng bắt buộc trả về đúng 1 giá trị đơn, có thể nhúng vào câu `SELECT` hoặc `CHECK (VERIFY_BID(LISTING#, BID_PRICE))`.',
          '3. **Event Trigger**: Tự động bắn ra `BEFORE` hoặc `AFTER` các lệnh `INSERT`, `UPDATE`, `DELETE`. **Cảnh báo tử huyệt:** TUYỆT ĐỐI không viết `COMMIT` hoặc `ROLLBACK` bên trong Trigger (sẽ làm hỏng giao dịch cha và gây lỗi ORA-04092/Transaction error), đồng thời coi chừng vòng lặp Trigger bắn đệ quy làm treo máy!',
          '4. **External Procedure**: Viết bằng ngôn ngữ ngoài (Java, C++) nhưng gọi chạy từ bên trong DB Engine.',
          '5. **Macro**: Chuỗi lệnh tự động hóa cấp giao diện power-user (như trong MS Access).',
          'Nhắc lại quy tắc của tác giả: Tránh đẩy tính toán nặng ("number crunching") hoặc nghiệp vụ phức tạp vào RDBMS — hãy giữ chúng ở Application SDK!',
        ],
      },
      {
        id: '12.4',
        heading: '12.4 Cài đặt Field Rules & `VERIFY_BID` / `PROXY_BID` trên Auction House OLTP',
        paragraphs: [
          'Trên bảng `LISTING`, cài đặt hai ràng buộc `CHECK` liên trường để chặn người bán nhập giá sàn/mua ngay thấp hơn giá khởi điểm. Trên bảng `BID`, cài hàm `VERIFY_BID` kiểm tra hai bước: (a) Đấu giá viên KHÔNG được là chính Seller; (b) `BID_PRICE` phải lớn hơn `STARTING_PRICE` và `CURRENT_PRICE`, kèm kích hoạt logic `PROXY_BID` tự nâng giá từng bước cho tới mức trần.',
        ],
        sqlSnippet:
          'ALTER TABLE LISTING ADD CONSTRAINT CHECK_RESERVE\n  CHECK (RESERVE_PRICE IS NULL OR RESERVE_PRICE > STARTING_PRICE);\nALTER TABLE LISTING ADD CONSTRAINT CHECK_BUY_NOW\n  CHECK (BUY_NOW_PRICE IS NULL OR BUY_NOW_PRICE > STARTING_PRICE);\nALTER TABLE CURRENCY ADD CONSTRAINT CHECK_DECIMALS CHECK (DECIMALS IN (0, 2, 3));',
      },
      {
        id: '12.5',
        heading: '12.5 Vì sao Data Warehouse Gỡ bỏ Toàn bộ MASK, CHECK & UNIQUE',
        paragraphs: [
          'Khác với OLTP có người dùng cuối trực tiếp nhập liệu qua web/app, Data Warehouse (cả Auction House & Musicians) chỉ được nạp tự động ban đêm qua quy trình ETL từ dữ liệu OLTP đã được kiểm chứng sạch sẽ.',
          'Do đó trên DW, tác giả gỡ bỏ toàn bộ Input MASK, CHECK constraints và các UNIQUE thừa (chỉ giữ `PK` và `FORMAT` hiển thị báo cáo) để đạt tốc độ nạp batch tối đa không tốn chi phí kiểm tra lại!',
        ],
      },
    ],
    tryItOut: {
      title: 'Try It Out: Field Business Rules cho Musicians OLTP & DW (Figures 12-8 → 12-9, pp. 374–379)',
      steps: [
        'OLTP: Không viết Stored Procedure/Trigger thừa; gắn `UNIQUE` cho cột định danh nghiệp vụ (`BAND.BAND`, `VENUE.LOCATION`), `CHECK` kiểm tra số hợp lệ và gắn `FORMAT`/`MASK` cho `VENUE.ZIP`, Giá tiền & Ngày diễn.',
        'DW: Bỏ toàn bộ MASK/CHECK/UNIQUE trên 9 bảng Star Schema (`FACT` chứa 8 FK `WITH NULL` + 4 cột tiền tệ), chỉ giữ `FORMAT` hiển thị cho công cụ BI.',
      ],
    },
    authorWarning:
      'Không bao giờ đặt `COMMIT` hay `ROLLBACK` bên trong Event Trigger, và tránh đẩy các logic tính toán nặng ("number crunching") vào Stored Procedure của RDBMS.',
    recommendedLabId: 8,
    crossLink: { label: 'Xem Thông báo Lỗi Chính Xác & Inline Validation (101 UX #51–#52)', targetHash: '#/ux101/group/forms/52' },
  },
  {
    id: 13,
    partNumber: 4,
    partTitle: 'Part IV: Advanced Topics',
    title: 'Advanced Database Structures and Hardware Resources',
    vietnameseTitle: 'Security Views, Nested MV Query Rewrite, Indexes/Partitioning & Kiến trúc Phần cứng RAID/HA',
    pages: 'Book pp. 383–401 | PDF pp. 411–429',
    readingMinutes: 14,
    objectives: [
      'Thiết kế Security Views (`MUSICIANS_PUBLIC` / `MUSICIANS_PRIVATE`) thay vì lạm dụng View để che giấu phép JOIN.',
      'Xây dựng hệ thống Nested Materialized Views + `ENABLE QUERY REWRITE` rút 1.000.000 dòng xuống 100 dòng tức thì.',
      'Hiểu cơ chế vật lý của BTree (`3/20 blocks`), Bitmap, Hash/ISAM/IOT, Sequences và List/Range Partitioning (Local vs. Global Indexes).',
      'Lựa chọn đúng cấu hình RAM/CPU, RAID (0, 1, 0+1, 5), Standby DB (Log Shipping), Master-Slave/Master-Master Replication và Grid/Clustering.',
    ],
    summary:
      'Chương kết khép lại toàn bộ 496 trang sách: nối liền mô hình thiết kế logic với hạ tầng vật lý — từ Security Views, chuỗi Nested Materialized Views tự định tuyến truy vấn đến phân vùng dữ liệu và kiến trúc phần cứng chịu lỗi.',
    sections: [
      {
        id: '13.1',
        heading: '13.1 Security Views Đúng chuẩn (`MUSICIANS_PUBLIC` / `PRIVATE`) vs. Bẫy Join View',
        paragraphs: [
          'View không tự lưu dữ liệu — mỗi lần đọc View là DB chạy lại câu query định nghĩa bên trong. Lạm dụng View lồng View nhiều lớp JOIN sẽ gây sụt hiệu năng khó chẩn đoán. Vai trò đúng đắn nhất của View là **Bảo mật dòng/cột**: thu hồi quyền đọc bảng gốc, chỉ cấp cho ứng dụng công khai quyền `SELECT` trên `MUSICIANS_PUBLIC` (ẩn `PHONE`, `EMAIL`), còn nhân viên nội bộ dùng `MUSICIANS_PRIVATE`.',
        ],
        sqlSnippet:
          'CREATE VIEW MUSICIANS_PUBLIC AS SELECT MUSICIAN_ID, MUSICIAN FROM MUSICIAN;\nCREATE VIEW MUSICIANS_PRIVATE AS SELECT MUSICIAN_ID, MUSICIAN, PHONE, EMAIL FROM MUSICIAN;',
      },
      {
        id: '13.2',
        heading: '13.2 Nested Materialized Views & Query Rewrite (1.000.000 → 100 dòng)',
        paragraphs: [
          'Trên Data Warehouse, Materialized View (MV) sao chép vật lý kết quả đã tính toán sẵn. Mạnh mẽ hơn nữa là **Nested Materialized Views**: tạo tầng tổng hợp nối tiếp nhau (`MV_MUSIC` → `MV_CD_SALES_BY_MONTH` → `MV_CD_SALES_BY_QUARTER` → `MV_CD_SALES_BY_YEAR`).',
          'Khi bật `ENABLE QUERY REWRITE`, nếu báo cáo BI gửi câu lệnh `SELECT` quét 1 triệu dòng từ `FACT` để tính tổng theo năm, Query Optimizer sẽ âm thầm viết lại truy vấn (Query Rewrite) hướng sang đọc chỉ **100 dòng** trong `MV_CD_SALES_BY_YEAR` nhanh gấp hàng nghìn lần!',
        ],
      },
      {
        id: '13.3',
        heading: '13.3 Cơ chế BTree (3/20 Blocks), Bitmap, Hash/ISAM/IOT & Partitioning (List / Range)',
        paragraphs: [
          '• **BTree Index**: Đọc cân bằng qua `Root → Branch → Leaf`. Trong minh họa của sách (Fig. 13-5), thay vì đọc tuần tự 20 blocks tìm khóa `101`, BTree chỉ tốn đúng **3 lần đọc block**!',
          '• **Bitmap Index**: Rất gọn khi cột có ít giá trị phân biệt (Low Cardinality như `COUNTRY`, hoặc giới tính `M/F`); cực tệ nếu dùng cho cột nhiều giá trị (`CITY`) hoặc bảng OLTP bị UPDATE liên tục.',
          '• **Hash / ISAM / Clusters / IOT**: Hash & ISAM dễ bị **Overflow** khi bảng tăng trưởng; Clusters bị Materialized Views thay thế; IOT xếp vật lý toàn bảng theo thứ tự BTree.',
          '• **List & Range Partitioning + Parallel Processing**: Chia bảng `FACT` thành các phân vùng vật lý nhỏ (`PARTITION BY LIST (REGION)` cho `USA_WEST`, `OTHER_REGIONS`; hoặc `PARTITION BY RANGE (RELEASE_DATE)` theo quý/năm). Khi truy vấn có điều kiện khớp vùng, **Partition Pruning** chỉ đọc đúng phân vùng cần thiết và cho phép nhiều CPU xử lý song song (**Local Index** đi kèm từng phân vùng dễ bảo trì/drop partition cũ, còn **Global Index** bao trùm toàn bảng).',
        ],
        sqlSnippet:
          "CREATE TABLE FACT (...) PARTITION BY LIST (REGION) (\n  PARTITION USA_WEST VALUES ('CA', 'OR', 'WA'),\n  PARTITION OTHER_REGIONS VALUES (DEFAULT)\n);",
      },
      {
        id: '13.4',
        heading: '13.4 Memory, CPU & Phần cứng: Cân bằng OLTP vs. Data Warehouse',
        paragraphs: [
          '• OLTP cần nhiều **RAM + CPU đa nhân** để gánh hàng nghìn kết nối đồng thời và giữ Index nóng trong bộ nhớ đệm.',
          '• Data Warehouse cần **hệ thống I/O đĩa tốc độ cao + dung lượng lớn** để đọc luồng dữ liệu khổng lồ.',
          'Quy tắc ngân sách: Mua đủ phần cứng phù hợp tải dự kiến, KHÔNG dùng siêu máy chủ đắt đỏ để che giấu lỗi thiếu Index hay JOIN 15 bảng.',
        ],
      },
      {
        id: '13.5',
        heading: '13.5 Kiến trúc Chịu lỗi & Mở rộng: RAID (0/1/0+1/5), Standby, Replication & Grids',
        paragraphs: [
          '• **RAID Arrays**: **RAID 0** (Striping — nhanh nhất, hỏng 1 đĩa mất toàn bộ dữ liệu!); **RAID 1** (Mirroring — an toàn 100%, nhưng dễ gây Hot Block khi OLTP ghi dồn vào cùng vùng đĩa); **RAID 0+1 / 10** (Stripe + Mirror — tốc độ ghi nhanh + an toàn tuyệt đối, chuẩn vàng cho OLTP); **RAID 5** (Parity phân tán — tiết kiệm chi phí lưu trữ nhưng ghi chậm do tính parity, đòi hỏi card RAID có RAM đệm lớn, hợp DW đọc nhiều).',
          '• **Standby Databases (Failover)**: Bản sao dự phòng nhận liên tục nhật ký giao dịch (**Log Shipping**) để sẵn sàng tiếp quản ngay khi máy chủ chính chết (hoặc mở Read-only chạy báo cáo nhẹ).',
          '• **Replication qua WAN**: Phân tán dữ liệu ra toàn cầu theo mô hình **Master-to-Slave** (1 chiều đọc ở chi nhánh, an toàn) hoặc **Master-to-Master** (2 chiều phức tạp, dễ xung đột dữ liệu nếu hai vùng cùng sửa 1 dòng).',
          '• **Computer Clustering vs. Grid Computing**: **Clustering** ghép các máy chủ mạnh cạnh nhau trong cùng Data Center chia sẻ ổ đĩa tốc độ cao; **Grid Computing** kết nối hàng trăm máy tính chi phí thấp phân tán qua mạng (kể cả Internet) để chia nhỏ bài toán khổng lồ.',
        ],
      },
    ],
    authorWarning:
      'Đừng mua phần cứng thật đắt tiền chỉ để che lấp tạm thời một thiết kế Database và câu truy vấn SQL yếu kém — phần cứng rồi sẽ cạn kiệt khi dữ liệu tăng gấp đôi.',
    recommendedLabId: 7,
    crossLink: { label: 'Xem Bảo mật & Phân quyền Giao diện (Sonowal Ch.7)', targetHash: '#/chapter/7/lesson/7.2' },
  },
];
