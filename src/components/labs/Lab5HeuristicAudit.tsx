import React, { useEffect, useState } from 'react';
import { Bug, CheckCircle2, Sparkles } from 'lucide-react';
import { LabShell } from './LabShell';

interface FlawItem {
  id: string;
  area: string;
  brokenUi: string;
  fixedUi: string;
  heuristicNumber: number;
  heuristicName: string;
  explanation: string;
}

const HEURISTICS = [
  { num: 1, name: '#1 Visibility of System Status' },
  { num: 2, name: '#2 Match System & Real World' },
  { num: 3, name: '#3 User Control & Freedom' },
  { num: 4, name: '#4 Consistency & Standards' },
  { num: 5, name: '#5 Error Prevention' },
  { num: 6, name: '#6 Recognition Over Recall' },
  { num: 7, name: '#7 Flexibility & Efficiency' },
  { num: 8, name: '#8 Aesthetic & Minimalist' },
  { num: 9, name: '#9 Recover from Errors' },
  { num: 10, name: '#10 Help & Documentation' },
];

const FLAWS: FlawItem[] = [
  { id: 'h1', area: 'Nút Tải lên tài liệu', brokenUi: 'Bấm "Upload" nhưng màn hình đứng im không hiện % hay spinner', fixedUi: 'Hiển thị thanh tiến độ "Đang tải lên: 68%..." rõ ràng', heuristicNumber: 1, heuristicName: '#1 Visibility of System Status', explanation: 'Người dùng luôn cần biết hệ thống đang xử lý lệnh của họ.' },
  { id: 'h2', area: 'Hộp thoại báo lỗi mạng', brokenUi: 'Thông báo: "ERR_SOCK_TIMEOUT_0x8842"', fixedUi: 'Thông báo: "Kết nối mạng bị gián đoạn — Kiểm tra Wi-Fi và thử lại"', heuristicNumber: 2, heuristicName: '#2 Match System & Real World', explanation: 'Dùng ngôn ngữ đời thường thay cho mã lỗi lập trình.' },
  { id: 'h3', area: 'Thao tác Xóa ghi chú', brokenUi: 'Bấm xóa là mất luôn, không có nút Hoàn tác (Undo)', fixedUi: 'Hiện Toast "Đã xóa — [Hoàn tác]" trong 8 giây', heuristicNumber: 3, heuristicName: '#3 User Control & Freedom', explanation: 'Lối thoát khẩn cấp (Undo) giúp người dùng tự tin thao tác.' },
  { id: 'h4', area: 'Nút Lưu ở 2 trang khác nhau', brokenUi: 'Trang A nút Lưu màu xanh bên phải, Trang B màu đỏ bên trái', fixedUi: 'Đồng bộ nút Lưu màu Indigo nằm bên phải trên toàn hệ thống', heuristicNumber: 4, heuristicName: '#4 Consistency & Standards', explanation: 'Nhất quán vị trí & màu sắc giúp giảm thời gian học lại.' },
  { id: 'h5', area: 'Nút Xóa toàn bộ dự án', brokenUi: 'Nút Xóa đặt ngay cạnh nút Lưu, bấm nhầm là xóa sạch ngay', fixedUi: 'Tách xa nút Lưu và yêu cầu gõ tên dự án để xác nhận xóa', heuristicNumber: 5, heuristicName: '#5 Error Prevention', explanation: 'Ngăn ngừa thao tác phá hủy trước khi hậu quả xảy ra.' },
  { id: 'h6', area: 'Ô nhập mã sản phẩm', brokenUi: 'Bắt nhân viên tự nhớ thuộc lòng mã 8 ký tự không có gợi ý', fixedUi: 'Hiện danh sách gợi ý & lịch sử sản phẩm vừa xem gần đây', heuristicNumber: 6, heuristicName: '#6 Recognition Over Recall', explanation: 'Cho người dùng nhận diện chọn thay vì ép ghi nhớ.' },
  { id: 'h7', area: 'Thanh tìm kiếm hệ thống', brokenUi: 'Không có phím tắt, mỗi lần tìm phải rê chuột qua 3 menu', fixedUi: 'Bổ sung phím tắt Ctrl+K mở tìm kiếm tức thì cho người dùng giỏi', heuristicNumber: 7, heuristicName: '#7 Flexibility & Efficiency', explanation: 'Phím tắt tăng tốc độ cho chuyên gia mà không làm rối người mới.' },
  { id: 'h8', area: 'Thẻ tóm tắt đơn hàng', brokenUi: 'Nhồi 18 trường metadata kỹ thuật (UUID, IP, Hash...) che mất tổng tiền', fixedUi: 'Chỉ giữ 4 thông tin chính (Mã đơn, Món, Trạng thái, Tổng tiền)', heuristicNumber: 8, heuristicName: '#8 Aesthetic & Minimalist', explanation: 'Loại bỏ nhiễu để thông tin cốt lõi tỏa sáng.' },
  { id: 'h9', area: 'Lỗi nhập mật khẩu', brokenUi: 'Báo cụt lủn: "Mật khẩu không hợp lệ!" (không nói thiếu gì)', fixedUi: 'Chỉ rõ: "Cần thêm ít nhất 1 chữ số và 1 ký tự viết hoa"', heuristicNumber: 9, heuristicName: '#9 Recover from Errors', explanation: 'Báo lỗi tốt phải chỉ rõ nguyên nhân và cách sửa cụ thể.' },
  { id: 'h10', area: 'Cấu hình thuế VAT nâng cao', brokenUi: 'Thuật ngữ thuế phức tạp không có chú thích hay link hướng dẫn', fixedUi: 'Gắn icon Tooltip (?) giải thích ngắn + link hướng dẫn từng bước', heuristicNumber: 10, heuristicName: '#10 Help & Documentation', explanation: 'Trợ giúp ngữ cảnh đúng lúc, ngắn gọn, dễ tìm.' },
];

