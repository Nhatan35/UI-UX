import React, { useEffect, useState } from 'react';
import { Copy, Save } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

const SHOES = [
  { id: 1, name: 'Nike Pegasus Đỏ', gender: 'Nam', size: '42', condition: 'Mới' },
  { id: 2, name: 'Adidas Ultraboost Đỏ', gender: 'Nữ', size: '38', condition: 'Mới' },
  { id: 3, name: 'Converse Chuck 70 Đỏ', gender: 'Nam', size: '42', condition: 'Đã dùng' },
  { id: 4, name: 'Vans Old Skool Đỏ', gender: 'Nữ', size: '38', condition: 'Đã dùng' },
];

export const UxLab6JourneysSearch: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  // 1. Vanity Splash vs Skeleton Screen (#81-#82)
  const [loadingKind, setLoadingKind] = useState<'idle' | 'splash' | 'skeleton' | 'ready'>('idle');
  const [testedSkeleton, setTestedSkeleton] = useState(false);

  // 2. Faceted Search (#88)
  const [gender, setGender] = useState<'All' | 'Nam' | 'Nữ'>('All');
  const [condition, setCondition] = useState<'All' | 'Mới' | 'Đã dùng'>('All');
  const [usedFacets, setUsedFacets] = useState(false);

  // 3. Granular Notification Settings (#74)
  const [notifs, setNotifs] = useState({ security: true, order: true, promo: false });
  const [toggledNotif, setToggledNotif] = useState(false);

  // 4. Unsaved Indicator (#79) & Create From Existing (#87)
  const [docTitle, setDocTitle] = useState('Hóa đơn tháng 11 — Khách A');
  const [savedTitle, setSavedTitle] = useState('Hóa đơn tháng 11 — Khách A');
  const [createdCopy, setCreatedCopy] = useState(false);

  const isDirty = docTitle !== savedTitle;
  const allDone = testedSkeleton && usedFacets && toggledNotif && createdCopy;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const runLoad = (kind: 'splash' | 'skeleton') => {
    setLoadingKind(kind);
    if (kind === 'skeleton') setTestedSkeleton(true);
    setTimeout(() => setLoadingKind('ready'), kind === 'splash' ? 1800 : 900);
  };

  const filteredShoes = SHOES.filter(
    (s) => (gender === 'All' || s.gender === gender) && (condition === 'All' || s.condition === condition),
  );

  const reset = () => {
    setLoadingKind('idle');
    setTestedSkeleton(false);
    setGender('All');
    setCondition('All');
    setUsedFacets(false);
    setNotifs({ security: true, order: true, promo: false });
    setToggledNotif(false);
    setDocTitle('Hóa đơn tháng 11 — Khách A');
    setSavedTitle('Hóa đơn tháng 11 — Khách A');
    setCreatedCopy(false);
  };

  return (
    <LabShell
      title="UX Lab 6: Journeys, State & Faceted Search Lab"
      subtitle="Thực nghiệm Nguyên tắc #74–#88: Bỏ Vanity Splash Screen dùng Skeleton Screen, lọc tìm kiếm đa chiều, tắt từng thông báo, chỉ báo chưa lưu và Tạo từ bản có sẵn."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab6-journeys.md"
      getExportMarkdown={() =>
        `# UX Lab 6 Summary\n- Skeleton Screen tested: ${testedSkeleton}\n- Faceted search used: ${usedFacets}\n- Granular notifications toggled: ${toggledNotif}\n- Create from existing tested: ${createdCopy}\n`
      }
      hints={[
        'Chạy thử Skeleton Screen (#82) để thấy cảm giác tải nhanh gấp đôi so với màn hình Logo Splash chặn người dùng (#81).',
        'Lọc danh sách "giày đỏ" bằng cả Giới tính và Tình trạng (#88).',
        'Bấm "Tạo bản sao từ hóa đơn này (#87)" để giảm công sức nhập lặp lại.',
      ]}
      missions={[
        { id: 'j1', label: 'Chạy thử Skeleton Screen thay Vanity Splash (#81–#82)', done: testedSkeleton },
        { id: 'j2', label: 'Lọc kết quả bằng Faceted Search (#88)', done: usedFacets },
        { id: 'j3', label: 'Bật/tắt riêng lẻ một loại thông báo (#74)', done: toggledNotif },
        { id: 'j4', label: 'Dùng "Tạo mới từ bản có sẵn" (#87) & thấy dấu chưa lưu (#79)', done: createdCopy },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Splash vs Skeleton */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Vanity Splash (#81) vs. Skeleton Screen (#82)
            </h3>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => runLoad('splash')}
                className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white"
              >
                Chạy Splash (Chậm)
              </button>
              <button
                type="button"
                onClick={() => runLoad('skeleton')}
                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white"
              >
                Chạy Skeleton (Nhanh)
              </button>
            </div>
          </div>

          <div className="h-36 rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-center">
            {loadingKind === 'splash' && (
              <div className="text-center space-y-2 animate-pulse">
                <div className="text-xl font-black text-rose-600">BRAND LOGO™</div>
                <div className="text-xs text-slate-400">Chờ 1.8 giây ngắm logo vô ích... (#81)</div>
              </div>
            )}
            {loadingKind === 'skeleton' && (
              <div className="space-y-2.5 animate-pulse">
                <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="text-[11px] text-emerald-600 font-semibold">Skeleton cho thấy ngay cấu trúc trang sắp hiện!</div>
              </div>
            )}
            {(loadingKind === 'idle' || loadingKind === 'ready') && (
              <div className="space-y-1">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {loadingKind === 'ready' ? '✅ Bảng tin đã sẵn sàng!' : 'Bấm 1 trong 2 nút trên để so sánh cảm nhận tốc độ'}
                </div>
                <p className="text-xs text-slate-500">
                  Màn hình khung xương giảm cảm giác chờ đợi (perceived latency) và chống giật layout (CLS).
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 2. Faceted Search */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            2. Faceted Search cho từ khóa "giày đỏ" (#88)
          </h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {(['All', 'Nam', 'Nữ'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGender(g);
                  setUsedFacets(true);
                }}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  gender === g ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                Giới: {g}
              </button>
            ))}
            {(['All', 'Mới', 'Đã dùng'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCondition(c);
                  setUsedFacets(true);
                }}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  condition === c ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                Loại: {c}
              </button>
            ))}
          </div>
          <div className="space-y-1.5">
            {filteredShoes.map((s) => (
              <div key={s.id} className="flex justify-between rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-100">{s.name}</span>
                <span className="text-slate-500">{s.gender} • Size {s.size} • {s.condition}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Granular Notifications */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            3. Tắt từng loại thông báo riêng lẻ (#74)
          </h3>
          <p className="text-xs text-slate-500">
            Nếu gộp chung 1 công tắc "Nhận mọi email", khách sẽ tắt sạch hoặc đánh dấu Spam. Hãy tách theo loại:
          </p>
          {(
            [
              ['security', 'Cảnh báo bảo mật & đăng nhập lạ'],
              ['order', 'Cập nhật trạng thái giao hàng'],
              ['promo', 'Tin khuyến mãi & bản tin hàng tuần'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs cursor-pointer">
              <span className="font-medium text-slate-800 dark:text-slate-200">{label}</span>
              <input
                type="checkbox"
                checked={notifs[key]}
                onChange={() => {
                  setNotifs((n) => ({ ...n, [key]: !n[key] }));
                  setToggledNotif(true);
                }}
                className="accent-indigo-600 h-4 w-4"
              />
            </label>
          ))}
        </div>

        {/* 4. Unsaved Indicator & Create From Existing */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              4. Dấu hiệu chưa lưu (#79) & Create From Existing (#87)
            </h3>
            {isDirty ? (
              <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                ● Chưa lưu
              </span>
            ) : (
              <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                ✓ Đã lưu
              </span>
            )}
          </div>

          <input
            type="text"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setDocTitle('Hóa đơn tháng 12 — Khách A (Nhân bản từ Th.11)');
                setCreatedCopy(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700"
            >
              <Copy className="h-3.5 w-3.5" /> Tạo mới từ bản có sẵn (#87)
            </button>
            <button
              type="button"
              onClick={() => setSavedTitle(docTitle)}
              disabled={!isDirty}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white disabled:opacity-40"
            >
              <Save className="h-3.5 w-3.5" /> Lưu thay đổi
            </button>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
