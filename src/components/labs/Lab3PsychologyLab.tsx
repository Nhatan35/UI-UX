import React, { useEffect, useState } from 'react';
import { Timer, Target, Eye } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab3Props {
  isCompleted: boolean;
  onComplete: () => void;
}

export const Lab3PsychologyLab: React.FC<Lab3Props> = ({ isCompleted, onComplete }) => {
  const [subTab, setSubTab] = useState<'gestalt' | 'hick' | 'fitts'>('gestalt');

  // 1. Gestalt Playground state
  const [colGap, setColGap] = useState(8);
  const [rowGap, setRowGap] = useState(28);
  const [useSimilarity, setUseSimilarity] = useState(false);
  const [useCommonRegion, setUseCommonRegion] = useState(false);
  const [gestaltTouched, setGestaltTouched] = useState(false);

  // 2. Hick's Law Reaction Test state
  const [hickCount, setHickCount] = useState<2 | 8 | 24>(2);
  const [hickTarget, setHickTarget] = useState<number | null>(null);
  const [hickStart, setHickStart] = useState<number>(0);
  const [hickResults, setHickResults] = useState<Partial<Record<2 | 8 | 24, number>>>({});

  // 3. Fitts's Law Target Test state
  const [fittsMode, setFittsMode] = useState<'easy' | 'hard'>('easy');
  const [fittsStart, setFittsStart] = useState<number | null>(null);
  const [fittsResults, setFittsResults] = useState<Partial<Record<'easy' | 'hard', number>>>({});

  const startHick = (count: 2 | 8 | 24) => {
    setHickCount(count);
    const target = Math.floor(Math.random() * count) + 1;
    setHickTarget(target);
    setHickStart(performance.now());
  };

  const clickHickOption = (n: number) => {
    if (hickTarget === null) return;
    if (n === hickTarget) {
      const elapsed = Math.round(performance.now() - hickStart);
      setHickResults((prev) => ({ ...prev, [hickCount]: elapsed }));
      setHickTarget(null);
    }
  };

  const startFitts = (mode: 'easy' | 'hard') => {
    setFittsMode(mode);
    setFittsStart(performance.now());
  };

  const hitFittsTarget = () => {
    if (fittsStart === null) return;
    const elapsed = Math.round(performance.now() - fittsStart);
    setFittsResults((prev) => ({ ...prev, [fittsMode]: elapsed }));
    setFittsStart(null);
  };

  const hickDone = Object.keys(hickResults).length >= 2;
  const fittsDone = Boolean(fittsResults.easy && fittsResults.hard);

  useEffect(() => {
    if (gestaltTouched && hickDone && fittsDone && !isCompleted) {
      onComplete();
    }
  }, [gestaltTouched, hickDone, fittsDone, isCompleted, onComplete]);

  const handleReset = () => {
    setColGap(8);
    setRowGap(28);
    setUseSimilarity(false);
    setUseCommonRegion(false);
    setGestaltTouched(false);
    setHickTarget(null);
    setHickResults({});
    setFittsStart(null);
    setFittsResults({});
  };

  return (
    <LabShell
      title="Lab 3: Psychology Experiment Suite (Gestalt • Hick • Fitts)"
      subtitle="Tự tay thực nghiệm 3 quy luật tâm lý học nhận thức ngay trên chính mắt và tốc độ phản xạ của bạn."
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 'g', label: 'Tương tác kéo thanh trượt trong Gestalt Playground', done: gestaltTouched },
        { id: 'h', label: `Đo tốc độ phản xạ Hick's Law ở ít nhất 2 mức (${Object.keys(hickResults).length}/2)`, done: hickDone },
        { id: 'f', label: "Đo cả 2 chế độ (Dễ vs. Khó) trong Fitts's Law Test", done: fittsDone },
      ]}
      hints={[
        'Trong Gestalt Playground: thử kéo "Khoảng cách cột" lớn hơn "Khoảng cách hàng" — mắt bạn sẽ lập tức nhìn các chấm thành CỘT dọc thay vì HÀNG ngang!',
        "Trong Hick's Law: bấm Bắt đầu ở mức 2 nút, rồi 8 nút và 24 nút để thấy thời gian phản xạ (ms) tăng rõ rệt.",
        "Trong Fitts's Law: bấm nút Bắt đầu rồi click thật nhanh vào mục tiêu xuất hiện ở cả 2 chế độ.",
      ]}
      exportFilename="lab3-psychology-experiments.md"
      getExportMarkdown={() =>
        `# Kết Quả Thực Nghiệm Tâm Lý Học UX — Lab 3\n\n## Hick's Law Reaction Time\n- 2 lựa chọn: ${hickResults[2] ?? 'Chưa đo'} ms\n- 8 lựa chọn: ${hickResults[8] ?? 'Chưa đo'} ms\n- 24 lựa chọn: ${hickResults[24] ?? 'Chưa đo'} ms\n\n## Fitts's Law Target Time\n- Mục tiêu Lớn & Gần: ${fittsResults.easy ?? 'Chưa đo'} ms\n- Mục tiêu Nhỏ & Xa: ${fittsResults.hard ?? 'Chưa đo'} ms\n`
      }
    >
      <div className="space-y-5">
        {/* Sub-experiment selector */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab('gestalt')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition-colors ${
              subTab === 'gestalt'
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Eye className="h-4 w-4" /> 1. Gestalt Playground
          </button>
          <button
            type="button"
            onClick={() => setSubTab('hick')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition-colors ${
              subTab === 'hick'
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Timer className="h-4 w-4" /> 2. Hick's Law Reaction Test
          </button>
          <button
            type="button"
            onClick={() => setSubTab('fitts')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition-colors ${
              subTab === 'fitts'
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Target className="h-4 w-4" /> 3. Fitts's Law Target Test
          </button>
        </div>

        {/* 1. GESTALT */}
        {subTab === 'gestalt' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 grid gap-6 md:grid-cols-2 items-center">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Cảm nhận trực tiếp Proximity, Similarity & Common Region
              </h3>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Khoảng cách ngang (Column Gap)</span>
                  <span className="font-mono">{colGap}px</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={44}
                  value={colGap}
                  onChange={(e) => {
                    setColGap(Number(e.target.value));
                    setGestaltTouched(true);
                  }}
                  className="w-full accent-indigo-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Khoảng cách dọc (Row Gap)</span>
                  <span className="font-mono">{rowGap}px</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={44}
                  value={rowGap}
                  onChange={(e) => {
                    setRowGap(Number(e.target.value));
                    setGestaltTouched(true);
                  }}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useSimilarity}
                    onChange={(e) => {
                      setUseSimilarity(e.target.checked);
                      setGestaltTouched(true);
                    }}
                    className="rounded accent-indigo-600"
                  />
                  Bật Similarity (màu sắc theo cột)
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useCommonRegion}
                    onChange={(e) => {
                      setUseCommonRegion(e.target.checked);
                      setGestaltTouched(true);
                    }}
                    className="rounded accent-indigo-600"
                  />
                  Bật Common Region (khung nhóm)
                </label>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-600 dark:text-slate-300">
                <strong>Não bạn đang nhận diện:</strong>{' '}
                {useCommonRegion
                  ? 'Các thẻ theo KHUNG VÙNG CHUNG (Common Region át cả khoảng cách!).'
                  : colGap + 4 < rowGap
                  ? '3 HÀNG NGANG riêng biệt (do khoảng cách ngang nhỏ hơn dọc — Proximity).'
                  : rowGap + 4 < colGap
                  ? '4 CỘT DỌC riêng biệt (do khoảng cách dọc nhỏ hơn ngang — Proximity).'
                  : '1 KHỐI LƯỚI đồng nhất (khoảng cách ngang và dọc gần bằng nhau).'}
              </div>
            </div>

            <div className="flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 min-h-[240px] p-6">
              <div
                className="grid grid-cols-4"
                style={{ columnGap: `${colGap}px`, rowGap: `${rowGap}px` }}
              >
                {Array.from({ length: 12 }).map((_, idx) => {
                  const col = idx % 4;
                  const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'];
                  const dotColor = useSimilarity ? colors[col] : 'bg-indigo-600 dark:bg-indigo-400';
                  return (
                    <div
                      key={idx}
                      className={`h-8 w-8 rounded-full transition-all ${dotColor} ${
                        useCommonRegion && idx < 4 ? 'ring-4 ring-amber-400/70' : ''
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 2. HICK'S LAW */}
        {subTab === 'hick' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Đo tốc độ ra quyết định thật của bạn (Hick's Law)
                </h3>
                <p className="text-xs text-slate-500">
                  Chọn mức số lượng nút → tìm và click thật nhanh vào đúng con số mục tiêu!
                </p>
              </div>
              <div className="flex gap-2">
                {([2, 8, 24] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => startHick(n)}
                    className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    Thử {n} lựa chọn
                  </button>
                ))}
              </div>
            </div>

            {hickTarget !== null && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 p-3 text-center text-sm font-bold text-amber-900 dark:text-amber-200">
                🎯 Hãy bấm nhanh vào nút số: <span className="font-mono text-xl ml-1">#{hickTarget}</span>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
              {Array.from({ length: hickCount }).map((_, idx) => {
                const n = idx + 1;
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={hickTarget === null}
                    onClick={() => clickHickOption(n)}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 font-mono text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 disabled:opacity-50"
                  >
                    #{n}
                  </button>
                );
              })}
            </div>

            {/* Results bar chart */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2.5">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Biểu đồ thời gian phản xạ đo được (ms):
              </div>
              {([2, 8, 24] as const).map((n) => {
                const ms = hickResults[n];
                const widthPct = ms ? Math.min(100, Math.round((ms / 2500) * 100)) : 0;
                return (
                  <div key={n} className="flex items-center gap-3 text-xs">
                    <span className="w-24 font-mono text-slate-500">{n} lựa chọn</span>
                    <div className="flex-1 h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <span className="w-20 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                      {ms ? `${ms} ms` : '—'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. FITTS'S LAW */}
        {subTab === 'fitts' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Thử nghiệm Fitts's Law: Mục tiêu Lớn & Gần vs. Nhỏ & Xa
                </h3>
                <p className="text-xs text-slate-500">
                  Bấm nút khởi động rồi lập tức di chuột sang bấm mục tiêu màu xanh/đỏ xuất hiện trong khung.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startFitts('easy')}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Đo nút Lớn & Gần (56px)
                </button>
                <button
                  type="button"
                  onClick={() => startFitts('hard')}
                  className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Đo nút Nhỏ & Xa (18px)
                </button>
              </div>
            </div>

            <div className="relative h-56 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 overflow-hidden">
              {fittsStart === null ? (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">
                  Chọn một chế độ ở trên để bắt đầu đo thời gian bấm mục tiêu.
                </div>
              ) : fittsMode === 'easy' ? (
                <button
                  type="button"
                  onClick={hitFittsTarget}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-14 px-8 rounded-2xl bg-emerald-600 text-white text-sm font-extrabold shadow-lg hover:bg-emerald-700"
                >
                  BẤM NGAY!
                </button>
              ) : (
                <button
                  type="button"
                  onClick={hitFittsTarget}
                  title="Mục tiêu nhỏ"
                  className="absolute bottom-3 right-3 h-5 w-5 rounded bg-rose-600 text-[9px] font-bold text-white hover:bg-rose-700"
                >
                  •
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3 flex justify-between">
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">Lớn & Gần (Chuẩn Fitts)</span>
                <span className="font-mono font-bold">{fittsResults.easy ? `${fittsResults.easy} ms` : 'Chưa đo'}</span>
              </div>
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3 flex justify-between">
                <span className="font-semibold text-rose-800 dark:text-rose-300">Nhỏ & Xa (Vi phạm Fitts)</span>
                <span className="font-mono font-bold">{fittsResults.hard ? `${fittsResults.hard} ms` : 'Chưa đo'}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </LabShell>
  );
};
