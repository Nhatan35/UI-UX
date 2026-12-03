import type { Chapter } from '../../types/curriculum';

export const chapter2: Chapter = {
  id: 2,
  code: 'CH.02',
  title: 'From Philosophy to Practice: HCD & Design Thinking',
  vietnameseTitle: 'Từ Triết Lý Đến Thực Hành: HCD & Design Thinking',
  tagline: '4 nguyên tắc HCD, 4 quy tắc Design Thinking (Stanford), bảng ánh xạ cộng hưởng Table 2.1, quy trình 5 giai đoạn kèm kỹ thuật 5 Whys và 4 thách thức triển khai.',
  color: 'violet',
  labTitle: 'Lab 2: Interactive Design Thinking Studio',
  labSummary: 'Tự tay hoàn thiện Empathy Map, Problem Statement (POV), User Journey Map và ma trận ưu tiên Impact vs. Effort rồi xuất báo cáo Markdown.',
  lessons: [
    {
      id: '2.1',
      chapterId: 2,
      title: 'Human-Centered Design (HCD) — 4 Nguyên tắc nền tảng',
      englishTitle: 'Human-Centered Design (2.1.1–2.1.4)',
      bookRef: 'Chapter 2.1 (pp. 23–25) — Human-Centered Design',
      readingMinutes: 6,
      objectives: [
        'Hiểu 3 trụ cột thực hành của HCD: Empathy, Co-creation và Rapid Prototyping.',
        'Nắm chắc 4 nguyên tắc HCD (IxDF, 2021) kèm ví dụ hệ sinh thái Fitness App trong sách.',
      ],
      summary:
        'Human-Centered Design (HCD) là triết lý dẫn đường và khung đạo đức đặt con người ở trung tâm mọi quyết định — dựa trên nghiên cứu thực địa (ethnographic research) và kiểm thử khả dụng để khám phá cả nhu cầu hiển ngôn lẫn ẩn giấu.',
      sections: [
        {
          id: '2-1-four',
          heading: '1. Bốn nguyên tắc nền tảng của HCD (Mục 2.1.1 – 2.1.4)',
          paragraphs: [
            'Theo Interaction Design Foundation (IxDF, 2021) được trình bày trong Figure 2.1 của sách, HCD đứng trên 4 trụ cột bất biến:',
          ],
          bullets: [
            '2.1.1 People Centered (Lấy con người làm trung tâm): Tiên đề nền tảng — thành công của thiết kế đo bằng tác động tích cực lên con người chứ không phải tính năng kỹ thuật. Thiếu nó, UX bị thu hẹp thành trang trí giao diện (interface decoration). Hiện thực hóa trong Design Thinking ở giai đoạn Empathize.',
            '2.1.2 Solve the Right Problem (Giải quyết đúng vấn đề): Đào sâu vượt qua triệu chứng bề mặt để tìm nguyên nhân gốc rễ (root causes). Hiện thực hóa ở giai đoạn Define (affinity mapping, personas, POV, HMW).',
            '2.1.3 Everything is a System (Mọi thứ đều là một hệ thống): Không sản phẩm nào tồn tại cô lập — nó vận hành trong cả một hệ sinh thái gồm thiết bị khác, vật thể vật lý, chuẩn mực xã hội. Hiện thực hóa ở giai đoạn Ideate & Prototype.',
            '2.1.4 Small and Simple Intervention (Can thiệp nhỏ và đơn giản): Tiến bộ từng bước tăng dần, rủi ro thấp và kiểm chứng được — chiến lược quản trị rủi ro cốt lõi trong UX. Hiện thực hóa qua vòng lặp Prototype – Test.',
          ],
          callout: {
            type: 'example',
            title: 'Ví dụ gốc trong sách — Ứng dụng Thể dục (Fitness App, Mục 2.1.3)',
            content:
              'Thiết kế một Fitness App không chỉ là vẽ các màn hình điện thoại, mà phải nhìn cả hệ sinh thái thể chất của người dùng: thiết bị đeo (wearables), lịch trình làm việc, thẻ tập gym, động lực xã hội và thậm chí cả nhà bếp (their kitchen) nơi họ chuẩn bị bữa ăn!',
          },
        },
      ],
      keyTakeaways: [
        'HCD là triết lý dựa trên 3 trụ cột: Empathy (thấu cảm), Co-creation (đồng sáng tạo) và Rapid Prototyping (tạo mẫu nhanh).',
        'Luôn nhìn sản phẩm như một mắt xích trong hệ sinh thái đời sống rộng lớn của người dùng.',
      ],
    },
    {
      id: '2.2',
      chapterId: 2,
      title: 'Design Thinking — Định nghĩa IDEO & 4 Quy tắc cốt lõi (Stanford)',
      englishTitle: 'Design Thinking & The Four Rules (2.2.1–2.2.4)',
      bookRef: 'Chapter 2.2 (pp. 26–27) — Design Thinking',
      readingMinutes: 5,
      objectives: [
        'Hiểu định nghĩa Design Thinking của Tim Brown (IDEO) về cân bằng Desirability – Feasibility – Viability.',
        'Nắm vững 4 quy tắc cốt lõi của Meisel & Leifer (Stanford): Human-Centric, Ambiguity, Redesign và Tangibility.',
      ],
      summary:
        'Design Thinking là phương pháp giải quyết những bài toán nan giải về con người ("wicked problems") một cách có cấu trúc, linh hoạt và hữu hình hóa sớm.',
      sections: [
        {
          id: '2-2-ideo',
          heading: '1. Trích dẫn Tim Brown (IDEO) & 4 Quy tắc Stanford (Mục 2.2.1 – 2.2.4)',
          paragraphs: [
            'Tim Brown (IDEO) định nghĩa Design Thinking là "a human-centered approach to innovation" — sử dụng bộ công cụ của nhà thiết kế để kết nối nhu cầu con người (Desirability), khả năng công nghệ (Feasibility) và yêu cầu thành công kinh doanh (Viability).',
            'Theo Christoph Meisel và Harry Leifer (Hasso-Plattner-Institute of Design, Đại học Stanford), Design Thinking tuân theo 4 quy tắc cốt lõi:',
          ],
          bullets: [
            '2.2.1 Human-Centric (The Human Rule): Mọi hoạt động thiết kế về bản chất đều mang tính xã hội và lấy con người làm điểm xuất phát.',
            '2.2.2 Ambiguity (Embrace Ambiguity): Các bài toán xoay quanh con người là "wicked problems" (không có 1 đáp án duy nhất). Chấp nhận sự mơ hồ ngăn kết luận vội vàng; dùng timeboxing và tư duy phân kỳ/hội tụ để tránh tê liệt phân tích.',
            '2.2.3 Redesign (The Re-design Rule): Rất ít sản phẩm được tạo hoàn toàn từ số 0 — phần lớn thiết kế là tái thiết kế có chiều sâu (tinh gọn workflow, tăng accessibility, làm mới ngôn ngữ thị giác) chứ không phải chỉnh sửa bề mặt hời hợt.',
            '2.2.4 Tangibility (The Tangibility Rule): Biến ý tưởng trừu tượng thành tạo tác hữu hình (sketches, wireframes, prototypes) để nhìn, chia sẻ, đồng bộ nhóm và kiểm thử sớm.',
          ],
        },
      ],
      keyTakeaways: [
        'Wicked problems không có lời giải cố định — cần ôm lấy sự mơ hồ có kiểm soát (timeboxing).',
        'Tính hữu hình (Tangibility) giúp cả đội và người dùng hiểu chính xác cùng một thứ thay vì tranh luận trên lời nói mơ hồ.',
      ],
    },
    {
      id: '2.3',
      chapterId: 2,
      title: 'Sự cộng hưởng: Ánh xạ từ Triết lý HCD sang Quy trình Design Thinking',
      englishTitle: 'The Synergy: From Philosophy to Process (2.3 — Table 2.1)',
      bookRef: 'Chapter 2.3 (pp. 27–29) — The Synergy: From Philosophy to Process',
      readingMinutes: 5,
      diagram: 'ch2-synergy',
      objectives: [
        'Giải thích sự bổ trợ giữa HCD ("The Why & What") và Design Thinking ("The How & When").',
        'Nắm bảng ánh xạ trực tiếp 1–1 giữa 4 nguyên tắc HCD và 4 quy tắc Design Thinking (Table 2.1).',
      ],
      summary:
        'HCD trả lời câu hỏi "Chúng ta tin vào điều gì?" (The Why & What), còn Design Thinking trả lời "Chúng ta tiến hành từng bước ra sao?" (The How & When).',
      sections: [
        {
          id: '2-3-table',
          heading: '1. Bảng ánh xạ trực tiếp HCD ↔ Design Thinking (Table 2.1)',
          paragraphs: [
            'Sách minh họa sự cộng hưởng chặt chẽ giữa hai trụ cột này trong Table 2.1 và Figure 2.2:',
          ],
          table: {
            title: 'Table 2.1 (Sách trang 28) — Ánh xạ 4 Nguyên tắc HCD và 4 Quy tắc Design Thinking',
            leftHeader: 'Nguyên tắc HCD (Triết lý — Why/What)',
            rightHeader: 'Quy tắc Design Thinking (Thực hành — How/When)',
            rows: [
              { aspect: 'Trụ cột 1', left: 'People-Centered (Lấy con người làm trung tâm)', right: 'The Human Rule — thực thi trong Empathize (phỏng vấn, quan sát thực địa)' },
              { aspect: 'Trụ cột 2', left: 'Solve the Right Problem (Giải quyết đúng vấn đề)', right: 'Embrace Ambiguity — chẩn đoán nguyên nhân gốc rễ không vội kết luận (Define)' },
              { aspect: 'Trụ cột 3', left: 'Everything is a System (Mọi thứ là hệ thống)', right: 'The Re-design Rule — cải tiến trong bối cảnh hệ sinh thái hiện hữu' },
              { aspect: 'Trụ cột 4', left: 'Small & Simple Interventions (Can thiệp nhỏ, đơn giản)', right: 'The Tangibility Rule — hiện thực hóa qua vòng lặp Prototype – Test' },
            ],
          },
        },
      ],
      keyTakeaways: [
        'HCD là la bàn đạo đức ("What should we believe in?"); Design Thinking là bản đồ hành động ("How should we proceed?").',
        'Bốn nguyên tắc HCD ánh xạ tương ứng 1–1 với 4 quy tắc Design Thinking của Stanford.',
      ],
    },
    {
      id: '2.4',
      chapterId: 2,
      title: '5 Giai đoạn Design Thinking, Kỹ thuật "The 5 Whys" & Bộ công cụ số',
      englishTitle: 'Stages of Design Thinking (2.4.1–2.4.5)',
      bookRef: 'Chapter 2.4 (pp. 29–35) — Stages of Design Thinking',
      readingMinutes: 8,
      objectives: [
        'Hiểu bản chất phi tuyến tính của chu trình 5 giai đoạn Stanford d.school.',
        'Áp dụng kỹ thuật "The 5 Whys" qua ví dụ Máy pha cà phê thông minh trong sách.',
        'Nắm các công nghệ hỗ trợ hiện đại ở từng giai đoạn (Dovetail, Hotjar, Miro, AI Sentiment, Figma, AR/VR, FullStory).',
      ],
      summary:
        'Năm giai đoạn Empathize → Define → Ideate → Prototype → Test không chạy một chiều cứng nhắc mà là chu trình học hỏi lặp lại không ngừng.',
      sections: [
        {
          id: '2-4-stages',
          heading: '1. Chi tiết 5 Giai đoạn & Công nghệ hỗ trợ (Mục 2.4.1 – 2.4.5)',
          paragraphs: ['Dưới đây là mục tiêu, kỹ thuật và công cụ thực tế được sách tổng hợp cho từng giai đoạn:'],
          bullets: [
            '2.4.1 Empathize (Thấu cảm): 4 phương pháp cốt lõi (Direct Observation, Skilled Interviews, Surveys, Focus Groups) + kỹ thuật "The 5 Whys". Công nghệ: UserTesting, Lookback, Dovetail, Miro, Hotjar (heatmaps & session recordings giúp thấy khoảng cách giữa lời nói và hành động).',
            '2.4.2 Define (Xác định vấn đề): Tổng hợp thành Empathy Maps, User Personas, Customer Journey Maps, Affinity Diagrams và câu hỏi "How Might We" (HMW). Công nghệ: Miro, Mural, AI sentiment analysis APIs, Tableau.',
            '2.4.3 Ideate (Lên ý tưởng): Quy tắc vàng là hoãn phán xét (defer judgment). Kỹ thuật: Mind mapping, Worst Possible Idea, SCAMPER, Brainwriting; sau đó lọc qua bỏ phiếu theo feasibility/desirability/impact. Công nghệ: Miro, ChatGPT, IdeaFlip.',
            '2.4.4 Prototype (Tạo mẫu thử): Tạo tác hữu hình chi phí thấp, độ trung thực thấp (paper sketches, cardboard models, clickable mockups, storyboards, role-playing). Công nghệ: Figma, Sketch, Adobe XD, in 3D, cắt laser, AR/VR.',
            '2.4.5 Test (Kiểm thử): Không phải "bài thi cuối kỳ" hay bước ký duyệt mà là cơ hội học hỏi có cấu trúc (Think-aloud, quan sát không gợi ý). Công nghệ: UserTesting, Lookback, Hotjar, FullStory, Typeform, Dovetail.',
          ],
        },
        {
          id: '2-4-5whys',
          heading: '2. Ví dụ gốc trong sách: Kỹ thuật "The 5 Whys" — Máy pha cà phê thông minh',
          paragraphs: [
            'Quan sát thực tế: "Người dùng không pha được cà phê thành công ngay lần thử đầu tiên." Áp dụng 5 Whys để truy tìm nguyên nhân gốc rễ:',
          ],
          bullets: [
            'Why 1: Vì họ không đổ nước vào máy.',
            'Why 2: Vì họ không tìm thấy ngăn chứa nước ở đâu.',
            'Why 3: Vì ngăn chứa nước bị giấu sau một tấm ốp trông đặc kín và không có ký hiệu chỉ dẫn (no visible markings).',
            'Why 4: Vì nhà thiết kế công nghiệp muốn máy có vẻ ngoài "tối giản, sạch sẽ" (clean, minimalist look).',
            'Why 5 (Nguyên nhân gốc rễ): Nhóm thiết kế đã ưu tiên thẩm mỹ bề mặt hơn tính khả dụng (prioritized aesthetics over usability) và không kiểm thử thiết kế vật lý với người dùng thật!',
          ],
        },
      ],
      keyTakeaways: [
        'Kỹ thuật 5 Whys giúp lột bỏ triệu chứng bề mặt để tìm ra lỗi hệ thống thực sự.',
        'Giai đoạn Test không phải để "chứng minh mình đúng" mà để thu thập insights và quay lại cải tiến.',
      ],
      crossLinks: [
        { label: 'Thực hành ngay tại Lab 2', targetHash: '#/chapter/2/lab', reason: 'Tự điền Empathy Map, POV, Journey Map và Ma trận Impact vs. Effort.' },
      ],
    },
    {
      id: '2.5',
      chapterId: 2,
      title: '4 Thách thức triển khai thực tế & Chiến lược hóa giải',
      englishTitle: 'Challenges in Implementation and How to Overcome Them (2.5–2.6)',
      bookRef: 'Chapter 2.5–2.6 (pp. 35–36) — Challenges in Implementation & Conclusion',
      readingMinutes: 5,
      objectives: [
        'Nhận diện chính xác 4 cái bẫy tâm lý & quy trình ở từng giai đoạn Design Thinking trong sách.',
        'Áp dụng đúng biện pháp hóa giải: Disconfirming Evidence, Time-boxing + HMW, Worst Possible Idea và Low-fi Prototyping.',
      ],
      summary:
        'Mỗi giai đoạn Design Thinking đều có một cái bẫy đặc trưng: Confirmation Bias (Empathize), Analysis Paralysis (Define), Solutioneering (Ideate) và Prototype Attachment (Prototype).',
      sections: [
        {
          id: '2-5-four-traps',
          heading: '1. Bốn thách thức triển khai & Cách khắc phục chuẩn sách (Mục 2.5)',
          paragraphs: ['Bảng tổng hợp 4 rủi ro lớn nhất và giải pháp cụ thể tác giả khuyến nghị:'],
          table: {
            title: '4 Cái bẫy trong Design Thinking & Biện pháp khắc phục (Mục 2.5)',
            leftHeader: 'Thách thức (Giai đoạn)',
            rightHeader: 'Giải pháp khắc phục trong sách',
            rows: [
              { aspect: '1. Confirmation Bias\n(Empathize)', left: 'Vô thức chỉ tìm thông tin xác nhận định kiến sẵn có của nhóm.', right: 'Tuyển nhóm người dùng đa dạng và chủ động tìm bằng chứng bác bỏ (disconfirming evidence) qua các câu hỏi mở "Why".' },
              { aspect: '2. Analysis Paralysis\n(Define)', left: 'Sa lầy trong nghiên cứu và tranh luận bất tận không ra quyết định.', right: 'Áp dụng giới hạn thời gian (Time-boxing) và chuyển sang đặt câu hỏi "How Might We" (HMW) hành động được.' },
              { aspect: '3. Solutioneering\n(Ideate)', left: 'Nhảy vọt ngay vào giải pháp quen thuộc trước khi khám phá hết vấn đề.', right: 'Tuân thủ quy tắc "no bad ideas" và dùng kỹ thuật "Worst Possible Idea" (cố tình nghĩ ý tưởng tệ nhất) để phá vỡ lối mòn.' },
              { aspect: '4. Prototype Attachment\n(Prototype)', left: 'Đầu tư quá sớm vào mẫu High-fidelity khiến nhóm bảo thủ, ngại nghe góp ý.', right: 'Bắt buộc khởi đầu bằng Low-fidelity prototypes và luôn nhắc mục tiêu là học hỏi nhanh chứ không phải tạo bản hoàn thiện.' },
            ],
          },
          callout: {
            type: 'tip',
            title: 'Cấu trúc 3 từ của câu hỏi "How Might We" (HMW) trong sách',
            content:
              '"How" (giả định chắc chắn có giải pháp) + "Might" (cho phép khám phá mà không áp lực phải đúng ngay) + "We" (thúc đẩy tinh thần cộng tác nhóm). Ví dụ trong sách: "How might we help users feel confident they will not miss critical messages?"',
          },
        },
      ],
      keyTakeaways: [
        'Muốn tránh Prototype Attachment, hãy làm mẫu thật thô và rẻ ở vòng đầu để sẵn sàng vứt bỏ khi Test chỉ ra sai sót.',
        'Worst Possible Idea là công cụ tuyệt vời để phá băng tâm lý và chống Solutioneering.',
      ],
    },
  ],
  quiz: [
    {
      id: 'q2-1',
      question: 'Theo Table 2.1 của sách, nguyên tắc HCD "Small and Simple Interventions" ánh xạ trực tiếp với quy tắc Design Thinking nào?',
      options: [
        { id: 'A', text: 'The Human Rule', explanation: 'Sai — The Human Rule ánh xạ với nguyên tắc People-Centered.' },
        { id: 'B', text: 'Embrace Ambiguity', explanation: 'Sai — Embrace Ambiguity ánh xạ với Solve the Right Problem.' },
        { id: 'C', text: 'The Tangibility Rule (thực thi qua vòng lặp Prototype – Test)', explanation: 'Chính xác! Tạo mẫu hữu hình nhỏ, chi phí thấp giúp kiểm chứng nhanh và quản trị rủi ro.' },
        { id: 'D', text: 'The Re-design Rule', explanation: 'Sai — The Re-design Rule ánh xạ với Everything is a System.' },
      ],
      correctId: 'C',
      conceptTag: 'Synergy (Table 2.1)',
    },
    {
      id: 'q2-2',
      question: 'Trong ví dụ "The 5 Whys" về Máy pha cà phê thông minh (Mục 2.4.1), nguyên nhân gốc rễ (Why 5) khiến người dùng không pha được cà phê là gì?',
      options: [
        { id: 'A', text: 'Người dùng lười đọc sách hướng dẫn.', explanation: 'Sai — Đây là tư duy đổ lỗi cho người dùng.' },
        { id: 'B', text: 'Nhóm thiết kế ưu tiên vẻ ngoài tối giản hơn tính khả dụng và không kiểm thử thiết kế vật lý với người dùng thật.', explanation: 'Chính xác! Ngăn nước bị giấu sau tấm ốp không có ký hiệu vì chạy theo thẩm mỹ tối giản cực đoan.' },
        { id: 'C', text: 'Máy bị hỏng mạch điện.', explanation: 'Sai — Máy hoạt động bình thường nhưng thiết kế thiếu dấu hiệu chỉ dẫn.' },
        { id: 'D', text: 'Giá máy quá đắt.', explanation: 'Sai — Không liên quan đến thao tác pha cà phê.' },
      ],
      correctId: 'B',
      conceptTag: '5 Whys (2.4.1)',
    },
    {
      id: 'q2-3',
      question: 'Khi nhóm bị "Prototype Attachment" (quá gắn bó với mẫu thử và phòng thủ trước góp ý — Mục 2.5), biện pháp khắc phục chuẩn là gì?',
      options: [
        { id: 'A', text: 'Đầu tư thêm thời gian vẽ bóng đổ đẹp hơn nữa.', explanation: 'Sai — Càng làm high-fidelity sớm càng dễ bảo thủ.' },
        { id: 'B', text: 'Bắt buộc khởi đầu bằng Low-fidelity prototypes và nhấn mạnh mục tiêu là học hỏi/kiểm chứng giả định.', explanation: 'Chính xác! Mẫu thô, rẻ giúp nhóm cởi mở đón nhận phản hồi và sửa đổi nhanh.' },
        { id: 'C', text: 'Bỏ qua bước Test để khỏi nghe chê.', explanation: 'Sai — Làm mất hoàn toàn giá trị của HCD.' },
        { id: 'D', text: 'Chỉ nhờ bạn thân khen ngợi mẫu thử.', explanation: 'Sai — Rơi vào bẫy Confirmation Bias.' },
      ],
      correctId: 'B',
      conceptTag: 'Challenges (2.5)',
    },
    {
      id: 'q2-4',
      question: 'Kỹ thuật "Worst Possible Idea" trong Mục 2.5 dùng để khắc phục thách thức nào ở giai đoạn Ideate?',
      options: [
        { id: 'A', text: 'Solutioneering (nhảy vọt ngay vào giải pháp quen thuộc trước khi khám phá rộng)', explanation: 'Chính xác! Cố tình nghĩ ý tưởng tệ nhất giúp giảm áp lực tâm lý và khơi mở tư duy sáng tạo ngược.' },
        { id: 'B', text: 'Confirmation Bias', explanation: 'Sai — Confirmation Bias xử lý bằng tuyển người dùng đa dạng và tìm disconfirming evidence.' },
        { id: 'C', text: 'Analysis Paralysis', explanation: 'Sai — Analysis Paralysis xử lý bằng time-boxing và câu hỏi HMW.' },
        { id: 'D', text: 'Update Fatigue', explanation: 'Sai — Update fatigue thuộc bước Post-Launch Chương 1.' },
      ],
      correctId: 'A',
      conceptTag: 'Solutioneering (2.5)',
    },
    {
      id: 'q2-5',
      question: 'Trong cấu trúc câu hỏi "How Might We" (HMW), chữ "Might" mang ý nghĩa tâm lý gì?',
      options: [
        { id: 'A', text: 'Ép buộc nhóm chỉ được chọn 1 đáp án duy nhất.', explanation: 'Sai — Ngược lại hoàn toàn.' },
        { id: 'B', text: 'Cho phép tự do khám phá nhiều khả năng mà không áp lực phải đúng ngay lập tức.', explanation: 'Chính xác! "How" giả định có giải pháp, "Might" mở không gian thử nghiệm, "We" thúc đẩy cộng tác.' },
        { id: 'C', text: 'Khẳng định vấn đề này không thể giải quyết.', explanation: 'Sai — HMW luôn mang tinh thần lạc quan tìm giải pháp.' },
        { id: 'D', text: 'Chỉ định riêng một cá nhân chịu trách nhiệm.', explanation: 'Sai — Chữ "We" nhấn mạnh sức mạnh tập thể.' },
      ],
      correctId: 'B',
      conceptTag: 'HMW (2.5)',
    },
    {
      id: 'q2-6',
      question: 'Ví dụ "Fitness App" ở Mục 2.1.3 minh họa cho nguyên tắc HCD nào?',
      options: [
        { id: 'A', text: 'Everything is a System (Mọi thứ đều là một hệ thống — gồm wearables, lịch trình, phòng gym, động lực xã hội và cả nhà bếp)', explanation: 'Chính xác! Thiết kế UX phải nhìn rộng ra toàn bộ hệ sinh thái đời sống quanh sản phẩm.' },
        { id: 'B', text: 'Ambiguity', explanation: 'Sai — Ambiguity thuộc 4 quy tắc Design Thinking.' },
        { id: 'C', text: 'Typography Scale', explanation: 'Sai — Thuộc Visual Design Chương 6.' },
        { id: 'D', text: 'Search Zones', explanation: 'Sai — Thuộc Information Architecture Chương 4.' },
      ],
      correctId: 'A',
      conceptTag: 'HCD System (2.1.3)',
    },
  ],
  caseStudy: {
    title: 'Case Study 2: Hóa giải 4 cái bẫy Design Thinking trong dự án App Đặt lịch Khám bệnh',
    scenario:
      'Một đội sản phẩm muốn làm mới app đặt lịch khám nhưng gặp cùng lúc 4 trục trặc: PM chỉ phỏng vấn 3 đồng nghiệp thân quen (Confirmation Bias), nhóm tranh luận 3 tuần chưa chốt xong vấn đề (Analysis Paralysis), Dev đòi gắn ngay chatbot AI từ ngày đầu (Solutioneering), và Designer dành 2 tuần vẽ UI bóng bẩy rồi tức giận khi bệnh nhân chê khó dùng (Prototype Attachment).',
    challenge:
      'Vận dụng chính xác các giải pháp ở Chương 2.4 và 2.5 để đưa dự án về đúng quỹ đạo HCD + Design Thinking.',
    guidingQuestions: [
      'Bạn sẽ áp dụng "The 5 Whys" và nghiên cứu thực địa như thế nào để phá Confirmation Bias?',
      'Dùng Time-boxing, HMW và Low-fi Prototyping ra sao để giải quyết 3 cái bẫy còn lại?',
    ],
    expertSolution: [
      'Phá Confirmation Bias: Phỏng vấn & quan sát trực tiếp 6 bệnh nhân đa độ tuổi tại sảnh phòng khám (Contextual Inquiry) kèm câu hỏi mở "Why" tìm disconfirming evidence.',
      'Phá Analysis Paralysis: Giới hạn Time-box 1 buổi tổng hợp thành câu HMW: "How might we help non-medical patients book the right department in under 60 seconds?".',
      'Phá Solutioneering & Prototype Attachment: Chạy phiên Worst Possible Idea để mở rộng góc nhìn, rồi chỉ vẽ Paper/Low-fi Wireframe trong 1 ngày để test ngay với 5 bệnh nhân trước khi đầu tư Visual UI.',
    ],
    metricsToTrack: [
      'Thời gian từ lúc lên ý tưởng đến lúc hoàn thành vòng Test đầu tiên (mục tiêu ≤ 5 ngày).',
      'Tỷ lệ bệnh nhân tự đặt đúng chuyên khoa trên nguyên mẫu mà không cần hướng dẫn (≥ 85%).',
    ],
  },
};
