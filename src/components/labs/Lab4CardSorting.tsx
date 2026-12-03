import React, { useEffect, useState } from 'react';
import { FolderTree, CheckCircle2, AlertTriangle } from 'lucide-react';
import { LabShell } from './LabShell';

interface CardItem {
  id: string;
  label: string;
  idealGroup: string;
}

const CARDS: CardItem[] = [
  { id: 'f1', label: 'Chuyển tiền nhanh 24/7', idealGroup: 'Giao dịch' },
  { id: 'f2', label: 'Thanh toán hóa đơn điện/nước', idealGroup: 'Giao dịch' },
  { id: 'f3', label: 'Nạp tiền điện thoại', idealGroup: 'Giao dịch' },
  { id: 'f4', label: 'Quét mã QR thanh toán', idealGroup: 'Giao dịch' },
  { id: 'f5', label: 'Mở sổ tiết kiệm online', idealGroup: 'Tài chính & Thẻ' },
  { id: 'f6', label: 'Khóa / mở thẻ tín dụng', idealGroup: 'Tài chính & Thẻ' },
  { id: 'f7', label: 'Xem hạn mức thẻ', idealGroup: 'Tài chính & Thẻ' },
  { id: 'f8', label: 'Báo cáo chi tiêu hàng tháng', idealGroup: 'Tài chính & Thẻ' },
  { id: 'f9', label: 'Đổi mật khẩu đăng nhập', idealGroup: 'Tài khoản & Bảo mật' },
  { id: 'f10', label: 'Cài đặt FaceID / Vân tay', idealGroup: 'Tài khoản & Bảo mật' },
  { id: 'f11', label: 'Quản lý thiết bị tin cậy', idealGroup: 'Tài khoản & Bảo mật' },
  { id: 'f12', label: 'Cập nhật CCCD / eKYC', idealGroup: 'Tài khoản & Bảo mật' },
];

const GROUPS = ['Giao dịch', 'Tài chính & Thẻ', 'Tài khoản & Bảo mật'];

const TREE_TASKS = [
  { id: 't1', prompt: 'Bạn vừa làm rơi ví và muốn KHÓA THẺ TÍN DỤNG ngay lập tức. Bạn sẽ vào nhóm nào?', targetCardId: 'f6' },
  { id: 't2', prompt: 'Bạn muốn bật đăng nhập bằng FACEID. Bạn sẽ vào nhóm nào?', targetCardId: 'f10' },
];

interface Lab4Props {
  isCompleted: boolean;
  savedDraft?: unknown;
  onSaveDraft: (draft: Record<string, string>) => void;
  onClearDraft: () => void;
  onComplete: () => void;
}

