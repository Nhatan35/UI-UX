import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, ShieldCheck, AlertTriangle } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab1Props {
  isCompleted: boolean;
  onComplete: () => void;
}

type QuadMode = 'bad-both' | 'good-ui-bad-ux' | 'bad-ui-good-ux' | 'good-both';

const CLASSIFY_ITEMS = [
  { id: 'c1', text: 'Chọn cặp font chữ, bảng màu 60-30-10 và bo góc 12px cho nút Thanh toán.', answer: 'UI' as const, why: 'Tập trung vào bề mặt thẩm mỹ và hệ thống thị giác trực tiếp (UI).' },
  { id: 'c2', text: 'Bỏ bước bắt tạo tài khoản ép buộc và cho phép thanh toán nhanh (Guest Checkout).', answer: 'UX' as const, why: 'Tối ưu luồng hành trình và giảm ma sát để người dùng đạt mục tiêu nhanh hơn (UX).' },
  { id: 'c3', text: 'Phỏng vấn 8 khách hàng để tìm hiểu lý do họ bỏ giỏ hàng ở bước chọn vận chuyển.', answer: 'UX' as const, why: 'Nghiên cứu hành vi và nỗi đau người dùng là nền tảng của UX.' },
  { id: 'c4', text: 'Thiết kế 5 trạng thái màu sắc Default/Hover/Active/Focus/Disabled cho ô nhập liệu.', answer: 'UI' as const, why: 'Đặc tả trực quan chi tiết của thành phần giao diện (UI).' },
  { id: 'c5', text: 'Sắp xếp lại 30 danh mục sản phẩm thành 6 nhóm dễ tìm bằng Card Sorting.', answer: 'UX' as const, why: 'Kiến trúc thông tin và khả năng tìm thấy thuộc phạm vi UX.' },
  { id: 'c6', text: 'Căn thẳng hàng biểu tượng (Optical Alignment) và khoảng cách đệm 16px trong thẻ sản phẩm.', answer: 'UI' as const, why: 'Bố cục pixel, nhịp điệu khoảng trắng và căn gióng là kỹ năng cốt lõi của UI.' },
];

