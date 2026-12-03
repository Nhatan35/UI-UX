import React, { useState } from 'react';
import { Trophy, CheckCircle2, Download } from 'lucide-react';
import { downloadTextFile } from '../../utils/exportMarkdown';

interface CapstoneStage {
  stage: number;
  chapterRef: string;
  title: string;
  scenario: string;
  options: { id: string; text: string; isBest: boolean; feedback: string }[];
}

const CAPSTONE_STAGES: CapstoneStage[] = [
  {
    stage: 1,
    chapterRef: 'Ch.1 & Ch.2 — HCD & Design Thinking',
    title: 'Chặng 1: Xác định đúng Problem Statement cho App đặt lịch phòng tập',
    scenario:
      'Ứng dụng đặt lịch tập gym có tỷ lệ bỏ dở 58% ở lần đặt đầu tiên. Phỏng vấn 6 hội viên mới cho thấy họ bối rối vì tên lớp toàn tiếng Anh lạ (HIIT, WOD, Mobility) và sợ đặt nhầm lớp quá nặng.',
    options: [
      { id: 'a', text: 'Thêm banner quảng cáo giảm giá 20% to hơn ở đầu trang chủ.', isBest: false, feedback: 'Chưa giải quyết nỗi lo chọn nhầm lớp của người mới.' },
      { id: 'b', text: 'POV: "Hội viên mới cần hiểu nhanh độ khó và mục tiêu của từng lớp tập bởi vì họ sợ đặt nhầm lớp quá sức dẫn đến chấn thương hoặc ngại ngùng."', isBest: true, feedback: 'Chuẩn xác! Xác định đúng User + Need + Insight làm kim chỉ nam cho các chặng sau.' },
      { id: 'c', text: 'Ép hội viên mới phải đọc tài liệu PDF 10 trang về các bộ môn trước khi đặt lịch.', isBest: false, feedback: 'Tạo thêm Extraneous Cognitive Load rất lớn.' },
    ],
  },
  {
    stage: 2,
    chapterRef: 'Ch.4 — Information Architecture',
    title: 'Chặng 2: Tái cấu trúc phân loại lớp tập (IA & Labeling)',
    scenario:
      'Hiện tại 24 lớp học được xếp chung thành 1 danh sách dài theo thứ tự A–Z khiến người mới không biết bắt đầu từ đâu.',
    options: [
      { id: 'a', text: 'Nhóm theo 4 mục tiêu rõ ràng (Đốt mỡ • Tăng cơ • Dẻo dai/Yoga • Phục hồi) + gắn thẻ cấp độ "Cơ bản / Trung bình / Nâng cao".', isBest: true, feedback: 'Xuất sắc! Áp dụng Labeling theo ngôn ngữ người dùng + giảm tải lựa chọn Hick’s Law.' },
      { id: 'b', text: 'Nhóm theo mã nội bộ của huấn luyện viên (HLV_01, HLV_02...).', isBest: false, feedback: 'Vi phạm nguyên tắc IA: tổ chức theo cấu trúc nội bộ thay vì Mental Model người dùng.' },
      { id: 'c', text: 'Giữ nguyên 24 mục A–Z và thu nhỏ cỡ chữ để hiển thị hết trên 1 màn hình.', isBest: false, feedback: 'Vừa vi phạm Hick’s Law vừa giảm mạnh khả năng đọc.' },
    ],
  },
  {
    stage: 3,
    chapterRef: 'Ch.3 & Ch.5 — Psychology, Interaction & Heuristics',
    title: 'Chặng 3: Khắc phục lỗi tương tác ở màn hình xác nhận đặt lịch',
    scenario:
      'Khi bấm "Đặt lịch", nút không có phản hồi tải trong 2 giây khiến người dùng bấm 3 lần bị đặt trùng, và không có cách hủy nhanh nếu chọn nhầm khung giờ.',
    options: [
      { id: 'a', text: 'Hiện thông báo kỹ thuật "ERR_DUPLICATE_BOOKING_409".', isBest: false, feedback: 'Vi phạm Heuristic #2 và #9.' },
      { id: 'b', text: 'Chuyển nút sang trạng thái Loading + Disable ngay khi bấm (Heuristic #1 & #5), sau đó hiện xác nhận rõ kèm nút "Đổi giờ / Hủy miễn phí" (Heuristic #3).', isBest: true, feedback: 'Tuyệt vời! Kết hợp mượt mà System Status, Error Prevention và User Control & Freedom.' },
      { id: 'c', text: 'Chặn người dùng hủy lịch để tăng tỷ lệ giữ chỗ.', isBest: false, feedback: 'Đây là Dark Pattern (Roach Motel) làm mất lòng tin khách hàng.' },
    ],
  },
  {
    stage: 4,
    chapterRef: 'Ch.6 — Visual Design & Hierarchy',
    title: 'Chặng 4: Tối ưu Visual Hierarchy trên thẻ lớp học (Class Card)',
    scenario:
      'Thẻ lớp học hiện có 7 dòng chữ cùng cỡ 14px, 3 nút đều tô màu đỏ rực và không có khoảng trắng giữa các dòng.',
    options: [
      { id: 'a', text: 'Tạo 3 tầng phân cấp rõ: Tên lớp + Giờ tập (Tầng 1 đậm) → Cấp độ & HLV (Tầng 2) → Số chỗ còn lại (Tầng 3); padding 24px (8pt grid) và chỉ 1 nút Primary CTA "Đặt chỗ" dùng màu nhấn 10%.', isBest: true, feedback: 'Chuẩn mực Visual Hierarchy, 8pt Grid và quy tắc 60-30-10!' },
      { id: 'b', text: 'Tô nền 7 màu cầu vồng khác nhau cho từng dòng để dễ phân biệt.', isBest: false, feedback: 'Phá vỡ quy tắc 60-30-10 và tạo nhiễu thị giác nặng.' },
      { id: 'c', text: 'Đổi toàn bộ chữ thành IN HOA đậm.', isBest: false, feedback: 'Chữ in hoa toàn bộ làm giảm tốc độ đọc và mất hoàn toàn phân cấp.' },
    ],
  },
  {
    stage: 5,
    chapterRef: 'Ch.7 — Accessibility, Usability & UX Ethics',
    title: 'Chặng 5: Kiểm định WCAG 2.2 & Đạo đức UX trước ngày phát hành',
    scenario:
      'Kiểm tra lần cuối trước khi phát hành app: chữ trạng thái "Còn 2 chỗ" đang dùng màu cam nhạt trên nền trắng (tỷ lệ tương phản 2.4:1), và có ô tích sẵn "Tự động gia hạn gói tập 12 tháng".',
    options: [
      { id: 'a', text: 'Giữ nguyên để tăng doanh thu gia hạn tự động.', isBest: false, feedback: 'Vi phạm nghiêm trọng UX Ethics (Pre-checked Dark Pattern) và WCAG.' },
      { id: 'b', text: 'Tăng tương phản chữ lên ≥ 4.5:1 (AA) kèm icon cảnh báo, bỏ tích sẵn gia hạn tự động (chuyển sang tự nguyện minh bạch) và test toàn bộ luồng với 5 hội viên mới đo điểm SUS ≥ 80.', isBest: true, feedback: 'Hoàn hảo! Đạt trọn vẹn bộ ba Accessibility – Usability – Ethical Inclusion.' },
      { id: 'c', text: 'Chỉ tăng cỡ chữ lên 1px là đủ.', isBest: false, feedback: 'Không giải quyết tỷ lệ tương phản thấp và lỗi đạo đức thiết kế.' },
    ],
  },
];

