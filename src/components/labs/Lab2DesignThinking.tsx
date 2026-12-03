import React, { useEffect, useState } from 'react';
import { LabShell } from './LabShell';

interface Lab2Draft {
  says: string;
  thinks: string;
  does: string;
  feels: string;
  povUser: string;
  povNeed: string;
  povInsight: string;
  journeyPain: string;
  selectedIdeas: string[];
}

const DEFAULT_DRAFT: Lab2Draft = {
  says: 'Tôi muốn ăn trưa lành mạnh hơn nhưng giờ nghỉ trưa rất ngắn.',
  thinks: 'Nếu đặt app mà giao trễ 15 phút là trễ cuộc họp chiều ngay.',
  does: '',
  feels: '',
  povUser: 'Nhân viên văn phòng bận rộn',
  povNeed: '',
  povInsight: '',
  journeyPain: 'Chọn món & xem giờ giao dự kiến',
  selectedIdeas: [],
};

const IDEA_POOL = [
  { id: 'i1', title: 'Đặt lại bữa ăn quen trong 1 chạm (Quick Re-order)', impact: 'Cao', effort: 'Thấp', quad: 'Quick Win (Ưu tiên làm ngay!)' },
  { id: 'i2', title: 'Cam kết giờ giao chính xác theo khung 11:45 / 12:00', impact: 'Cao', effort: 'Trung bình', quad: 'Chiến lược (Nên làm)' },
  { id: 'i3', title: 'Xây dựng mạng xã hội chia sẻ công thức nấu ăn trong app', impact: 'Thấp', effort: 'Cao', quad: 'Tránh làm (Lãng phí nguồn lực)' },
  { id: 'i4', title: 'Gợi ý 3 combo lành mạnh dưới 45 giây theo lịch sử', impact: 'Cao', effort: 'Thấp', quad: 'Quick Win (Ưu tiên làm ngay!)' },
];

interface Lab2Props {
  isCompleted: boolean;
  savedDraft?: unknown;
  onSaveDraft: (draft: Lab2Draft) => void;
  onClearDraft: () => void;
  onComplete: () => void;
}

