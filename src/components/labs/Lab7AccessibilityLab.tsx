import React, { useEffect, useState } from 'react';
import { Eye, ShieldAlert, CheckCircle2, Contrast, Wrench } from 'lucide-react';
import { evaluateWcagContrast } from '../../utils/contrast';
import { LabShell } from './LabShell';

interface Lab7Props {
  isCompleted: boolean;
  onComplete: () => void;
}

type VisionMode = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';

const DARK_PATTERNS = [
  {
    id: 'dp1',
    name: 'Confirmshaming',
    badUi: 'Nút từ chối: "Không, tôi thích trả đắt hơn và bỏ lỡ cơ hội"',
    ethicalUi: 'Nút từ chối: "Không, cảm ơn" hoặc "Để sau"',
  },
  {
    id: 'dp2',
    name: 'Pre-checked Opt-in (Sneak into Basket)',
    badUi: 'Tự động tích sẵn ô "Thêm bảo hiểm mở rộng 150.000đ" bằng chữ nhỏ mờ',
    ethicalUi: 'Để trống mặc định (Opt-in tự nguyện), ghi rõ quyền lợi và mức phí',
  },
  {
    id: 'dp3',
    name: 'Roach Motel',
    badUi: 'Đăng ký gói VIP chỉ 1 click, nhưng muốn hủy phải gọi tổng đài giờ hành chính',
    ethicalUi: 'Cho phép hủy gói trực tuyến trong Cài đặt chỉ với 2 bước minh bạch',
  },
  {
    id: 'dp4',
    name: 'Hidden Costs (Drip Pricing)',
    badUi: 'Quảng cáo 199k suốt 3 bước, đến giây bấm thanh toán mới cộng thêm 85k phí dịch vụ',
    ethicalUi: 'Hiển thị đầy đủ tổng chi phí bao gồm thuế và phí ngay từ trang sản phẩm/giỏ hàng',
  },
];