interface Lab5Props {
  isCompleted: boolean;
  savedDraft?: unknown;
  onSaveDraft: (fixedIds: string[]) => void;
  onClearDraft: () => void;
  onComplete: () => void;
}

export const Lab5HeuristicAudit: React.FC<Lab5Props> = ({
  isCompleted,
  savedDraft,
  onSaveDraft,
  onClearDraft,
  onComplete,
}) => {
  const [fixedIds, setFixedIds] = useState<string[]>(() =>
    Array.isArray(savedDraft) ? (savedDraft as string[]) : [],
  );
  const [selectedFlawId, setSelectedFlawId] = useState<string>(FLAWS[0].id);
  const [feedback, setFeedback] = useState<string>('');

  const selectedFlaw = FLAWS.find((f) => f.id === selectedFlawId) ?? FLAWS[0];

  const handleGuess = (num: number) => {
    if (fixedIds.includes(selectedFlaw.id)) return;
    if (num === selectedFlaw.heuristicNumber) {
      const next = [...fixedIds, selectedFlaw.id];
      setFixedIds(next);
      onSaveDraft(next);
      setFeedback(`✓ Chính xác! ${selectedFlaw.heuristicName} — ${selectedFlaw.explanation}`);
      const nextUnfixed = FLAWS.find((f) => !next.includes(f.id));
      if (nextUnfixed) setTimeout(() => setSelectedFlawId(nextUnfixed.id), 400);
    } else {
      setFeedback(`✗ Chưa đúng Heuristic #${num}. Hãy đọc kỹ triệu chứng của "${selectedFlaw.area}" và thử lại!`);
    }
  };

  useEffect(() => {
    if (fixedIds.length >= 8 && !isCompleted) {
      onComplete();
    }
  }, [fixedIds.length, isCompleted, onComplete]);

  const handleReset = () => {
    setFixedIds([]);
    setSelectedFlawId(FLAWS[0].id);
    setFeedback('');
    onClearDraft();
  };

  return (
    <LabShell
      title="Lab 5: Nielsen's 10 Heuristics Audit Challenge"
      subtitle="Đóng vai UX Auditor: chọn từng lỗi trên giao diện bên trái, sau đó chọn đúng nguyên tắc Nielsen Heuristic bị vi phạm bên phải để sửa lỗi trực tiếp!"
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 'f5', label: `Bắt và sửa đúng tối thiểu 8/10 lỗi Heuristic (${fixedIds.length}/10)`, done: fixedIds.length >= 8 },
        { id: 'f10', label: `Chinh phục hoàn hảo cả 10/10 nguyên tắc (${fixedIds.length}/10)`, done: fixedIds.length === 10 },
      ]}
      hints={[
        'Đứng im không báo tiến độ → #1; Mã lỗi lập trình → #2; Không có Undo → #3; Khác màu/vị trí giữa các trang → #4; Không xác nhận trước khi xóa → #5.',
        'Bắt nhớ mã → #6; Thiếu phím tắt → #7; Nhồi nhét thông tin thừa → #8; Báo lỗi không chỉ cách sửa → #9; Thiếu tooltip hướng dẫn → #10.',
      ]}
      exportFilename="lab5-heuristic-audit-report.md"
      getExportMarkdown={() =>
        `# Báo Cáo Heuristic Evaluation — Lab 5\n\n- Số lỗi đã phát hiện & sửa: ${fixedIds.length}/10\n\n` +
        FLAWS.map(
          (f) =>
            `### ${f.area} (${fixedIds.includes(f.id) ? 'Đã sửa' : 'Chưa sửa'})\n- **Vi phạm:** ${f.heuristicName}\n- **Lỗi ban đầu:** ${f.brokenUi}\n- **Phương án khắc phục:** ${f.fixedUi}\n`,
        ).join('\n')
      }
    >
      <div className="grid gap-6 lg:grid-cols-5 items-start">
        {/* Left: 10 interactive UI audit spots */}
        <div className="lg:col-span-3 space-y-2.5">
          {FLAWS.map((flaw) => {
            const fixed = fixedIds.includes(flaw.id);
            const active = selectedFlaw.id === flaw.id;
            return (
              <button
                key={flaw.id}
                type="button"
                onClick={() => {
                  setSelectedFlawId(flaw.id);
                  setFeedback('');
                }}
                className={`w-full rounded-2xl border p-4 text-left transition-all ${
                  fixed
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30'
                    : active
                    ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40 ring-1 ring-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                    {fixed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Bug className="h-4 w-4 text-rose-500" />
                    )}
                    {flaw.area}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      fixed
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {fixed ? `Đã sửa (${flaw.heuristicName})` : 'Đang lỗi UX'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {fixed ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-medium">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" /> {flaw.fixedUi}
                    </span>
                  ) : (
                    flaw.brokenUi
                  )}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Inspector & Heuristic picker */}
        <div className="lg:col-span-2 sticky top-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Đang kiểm định lỗi
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
              {selectedFlaw.area}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {selectedFlaw.brokenUi}
            </p>
          </div>

          {feedback && (
            <div
              className={`rounded-xl p-3 text-xs font-semibold ${
                feedback.startsWith('✓')
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
              }`}
            >
              {feedback}
            </div>
          )}

          <div className="space-y-1.5">
            <div className="text-xs font-bold text-slate-500">
              Chọn nguyên tắc Jakob Nielsen bị vi phạm để sửa lỗi:
            </div>
            {HEURISTICS.map((h) => (
              <button
                key={h.num}
                type="button"
                disabled={fixedIds.includes(selectedFlaw.id)}
                onClick={() => handleGuess(h.num)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 disabled:opacity-40 transition-colors"
              >
                {h.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