interface CapstoneProps {
  completedStages: number[];
  onCompleteStage: (stage: number) => void;
}

export const CapstoneChallenge: React.FC<CapstoneProps> = ({
  completedStages,
  onCompleteStage,
}) => {
  const [selected, setSelected] = useState<Record<number, string>>({});

  const pick = (stage: CapstoneStage, optId: string) => {
    setSelected((prev) => ({ ...prev, [stage.stage]: optId }));
    const opt = stage.options.find((o) => o.id === optId);
    if (opt?.isBest) {
      onCompleteStage(stage.stage);
    }
  };

  const exportReport = () => {
    const lines = [
      `# Báo Cáo Dự Án Thực Chiến Capstone (End-to-End UI/UX Redesign)`,
      `- **Tiến độ hoàn thành:** ${completedStages.length}/5 chặng\n`,
      ...CAPSTONE_STAGES.map(
        (s) =>
          `## Chặng ${s.stage}: ${s.title} (${completedStages.includes(s.stage) ? 'Đạt ✓' : 'Chưa đạt'})\n- **Liên kết giáo trình:** ${s.chapterRef}\n- **Giải pháp chuẩn:** ${s.options.find((o) => o.isBest)?.text}\n`,
      ),
    ];
    downloadTextFile('capstone-uiux-redesign-report.md', lines.join('\n'));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-12">
      <div className="rounded-3xl bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
            <Trophy className="h-3.5 w-3.5" /> DỰ ÁN TỔNG HỢP CUỐI KHÓA (CH.1 → CH.7)
          </div>
          <h1 className="text-2xl font-extrabold">Capstone Challenge: Tái Thiết Kế App Đặt Lịch Tập Gym</h1>
          <p className="text-sm text-amber-50">
            Áp dụng liên hoàn toàn bộ 7 chương từ HCD, IA, Tâm lý học, Heuristics, Visual Hierarchy đến WCAG & UX Ethics.
          </p>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-2">
          <div className="rounded-2xl bg-white/15 backdrop-blur-xs px-4 py-2 font-mono text-lg font-extrabold">
            {completedStages.length} / 5 Chặng
          </div>
          <button
            type="button"
            onClick={exportReport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-orange-700 hover:bg-amber-50"
          >
            <Download className="h-3.5 w-3.5" /> Xuất Báo Cáo (.md)
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {CAPSTONE_STAGES.map((st) => {
          const pickedId = selected[st.stage];
          const done = completedStages.includes(st.stage);
          return (
            <section
              key={st.stage}
              className={`rounded-2xl border p-5 sm:p-6 space-y-4 bg-white dark:bg-slate-900 ${
                done ? 'border-emerald-300 dark:border-emerald-800' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  {st.chapterRef}
                </span>
                {done && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> Đã vượt qua chặng {st.stage}
                  </span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {st.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{st.scenario}</p>

              <div className="space-y-2.5">
                {st.options.map((opt) => {
                  const isPicked = pickedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => pick(st, opt.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-all ${
                        isPicked
                          ? opt.isBest
                            ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                            : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40'
                          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                      }`}
                    >
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        <strong className="font-mono uppercase mr-2 text-indigo-600 dark:text-indigo-400">
                          {opt.id}.
                        </strong>
                        {opt.text}
                      </div>
                      {isPicked && (
                        <p
                          className={`mt-2 text-xs font-semibold ${
                            opt.isBest ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {opt.isBest ? '✓ ' : '✗ '}
                          {opt.feedback}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