export const Lab7AccessibilityLab: React.FC<Lab7Props> = ({ isCompleted, onComplete }) => {
  const [tab, setTab] = useState<'contrast' | 'vision' | 'form' | 'ethics'>('contrast');

  // 1. Contrast checker
  const [fg, setFg] = useState('#64748b');
  const [bg, setBg] = useState('#ffffff');
  const verdict = evaluateWcagContrast(fg, bg);

  // 2. Color blindness simulator
  const [vision, setVision] = useState<VisionMode>('normal');
  const [testedVision, setTestedVision] = useState(false);

  // 3. Fix-the-Form 5 issues
  const [fixedForm, setFixedForm] = useState({
    hasLabel: false,
    hasFocusRing: false,
    hasErrorTextAndIcon: false,
    hasHighContrast: false,
    hasLargeTouchTarget: false,
  });

  // 4. Dark patterns converted to ethical
  const [fixedPatterns, setFixedPatterns] = useState<string[]>([]);

  const formFixCount = Object.values(fixedForm).filter(Boolean).length;

  useEffect(() => {
    if (verdict.aaNormal && testedVision && formFixCount === 5 && fixedPatterns.length >= 3 && !isCompleted) {
      onComplete();
    }
  }, [verdict.aaNormal, testedVision, formFixCount, fixedPatterns.length, isCompleted, onComplete]);

  const handleReset = () => {
    setFg('#64748b');
    setBg('#ffffff');
    setVision('normal');
    setTestedVision(false);
    setFixedForm({
      hasLabel: false,
      hasFocusRing: false,
      hasErrorTextAndIcon: false,
      hasHighContrast: false,
      hasLargeTouchTarget: false,
    });
    setFixedPatterns([]);
  };

  const visionFilterMap: Record<VisionMode, string> = {
    normal: 'none',
    protanopia: 'url(#protanopia-filter)',
    deuteranopia: 'url(#deuteranopia-filter)',
    tritanopia: 'url(#tritanopia-filter)',
    achromatopsia: 'grayscale(100%)',
  };

  return (
    <LabShell
      title="Lab 7: Accessibility (WCAG 2.2), Color Blindness & UX Ethics Lab"
      subtitle="4 công cụ thực chiến giúp bạn tự đo tương phản chuẩn WCAG, nhìn UI qua mắt người mù màu, sửa 5 lỗi Form Accessibility và chuyển đổi Dark Patterns sang Ethical UX."
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 'c', label: `Chỉnh màu trong Contrast Checker đạt WCAG AA (≥ 4.5:1) — hiện tại ${verdict.ratio.toFixed(2)}:1`, done: verdict.aaNormal },
        { id: 'v', label: 'Thử mô phỏng ít nhất 1 dạng mù màu trong Color Blindness Simulator', done: testedVision },
        { id: 'f', label: `Sửa đủ 5/5 lỗi Accessibility trong Fix-the-Form (${formFixCount}/5)`, done: formFixCount === 5 },
        { id: 'e', label: `Chuyển đổi ít nhất 3/4 Dark Patterns sang Ethical UX (${fixedPatterns.length}/4)`, done: fixedPatterns.length >= 3 },
      ]}
      hints={[
        'Contrast Checker: Kéo màu chữ (Foreground) đậm hơn (VD: #0f172a hoặc #1e293b) trên nền trắng để tỷ lệ vượt 4.5:1.',
        'Ở Color Blindness Simulator: thử chọn Protanopia/Deuteranopia để thấy vì sao báo lỗi chỉ dùng màu đỏ/xanh lá rất nguy hiểm!',
      ]}
      exportFilename="lab7-accessibility-audit.md"
      getExportMarkdown={() =>
        `# Báo Cáo Accessibility & UX Ethics — Lab 7\n\n- Tỷ lệ tương phản kiểm tra: **${verdict.ratio.toFixed(2)}:1** (${verdict.label})\n- Số lỗi Form Accessibility đã khắc phục: ${formFixCount}/5\n- Số Dark Patterns đã chuyển sang Ethical UX: ${fixedPatterns.length}/4\n`
      }
    >
      {/* Hidden SVG filters for accurate color blindness simulation */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="protanopia-filter">
            <feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0" />
          </filter>
          <filter id="deuteranopia-filter">
            <feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0" />
          </filter>
          <filter id="tritanopia-filter">
            <feColorMatrix type="matrix" values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0" />
          </filter>
        </defs>
      </svg>

      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {([
            ['contrast', '1. WCAG Contrast Checker', Contrast],
            ['vision', '2. Color Blindness Simulator', Eye],
            ['form', '3. Fix-the-Form (5 lỗi)', Wrench],
            ['ethics', '4. Dark Patterns Detector', ShieldAlert],
          ] as const).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors ${
                tab === key
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        {/* 1. WCAG Contrast */}
        {tab === 'contrast' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Kiểm định Tương phản Màu chuẩn WCAG 2.2
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Màu chữ (Foreground)</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-12 rounded cursor-pointer" />
                    <input value={fg} onChange={(e) => setFg(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono text-xs" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Màu nền (Background)</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-12 rounded cursor-pointer" />
                    <input value={bg} onChange={(e) => setBg(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 font-mono text-xs" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-500">Contrast Ratio</span>
                  <span className="font-mono text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                    {verdict.ratio.toFixed(2)} : 1
                  </span>
                </div>
                <div className={`text-xs font-bold ${verdict.aaNormal ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {verdict.label}
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-mono">
                  <span className={verdict.aaNormal ? 'text-emerald-600 font-bold' : 'text-rose-500'}>
                    AA Normal (≥4.5): {verdict.aaNormal ? 'PASS' : 'FAIL'}
                  </span>
                  <span className={verdict.aaaNormal ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                    AAA Normal (≥7.0): {verdict.aaaNormal ? 'PASS' : 'FAIL'}
                  </span>
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-center space-y-3"
              style={{ backgroundColor: bg, color: fg }}
            >
              <div className="text-2xl font-extrabold">Tiêu đề cỡ lớn (24px Bold)</div>
              <p className="text-sm leading-relaxed">
                Đây là đoạn văn bản cỡ thường (14px). Hãy chỉnh màu chữ và nền bên trái sao cho đạt tối thiểu 4.5:1 (WCAG AA) để mọi người dùng đều đọc rõ kể cả ngoài trời nắng.
              </p>
            </div>
          </div>
        )}

        {/* 2. Color Blindness Simulator */}
        {tab === 'vision' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {([
                ['normal', 'Thị lực bình thường'],
                ['protanopia', 'Protanopia (Mù đỏ)'],
                ['deuteranopia', 'Deuteranopia (Mù xanh lá)'],
                ['tritanopia', 'Tritanopia (Mù xanh dương)'],
                ['achromatopsia', 'Achromatopsia (Đơn sắc)'],
              ] as [VisionMode, string][]).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setVision(key);
                    if (key !== 'normal') setTestedVision(true);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold border ${
                    vision === key
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2" style={{ filter: visionFilterMap[vision] }}>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-2.5 bg-slate-50 dark:bg-slate-800/50">
                <div className="text-xs font-bold text-slate-500">❌ Thiết kế KÉM (Chỉ dùng màu sắc)</div>
                <div className="flex gap-2">
                  <span className="h-6 w-6 rounded-full bg-red-600 inline-block" />
                  <span className="h-6 w-6 rounded-full bg-green-600 inline-block" />
                  <span className="h-6 w-6 rounded-full bg-amber-500 inline-block" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Chấm tròn trạng thái không có icon hay chữ — khi bật Protanopia/Deuteranopia, chấm Đỏ và Xanh lá gần như giống hệt nhau!
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-2.5 bg-slate-50 dark:bg-slate-800/50">
                <div className="text-xs font-bold text-slate-500">✅ Thiết kế TỐT (Màu + Icon + Nhãn chữ)</div>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-lg bg-red-100 text-red-800 px-2.5 py-1">✕ Lỗi kết nối</span>
                  <span className="rounded-lg bg-green-100 text-green-800 px-2.5 py-1">✓ Đã hoàn tất</span>
                  <span className="rounded-lg bg-amber-100 text-amber-800 px-2.5 py-1">⚠ Chờ duyệt</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Dù ở chế độ đơn sắc hoàn toàn (Achromatopsia), người dùng vẫn hiểu chính xác 100% ý nghĩa!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. Fix-the-Form */}
        {tab === 'form' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Bật từng bản vá để sửa 5 lỗi Accessibility ({formFixCount}/5)
              </h3>
              {([
                ['hasLabel', '1. Gắn nhãn <label> cố định thay vì chỉ dùng placeholder'],
                ['hasFocusRing', '2. Hiện viền focus-visible rõ ràng cho người dùng bàn phím'],
                ['hasErrorTextAndIcon', '3. Báo lỗi kèm Icon + chữ hướng dẫn sửa (không chỉ viền đỏ)'],
                ['hasHighContrast', '4. Nâng độ tương phản chữ từ xám mờ lên chuẩn WCAG AA'],
                ['hasLargeTouchTarget', '5. Tăng kích thước nút bấm đạt chuẩn ≥ 44px'],
              ] as [keyof typeof fixedForm, string][]).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs font-semibold cursor-pointer hover:border-indigo-400"
                >
                  <input
                    type="checkbox"
                    checked={fixedForm[key]}
                    onChange={(e) => setFixedForm((prev) => ({ ...prev, [key]: e.target.checked }))}
                    className="mt-0.5 rounded accent-emerald-600"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5 space-y-4">
              <div className="text-xs font-bold uppercase text-slate-400">Xem trước Form trực tiếp</div>
              <div>
                {fixedForm.hasLabel && (
                  <label
                    htmlFor="a11y-demo-email"
                    className={`block text-xs font-bold mb-1 ${
                      fixedForm.hasHighContrast ? 'text-slate-900 dark:text-white' : 'text-slate-300'
                    }`}
                  >
                    Email nhận thông báo
                  </label>
                )}
                <input
                  id="a11y-demo-email"
                  defaultValue="nguyenvana@"
                  placeholder="Nhập email..."
                  className={`w-full rounded-xl border-2 border-rose-500 bg-white dark:bg-slate-900 px-3 py-2 text-sm ${
                    fixedForm.hasFocusRing ? 'focus:ring-4 focus:ring-indigo-400' : 'focus:outline-none'
                  } ${fixedForm.hasHighContrast ? 'text-slate-900 dark:text-white' : 'text-slate-300'}`}
                />
                {fixedForm.hasErrorTextAndIcon && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                    ⚠ Email chưa có tên miền (VD đúng: nguyenvana@gmail.com)
                  </p>
                )}
              </div>

              <button
                type="button"
                className={`rounded-xl bg-indigo-600 font-bold text-white transition-all ${
                  fixedForm.hasLargeTouchTarget ? 'min-h-[44px] px-6 text-sm' : 'h-6 px-2 text-[10px]'
                }`}
              >
                Đăng ký nhận tin
              </button>
            </div>
          </div>
        )}

        {/* 4. Dark Patterns Detector */}
        {tab === 'ethics' && (
          <div className="grid gap-4 md:grid-cols-2">
            {DARK_PATTERNS.map((dp) => {
              const converted = fixedPatterns.includes(dp.id);
              return (
                <div
                  key={dp.id}
                  className={`rounded-2xl border p-5 space-y-3 transition-all ${
                    converted
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30'
                      : 'border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">{dp.name}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        converted
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {converted ? 'Ethical UX ✓' : 'Dark Pattern'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {converted ? dp.ethicalUi : dp.badUi}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setFixedPatterns((prev) =>
                        prev.includes(dp.id) ? prev.filter((x) => x !== dp.id) : [...prev, dp.id],
                      )
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                      converted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 dark:bg-indigo-600 text-white hover:opacity-90'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {converted ? 'Đã chuyển sang thiết kế minh bạch' : 'Chuyển sang Ethical UX'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </LabShell>
  );
};
