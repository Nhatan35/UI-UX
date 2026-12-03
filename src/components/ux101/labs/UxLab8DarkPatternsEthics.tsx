import React, { useEffect, useState } from 'react';
import { ShieldCheck, Skull } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

const DARK_PATTERNS = [
  {
    id: 'dp1',
    title: '1. Bẫy Cookie bất đối xứng (#25)',
    darkDesc: 'Nút "Chấp nhận tất cả" xanh chói 1-click, còn từ chối bắt vào "Cài đặt nâng cao" và gạt tay 8 công tắc theo dõi.',
    ethicalDesc: '2 nút ngang hàng 1-click: "Chấp nhận tất cả" và "Chỉ dùng Cookie thiết yếu". Tôn trọng quyền riêng tư & tốc độ người dùng.',
  },
  {
    id: 'dp2',
    title: '2. Ẩn đường hủy gói / Roach Motel (#101)',
    darkDesc: 'Đăng ký gói Pro chỉ mất 1 click, nhưng muốn hủy phải gọi điện thoại giờ hành chính trong tuần.',
    ethicalDesc: 'Nút "Hủy gia hạn gói" rõ ràng ngay trong mục Billing & có thể tự thực hiện 24/7 trong 2 bước.',
  },
  {
    id: 'dp3',
    title: '3. Tick sẵn bảo hiểm / Sneak into Basket (#101)',
    darkDesc: 'Tự động tick sẵn ô "Thêm bảo hiểm hành lý +180.000đ" bằng chữ xám mờ ở bước thanh toán vé máy bay.',
    ethicalDesc: 'Để trống mặc định (opt-in minh bạch) để khách hàng tự chọn nếu thực sự có nhu cầu.',
  },
  {
    id: 'dp4',
    title: '4. Confirmshaming & Quảng cáo hạt bụi giả (#101 + Bonus)',
    darkDesc: 'Nút đóng popup ghi "Không cảm ơn, tôi thích trả giá đắt hơn" hoặc banner vẽ sợi tóc giả để lừa bấm nhầm.',
    ethicalDesc: 'Nút đóng trung tính "Đóng" / "Để sau" — đơn giản, tử tế và xây dựng niềm tin thương hiệu dài hạn (Bonus: Strive for Simplicity).',
  },
];

export const UxLab8DarkPatternsEthics: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  const [converted, setConverted] = useState<string[]>([]);

  const allConverted = converted.length === DARK_PATTERNS.length;

  useEffect(() => {
    if (allConverted && !isCompleted) onComplete();
  }, [allConverted, isCompleted, onComplete]);

  const toggle = (id: string) => {
    setConverted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <LabShell
      title="UX Lab 8: Anti-Dark-Pattern & Cookie 1-Click Ethics Lab"
      subtitle="Thực nghiệm Nguyên tắc #25, #101 (Don't Join the Dark Side) & Bonus (Strive for Simplicity): Nhận diện và chuyển hóa 4 Dark Patterns thực tế sang Ethical UX."
      isCompleted={isCompleted}
      onReset={() => setConverted([])}
      exportFilename="ux101-lab8-ethics.md"
      getExportMarkdown={() =>
        `# UX Lab 8 — Ethical UX Transformation\n- Dark patterns neutralized: ${converted.length}/${DARK_PATTERNS.length}\n`
      }
      hints={[
        'Xem từng Dark Pattern thực tế mà Will Grant phê phán trong sách và bấm "Chuyển sang Ethical UX" để đối chiếu phiên bản thiết kế tử tế.',
      ]}
      missions={[
        { id: 'dp-m1', label: `Chuyển hóa đủ 4/4 Dark Patterns sang Ethical UX (${converted.length}/4)`, done: allConverted },
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {DARK_PATTERNS.map((dp) => {
          const isEthical = converted.includes(dp.id);
          return (
            <div
              key={dp.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                isEthical
                  ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'border-rose-300 dark:border-rose-900/60 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{dp.title}</h3>
                  {isEthical ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      <ShieldCheck className="h-3 w-3" /> Ethical UX
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      <Skull className="h-3 w-3" /> Dark Pattern
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isEthical ? dp.ethicalDesc : dp.darkDesc}
                </p>

                {dp.id === 'dp1' && (
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 flex flex-wrap gap-2">
                    {!isEthical ? (
                      <>
                        <span className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white">
                          CHẤP NHẬN TẤT CẢ
                        </span>
                        <span className="text-[10px] text-slate-400 underline self-center">
                          Quản lý 8 đối tác quảng cáo…
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white">
                          Chấp nhận tất cả
                        </span>
                        <span className="rounded-lg border border-indigo-400 px-3 py-1.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                          Chỉ Cookie thiết yếu
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggle(dp.id)}
                className={`mt-4 w-full rounded-xl py-2 text-xs font-bold transition-colors ${
                  isEthical
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {isEthical ? 'Xem lại bản Dark Pattern' : 'Chuyển sang Thiết kế Tử tế (Ethical UX)'}
              </button>
            </div>
          );
        })}
      </div>
    </LabShell>
  );
};
