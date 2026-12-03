import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type Tier = 'obvious' | 'easy' | 'possible';

const FEATURES: { id: string; label: string; correct: Tier; reason: string }[] = [
  { id: 'ft1', label: 'Nút chụp ảnh (iOS Camera)', correct: 'obvious', reason: 'Hành động cốt lõi 100% người dùng cần ngay khi mở app.' },
  { id: 'ft2', label: 'Tạo sự kiện mới + (Calendar)', correct: 'obvious', reason: 'Mục đích chính của ứng dụng lịch.' },
  { id: 'ft3', label: 'Nút chuyển Camera trước/sau (iOS Camera)', correct: 'obvious', reason: 'Hành động thiết yếu ai cũng tìm ngay cạnh nút chụp.' },
  { id: 'ft4', label: 'Chuyển chế độ Chân dung / Video (iOS Camera)', correct: 'easy', reason: 'Tính năng phổ biến dùng thường xuyên, chỉ cần 1 cú vuốt.' },
  { id: 'ft5', label: 'Bật/tắt Flash & Hẹn giờ 3s (iOS Camera)', correct: 'easy', reason: 'Hay dùng khi chụp nhóm/thiếu sáng — đặt gọn trên thanh công cụ.' },
  { id: 'ft6', label: 'Đặt lịch lặp lại hàng tuần (Calendar)', correct: 'easy', reason: 'Tùy chọn hay dùng nhưng không cần chiếm chỗ màn hình chính.' },
  { id: 'ft7', label: 'Chỉnh quay 4K 60fps / Apple ProRAW (iOS Camera)', correct: 'possible', reason: 'Dành cho người dùng nâng cao, cất gọn trong Settings.' },
  { id: 'ft8', label: 'Đồng bộ CalDAV & Múi giờ phụ (Calendar)', correct: 'possible', reason: 'Ít dùng (<5% người dùng), không nên gây nhiễu UI chính.' },
  { id: 'ft9', label: 'Bật đường lưới bố cục 1/3 & Bảo lưu cài đặt (Camera)', correct: 'possible', reason: 'Thiết lập một lần trong Settings cho người thích nhiếp ảnh.' },
];

const MODAL_CASES: { id: string; text: string; shouldUseModal: boolean; explain: string }[] = [
  { id: 'mc1', text: 'Xác nhận xóa vĩnh viễn toàn bộ Workspace & dữ liệu thanh toán', shouldUseModal: true, explain: 'Đúng! Hành động phá hủy không thể hoàn tác cần Modal chặn để bắt người dùng xác nhận chủ đích (#97).' },
  { id: 'mc2', text: 'Thông báo "Bạn đã lưu ghi chú thành công"', shouldUseModal: false, explain: 'Sai nếu dùng Modal! Chỉ cần Toast nhẹ góc màn hình, không cắt ngang dòng làm việc.' },
  { id: 'mc3', text: 'Quảng cáo "Đăng ký nhận bản tin giảm giá 10%" khi vừa vào trang', shouldUseModal: false, explain: 'Kẻ thù của UX (#97): chặn người dùng khi họ chưa kịp xem sản phẩm.' },
  { id: 'mc4', text: 'Cảnh báo "Bạn có thay đổi chưa lưu — Lưu hay Hủy trước khi đóng trình soạn thảo?"', shouldUseModal: true, explain: 'Đúng! Không thể tiếp tục đóng tab nếu chưa quyết định có giữ dữ liệu hay không (#97).' },
];