export const Lab1UiUxDissector: React.FC<Lab1Props> = ({ isCompleted, onComplete }) => {
  const [mode, setMode] = useState<QuadMode>('bad-both');
  const [visitedModes, setVisitedModes] = useState<QuadMode[]>(['bad-both']);
  const [answers, setAnswers] = useState<Record<string, 'UI' | 'UX'>>({});

  const selectMode = (m: QuadMode) => {
    setMode(m);
    setVisitedModes((prev) => (prev.includes(m) ? prev : [...prev, m]));
  };

  const correctCount = CLASSIFY_ITEMS.filter((it) => answers[it.id] === it.answer).length;
  const allVisited = visitedModes.length === 4;
  const classifyDone = correctCount >= 5;

  useEffect(() => {
    if (allVisited && classifyDone && !isCompleted) {
      onComplete();
    }
  }, [allVisited, classifyDone, isCompleted, onComplete]);

  const handleReset = () => {
    setMode('bad-both');
    setVisitedModes(['bad-both']);
    setAnswers({});
  };

  const modeDescriptions: Record<QuadMode, { badge: string; analysis: string }> = {
    'bad-both': {
      badge: 'UI Kém + UX Kém',
      analysis: 'Chữ khó đọc, nút mơ hồ ("Submit_01"), giấu phí ship đến phút chót, bắt điền 10 trường không cần thiết → Người dùng bỏ đi ngay lập tức.',
    },
    'good-ui-bad-ux': {
      badge: 'UI Đẹp + UX Tệ (Bẫy phổ biến nhất!)',
      analysis: 'Màu sắc gradient cực đẹp, đổ bóng sang trọng — NHƯNG vẫn giấu phí vận chuyển, ép tạo mật khẩu 16 ký tự và nút "Hủy đơn" nổi bật ngang nút "Thanh toán". Vẻ đẹp không cứu được trải nghiệm tệ!',
    },
    'bad-ui-good-ux': {
      badge: 'UI Thô + UX Tốt',
      analysis: 'Trông như trang web năm 1999 (ít thẩm mỹ), nhưng cực kỳ rõ ràng: hiện đủ tổng tiền + phí ship ngay từ đầu, chỉ cần 2 ô nhập, có nút quay lại rõ ràng. Người dùng vẫn mua được hàng dễ dàng!',
    },
    'good-both': {
      badge: 'UI Xuất Sắc + UX Xuất Sắc',
      analysis: 'Hài hòa cả 2 thế giới: Phân cấp thị giác sắc nét, minh bạch tổng tiền, tự động gợi ý địa chỉ, nút CTA rõ hành động ("Thanh toán 320.000đ") kèm biểu tượng bảo mật.',
    },
  };

  return (
    <LabShell
      title="Lab 1: UI vs. UX Dissector & Redesign Studio"
      subtitle="Chuyển đổi 4 trạng thái UI/UX trên cùng một màn hình thanh toán để cảm nhận tận mắt sự khác biệt, sau đó hoàn thành thử thách phân loại 6 tình huống."
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 'm1', label: `Khám phá đủ 4 trạng thái UI/UX (${visitedModes.length}/4)`, done: allVisited },
        { id: 'm2', label: `Phân loại đúng tối thiểu 5/6 tình huống (${correctCount}/6)`, done: classifyDone },
      ]}
      hints={[
        'Hãy bấm lần lượt qua cả 4 nút trạng thái ở Phần 1 và chú ý sự khác biệt giữa "UI Đẹp + UX Tệ" với "UI Thô + UX Tốt".',
        'Ở Phần 2: UI gắn với bề mặt nhìn thấy (màu, font, khoảng cách, trạng thái nút); UX gắn với nghiên cứu, luồng hành trình và giảm ma sát.',
      ]}
      exportFilename="lab1-ui-vs-ux-summary.md"
      getExportMarkdown={() =>
        `# Kết Quả Lab 1: UI vs. UX Dissector\n\n- Đã phân tích đủ 4 trạng thái: ${allVisited ? 'Có' : 'Chưa'}\n- Điểm phân loại tình huống: ${correctCount}/${CLASSIFY_ITEMS.length}\n\n## Ghi nhớ cốt lõi\nUI đẹp chỉ tạo ấn tượng ban đầu; UX tốt quyết định người dùng có hoàn thành mục tiêu và quay lại hay không.\n`
      }
    >
      <div className="space-y-6">
        {/* Part 1: 4-state live checkout dissector */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Phần 1: Mổ xẻ 4 trạng thái UI/UX trên màn hình Thanh toán
            </h3>
            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
              {([
                ['bad-both', '1. UI Kém + UX Kém'],
                ['good-ui-bad-ux', '2. UI Đẹp + UX Tệ'],
                ['bad-ui-good-ux', '3. UI Thô + UX Tốt'],
                ['good-both', '4. Chuẩn UI + UX'],
              ] as [QuadMode, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectMode(key)}
                  className={`rounded-xl px-3 py-2.5 text-xs font-bold transition-all text-left border ${
                    mode === key
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {label} {visitedModes.includes(key) ? '✓' : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-5 items-start">
            {/* Live preview mock */}
            <div className="lg:col-span-3">
              {mode === 'bad-both' && (
                <div className="border-2 border-yellow-400 bg-lime-100 text-red-700 p-3 font-serif text-xs space-y-2">
                  <div className="font-bold underline uppercase">CHECKOUT_FORM_V2</div>
                  <input placeholder="Nhập họ tên..." className="w-full border border-black bg-white px-1 py-0.5 text-black" />
                  <input placeholder="Mã bưu chính 6 số (Bắt buộc)..." className="w-full border border-black bg-white px-1 py-0.5 text-black" />
                  <input placeholder="Tạo mật khẩu mới có ký tự đặc biệt..." className="w-full border border-black bg-white px-1 py-0.5 text-black" />
                  <div className="text-[10px]">*Phí vận chuyển & thuế sẽ tính sau khi trừ tiền thẻ.</div>
                  <div className="flex gap-1">
                    <button type="button" className="bg-red-600 text-yellow-200 px-2 py-0.5">SUBMIT_01</button>
                    <button type="button" className="bg-red-600 text-yellow-200 px-2 py-0.5">RESET_ALL</button>
                  </div>
                </div>
              )}

              {mode === 'good-ui-bad-ux' && (
                <div className="rounded-3xl bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 p-6 text-white shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-extrabold tracking-tight">Luxury Checkout</span>
                    <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs">290.000đ*</span>
                  </div>
                  <div className="grid gap-2.5">
                    <input placeholder="Email để tạo tài khoản thành viên (Bắt buộc)" className="w-full rounded-xl bg-white/15 border border-white/30 px-3.5 py-2.5 text-xs placeholder:text-white/70" />
                    <input placeholder="Nhập lại mật khẩu tối thiểu 16 ký tự" className="w-full rounded-xl bg-white/15 border border-white/30 px-3.5 py-2.5 text-xs placeholder:text-white/70" />
                    <input placeholder="Số CMND/CCCD để xác minh khuyến mãi" className="w-full rounded-xl bg-white/15 border border-white/30 px-3.5 py-2.5 text-xs placeholder:text-white/70" />
                  </div>
                  <div className="text-[11px] text-white/75 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" /> *Chưa bao gồm phí ship & phụ phí xử lý 30.000đ.
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" className="rounded-xl bg-white text-purple-700 py-2.5 text-xs font-bold">Xóa giỏ hàng</button>
                    <button type="button" className="rounded-xl bg-white text-purple-700 py-2.5 text-xs font-bold">Tiếp tục</button>
                  </div>
                </div>
              )}

              {mode === 'bad-ui-good-ux' && (
                <div className="border border-slate-400 bg-white text-black p-4 font-mono text-xs space-y-3">
                  <div className="font-bold text-sm">Thanh toán nhanh (Không cần tạo tài khoản)</div>
                  <div>Sản phẩm: Tai nghe USB-C — 290.000đ</div>
                  <div>Phí giao hàng (Dự kiến giao ngày mai): 30.000đ</div>
                  <div className="font-bold border-t border-black pt-1">Tổng thanh toán: 320.000đ</div>
                  <div>
                    <label className="block mb-1">Số điện thoại nhận hàng:</label>
                    <input defaultValue="0901 234 567" className="border border-black px-2 py-1 w-full" />
                  </div>
                  <div>
                    <label className="block mb-1">Địa chỉ giao:</label>
                    <input defaultValue="123 Lê Lợi, Q.1, TP.HCM" className="border border-black px-2 py-1 w-full" />
                  </div>
                  <div className="flex gap-3 pt-1">
                    <button type="button" className="border-2 border-black bg-slate-200 px-3 py-1 font-bold">Đặt hàng (320.000đ)</button>
                    <button type="button" className="underline">Quay lại giỏ hàng</button>
                  </div>
                </div>
              )}

              {mode === 'good-both' && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 p-5 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">Thanh toán nhanh (Guest Checkout)</div>
                      <div className="text-xs text-slate-500">Giao dự kiến: Ngày mai, 09:00–11:00</div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" /> Bảo mật SSL
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Số điện thoại</label>
                      <input defaultValue="0901 234 567" className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Địa chỉ giao hàng</label>
                      <input defaultValue="123 Lê Lợi, Q.1, TP.HCM" className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 text-xs space-y-1">
                    <div className="flex justify-between text-slate-500"><span>Tạm tính (1 sản phẩm)</span><span>290.000đ</span></div>
                    <div className="flex justify-between text-slate-500"><span>Phí vận chuyển</span><span>30.000đ</span></div>
                    <div className="flex justify-between font-bold text-sm text-slate-900 dark:text-white pt-1 border-t border-slate-100 dark:border-slate-800">
                      <span>Tổng thanh toán</span><span>320.000đ</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button type="button" className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                      ← Quay lại giỏ hàng
                    </button>
                    <button type="button" className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 shadow-sm">
                      Thanh toán 320.000đ
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Diagnostic panel */}
            <div className="lg:col-span-2 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/30 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Phân tích: {modeDescriptions[mode].badge}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {modeDescriptions[mode].analysis}
              </p>
            </div>
          </div>
        </section>

        {/* Part 2: Classification challenge */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Phần 2: Thử thách phân loại công việc thực tế (UI hay UX?)
            </h3>
            <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
              Đúng {correctCount}/{CLASSIFY_ITEMS.length}
            </span>
          </div>

          <div className="space-y-3">
            {CLASSIFY_ITEMS.map((item) => {
              const picked = answers[item.id];
              const isRight = picked === item.answer;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{item.text}</p>
                    {picked && (
                      <p className={`text-xs flex items-center gap-1 ${isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                        {isRight ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> : <XCircle className="h-3.5 w-3.5 shrink-0" />}
                        <span>{item.why}</span>
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {(['UI', 'UX'] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: choice }))}
                        className={`rounded-lg px-4 py-1.5 text-xs font-bold border transition-colors ${
                          picked === choice
                            ? choice === item.answer
                              ? 'border-emerald-500 bg-emerald-600 text-white'
                              : 'border-rose-500 bg-rose-600 text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                        }`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </LabShell>
  );
};
