import React, { useEffect, useState } from 'react';
import { Trash2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const UxLab2ControlsTorture: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  // Challenge 1: Slider vs Numeric Input (#18)
  const [sliderVal, setSliderVal] = useState(50);
  const [numVal, setNumVal] = useState('');
  const [sliderStart, setSliderStart] = useState<number | null>(null);
  const [sliderMs, setSliderMs] = useState<number | null>(null);
  const [numStart, setNumStart] = useState<number | null>(null);
  const [numMs, setNumMs] = useState<number | null>(null);

  // Challenge 2: Dead-click vs Full Button (#17)
  const [deadClicks, setDeadClicks] = useState(0);
  const [fullButtonClicked, setFullButtonClicked] = useState(false);

  // Challenge 3: Ohnosecond Undo Toast (#19)
  const [emails, setEmails] = useState([
    { id: 1, subject: 'Hợp đồng thiết kế Q4 — Đã ký' },
    { id: 2, subject: 'Tài liệu bàn giao Figma Finio' },
  ]);
  const [deletedItem, setDeletedItem] = useState<{ id: number; subject: string } | null>(null);
  const [undidOnce, setUndidOnce] = useState(false);

  // Challenge 4: Dropdown (3 items) vs Segmented Toggle (#16) & Ellipsis (#12)
  const [viewMode, setViewMode] = useState<'dropdown' | 'segmented'>('dropdown');
  const [selectedPlan, setSelectedPlan] = useState('Pro');
  const [switchedSegmented, setSwitchedSegmented] = useState(false);

  const hitExact86 = sliderVal === 86 || Number(numVal) === 86;
  const allDone = hitExact86 && fullButtonClicked && undidOnce && switchedSegmented;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const handleSliderChange = (v: number) => {
    const now = Date.now();
    if (!sliderStart) setSliderStart(now);
    setSliderVal(v);
    if (v === 86 && sliderStart) setSliderMs(now - sliderStart);
  };

  const handleNumChange = (raw: string) => {
    const now = Date.now();
    if (!numStart) setNumStart(now);
    setNumVal(raw);
    if (Number(raw) === 86 && numStart) setNumMs(now - numStart);
  };

  const reset = () => {
    setSliderVal(50);
    setNumVal('');
    setSliderStart(null);
    setSliderMs(null);
    setNumStart(null);
    setNumMs(null);
    setDeadClicks(0);
    setFullButtonClicked(false);
    setEmails([
      { id: 1, subject: 'Hợp đồng thiết kế Q4 — Đã ký' },
      { id: 2, subject: 'Tài liệu bàn giao Figma Finio' },
    ]);
    setDeletedItem(null);
    setUndidOnce(false);
    setViewMode('dropdown');
    setSwitchedSegmented(false);
  };

  return (
    <LabShell
      title="UX Lab 2: Controls & Micro-UI Torture Test"
      subtitle="Thực nghiệm Nguyên tắc #12–#22: Tự tay trải nghiệm nỗi ức chế của Slider chọn số chính xác, nút Dead-Click, Undo Toast ('ohnosecond') và Dropdown vs. Segmented Toggle."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab2-controls.md"
      getExportMarkdown={() =>
        `# UX Lab 2 Controls Benchmark\n- Slider to 86: ${sliderMs ? `${sliderMs}ms` : 'Chưa xong'}\n- Numeric input to 86: ${numMs ? `${numMs}ms` : 'Chưa xong'}\n- Dead clicks experienced: ${deadClicks}\n- Undo Toast tested: ${undidOnce}\n`
      }
      hints={[
        'Thử kéo Slider chạm đúng số 86 rồi gõ "86" vào ô Numeric Input — bạn sẽ thấy sự chênh lệch tốc độ rõ rệt (#18–#19).',
        'Thử click vào vùng màu của nút Bad UX bên trái để cảm nhận lỗi chỉ thẻ <a> chữ mới bấm được (#15), rồi bấm nút Full Button bên phải.',
        'Bấm Xóa 1 email quan trọng rồi bấm "Hoàn tác (Undo)" trong thanh Toast để cứu khoảnh khắc "ohnosecond" (#21).',
      ]}
      missions={[
        { id: 'c1', label: 'Chọn chính xác số 86 (Slider hoặc Ô nhập số #18–#19)', done: hitExact86 },
        { id: 'c2', label: 'So sánh Dead-Click vs. Full Button (#15)', done: fullButtonClicked },
        { id: 'c3', label: 'Xóa mục & bấm Hoàn tác bằng Undo Toast (#21)', done: undidOnce },
        { id: 'c4', label: 'Chuyển Dropdown 3 mục sang Segmented Control (#20)', done: switchedSegmented },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Slider vs Numeric Input (#18) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            1. Thử thách chọn đúng số <span className="font-mono text-indigo-600">86</span> (#18)
          </h3>

          <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-rose-700 dark:text-rose-300">❌ Bad UX: Thanh kéo nhỏ (0–200)</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">
                Giá trị: {sliderVal} {sliderVal === 86 && '✅'}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={200}
              value={sliderVal}
              onChange={(e) => handleSliderChange(Number(e.target.value))}
              className="w-40 accent-rose-600"
            />
            {sliderMs && (
              <div className="text-[11px] font-mono text-rose-700 dark:text-rose-300">
                Thời gian kéo tới 86: {(sliderMs / 1000).toFixed(2)}s
              </div>
            )}
          </div>

          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">✅ Good UX: Ô nhập số trực tiếp</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                {Number(numVal) === 86 ? 'Chính xác 86!' : 'Gõ 86'}
              </span>
            </div>
            <input
              type="number"
              value={numVal}
              onChange={(e) => handleNumChange(e.target.value)}
              placeholder="Nhập 86..."
              className="w-36 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-sm font-mono"
            />
            {numMs && (
              <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
                Thời gian gõ 86: {(numMs / 1000).toFixed(2)}s — nhanh và chính xác tuyệt đối!
              </div>
            )}
          </div>
        </div>

        {/* 2. Dead-Click vs Full Clickable Button (#15) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            2. Toàn bộ nút phải bấm được (#15) & Dấu ba chấm (#12)
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 p-4 space-y-3">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300">❌ Bad UX: Chỉ chữ bấm được</div>
              <div
                onClick={() => setDeadClicks((c) => c + 1)}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-800 text-white cursor-default select-none"
              >
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('Bạn phải nhắm đúng vào chữ mới bấm được!');
                  }}
                  className="text-xs font-bold cursor-pointer underline"
                >
                  Lưu
                </span>
              </div>
              <div className="text-[11px] text-rose-600 font-mono">
                Số lần Dead-Click trượt vùng nền: {deadClicks}
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 p-4 space-y-3">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">✅ Good UX: Full Hit-Area + Dấu "…"</div>
              <button
                type="button"
                onClick={() => setFullButtonClicked(true)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700 active:scale-[0.99] transition-all"
              >
                {fullButtonClicked ? <CheckCircle2 className="h-4 w-4" /> : null}
                <span>Xuất báo cáo…</span>
              </button>
              <div className="text-[11px] text-slate-500">
                Dấu ba chấm "…" (#12) báo trước nút sẽ mở thêm hộp thoại chọn định dạng thay vì thực thi ngay.
              </div>
            </div>
          </div>
        </div>

        {/* 3. Ohnosecond Undo Toast (#21) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            3. Cứu khoảnh khắc "Ohnosecond" bằng Undo (#21)
          </h3>
          <p className="text-xs text-slate-500">
            Thay vì hiện popup hỏi "Bạn có chắc muốn xóa không?" gây mỏi tay, hãy cho xóa tức thì kèm thanh Undo (như Gmail).
          </p>

          <div className="space-y-2">
            {emails.map((em) => (
              <div
                key={em.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-slate-800 dark:text-slate-100">{em.subject}</span>
                <button
                  type="button"
                  onClick={() => {
                    setEmails((list) => list.filter((x) => x.id !== em.id));
                    setDeletedItem(em);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-semibold"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Xóa
                </button>
              </div>
            ))}
          </div>

          {deletedItem && (
            <div className="flex items-center justify-between rounded-xl bg-slate-900 text-white px-4 py-2.5 text-xs shadow-md">
              <span>Đã chuyển "{deletedItem.subject}" vào thùng rác.</span>
              <button
                type="button"
                onClick={() => {
                  setEmails((list) => [deletedItem, ...list]);
                  setDeletedItem(null);
                  setUndidOnce(true);
                }}
                className="inline-flex items-center gap-1 font-bold text-amber-300 hover:underline shrink-0 ml-2"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Hoàn tác (Undo)
              </button>
            </div>
          )}
        </div>

        {/* 4. Dropdown vs Segmented Control (#20) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              4. Giảm thao tác ẩn: Dropdown vs. Segmented (#20)
            </h3>
            <button
              type="button"
              onClick={() => {
                setViewMode((m) => (m === 'dropdown' ? 'segmented' : 'dropdown'));
                setSwitchedSegmented(true);
              }}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-700"
            >
              {viewMode === 'dropdown' ? 'Đổi sang Segmented (1 click)' : 'Xem lại Dropdown (2 click)'}
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Chọn gói cước (chỉ có 3 lựa chọn):
            </div>
            {viewMode === 'dropdown' ? (
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="Starter">Starter (Miễn phí)</option>
                <option value="Pro">Pro ($12/tháng)</option>
                <option value="Team">Team ($45/tháng)</option>
              </select>
            ) : (
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-900 p-1">
                {(['Starter', 'Pro', 'Team'] as const).map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => setSelectedPlan(plan)}
                    className={`rounded-lg py-2 text-xs font-bold transition-all ${
                      selectedPlan === plan
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-800'
                    }`}
                  >
                    {plan}
                  </button>
                ))}
              </div>
            )}
            <p className="text-[11px] text-slate-500">
              Khi chỉ có 2–4 lựa chọn, phơi bày hết bằng Radio / Segmented Control giúp người dùng thấy tất cả phương án ngay lập tức và chỉ tốn 1 click thay vì 2 click + di chuột.
            </p>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