export const Lab4CardSorting: React.FC<Lab4Props> = ({
  isCompleted,
  savedDraft,
  onSaveDraft,
  onClearDraft,
  onComplete,
}) => {
  const [assignments, setAssignments] = useState<Record<string, string>>(() =>
    savedDraft && typeof savedDraft === 'object' ? (savedDraft as Record<string, string>) : {},
  );
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [treeAnswers, setTreeAnswers] = useState<Record<string, boolean>>({});

  const assignCard = (cardId: string, group: string) => {
    const next = { ...assignments, [cardId]: group };
    setAssignments(next);
    onSaveDraft(next);
    setSelectedCardId(null);
  };

  const assignedCount = Object.keys(assignments).length;
  const matchCount = CARDS.filter((c) => assignments[c.id] === c.idealGroup).length;
  const maxGroupSize = Math.max(
    0,
    ...GROUPS.map((g) => Object.values(assignments).filter((v) => v === g).length),
  );
  const treePassed = TREE_TASKS.every((t) => treeAnswers[t.id] === true);

  useEffect(() => {
    if (assignedCount === CARDS.length && treePassed && !isCompleted) {
      onComplete();
    }
  }, [assignedCount, treePassed, isCompleted, onComplete]);

  const handleReset = () => {
    setAssignments({});
    setSelectedCardId(null);
    setTreeAnswers({});
    onClearDraft();
  };

  const unassignedCards = CARDS.filter((c) => !assignments[c.id]);

  return (
    <LabShell
      title="Lab 4: Card Sorting & Tree Test Simulator (Ứng dụng Ngân hàng số)"
      subtitle="Phân loại 12 tính năng vào 3 nhóm điều hướng (hỗ trợ cả Kéo–Thả chuột lẫn Click chọn thẻ → Click nhóm cho mobile/bàn phím), sau đó kiểm chứng bằng Tree Testing."
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 'cs', label: `Phân loại đủ 12/12 thẻ tính năng (${assignedCount}/12)`, done: assignedCount === CARDS.length },
        { id: 'tt', label: 'Hoàn thành 2 tác vụ Tree Testing kiểm chứng Findability', done: treePassed },
      ]}
      hints={[
        'Click vào một thẻ ở khu vực "Chưa phân loại" (hoặc kéo thẻ đó) rồi bấm vào 1 trong 3 cột danh mục để xếp vào nhóm.',
        'Cấu trúc cân bằng lý tưởng: mỗi nhóm chứa khoảng 4 tính năng (không nhóm nào quá 7 mục theo Hick’s Law).',
      ]}
      exportFilename="lab4-sitemap-ia.md"
      getExportMarkdown={() => {
        const lines = [`# Sitemap & Kết Quả Card Sorting — Lab 4\n`, `- Độ khớp Mental Model chuẩn: ${matchCount}/${CARDS.length}\n`];
        for (const g of GROUPS) {
          lines.push(`## ${g}`);
          CARDS.filter((c) => assignments[c.id] === g).forEach((c) => lines.push(`- ${c.label}`));
          lines.push('');
        }
        return lines.join('\n');
      }}
    >
      <div className="space-y-6">
        {/* Unassigned pool */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Thẻ tính năng chưa phân loại ({unassignedCards.length})
            </h3>
            <span className="text-xs text-slate-500">
              {selectedCardId ? '👆 Đang chọn thẻ — hãy bấm vào một nhóm bên dưới để thả vào' : 'Kéo thẻ hoặc bấm chọn thẻ để xếp nhóm'}
            </span>
          </div>

          {unassignedCards.length === 0 ? (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              ✓ Bạn đã phân loại đủ 12/12 tính năng! (Độ khớp Mental Model chuẩn: {matchCount}/12)
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {unassignedCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', card.id)}
                  onClick={() => setSelectedCardId(selectedCardId === card.id ? null : card.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                    selectedCardId === card.id
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-400'
                  }`}
                >
                  {card.label}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 3 Target IA Columns */}
        <section className="grid gap-4 md:grid-cols-3">
          {GROUPS.map((group) => {
            const items = CARDS.filter((c) => assignments[c.id] === group);
            const overloaded = items.length > 7;
            return (
              <div
                key={group}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const cardId = e.dataTransfer.getData('text/plain');
                  if (cardId) assignCard(cardId, group);
                }}
                onClick={() => {
                  if (selectedCardId) assignCard(selectedCardId, group);
                }}
                className={`rounded-2xl border-2 border-dashed p-4 min-h-[210px] transition-colors ${
                  selectedCardId
                    ? 'border-indigo-400 bg-indigo-50/40 dark:bg-indigo-950/20 cursor-pointer'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    <FolderTree className="h-4 w-4 text-indigo-500" /> {group}
                  </div>
                  <span
                    className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                      overloaded
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {items.length} mục
                  </span>
                </div>

                {overloaded && (
                  <div className="mb-2 flex items-center gap-1 text-[11px] text-rose-600 font-semibold">
                    <AlertTriangle className="h-3.5 w-3.5" /> Quá 7 mục — dễ gây quá tải Hick's Law!
                  </div>
                )}

                <div className="space-y-1.5">
                  {items.map((c) => (
                    <div
                      key={c.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCardId(c.id);
                      }}
                      className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 px-2.5 py-2 text-xs text-slate-700 dark:text-slate-200 cursor-pointer hover:border-indigo-400"
                    >
                      <span>{c.label}</span>
                      <span className="text-[10px] text-slate-400">Chuyển</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Sitemap Health + Tree Testing */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Kiểm chứng Sitemap bằng Tree Testing (Thuần chữ — không UI)
            </h3>
            <span className="text-xs text-slate-500">
              Độ sâu: 2 tầng • Nhóm lớn nhất: {maxGroupSize} mục
            </span>
          </div>

          <div className="space-y-3">
            {TREE_TASKS.map((task) => {
              const targetGroup = assignments[task.targetCardId];
              const passed = treeAnswers[task.id];
              return (
                <div
                  key={task.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-2.5"
                >
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{task.prompt}</p>
                  {!targetGroup ? (
                    <p className="text-xs text-amber-600">Hãy xếp tính năng này vào 1 nhóm ở trên trước khi chạy Tree Test.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {GROUPS.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() =>
                            setTreeAnswers((prev) => ({ ...prev, [task.id]: g === targetGroup }))
                          }
                          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold hover:border-indigo-500"
                        >
                          📁 {g}
                        </button>
                      ))}
                    </div>
                  )}
                  {passed !== undefined && (
                    <div className={`text-xs font-semibold flex items-center gap-1 ${passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {passed
                        ? `Findability Đạt! Tính năng nằm đúng trong nhóm "${targetGroup}" bạn vừa thiết kế.`
                        : `Chưa khớp — trong Sitemap hiện tại của bạn, tính năng này đang nằm ở nhóm "${targetGroup}".`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </LabShell>
  );
};