export const Lab2DesignThinking: React.FC<Lab2Props> = ({
  isCompleted,
  savedDraft,
  onSaveDraft,
  onClearDraft,
  onComplete,
}) => {
  const [draft, setDraft] = useState<Lab2Draft>(() =>
    savedDraft && typeof savedDraft === 'object'
      ? { ...DEFAULT_DRAFT, ...(savedDraft as Partial<Lab2Draft>) }
      : DEFAULT_DRAFT,
  );

  const update = (patch: Partial<Lab2Draft>) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    onSaveDraft(next);
  };

  const toggleIdea = (id: string) => {
    const exists = draft.selectedIdeas.includes(id);
    update({
      selectedIdeas: exists
        ? draft.selectedIdeas.filter((x) => x !== id)
        : [...draft.selectedIdeas, id],
    });
  };

  const empathyDone = draft.does.trim().length >= 8 && draft.feels.trim().length >= 5;
  const povDone = draft.povNeed.trim().length >= 8 && draft.povInsight.trim().length >= 8;
  const ideateDone = draft.selectedIdeas.includes('i1') || draft.selectedIdeas.includes('i4');

  useEffect(() => {
    if (empathyDone && povDone && ideateDone && !isCompleted) {
      onComplete();
    }
  }, [empathyDone, povDone, ideateDone, isCompleted, onComplete]);

  const handleReset = () => {
    setDraft(DEFAULT_DRAFT);
    onClearDraft();
  };

  return (
    <LabShell
      title="Lab 2: Interactive Design Thinking Studio"
      subtitle="Bối cảnh: Thiết kế tính năng đặt bữa trưa nhanh cho nhân viên văn phòng. Dữ liệu bạn nhập được tự động lưu nháp (F5 không bị mất)."
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 'e', label: 'Hoàn thiện ô Does & Feels trong Empathy Map', done: empathyDone },
        { id: 'p', label: 'Lắp ráp đủ Problem Statement (Need + Insight)', done: povDone },
        { id: 'i', label: 'Chọn ít nhất 1 ý tưởng Quick Win (Impact cao / Effort thấp)', done: ideateDone },
      ]}
      hints={[
        'Empathy Map: Does có thể là "Lướt 10 phút rồi lại đặt trà sữa/đồ nhanh quen thuộc"; Feels có thể là "Sốt ruột, lo trễ họp".',
        'POV: Need = "đặt bữa trưa lành mạnh trong dưới 60 giây"; Insight = "họ thường bỏ bữa hoặc ăn đồ nhanh vì mất quá nhiều thời gian chọn món".',
        'Trong ma trận Impact vs. Effort, luôn ưu tiên các ý tưởng Quick Win (Impact Cao, Effort Thấp).',
      ]}
      exportFilename="lab2-design-thinking-canvas.md"
      getExportMarkdown={() =>
        `# Design Thinking Canvas — Lab 2\n\n## 1. Empathy Map\n- **Says:** ${draft.says}\n- **Thinks:** ${draft.thinks}\n- **Does:** ${draft.does}\n- **Feels:** ${draft.feels}\n\n## 2. Problem Statement (POV)\n> **${draft.povUser}** cần **${draft.povNeed || '...'}** bởi vì **${draft.povInsight || '...'}**.\n\n## 3. Điểm đau chính trên User Journey\n- ${draft.journeyPain}\n\n## 4. Ý tưởng ưu tiên triển khai Prototype\n${draft.selectedIdeas.map((id) => `- ${IDEA_POOL.find((x) => x.id === id)?.title}`).join('\n') || '- (Chưa chọn)'}\n`
      }
    >
      <div className="space-y-6">
        {/* Step 1: Empathy Map */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Bước 1 (Empathize): Bản đồ Thấu cảm — Empathy Map
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {([
              ['says', 'Says (Họ nói gì?)', 'VD: Tôi muốn ăn lành mạnh hơn...'],
              ['thinks', 'Thinks (Họ nghĩ gì?)', 'VD: Sợ giao trễ giờ họp...'],
              ['does', 'Does (Họ thực sự làm gì?) *', 'VD: Mở 3 app, lướt 10 phút rồi đặt lại món cũ...'],
              ['feels', 'Feels (Họ cảm thấy gì?) *', 'VD: Sốt ruột, mệt mỏi vì quá nhiều lựa chọn...'],
            ] as [keyof Lab2Draft, string, string][]).map(([key, label, ph]) => (
              <div key={key}>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {label}
                </label>
                <textarea
                  rows={2}
                  value={String(draft[key])}
                  onChange={(e) => update({ [key]: e.target.value })}
                  placeholder={ph}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 text-sm text-slate-900 dark:text-white"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Step 2: Problem Statement (POV) & Journey Pain */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Bước 2 (Define): Lắp ráp Problem Statement (POV) & Điểm đau hành trình
          </h3>
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Người dùng (User)</label>
              <input
                value={draft.povUser}
                onChange={(e) => update({ povUser: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Cần gì? (Need — động từ) *</label>
              <input
                value={draft.povNeed}
                onChange={(e) => update({ povNeed: e.target.value })}
                placeholder="VD: đặt bữa trưa lành mạnh trong 60 giây"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Bởi vì? (Insight sâu sắc) *</label>
              <input
                value={draft.povInsight}
                onChange={(e) => update({ povInsight: e.target.value })}
                placeholder="VD: họ dễ bỏ bữa mỗi khi họp kéo dài"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 p-4 text-sm text-slate-800 dark:text-slate-200">
            <span className="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400 block mb-1">
              Tuyên bố vấn đề (POV) tự động tổng hợp:
            </span>
            <strong>{draft.povUser || '[User]'}</strong> cần{' '}
            <strong>{draft.povNeed || '[nhu cầu hành động]'}</strong> bởi vì{' '}
            <strong>{draft.povInsight || '[insight từ nghiên cứu]'}</strong>.
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
              Chặng nào trên User Journey Map gây tụt cảm xúc mạnh nhất?
            </label>
            <div className="flex flex-wrap gap-2">
              {['Mở app tìm quán', 'Chọn món & xem giờ giao dự kiến', 'Thanh toán', 'Chờ nhận đồ'].map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => update({ journeyPain: stage })}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold border ${
                    draft.journeyPain === stage
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Step 3: Ideate Impact vs Effort */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Bước 3 (Ideate): Ưu tiên ý tưởng trên Ma trận Impact vs. Effort
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {IDEA_POOL.map((idea) => {
              const selected = draft.selectedIdeas.includes(idea.id);
              const isQuickWin = idea.impact === 'Cao' && idea.effort === 'Thấp';
              return (
                <button
                  key={idea.id}
                  type="button"
                  onClick={() => toggleIdea(idea.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500'
                      : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`rounded px-2 py-0.5 font-bold ${
                        isQuickWin
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {idea.quad}
                    </span>
                    <span className="font-mono text-slate-400">
                      Impact: {idea.impact} • Effort: {idea.effort}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    {idea.title}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </LabShell>
  );
};
