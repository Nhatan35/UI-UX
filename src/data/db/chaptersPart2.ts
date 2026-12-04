import type { DbChapter } from '../../types/curriculum';

export const DB_CHAPTERS_PART2: DbChapter[] = [
  {
    id: 5,
    partNumber: 2,
    partTitle: 'Part II: Designing Relational Database Models',
    title: 'Reading and Writing Data with SQL',
    vietnameseTitle: 'SQL Toàn diện: SELECT, Precedence, GROUP BY/HAVING, 6 Joins, Subqueries, DML & DDL Bookstore',
    pages: 'Book pp. 123–150 | PDF pp. 151–178',
    readingMinutes: 15,
    objectives: [
      'Nắm bản chất phi thủ tục của SQL (IBM Sequel, ANSI vs. Vendor dialects) và bảng thứ tự ưu tiên Precedence đầy đủ.',
      'Phân biệt thứ tự thực thi thực tế WHERE → GROUP BY → HAVING → ORDER BY và tránh nhầm lẫn lọc ở HAVING.',
      'Thành thạo cả 6 kiểu JOIN (Inner, Cross, Left/Right/Full Outer, Self), Subqueries (IN vs. EXISTS, Scalar, Multi-field) và UNION.',
      'Kiểm soát giao dịch DML (COMMIT / ROLLBACK / Error Trap) và tạo đúng thứ tự 7 bảng Online Bookstore (Figure 5-1).',
    ],
    summary:
      'Làm chủ hoàn chỉnh ngôn ngữ SQL hướng tập hợp: từ quy tắc ngoặc đơn Precedence, thực hành cả 6 phép nối bảng với dữ liệu biên (Bt Bound & sách 9999999999), đến giao dịch an toàn và toàn bộ 8 bài tập SQL kèm đáp án Appendix A.',
    sections: [
      {
        id: '5.1',
        heading: '5.1 Nguồn gốc SQL (IBM Sequel), Bản chất Phi thủ tục & Dialects',
        paragraphs: [
          'Structured Query Language (SQL, gốc là "Sequel" của IBM) là ngôn ngữ **phi thủ tục hướng tập hợp (non-procedural set-based)**: bạn mô tả DỮ LIỆU MUỐN LẤY chứ không phải viết vòng lặp từng bước đọc ổ đĩa như C/Java. Mặc dù có chuẩn ANSI SQL, các hãng (Oracle, SQL Server, Access, PostgreSQL, MySQL) đều có biến thể mở rộng riêng.',
        ],
      },
      {
        id: '5.2',
        heading: '5.2 SELECT, Table Aliases, WHERE Filtering & Precedence Table',
        paragraphs: [
          'Tránh `SELECT *` trên OLTP tải cao (vừa tốn băng thông vừa tốn I/O tra cứu metadata dictionary; lại gãy code nếu ai đó thêm cột). Sử dụng `WHERE` với `=`, `<`, `>`, `BETWEEN a AND b`, `IN (...)`, `LIKE` (`%` nhiều ký tự, `_` 1 ký tự), `IS NULL` (không bao giờ viết `= NULL`!). Cảnh báo toán tử phủ định (`!=`, `NOT`) dễ gây Full Table Scan.',
          'Thứ tự ưu tiên toán tử (Operator Precedence): Toán học: `()` > Lũy thừa/Hàm > `* /` > `+ -` (VD: `3 + 4 * 5 = 23` nhưng `(3 + 4) * 5 = 35`). Logic: `()` > `NOT` > `AND` > `OR`. Nếu không đặt ngoặc đơn bao quanh điều kiện `OR`, điều kiện `AND` sẽ kết hợp sai với vế trước!',
        ],
        sqlSnippet:
          "-- Bẫy Precedence: Thiếu ngoặc khiến OR ưu tiên thấp bị hiểu nhầm thành (PAGES < 300 AND LIST_PRICE < 50) OR (FORMAT = 'Hardcover')!\nSELECT ISBN, PAGES, FORMAT FROM EDITION\nWHERE PAGES < 300 AND (LIST_PRICE < 50 OR FORMAT = 'Hardcover');",
      },
      {
        id: '5.3',
        heading: '5.3 ORDER BY, GROUP BY, HAVING & Thứ tự Chạy Thực tế',
        paragraphs: [
          'Chuẩn thứ tự thực thi câu truy vấn trong RDBMS Engine:',
          '1. `FROM` & `JOIN`: Kết hợp các bảng nguồn.',
          '2. `WHERE`: Lọc bỏ các dòng đơn lẻ KHÔNG ĐẠT NGAY LÚC ĐỌC I/O TỪ ĐĨA (nhanh nhất, tận dụng Index).',
          '3. `GROUP BY`: Gom nhóm theo khóa và tính hàm tổng hợp (`SUM`, `AVG`, `COUNT`, `MIN`, `MAX`).',
          '4. `HAVING`: Chỉ dùng để lọc TRÊN CÁC NHÓM sau khi đã `GROUP BY` (VD: `HAVING AVG(LIST_PRICE) > 10`). Tuyệt đối không đưa điều kiện lọc dòng đơn như `HAVING PUBLISHER_ID = 1` vào `HAVING`!',
          '5. `SELECT` & 6. `ORDER BY [ASC | DESC]`: Chiếu cột và sắp xếp kết quả trả về cuối cùng.',
        ],
        sqlSnippet:
          'SELECT P.NAME AS PUBLISHER, COUNT(E.ISBN) AS EDITIONS, AVG(E.LIST_PRICE) AS AVG_PRICE\nFROM PUBLISHER P JOIN EDITION E USING (PUBLISHER_ID)\nWHERE E.PAGES >= 100\nGROUP BY P.NAME\nHAVING AVG(E.LIST_PRICE) > 10\nORDER BY AVG_PRICE DESC;',
      },
      {
        id: '5.4',
        heading: '5.4 Toàn bộ 6 Kiểu Joins Trên Mô hình Online Bookstore',
        paragraphs: [
          '• `INNER JOIN` (`ON` hoặc `USING`): Chỉ lấy các cặp khớp nhau giữa 2 bảng.',
          '• `CROSS JOIN`: Tích Đề-các mọi cặp dòng giữa 2 bảng (m × n dòng — cẩn thận bùng nổ dữ liệu nếu quên điều kiện `ON`).',
          '• `LEFT OUTER JOIN`: Giữ toàn bộ bảng trái kèm dữ liệu bảng phải (trả về `NULL` nếu chưa có con — VD tìm nhà xuất bản `Bt Bound` có `ISBN = NULL`).',
          '• `RIGHT OUTER JOIN`: Giữ toàn bộ bảng phải kèm bảng trái (VD tìm ấn bản tự xuất bản `9999999999` chưa có nhà xuất bản `PUBLISHER_ID = NULL`).',
          '• `FULL OUTER JOIN`: Kết hợp cả Left + Right Outer Join.',
          '• `SELF JOIN`: Nối một bảng với chính nó qua 2 Alias khác nhau để đọc cây phân cấp (`SUBJECT P JOIN SUBJECT C ON C.PARENT_ID = P.SUBJECT_ID`).',
        ],
        sqlSnippet:
          '-- Self Join cây Subject phân cấp Cha–Con:\nSELECT P.SUBJECT AS PARENT_CAT, C.SUBJECT AS CHILD_CAT\nFROM SUBJECT P JOIN SUBJECT C ON C.PARENT_ID = P.SUBJECT_ID;',
      },
      {
        id: '5.5',
        heading: '5.5 Nested Queries (IN vs. EXISTS, Scalar, Multi-Column) & UNION',
        paragraphs: [
          '• `IN` vs. `EXISTS`: `IN` chạy tốt cho danh sách literal ngắn (`IN (\'Hardcover\', \'Paperback\')`) nhưng gặp bẫy trả về 0 dòng nếu tập con có `NULL` khi dùng `NOT IN`. `EXISTS` (Correlated Subquery Semi-Join) kiểm tra tồn tại nhanh và an toàn hơn với tập bảng lớn.',
          '• Scalar Subquery: Truy vấn con trả về đúng 1 giá trị đơn để so sánh (`WHERE LIST_PRICE > (SELECT AVG(LIST_PRICE) FROM EDITION)`).',
          '• Multi-field Subquery: So sánh cặp cột `(AUTHOR_ID, SUBJECT_ID) IN (SELECT ...)`.' ,
          '• Composite Queries (`UNION` / `UNION ALL`): Gộp kết quả của 2+ câu `SELECT` có cùng số lượng cột và tương thích kiểu dữ liệu (`UNION` tự loại dòng trùng nên tốn chi phí sort; `UNION ALL` giữ tất cả và chạy nhanh hơn).',
        ],
      },
      {
        id: '5.6',
        heading: '5.6 DML (INSERT/UPDATE/DELETE), Transaction Error Trap & DDL 7 Bảng Bookstore',
        paragraphs: [
          'Các lệnh DML (`INSERT`, `UPDATE`, `DELETE`) chỉ tạo thay đổi tạm thời trong transaction cho tới khi gặp `COMMIT` (lưu vĩnh viễn) hoặc `ROLLBACK` (hoàn tác sạch sẽ). Khi chạy một chuỗi nhiều lệnh phụ thuộc nhau (VD chuyển tiền hoặc tạo đơn hàng + chi tiết đơn), phải bọc trong khối Transaction có bẫy lỗi (`BEGIN ... TRAP ERROR ROLLBACK`) để tránh lỗi bước cuối khiến bước đầu bị lưu dở dang.',
          'Ngược lại, các lệnh DDL (`CREATE / ALTER / DROP TABLE / INDEX`) ở nhiều hãng RDBMS (như Oracle/MySQL) sẽ tự động `COMMIT` ngầm và không `ROLLBACK` được (PostgreSQL hỗ trợ transactional DDL). Luôn tạo bảng cha trước → bảng con sau, và xóa (DROP) theo chiều ngược lại!',
        ],
        modernBridge:
          'Trong PostgreSQL/MySQL, khối transaction là `BEGIN; ... COMMIT;` hoặc `ROLLBACK;`. Thực hành gõ & chạy SQL thật ngay trên bộ 7 bảng Bookstore trong DB Lab 4!',
      },
    ],
    tryItOut: {
      title: 'Try It Out: Script DDL tạo đúng thứ tự 7 bảng Online Bookstore (Figure 5-1, pp. 146–148)',
      steps: [
        'Tầng 1 (Bảng độc lập chưa có FK ra ngoài): Tạo `PUBLISHER`, `AUTHOR`, và `SUBJECT` (tự tham chiếu `PARENT_ID` cho phép `NULL`).',
        'Tầng 2: Tạo `PUBLICATION` tham chiếu tới `SUBJECT` và `AUTHOR`.',
        'Tầng 3: Tạo 3 bảng lá `EDITION` (PK `ISBN`, FK `PUBLICATION_ID` & `PUBLISHER_ID`), `REVIEW` (FK `PUBLICATION_ID`), và `COAUTHOR` (Composite PK `PUBLICATION_ID, AUTHOR_ID`), kèm `CREATE INDEX` thủ công trên mọi FK.',
      ],
    },
    authorWarning:
      'Toán tử phủ định (`!=`, `NOT`), `NOT IN (subquery có NULL)` và `LIKE "%chuỗi%"` thường làm Optimizer bỏ Index hoặc trả về kết quả sai lệch.',
    recommendedLabId: 4,
    exercises: [
      {
        question: 'Ex 1 (Book p. 149): Lấy toàn bộ các dòng và cột của bảng EDITION bằng 2 cách.',
        answer: 'Đáp án Appendix A (Book p. 423): Có thể dùng `SELECT *` khi khám phá nhanh, hoặc liệt kê tường minh toàn bộ 9 cột (tốt hơn trên Production).',
        sql: 'SELECT * FROM EDITION;\n-- Hoặc tường minh:\nSELECT ISBN, PUBLISHER_ID, PUBLICATION_ID, PRINT_DATE, PAGES, LIST_PRICE, FORMAT, RANK, UNITS FROM EDITION;',
      },
      {
        question: 'Ex 2 (Book p. 149): Lấy mã ISBN của mọi ấn bản có định dạng bìa cứng (Hardcover).',
        answer: 'Đáp án Appendix A (Book p. 423).',
        sql: "SELECT ISBN FROM EDITION WHERE FORMAT = 'Hardcover';",
      },
      {
        question: 'Ex 3 (Book p. 149): Lấy ISBN bản Hardcover và sắp xếp theo giá LIST_PRICE bên trong FORMAT.',
        answer: 'Đáp án Appendix A (Book p. 423): Chú ý thứ tự cột trong `ORDER BY FORMAT, LIST_PRICE`.',
        sql: "SELECT ISBN FROM EDITION WHERE FORMAT = 'Hardcover' ORDER BY FORMAT, LIST_PRICE;",
      },
      {
        question: 'Ex 4 (Book p. 149): Đánh giá hai biểu thức `3 + 4 * 5` và `(3 + 4) * 5` — biểu thức nào lớn hơn?',
        answer: 'Đáp án Appendix A (Book p. 423): `3 + 4 * 5 = 23`, còn `(3 + 4) * 5 = 35` → biểu thức thứ hai lớn hơn vì dấu ngoặc `()` có độ ưu tiên cao hơn phép nhân `*`.',
      },
      {
        question: 'Ex 5 (Book p. 149): Tính tổng giá niêm yết (`LIST_PRICE`) của sách gom nhóm theo từng `PUBLISHER_ID`.',
        answer: 'Đáp án Appendix A (Book p. 423): Thử chạy ngay câu này trong DB Lab 4 để xem kết quả 3 nhóm (kèm nhóm `NULL`).',
        sql: 'SELECT PUBLISHER_ID, SUM(LIST_PRICE) FROM EDITION GROUP BY PUBLISHER_ID;',
      },
      {
        question: 'Ex 6 (Book p. 149): Viết truy vấn Inner Join nối bảng SUBJECT và PUBLICATION.',
        answer: 'Đáp án Appendix A (Book p. 423).',
        sql: 'SELECT * FROM SUBJECT S JOIN PUBLICATION P USING (SUBJECT_ID);',
      },
      {
        question: 'Ex 7 (Book p. 149): Sửa truy vấn bài 6 thành Left Outer Join để hiện cả các Subject chưa có Publication nào.',
        answer: 'Đáp án Appendix A (Book p. 423).',
        sql: 'SELECT * FROM SUBJECT S LEFT OUTER JOIN PUBLICATION P USING (SUBJECT_ID);',
      },
      {
        question: 'Ex 8 (Book p. 149): Viết lại bài toán lọc SUBJECT có Publication bằng 2 cách Nested Semi-Join: dùng `IN` và dùng `EXISTS`.',
        answer: 'Đáp án Appendix A (Book p. 423): `EXISTS` kiểm tra điều kiện tương quan từng dòng và dừng ngay khi gặp dòng khớp đầu tiên.',
        sql: 'SELECT * FROM SUBJECT WHERE SUBJECT_ID IN (SELECT SUBJECT_ID FROM PUBLICATION);\n-- Hoặc dùng EXISTS:\nSELECT * FROM SUBJECT WHERE EXISTS (SELECT SUBJECT_ID FROM PUBLICATION WHERE SUBJECT_ID = SUBJECT.SUBJECT_ID);',
      },
    ],
    crossLink: { label: 'Xem Faceted Search & Bộ lọc sản phẩm (101 UX #88)', targetHash: '#/ux101/group/journeys-state/88' },
  },
  {
    id: 6,
    partNumber: 2,
    partTitle: 'Part II: Designing Relational Database Models',
    title: 'Advanced Relational Database Modeling',
    vietnameseTitle: 'Nghệ thuật Denormalization (Đảo ngược NF), 4 Thủ thuật Tối ưu & Object Database Model',
    pages: 'Book pp. 151–170 | PDF pp. 179–198',
    readingMinutes: 11,
    objectives: [
      'Nắm quy tắc đảo ngược từng Normal Form (5NF → 4NF → BCNF → 3NF → 2NF) và lý do KHÔNG BAO GIỜ giải chuẩn 1NF trên OLTP.',
      'Thực hành Try It Out gộp Music Band từ 10 bảng về 3 bảng 2NF + áp dụng 4 thủ thuật giải chuẩn (tránh bẫy Hot Block).',
      'Phân biệt Object Database Model (Class, Object, Method, Collections, Multiple Inheritance, Type Casting) và giới thiệu Star Schema DW.',
    ],
    summary:
      'Chuẩn hóa quá đà tạo ra hàng chục bảng tí hon khiến một truy vấn web phải JOIN 10–15 bảng gây đứng trang. Chương 6 dạy cách "phá chuẩn có kiểm soát" (Denormalization) để lấy lại hiệu năng, đồng thời giải thích mô hình hướng đối tượng & bước đệm sang Data Warehouse.',
    sections: [
      {
        id: '6.1',
        heading: '6.1 Triết lý Đảo ngược Normal Forms (Reversing Normal Forms)',
        paragraphs: [
          'Denormalization KHÔNG phải là vứt bỏ thiết kế, mà là quá trình cố ý đưa một phần dữ liệu dư thừa hoặc gộp bảng trở lại nhằm giảm chi phí JOIN và tăng tốc độ đọc.',
          'Quy tắc đảo ngược từng tầng từ trên xuống dưới: (1) Bỏ 5NF (gỡ các bảng chiếu vòng tròn bằng cách thêm Surrogate PK); (2) Bỏ 4NF (gộp các danh sách kỹ năng nhỏ nhặt về cột mảng Collection hoặc chuỗi phân tách phẩy khi không cần query độc lập); (3) Bỏ BCNF (gom các bảng phụ 1:1 Candidate Key về chung 1 bảng); (4) Bỏ 1:1 `NULL` tables (trả các cột tùy chọn về bảng chính); (5) Đảo ngược chọn lọc 3NF (giữ lại cột tính toán `totalvalue` nếu đọc liên tục, hoặc bỏ bảng trung gian N:N dư thừa); (6) Đảo ngược chọn lọc 2NF (gộp chuỗi bảng danh mục tĩnh như `Company–Listing–Exchange–Classification` nếu đọc chung suốt).',
        ],
      },
      {
        id: '6.2',
        heading: '6.2 Quy tắc Sắt: Không bao giờ Giải chuẩn 1NF trên OLTP (+ Try It Out Music Band 10 → 3)',
        paragraphs: [
          'CẤM tuyệt đối đảo ngược 1NF trong OLTP (không bao giờ biến bảng con `TRACK` thành 20 cột lặp `track_1..track_20` trên `CD`, vì làm tê liệt cả tìm kiếm lẫn thêm sửa xóa). Ngoại lệ duy nhất cho phép gom mảng ngang giống phá 1NF là các bảng Fact tổng hợp theo tháng/quý ở Data Warehouse.',
          'Bài tập thực hành (Figures 6-12 → 6-13): Lược đồ Music Band bị chuẩn hóa cực đoan gồm 10 bảng (`BAND`, `BAND_ADDRESS`, `BAND_PHONE`, `BAND_EMAIL`, `CD`, `TRACK`, `RANK`, `CHART`, `GENRE`, `REGION`) được giải chuẩn về đúng 3 bảng 2NF (`BAND`, `CD`, `TRACK`) mà vẫn giữ nguyên 100% ngữ nghĩa nghiệp vụ!',
        ],
      },
      {
        id: '6.3',
        heading: '6.3 Đối tượng Hỗ trợ (MV, Clusters, IOT) & 4 Thủ thuật Denormalization + Hot Blocks',
        paragraphs: [
          'Nếu không muốn sửa cấu trúc bảng gốc, có thể dùng Materialized Views, Clusters, Index Organized Tables (IOT) hoặc Temporary Tables. Ngoài ra có 4 thủ thuật giải chuẩn kinh điển:',
        ],
        bullets: [
          '1. Tách dữ liệu Active vs. Inactive: Đẩy đơn hàng/log cũ quá 6–12 tháng sang bảng Archive hoặc Data Warehouse để bảng OLTP chính luôn nhỏ nhẹ.',
          '2. Sao chép cột bắc cầu (Copy Summary/Parent Key): Copy `SUBJECT_ID` trực tiếp xuống `EDITION` giúp lấy sách theo chủ đề mà không cần JOIN qua `PUBLICATION` hay cây đệ quy.',
          '3. Thêm cột tổng hợp ở bảng cha (Derived Counter, vd `AUTHOR.total_publications`): Tăng tốc hiển thị số lượng cực nhanh nhưng tiềm ẩn bẫy **Hot Blocks** — nếu hàng trăm người cùng `INSERT` vào bảng con khiến Trigger đồng thời `UPDATE` vào 1 dòng bảng cha duy nhất, toàn bộ hệ thống sẽ xếp hàng chờ Row Lock (tác giả ghi nhận mất 30 giây → chuyển sang Async/MV chỉ còn 0.3s)!',
          '4. Tách cột ít đọc (Heavily vs. Lightly Accessed Fields 1:1): Tách ảnh nặng/mô tả 4KB ít khi mở sang bảng phụ để trang danh sách đọc nhẹ tối đa.',
        ],
      },
      {
        id: '6.4',
        heading: '6.4 Mô hình Hướng đối tượng (Object Model): Class, Methods, Collections & Multiple Inheritance',
        paragraphs: [
          'Object Database Model tổ chức xoay quanh Class (bản thiết kế tương đương Table) và Object (thể hiện runtime). Khác với RDBMS tách rời dữ liệu và code, Object gói cả Attributes lẫn Methods (tính đóng gói Black-box) bên trong đối tượng.',
          'Liên kết giữa các Object dùng Con trỏ/Collections (tập hợp lồng nhau) và Inheritance (kế thừa từ lớp cha xuống lớp con, bao gồm Single/Multiple Inheritance và Type Casting/Polymorphism). Dù truy xuất đơn lẻ siêu tốc, Object Model yếu khi lọc tổng hợp tập hợp lớn → dẫn tới sự ra đời của Object-Relational (ORDBMS).',
        ],
      },
      {
        id: '6.5',
        heading: '6.5 Bước đệm sang Data Warehouse (Fact, Dimension, Data Mart & Star Schema)',
        paragraphs: [
          'Nếu Denormalization trên OLTP chỉ thực hiện dè dặt, thì Data Warehouse lại là sự giải chuẩn triệt để có hệ thống: tổ chức thành mô hình 2 tầng gồm bảng **Fact** (lưu giao dịch/đo lường định lượng ở tâm) và các bảng **Dimension** phẳng xung quanh tạo thành hình ngôi sao (**Star Schema**). Một tập con theo phòng ban gọi là **Data Mart**.',
        ],
        modernBridge:
          'Trong PostgreSQL/Redis hiện đại, thay vì tự cập nhật cột đếm `total_editions` real-time gây Hot Block lock bảng cha, ta tính bằng `Materialized View` hoặc bộ đếm Redis cập nhật bất đồng bộ (CQRS).',
      },
    ],
    tryItOut: {
      title: 'Try It Out: Rút gọn lược đồ Music Band từ 10 bảng 3NF/BCNF về 3 bảng 2NF (Figures 6-12 → 6-13)',
      steps: [
        'Bước 1 (Đảo ngược 1:1 NULL): Gộp cột `rank` (1:0..1) từ bảng `RANK` trực tiếp vào bảng `TRACK`.',
        'Bước 2 (Đảo ngược BCNF): Gộp 3 bảng thông tin liên lạc 1:1 (`BAND_ADDRESS`, `BAND_PHONE`, `BAND_EMAIL`) về thẳng bảng `BAND`.',
        'Bước 3 (Đảo ngược 2NF): Gộp các bảng tra cứu tĩnh ít biến đổi (`CHART`, `GENRE`, `REGION`) thành các cột trên `TRACK` → còn đúng 3 bảng `BAND`, `CD`, `TRACK`.',
      ],
    },
    authorWarning:
      'Không bao giờ giải chuẩn 1NF trên OLTP! Và khi thêm cột tổng hợp ở bảng cha (như `total_editions`), phải theo dõi nguy cơ tạo "Hot Blocks" làm tắc nghẽn ghi đồng thời.',
    recommendedLabId: 5,
    exercises: [
      {
        question: 'Ex 1 (Book p. 170): Viết lệnh tạo bảng mới BAND2 bằng cách gộp 4 bảng BAND, BAND_ADDRESS, BAND_PHONE, BAND_EMAIL (Fig. 6-12).',
        answer: 'Đáp án chuẩn Appendix A (Book p. 424): Dùng cú pháp `CREATE TABLE ... AS SELECT ...` để gộp nhanh cả cấu trúc lẫn dữ liệu.',
        sql: 'CREATE TABLE BAND2 AS\nSELECT B.BAND_ID, B.NAME, A.ADDRESS, P.PHONE, E.EMAIL\nFROM BAND B\nJOIN BAND_ADDRESS A USING (BAND_ID)\nJOIN BAND_PHONE P USING (BAND_ID)\nJOIN BAND_EMAIL E USING (BAND_ID);',
      },
      {
        question: 'Ex 2 (Book p. 170): Thay thế bảng BAND gốc bằng BAND2 sau khi đã gộp xong.',
        answer: 'Đáp án chuẩn Appendix A (Book p. 424): Xóa `BAND` cũ rồi đổi tên `BAND2` thành `BAND` (thực tế cần disable/chuyển FK ở bảng con CD sang BAND2 trước khi DROP).',
        sql: 'DROP TABLE BAND;\nALTER TABLE BAND2 RENAME TO BAND;',
      },
    ],
    crossLink: { label: 'Xem thiết kế State trên Figma (Figma Ch.10 & Ch.12)', targetHash: '#/figma/chapter/10' },
  },
  {
    id: 7,
    partNumber: 2,
    partTitle: 'Part II: Designing Relational Database Models',
    title: 'Understanding Data Warehouse Database Modeling',
    vietnameseTitle: 'Kho Dữ liệu: Dimensional Model, Star vs. Snowflake (10^15 vs 10^12), Fact & Retention',
    pages: 'Book pp. 171–192 | PDF pp. 199–220',
    readingMinutes: 12,
    objectives: [
      'Hiểu xung đột phần cứng giữa OLTP (Concurrency) và Data Warehouse (Throughput) buộc phải tách máy vật lý.',
      'Chứng minh toán học Star Schema vs. Snowflake Schema (10^15 vs 10^12 dòng) và chọn Star Schema 1 tầng phẳng.',
      'Thực hành quy trình 4 bước xây DW, quyết định Retention/Granularity, Dimension TIME/LOCATION và 3 loại Fact Measures.',
    ],
    summary:
      'Data Warehouse tuân theo triết lý trái ngược hoàn toàn với OLTP: tối giản mọi tầng JOIN thành Star Schema phẳng để quét hàng tỷ bản ghi lịch sử phục vụ dự báo, phân tích BI và xử lý song song.',
    sections: [
      {
        id: '7.1',
        heading: '7.1 Nguồn gốc DW & Xung đột Phần cứng OLTP vs. Data Warehouse',
        paragraphs: [
          'OLTP chạy 24/7 phục vụ hàng nghìn giao dịch nhỏ đồng thời (cần chia sẻ RAM/CPU cho concurrency); ngược lại DW đọc quét hàng tỷ dòng lịch sử vắt kiệt I/O đĩa và CPU hàng giờ liền. Nếu chạy báo cáo DW trên máy chủ OLTP sẽ làm sập trải nghiệm khách hàng trực tuyến — bắt buộc tách vật lý và đồng bộ định kỳ qua ETL.',
        ],
      },
      {
        id: '7.2',
        heading: '7.2 Surrogate Keys & Referential Integrity trong Data Warehouse',
        paragraphs: [
          'Trong DW, **Surrogate Key** số nguyên là BẮT BUỘC vì dữ liệu thường gộp từ nhiều chi nhánh/nguồn khác chuẩn mã hóa (cùng 1 khách hàng nhưng hệ kế toán dùng Mã KH, hệ CSKH dùng SĐT/Tên). Surrogate Key giúp hợp nhất thành 1 ID số nguyên gọn nhẹ, hỗ trợ giữ lịch sử biến đổi (SCD Type 2) và tăng tốc JOIN Fact–Dimension.',
          'Dù nạp từ ETL đã sạch, ta VẪN nên giữ định nghĩa PK/FK (Referential Integrity) ở DW (hoặc dạng `RELY`/`NOVALIDATE`) để Query Optimizer biết chắc đường liên kết và tạo Query Plan tối ưu.',
        ],
      },
      {
        id: '7.3',
        heading: '7.3 Star Schema vs. Snowflake Schema — Chứng minh Bùng nổ Đề-các (10^15 vs 10^12)',
        paragraphs: [
          'Star Schema đặt 1 bảng Fact khổng lồ ở tâm nối trực tiếp 1-hop tới các Dimension nhỏ phẳng (đã phi chuẩn hóa). Ngược lại, Snowflake Schema tiếp tục chuẩn hóa tách các Dimension thành nhiều tầng nhánh (VD: `BOOK → PUBLISHER & PUBLICATION`; `SUBJECT → CATEGORY`).',
          'Chứng minh toán học trong sách (pp. 181–182): Giả sử Fact có 10⁶ dòng và mỗi Dimension chỉ có 10 dòng. Với Snowflake có 9 bảng Dimension nối dây chuyền, tích Đề-các xấu nhất khi quét không tối ưu = 10⁶ × 10⁹ = 10¹⁵ phép ghép! Khi gộp phẳng các Dimension về Star Schema (6 bảng), con số giảm xuống 10⁶ × 10⁶ = 10¹² (giảm gần 1.000 lần độ phức tạp tìm kiếm), chưa kể cấu trúc Star dễ hiểu gấp bội cho người phân tích kinh doanh.',
        ],
      },
      {
        id: '7.4',
        heading: '7.4 Quy trình 4 Bước Xây DW, Granularity / Retention & Dimensions Chuẩn (TIME, LOCATION)',
        paragraphs: [
          '4 bước xây DW: (1) Chọn **Business Processes** (chủ đề nghiệp vụ tạo nên các bảng Fact); (2) Chọn **Granularity & Retention** (lưu mức chi tiết nhất — từng hóa đơn/giao dịch — nếu đủ dung lượng đĩa, sau đó dùng Materialized View tổng hợp; có thể giữ 5–10 năm dữ liệu); (3) Xây **Dimension Tables** trước (vì Fact cần giữ FK trỏ sang); (4) Xây **Fact Table** sau.',
          'Hai Dimension kinh điển gần như mọi DW đều có: `TIME` (`time_id`, `hour`, `day`, `month`, `quarter`, `year`) thay cho cột ngày rời rạc giúp drill-down quý/năm tức thì; và `LOCATION` (`location_id`, `city`, `county`, `state`, `country`, `continent`, `region`) gộp toàn bộ cấp bậc địa lý về 1 tầng phẳng.',
        ],
      },
      {
        id: '7.5',
        heading: '7.5 Bản chất Fact Measures (Additive / Semi / Non-Additive) & Royalty Music DW',
        paragraphs: [
          'Bản chất của Fact là các **cột số đo lường định lượng (numeric measures)**, chia làm 3 loại: **Additive** (cộng được theo mọi chiều như `sales_amount`, `units_sold`), **Semi-Additive** (cộng được theo một số chiều nhưng KHÔNG cộng qua chiều Thời gian như `account_balance`, `inventory_level`), và **Non-Additive** (tỷ lệ phần trăm, đơn giá `unit_price` — phải tính lại từ tử/mẫu thay vì `SUM`).',
          'Không bao giờ đưa văn bản mô tả dài hay tên vào Fact!',
        ],
        modernBridge:
          'Các Cloud Data Warehouse hiện đại (BigQuery, Snowflake, Redshift, ClickHouse, DuckDB) đều vận hành cực nhanh trên Star Schema (Fact + Dimension phẳng).',
      },
    ],
    tryItOut: {
      title: 'Try It Out: Chuyển Royalty Music DW từ Snowflake 9 bảng sang Star Schema 7 bảng (Figs. 7-12 → 7-16)',
      steps: [
        'Gộp 3 mảng thu tiền bản quyền (Radio, Performance, Recording) thành 1 bảng Fact trung tâm `ROYALTY` với các chiều `RADIO`, `PERFORMER`, `RECORDINGARTIST`, `TIME`, `LOCATION` và nhánh Snowflake `BAND → CD → TRACK`.',
        'Phẳng hóa nhánh Snowflake 3 tầng `BAND → CD → TRACK` bằng cách tạo bảng `TEMP` JOIN 3 bảng lại, gỡ tạm FK `ROYALTY.TRACK_ID`, xóa 3 bảng cũ rồi dựng 1 bảng `TRACK` duy nhất chứa toàn bộ thông tin Band + CD + Track để hoàn thành Star Schema.',
      ],
    },
    authorWarning:
      'Không bao giờ nối (JOIN) hai bảng Fact khổng lồ với nhau và tránh làm Snowflake Schema đa tầng trên bảng Fact hàng trăm triệu dòng!',
    recommendedLabId: 6,
    exercises: [
      {
        question: 'Ex 1 (Book p. 192): Viết đầy đủ 9 lệnh CREATE TABLE tạo lược đồ Snowflake cho hệ thống Royalty Music (Figure 7-14).',
        answer: 'Đáp án chuẩn Appendix A (Book pp. 424–425): Tạo đầy đủ 8 Dimension (`BAND`, `CD`, `TRACK`, `TIME`, `LOCATION`, `RADIO`, `PERFORMER`, `RECORDINGARTIST`) trước khi tạo bảng Fact `ROYALTY`.',
        sql: 'CREATE TABLE BAND (BAND_ID INTEGER PRIMARY KEY NOT NULL, NAME VARCHAR(32) NULL, ADDRESS VARCHAR(256) NULL, PHONE VARCHAR(32) NULL, EMAIL VARCHAR(32) NULL);\nCREATE TABLE CD (CD_ID INTEGER PRIMARY KEY NOT NULL, BAND_ID INTEGER REFERENCES BAND NULL, TITLE VARCHAR(32) NULL, LENGTH INTEGER NULL, TRACKS INTEGER NULL);\nCREATE TABLE TRACK (TRACK_ID INTEGER PRIMARY KEY NOT NULL, CD_ID INTEGER REFERENCES CD NULL, TRACK VARCHAR(32) NULL, LENGTH INTEGER NULL, GENRE INTEGER NULL, CHART VARCHAR(32) NULL, RANK INTEGER NULL);\nCREATE TABLE TIME (TIME_ID INTEGER PRIMARY KEY NOT NULL, HOUR INTEGER NULL, DAY INTEGER NULL, MONTH INTEGER NULL, QUARTER INTEGER NULL, YEAR INTEGER NULL);\nCREATE TABLE LOCATION (LOCATION_ID INTEGER PRIMARY KEY NOT NULL, CITY VARCHAR(32) NULL, COUNTY VARCHAR(32) NULL, STATE VARCHAR(32) NULL, COUNTRY VARCHAR(32) NULL);\nCREATE TABLE RADIO (STATION_ID INTEGER PRIMARY KEY NOT NULL, STATION VARCHAR(32) NULL);\nCREATE TABLE PERFORMER (PERFORMER_ID INTEGER PRIMARY KEY NOT NULL, PERFORMER VARCHAR(32) NULL);\nCREATE TABLE RECORDINGARTIST (RECORDING_ARTIST_ID INTEGER PRIMARY KEY NOT NULL, RECORDING_ARTIST VARCHAR(32) NULL);\nCREATE TABLE ROYALTY (ROYALTY_ID INTEGER PRIMARY KEY NOT NULL, TRACK_ID INTEGER REFERENCES TRACK NULL, RECORDING_ARTIST_ID INTEGER REFERENCES RECORDINGARTIST NULL, PERFORMER_ID INTEGER REFERENCES PERFORMER NULL, STATION_ID INTEGER REFERENCES RADIO NULL, LOCATION_ID INTEGER REFERENCES LOCATION NULL, TIME_ID INTEGER REFERENCES TIME NULL, AMOUNT FLOAT NOT NULL);',
      },
      {
        question: 'Ex 2 (Book p. 192): Viết script chuyển lược đồ Snowflake trên thành Star Schema (Figure 7-16) bằng bảng TEMP.',
        answer: 'Đáp án chuẩn Appendix A (Book pp. 425–426): Gom `BAND + CD + TRACK` vào `TEMP`, tạm disable FK `ROYALTY.TRACK_ID`, DROP 3 bảng cũ, dựng lại bảng phẳng `TRACK` từ `TEMP` rồi enable lại FK.',
        sql: 'CREATE TABLE TEMP AS\nSELECT T.TRACK_ID, B.NAME AS BAND_NAME, B.ADDRESS AS BAND_ADDRESS, B.PHONE AS BAND_PHONE, B.EMAIL AS BAND_EMAIL,\n       CD.TITLE AS CD_TITLE, CD.LENGTH AS CD_LENGTH, CD.TRACKS AS CD_TRACKS,\n       T.TRACK, T.LENGTH AS TRACK_LENGTH, T.GENRE AS TRACK_GENRE, T.CHART AS TRACK_CHART, T.RANK AS TRACK_RANK\nFROM BAND B JOIN CD USING (BAND_ID) JOIN TRACK T USING (CD_ID);\n-- 1. Disable FK ROYALTY.TRACK_ID\nDROP TABLE TRACK;\nDROP TABLE CD;\nDROP TABLE BAND;\nCREATE TABLE TRACK AS SELECT * FROM TEMP;\nDROP TABLE TEMP;\n-- 2. Re-enable FK ROYALTY.TRACK_ID pointing to new flattened TRACK',
      },
    ],
    crossLink: { label: 'Xem thiết kế Dashboard Analytics & Charts (Figma Ch.15)', targetHash: '#/figma/projects/finio' },
  },
  {
    id: 8,
    partNumber: 2,
    partTitle: 'Part II: Designing Relational Database Models',
    title: 'Building Fast-Performing Database Models',
    vietnameseTitle: 'Tối ưu Hiệu năng: Luật 7 Giây OLTP, 10 Quy tắc KISS SQL, I/O Index & Caching',
    pages: 'Book pp. 193–213 | PDF pp. 221–241',
    readingMinutes: 11,
    objectives: [
      'Nắm vững đặc thù tuning khác nhau hoàn toàn giữa OLTP (< 7s rule), Client-Server và Data Warehouse.',
      'Áp dụng 10 quy tắc KISS viết SQL nhanh (SARGable expressions, Left-Prefix Composite Index, tránh >15 Joins, Sequence thay counter table).',
      'Tính toán đúng I/O Index (1 Insert + 4 Index = 5 Writes) và 4 trường hợp KHÔNG NÊN đánh Index, cùng nguyên tắc Security Views & Caching.',
    ],
    summary:
      'Chương cầu nối cực kỳ thực tế trước khi bước vào Case Study: giải thích chính xác vì sao cấu trúc bảng quyết định phần lớn tốc độ SQL, những sai lầm viết WHERE/HAVING khiến index vô dụng và cách dùng bộ nhớ đệm thông minh.',
    sections: [
      {
        id: '8.1',
        heading: '8.1 3 Hồ sơ Tuning Khác Biệt: OLTP (< 7s), Client-Server & Data Warehouse',
        paragraphs: [
          '• OLTP Tuning: Tải đồng thời cao ngất, giao dịch cực nhỏ, hoạt động 24/7 và **ngưỡng kiên nhẫn tối đa của người dùng web chỉ ~7 giây** (mục tiêu < 0.5s). Sai lầm phổ biến nhất là "Over-granularity" (chia quá nhiều bảng) gây quá tải JOIN.',
          '• Client-Server Tuning: Ít người dùng đồng thời nên dễ chạy các tác vụ bảo trì, rebuild index vào ban đêm.',
          '• Data Warehouse Tuning: Dung lượng khổng lồ ("Frightening Database Size"), ít user nhưng chạy query nặng hàng giờ → tối ưu bằng Star Schema, Materialized Views + Query Rewrite, Bitmap Index, Clustering và Partitioning.',
        ],
      },
      {
        id: '8.2',
        heading: '8.2 10 Quy tắc KISS Viết SQL Siêu Nhanh & Composite Index Left-Prefix',
        paragraphs: [
          '• Tránh `SELECT *`: Chỉ lấy đúng cột cần; đặc biệt khi chỉ cần cột có sẵn trong PK Index thì DB không cần chạm vào bảng dữ liệu gốc (Index-Only Scan / Covering Index).',
          '• Tránh tìm kiếm phủ định (`!=`, `NOT`, `<>`) và `LIKE "%..."` có ký tự đại diện đứng đầu vì buộc Optimizer quét toàn bảng.',
          '• SARGable (Không bọc hàm quanh cột Index): Phải chuyển hàm sang vế hằng số (`WHERE PRINT_DATE = TO_DATE(...)` thay vì `WHERE TO_CHAR(PRINT_DATE) = ...`).',
          '• Không trộn `WHERE` và `HAVING`: Lọc dòng đơn ở `WHERE` (ngay lúc đọc đĩa I/O), chỉ lọc kết quả sau `GROUP BY` ở `HAVING`.',
          '• Thứ tự Trái → Phải của Composite Index `(PUBLISHER_ID, PUBLICATION_ID, ISBN)`: Lọc theo cột dẫn đầu dùng được Index cực nhanh; bỏ qua cột đầu chỉ lọc `ISBN = ...` sẽ trượt về Full Table Scan!',
          '• Giảm số bảng `JOIN`: Tác giả từng cứu 1 truy vấn nối > 15 bảng chạy mất **30 giây** rút xuống **< 0.5 giây** chỉ bằng cách gộp bớt bảng dư thừa!',
          '• Dùng `Sequence` / Auto-counter thay vì lưu bảng đếm riêng gây Hot Block lock.',
        ],
        sqlSnippet:
          "-- ❌ CHẬM (mất Index vì bọc hàm lên cột): WHERE TO_CHAR(PRINT_DATE, 'DD-MON-YY') = '01-JAN-05'\n-- ✅ NHANH (SARGable, giữ nguyên BTree Index cột PRINT_DATE):\nSELECT ISBN FROM EDITION WHERE PRINT_DATE = TO_DATE('01-JAN-2005', 'DD-MON-YYYY');",
      },
      {
        id: '8.3',
        heading: '8.3 Chiến lược Đánh Index Thực tế & Toán học Ghi Đĩa (1 Insert + 4 Index = 5 Writes)',
        paragraphs: [
          'Rất nhiều lập trình viên mắc bệnh "sợ Index" hoặc ngược lại là "nghiện Index" đánh lên mọi cột. Hãy nhớ cái giá phải trả: nếu 1 bảng có 4 Alternate Index, mỗi lệnh `INSERT` hoặc `UPDATE` buộc đĩa cứng phải ghi **5 lần** (1 lần vào bảng + 4 lần cập nhật từng cây Index)! Index hiệu quả nhất là index **đơn cột kiểu `INTEGER`** (nhỏ gọn, chứa được nhiều node trong RAM cache).',
        ],
      },
      {
        id: '8.4',
        heading: '8.4 4 Trường hợp TUYỆT ĐỐI KHÔNG Nên Tạo Index',
        paragraphs: [
          'Đừng tạo Index mù quáng trong 4 tình huống sau:',
        ],
        bullets: [
          '1. Bảng cực nhỏ nằm gọn trong 1 OS block (2–32 KB): Đọc thẳng bảng chỉ tốn 1 I/O, đi qua Index rồi mới sang bảng lại tốn thành 2 I/O!',
          '2. Truy vấn đọc lấy tỷ lệ lớn bảng (> 15–20% tổng số dòng): Quét tuần tự Full Table Scan nhanh hơn nhảy ngẫu nhiên qua Index.',
          '3. Bảng Data Warehouse đã chèn vật lý theo đúng thứ tự tìm kiếm.',
          '4. Composite Index quá phình to hoặc cột chứa quá nhiều giá trị NULL không chọn lọc.',
        ],
      },
      {
        id: '8.5',
        heading: '8.5 Security Views (`BooksStartingWithA`) & Application Caching',
        paragraphs: [
          'KHÔNG dùng Views để che giấu một câu truy vấn join 10 bảng rồi lại JOIN view này với view khác! Chỉ dùng View để bảo mật cấp dòng hoặc ẩn cột nhạy cảm (như `CREATE VIEW BooksWithoutRankings AS SELECT isbn, title FROM EDITION`).',
          'Application Caching (cache dữ liệu tĩnh, giỏ hàng, wish list trên RAM tầng App hoặc trình duyệt) giúp giảm tải OLTP cực tốt; nhưng TUYỆT ĐỐI không cache bảng Fact của Data Warehouse vào RAM vì sẽ làm tràn bộ nhớ server ngay lập tức.',
        ],
      },
    ],
    authorWarning:
      'Người dùng web chỉ kiên nhẫn tối đa ~7 giây! Nếu một màn hình cần JOIN > 10–15 bảng trên OLTP, lỗi nằm ở thiết kế Schema quá phân mảnh chứ không phải ở phần cứng.',
    recommendedLabId: 7,
    exercises: [
      {
        question: 'Ex 1 (Book p. 213): Hai đặc trưng quyết định yêu cầu tuning của OLTP là gì?',
        answer: 'Đáp án Appendix A (Book p. 426): (1) Very High Concurrency (rất nhiều người cùng chia sẻ truy cập đồng thời); (2) Real-time Reaction Time (phản hồi tức thì cho giao dịch trực tuyến).',
      },
      {
        question: 'Ex 2 (Book p. 213): Đặc trưng quan trọng nhất chi phối Data Warehouse tuning là gì?',
        answer: 'Đáp án Appendix A (Book p. 426): Very Large Database (Frightening Database Size) — đòi hỏi kiểm soát mức độ chi tiết, thời điểm tóm tắt/lưu trữ, giáo dục người dùng viết join đúng và tận dụng Materialized Views.',
      },
      {
        question: 'Ex 3 (Book p. 213): Yếu tố nào ảnh hưởng mạnh mẽ nhất tới tốc độ một câu SQL query?',
        answer: 'Đáp án Appendix A (Book p. 426): Số lượng bảng có mặt trong phép JOIN (number of tables in a join query).',
      },
      {
        question: 'Ex 4 (Book p. 213): Trên bảng 1 triệu dòng, so sánh tốc độ `WHERE AUTHOR_ID != 50` và `WHERE AUTHOR_ID = 50`.',
        answer: 'Đáp án Appendix A (Book p. 426): `AUTHOR_ID = 50` nhanh vượt trội vì tra cứu đúng 1 dòng qua Primary Key Index; còn `AUTHOR_ID != 50` là phép tìm kiếm phủ định (negative search) buộc hệ thống bỏ qua Index và quét toàn bộ 1 triệu dòng!',
      },
    ],
    crossLink: { label: 'Xem Độ trễ & Skeleton Screen trên UI (101 UX #81–#82)', targetHash: '#/ux101/group/journeys-state/82' },
  },
];