export const UxLab7ModalDefaultsTier: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  const [tiers, setTiers] = useState<Record<string, Tier>>({});
  const [modalPicks, setModalPicks] = useState<Record<string, boolean>>({});
  const [defaultChoice, setDefaultChoice] = useState<string>('none');

  const correctTiersCount = FEATURES.filter((f) => tiers[f.id] === f.correct).length;
  const correctModalsCount = MODAL_CASES.filter((m) => modalPicks[m.id] === m.shouldUseModal).length;
  const goodDefault = defaultChoice === 'vietnam';

  const allDone = correctTiersCount >= 7 && correctModalsCount === 4 && goodDefault;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setTiers({});
    setModalPicks({});
    setDefaultChoice('none');
  };

  return (
    <LabShell
      title="UX Lab 7: Modal, Smart Defaults & Obvious/Easy/Possible Sorter"
      subtitle="Thực nghiệm Nguyên tắc #95–#100: Phân tầng tính năng Obvious / Easy / Possible (#99), quy tắc chỉ dùng Modal cho hành động chặn (#97) và chọn mặc định 80/20 (#96)."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab7-expectations.md"
      getExportMarkdown={() =>
        `# UX Lab 7 Summary\n- Obvious/Easy/Possible accuracy: ${correctTiersCount}/${FEATURES.length}\n- Modal judgment accuracy: ${correctModalsCount}/${MODAL_CASES.length}\n- 80/20 Smart Default chosen: ${goodDefault}\n`
      }
      hints={[
        'Obvious = hành động cốt lõi ai cũng thấy ngay; Easy = dùng thường xuyên cách 1 chạm; Possible = cấu hình chuyên sâu cất trong Settings (#99).',
        'Chỉ dùng Modal khi thực sự cần CHẶN người dùng trước hành động nguy hiểm/bắt buộc (#97).',
        'Nếu 85% khách hàng ở Việt Nam, hãy chọn mặc định Quốc gia = Việt Nam (#96) thay vì bắt cuộn qua 195 nước từ chữ A.',
      ]}
      missions={[
        { id: 'e1', label: 'Phân loại đúng ≥7/9 tính năng vào Obvious / Easy / Possible (#99)', done: correctTiersCount >= 7 },
        { id: 'e2', label: 'Quyết định đúng 4/4 tình huống dùng Modal (#97)', done: correctModalsCount === 4 },
        { id: 'e3', label: 'Chọn cấu hình Smart Default 80/20 hợp lý (#96)', done: goodDefault },
      ]}
    >
      <div className="space-y-6">
        {/* 1. Obvious / Easy / Possible */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Phân tầng Tính năng: Obvious / Easy / Possible (#99) — Đúng {correctTiersCount}/{FEATURES.length}
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {FEATURES.map((f) => {
              const picked = tiers[f.id];
              const ok = picked === f.correct;
              return (
                <div key={f.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{f.label}</div>
                  <div className="flex gap-1.5">
                    {(['obvious', 'easy', 'possible'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTiers((prev) => ({ ...prev, [f.id]: t }))}
                        className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold uppercase transition-colors ${
                          picked === t
                            ? t === f.correct
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {picked && (
                    <div className={`text-[11px] flex items-start gap-1 ${ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {ok ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" /> : <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />}
                      <span>{f.reason}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Modal Judgment + 3. Smart Defaults */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              2. Có nên dùng Modal chặn màn hình? (#97) — {correctModalsCount}/4
            </h3>
            {MODAL_CASES.map((m) => {
              const picked = modalPicks[m.id];
              const answered = picked !== undefined;
              const ok = picked === m.shouldUseModal;
              return (
                <div key={m.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{m.text}</div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setModalPicks((p) => ({ ...p, [m.id]: true }))}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-bold ${
                        picked === true ? (ok ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white') : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      Dùng Modal
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalPicks((p) => ({ ...p, [m.id]: false }))}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-bold ${
                        picked === false ? (ok ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white') : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      Không dùng Modal
                    </button>
                  </div>
                  {answered && <p className="text-[11px] text-slate-500">{m.explain}</p>}
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3. Smart Defaults 80/20 (#96)
            </h3>
            <p className="text-xs text-slate-500">
              Trang thương mại điện tử của bạn có 88% đơn hàng giao trong Việt Nam. Bạn nên đặt mặc định ô "Quốc gia giao hàng" như thế nào?
            </p>
            <div className="space-y-2">
              {[
                ['afghanistan', 'Xếp bảng chữ cái A→Z: mặc định là Afghanistan'],
                ['none', 'Để trống "-- Chọn quốc gia --" bắt 100% khách tự mở list 195 nước'],
                ['vietnam', 'Đặt mặc định Việt Nam (vẫn cho đổi nếu khách ở nước ngoài)'],
              ].map(([id, text]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDefaultChoice(id)}
                  className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                    defaultChoice === id
                      ? id === 'vietnam'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                        : 'border-rose-400 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300'
                      : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
