import React, { useEffect, useState } from 'react';
import { Archive, Disc, GitBranch, Layers, Share2, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

const AMBIGUOUS_ICONS = [
  { id: 'i1', icon: Disc, actual: 'Lưu (Biểu tượng lỗi thời kiểu Đĩa mềm/CD #35)' },
  { id: 'i2', icon: Archive, actual: 'Lưu trữ (Hay bị nhầm thành Xóa / Tải xuống)' },
  { id: 'i3', icon: Share2, actual: 'Chia sẻ (Hay bị nhầm thành Kết nối mạng / Sơ đồ)' },
  { id: 'i4', icon: GitBranch, actual: 'Tạo nhánh phiên bản (Branching)' },
  { id: 'i5', icon: SlidersHorizontal, actual: 'Bộ lọc nâng cao (Hay bị nhầm thành Cài đặt)' },
  { id: 'i6', icon: Layers, actual: 'Quản lý các Lớp / Bản đồ' },
];

const COPY_MAKEOVER = [
  { id: 'cp1', bad: 'Log In / Log Out', good: 'Sign In / Sign Out', rule: '#90: Ngôn ngữ đời thực thay thuật ngữ ghi nhật ký hệ thống' },
  { id: 'cp2', bad: 'Edit customer', good: 'Edit a customer’s details', rule: '#93: Viết như con người — bạn không thể "chỉnh sửa con người"' },
  { id: 'cp3', bad: 'Your request has been processed by our system.', good: 'We saved your order.', rule: '#94: Dùng câu chủ động — ngắn gọn, minh bạch chủ thể' },
  { id: 'cp4', bad: 'Click here for pricing', good: 'View monthly pricing plans', rule: '#67: Link rõ nghĩa ngay cả khi đứng độc lập' },
  { id: 'cp5', bad: 'Error 422: Invalid input syntax.', good: 'Email cần có ký tự @ (VD: ten@congty.vn).', rule: '#52 + #93: Chỉ rõ lỗi & cách sửa bằng tiếng người' },
  { id: 'cp6', bad: 'Register / Log In (2 nút giống hệt nhau)', good: 'Create account (Phụ) • Sign in (Chính)', rule: '#91: Phân biệt rạch ròi Đăng ký và Đăng nhập' },
];

export const UxLab4IconsCopyMakeover: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  const [revealLabels, setRevealLabels] = useState(false);
  const [fixedIds, setFixedIds] = useState<string[]>([]);

  const allCopyFixed = fixedIds.length >= 4;
  const allDone = revealLabels && allCopyFixed;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const toggleCopy = (id: string) => {
    setFixedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const reset = () => {
    setRevealLabels(false);
    setFixedIds([]);
  };

  return (
    <LabShell
      title="UX Lab 4: Iconography 5-Second Test & Human Copy Makeover"
      subtitle="Thực nghiệm Nguyên tắc #34–#38 & #89–#94: Quy tắc 5 giây của NN/g cho Icon kèm nhãn chữ và đại tu 6 mẫu microcopy từ tiếng máy sang ngôn ngữ con người."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab4-icons-copy.md"
      getExportMarkdown={() =>
        `# UX Lab 4 — Icons & Copywriting\n- Icon labels revealed: ${revealLabels}\n- Microcopy upgraded: ${fixedIds.length}/${COPY_MAKEOVER.length}\n`
      }
      hints={[
        'Nhìn 6 icon phía trên trong 5 giây — liệu bạn có chắc chắn 100% nghĩa của chúng không? Bấm "Bật nhãn chữ (#38)" để thấy sự khác biệt tức thì.',
        'Bấm vào ít nhất 4 câu Bad Copy bên dưới để biến chúng thành Human Copy chuẩn Will Grant (#89–#94).',
      ]}
      missions={[
        { id: 'm1', label: 'Hoàn tất bài test Icon & bật nhãn chữ rõ nghĩa (#38)', done: revealLabels },
        { id: 'm2', label: 'Đại tu ít nhất 4/6 mẫu Copywriting sang câu chủ động (#89–#94)', done: allCopyFixed },
      ]}
    >
      <div className="space-y-6">
        {/* Part 1: 5-Second Icon Test */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Phần 1: Bài test 5 giây cho Icon không chữ (#34–#38)
              </h3>
              <p className="text-xs text-slate-500">
                NN/g: Nếu người dùng cần hơn 5 giây để nghĩ xem icon có nghĩa gì, nó đã thất bại.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealLabels((v) => !v)}
              className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
            >
              {revealLabels ? 'Ẩn nhãn chữ' : 'Bật nhãn chữ (#38) để kiểm chứng'}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AMBIGUOUS_ICONS.map(({ id, icon: Icon, actual }) => (
              <div
                key={id}
                className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="text-xs">
                  {revealLabels ? (
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">{actual}</span>
                  ) : (
                    <span className="text-slate-400 italic">Đoán xem icon này làm gì?</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Copywriting Makeover */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Phần 2: Đại tu 6 câu UI Copy sang Ngôn ngữ Con người ({fixedIds.length}/{COPY_MAKEOVER.length})
            </h3>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {COPY_MAKEOVER.map((item) => {
              const fixed = fixedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCopy(item.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    fixed
                      ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 hover:border-indigo-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className={fixed ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}>
                      {fixed ? '✅ ĐÃ ĐẠI TU (GOOD COPY)' : '❌ BẤM ĐỂ SỬA (BAD COPY)'}
                    </span>
                    {fixed && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                  <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    "{fixed ? item.good : item.bad}"
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-500">{item.rule}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
