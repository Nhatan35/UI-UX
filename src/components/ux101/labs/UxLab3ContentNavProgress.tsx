import React, { useEffect, useState } from 'react';
import { Menu, Home, Search, Bell, User, FolderPlus, Loader2 } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const UxLab3ContentNavProgress: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  // 1. Infinite Scroll vs Pagination (#23-#24)
  const [listMode, setListMode] = useState<'infinite' | 'pagination'>('infinite');
  const [infiniteCount, setInfiniteCount] = useState(6);
  const [page, setPage] = useState(1);
  const [testedPagination, setTestedPagination] = useState(false);

  // 2. Empty State (#26)
  const [emptyGood, setEmptyGood] = useState(false);

  // 3. Hamburger vs Bottom Tab (#29)
  const [navMode, setNavMode] = useState<'hamburger' | 'tabs'>('hamburger');
  const [menuOpen, setMenuOpen] = useState(false);
  const [testedTabs, setTestedTabs] = useState(false);

  // 4. Progress Bar vs Spinner vs Fake Looping GIF (#61-#63)
  const [progressMode, setProgressMode] = useState<'spinner' | 'fake-gif' | 'linear'>('spinner');
  const [pct, setPct] = useState(0);
  const [fakePct, setFakePct] = useState(25);
  const [testedLinear, setTestedLinear] = useState(false);

  const allDone = testedPagination && emptyGood && testedTabs && testedLinear;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  useEffect(() => {
    if (progressMode === 'fake-gif') {
      const iv = setInterval(() => setFakePct((v) => (v >= 95 ? 10 : v + 25)), 500);
      return () => clearInterval(iv);
    }
    if (pct >= 100 || pct === 0) return;
    const t = setTimeout(() => setPct((v) => Math.min(100, v + 20)), 350);
    return () => clearTimeout(t);
  }, [pct, progressMode]);

  const reset = () => {
    setListMode('infinite');
    setInfiniteCount(6);
    setPage(1);
    setTestedPagination(false);
    setEmptyGood(false);
    setNavMode('hamburger');
    setMenuOpen(false);
    setTestedTabs(false);
    setProgressMode('spinner');
    setPct(0);
    setTestedLinear(false);
  };

  return (
    <LabShell
      title="UX Lab 3: Content, Navigation & Progress Lab"
      subtitle="Thực nghiệm Nguyên tắc #23–#33 & #61–#63: Infinite Scroll vs. Pagination, Empty State dẫn hướng, Hamburger vs. Bottom Tab Bar và Linear Progress %."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab3-nav-progress.md"
      getExportMarkdown={() =>
        `# UX Lab 3 Summary\n- List mode: ${listMode}\n- Empty state fixed: ${emptyGood}\n- Mobile nav mode: ${navMode}\n- Progress indicator: ${progressMode}\n`
      }
      hints={[
        'Infinite Scroll khiến người dùng không thể chạm tới Footer hoặc nhớ vị trí trang — chuyển sang Pagination để kiểm chứng (#23–#24).',
        'Đừng để màn hình rỗng trắng trơn: bật Empty State có giải thích + nút CTA tạo mục đầu tiên (#26).',
        'Khi biết trước tổng thời lượng (upload/tải file), dùng Linear Progress Bar kèm % số chính xác thay vì vòng xoay vô định (#61–#62).',
      ]}
      missions={[
        { id: 'm1', label: 'Chuyển từ Infinite Scroll sang Pagination (#24)', done: testedPagination },
        { id: 'm2', label: 'Nâng cấp Empty State có CTA dẫn hướng (#26)', done: emptyGood },
        { id: 'm3', label: 'Đổi Hamburger ẩn sang Bottom Tab Bar (#29)', done: testedTabs },
        { id: 'm4', label: 'Chạy Linear Progress Bar hiển thị % số (#61–#62)', done: testedLinear },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Infinite Scroll vs Pagination */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Infinite Scroll (#23) vs. Pagination (#24)
            </h3>
            <button
              type="button"
              onClick={() => {
                setListMode((m) => (m === 'infinite' ? 'pagination' : 'infinite'));
                setTestedPagination(true);
              }}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white"
            >
              {listMode === 'infinite' ? 'Đổi sang Pagination' : 'Xem Infinite Scroll'}
            </button>
          </div>

          <div className="h-44 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-2 text-xs">
            {listMode === 'infinite' ? (
              <>
                {Array.from({ length: infiniteCount }, (_, i) => (
                  <div key={i} className="rounded-lg bg-slate-50 dark:bg-slate-800 px-3 py-2">
                    Sản phẩm #{i + 1} — Danh sách tự đẩy Footer xuống mãi...
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setInfiniteCount((c) => c + 4)}
                  className="w-full rounded-lg border border-dashed border-rose-300 py-2 text-rose-600 font-semibold"
                >
                  ↻ Tự tải thêm 4 mục (Footer bị đẩy mất!)
                </button>
              </>
            ) : (
              <>
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/30 px-3 py-2">
                    Sản phẩm #{(page - 1) * 4 + i + 1} (Trang {page}/3)
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex gap-1">
                    {[1, 2, 3].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPage(p)}
                        className={`rounded-md px-2.5 py-1 font-mono font-bold ${
                          page === p ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                    ✓ Footer luôn chạm được ngay dưới!
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 2. Empty State (#26) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              2. Empty State trống trơn vs. Dẫn hướng (#26)
            </h3>
            <button
              type="button"
              onClick={() => setEmptyGood((v) => !v)}
              className="rounded-lg bg-amber-600 px-3 py-1 text-xs font-bold text-white"
            >
              {emptyGood ? 'Xem lỗi trắng trơn' : 'Bật Empty State chuẩn'}
            </button>
          </div>

          <div className="h-44 flex flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 text-center">
            {!emptyGood ? (
              <span className="text-xs text-slate-400">No items.</span>
            ) : (
              <div className="space-y-2.5 max-w-xs">
                <FolderPlus className="h-8 w-8 mx-auto text-indigo-500" />
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Bạn chưa tạo Dự án thiết kế nào
                </div>
                <p className="text-xs text-slate-500">
                  Tạo dự án đầu tiên để tổ chức Wireframe, Design Tokens và chia sẻ với đồng đội.
                </p>
                <button type="button" className="rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white">
                  + Tạo dự án đầu tiên
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 3. Hamburger vs Bottom Tab Bar (#29) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3. Hamburger Menu ẩn vs. Bottom Tab Bar (#29)
            </h3>
            <button
              type="button"
              onClick={() => {
                setNavMode((m) => (m === 'hamburger' ? 'tabs' : 'hamburger'));
                setTestedTabs(true);
              }}
              className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-bold text-white"
            >
              {navMode === 'hamburger' ? 'Đổi sang Tab Bar' : 'Xem Hamburger'}
            </button>
          </div>

          <div className="mx-auto w-64 rounded-2xl border-2 border-slate-300 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-950">
            <div className="flex items-center justify-between bg-slate-900 text-white px-3 py-2 text-xs font-bold">
              <span>MyApp Mobile</span>
              {navMode === 'hamburger' && (
                <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
                  <Menu className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="h-24 p-3 text-[11px] text-slate-500 relative">
              {navMode === 'hamburger' ? (
                menuOpen ? (
                  <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 space-y-1 text-slate-700 dark:text-slate-200">
                    <div>Trang chủ</div><div>Tìm kiếm</div><div>Thông báo</div><div>Tài khoản</div>
                  </div>
                ) : (
                  '❌ Tính năng bị giấu trong nút 3 gạch ở góc trên (xa ngón cái & khuất tầm mắt).'
                )
              ) : (
                '✅ 4 mục chính hiện rõ ngay vùng với ngón cái — người dùng thấy và chuyển trang chỉ bằng 1 chạm.'
              )}
            </div>
            {navMode === 'tabs' && (
              <div className="grid grid-cols-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 text-[10px] text-center font-semibold">
                <div className="text-indigo-600 flex flex-col items-center"><Home className="h-3.5 w-3.5" />Home</div>
                <div className="text-slate-500 flex flex-col items-center"><Search className="h-3.5 w-3.5" />Tìm</div>
                <div className="text-slate-500 flex flex-col items-center"><Bell className="h-3.5 w-3.5" />Tin</div>
                <div className="text-slate-500 flex flex-col items-center"><User className="h-3.5 w-3.5" />Tôi</div>
              </div>
            )}
          </div>
        </div>

        {/* 4. Progress Bar % vs Spinner vs Fake GIF (#61-#63) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              4. Linear Progress % (#61–#62) vs. Fake GIF vs. Spinner (#63)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setProgressMode('spinner');
                  setPct(20);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  progressMode === 'spinner' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                Spinner
              </button>
              <button
                type="button"
                onClick={() => setProgressMode('fake-gif')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  progressMode === 'fake-gif' ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                Fake GIF (Lặp về 0)
              </button>
              <button
                type="button"
                onClick={() => {
                  setProgressMode('linear');
                  setPct(20);
                  setTestedLinear(true);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  progressMode === 'linear' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                Linear + %
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-5 space-y-3">
            {progressMode === 'spinner' ? (
              <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                <Loader2 className="h-5 w-5 animate-spin text-rose-500" />
                <span>Đang tải file 25MB... (Không biết còn bao lâu, dễ tưởng bị treo!)</span>
              </div>
            ) : progressMode === 'fake-gif' ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-amber-700 dark:text-amber-300">
                  <span>❌ Thanh GIF giả lặp vô tận (chạy tới 95% rồi tụt về 10%!)</span>
                  <span className="font-mono">{fakePct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div className="h-full rounded-full bg-amber-500 transition-all duration-300" style={{ width: `${fakePct}%` }} />
                </div>
                <p className="text-[11px] text-rose-600">
                  Cảnh báo Will Grant (#61): Không bao giờ lừa người dùng bằng thanh tiến độ giả tụt lùi — mất niềm tin ngay lập tức!
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700 dark:text-slate-200">
                    {pct >= 100 ? '✅ Hoàn tất tải lên Design_System.fig' : 'Đang tải Design_System.fig...'}
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">{pct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  Có thanh tuyến tính + con số % cụ thể giúp người dùng ước lượng chính xác thời gian chờ (#61–#62).
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
