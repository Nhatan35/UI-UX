import React, { useEffect, useState } from 'react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const UxLab1ComplexityTypeA11y: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  const [audienceMode, setAudienceMode] = useState<'consumer' | 'expert'>('consumer');
  const [toggledExpert, setToggledExpert] = useState(false);

  const [fontMode, setFontMode] = useState<'web-fout' | 'system'>('web-fout');
  const [foutLoading, setFoutLoading] = useState(false);
  const [testedFont, setTestedFont] = useState(false);

  const [flatAffordance, setFlatAffordance] = useState<'flat-bad' | 'affordance-good'>('flat-bad');
  const [fixedFlat, setFixedFlat] = useState(false);

  const [linkMode, setLinkMode] = useState<'bad' | 'good'>('bad');
  const [fixedLinks, setFixedLinks] = useState(false);

  const [tabStep, setTabStep] = useState(0);
  const [inspectedTab, setInspectedTab] = useState(false);

  const allDone = toggledExpert && testedFont && fixedFlat && fixedLinks && inspectedTab;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const triggerFout = () => {
    setFontMode('web-fout');
    setFoutLoading(true);
    setTimeout(() => setFoutLoading(false), 1100);
  };

  const reset = () => {
    setAudienceMode('consumer');
    setToggledExpert(false);
    setFontMode('web-fout');
    setTestedFont(false);
    setFlatAffordance('flat-bad');
    setFixedFlat(false);
    setLinkMode('bad');
    setFixedLinks(false);
    setTabStep(0);
    setInspectedTab(false);
  };

  const tabItems = ['1. Skip to content (#68)', '2. Logo Trang chủ', '3. Ô tìm kiếm', '4. Nút Đăng nhập', '5. CTA chính'];

  return (
    <LabShell
      title="UX Lab 1: Complexity, Typography & Screen Reader Link-Skim"
      subtitle="Thực nghiệm Nguyên tắc #01–#11 & #64–#73: Khác biệt giao diện Consumer vs. Expert, System Font vs. FOUT, Flat Design Affordance và Link tách ngữ cảnh."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab1-report.md"
      getExportMarkdown={() =>
        `# UX Lab 1 Audit Report\n- Audience mode tested: ${audienceMode}\n- Font mode: ${fontMode}\n- Affordance mode: ${flatAffordance}\n- Screen Reader Link mode: ${linkMode}\n- Tab order steps inspected: ${tabStep + 1}/${tabItems.length}\n`
      }
      hints={[
        'Chuyển đổi sang chế độ Expert High-Density (#4) để thấy vì sao công cụ chuyên gia (như Bloomberg/Figma) cần mật độ thông tin dày thay vì quá thoáng.',
        'So sánh System Font Stack (#9) với Web Font có độ trễ FOUT — System Font tải 0ms và đồng bộ 100% với hệ điều hành.',
        'Chuyển danh sách link của trình đọc màn hình sang dạng rõ nghĩa (#67) để thấy người khiếm thị không bị mù mờ bởi 4 chữ "Click here".',
      ]}
      missions={[
        { id: 'm1', label: 'So sánh UI Consumer (#3) vs. Expert (#4)', done: toggledExpert },
        { id: 'm2', label: 'Chuyển từ Web Font FOUT sang System Font (#9)', done: testedFont },
        { id: 'm3', label: 'Bật Affordance chống lỗi Flat Design (#65)', done: fixedFlat },
        { id: 'm4', label: 'Sửa danh sách Link cho Screen Reader (#67)', done: fixedLinks },
        { id: 'm5', label: 'Kiểm tra thứ tự Focus Tab Order (#71)', done: inspectedTab },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Consumer vs Expert (#3-#4) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Đơn giản (#3) vs. Phức tạp cho Chuyên gia (#4)
            </h3>
            <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setAudienceMode('consumer')}
                className={`rounded-md px-2.5 py-1 font-semibold ${
                  audienceMode === 'consumer' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Consumer
              </button>
              <button
                type="button"
                onClick={() => {
                  setAudienceMode('expert');
                  setToggledExpert(true);
                }}
                className={`rounded-md px-2.5 py-1 font-semibold ${
                  audienceMode === 'expert' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Expert (High-Density)
              </button>
            </div>
          </div>

          {audienceMode === 'consumer' ? (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-5 text-center space-y-3">
              <div className="text-xs text-slate-500">Chuyến bay nhanh nhất hôm nay</div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white">HAN → SGN • 1.450.000đ</div>
              <button type="button" className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white">
                Đặt vé ngay
              </button>
              <p className="text-[11px] text-slate-500">Tốt cho khách phổ thông: 1 lựa chọn rõ ràng, tối thiểu tải nhận thức.</p>
            </div>
          ) : (
            <div className="rounded-xl bg-slate-950 text-emerald-300 p-3 font-mono text-[11px] space-y-1.5">
              <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-1">
                <span>FLT</span><span>DEP/ARR</span><span>GATE</span><span>LOAD</span><span>FARE</span>
              </div>
              <div className="flex justify-between"><span>VN213</span><span>08:00→10:10</span><span>G12</span><span>94%</span><span>1.45M</span></div>
              <div className="flex justify-between"><span>VJ129</span><span>08:35→10:45</span><span>G04</span><span>88%</span><span>1.19M</span></div>
              <div className="flex justify-between text-amber-300"><span>QH205</span><span>09:10→11:20</span><span>G07</span><span>61%</span><span>1.32M</span></div>
              <div className="pt-1 text-[10px] text-slate-400">
                Tốt cho đại lý/chuyên gia dùng 8h/ngày: quét 4 chuyến + tải trọng cùng lúc không cần bấm qua 4 trang.
              </div>
            </div>
          )}
        </div>

        {/* 2. System Font vs Web Font FOUT (#8-#11) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              2. System Font Stack (#9) & Cỡ chữ 16px (#11)
            </h3>
            <div className="flex gap-1.5 text-xs">
              <button
                type="button"
                onClick={triggerFout}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  fontMode === 'web-fout' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                Web Font (FOUT)
              </button>
              <button
                type="button"
                onClick={() => {
                  setFontMode('system');
                  setFoutLoading(false);
                  setTestedFont(true);
                }}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  fontMode === 'system' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                System Font (0ms)
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-500">
                {fontMode === 'system'
                  ? 'font-family: -apple-system, Segoe UI, Roboto, sans-serif'
                  : foutLoading
                  ? '⏳ Đang tải CustomFont.woff2 (420KB)... nhấp nháy layout!'
                  : 'CustomFont.woff2 (3 họ chữ, cỡ 12px khó đọc)'}
              </span>
              <span className={`font-mono font-bold ${fontMode === 'system' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {fontMode === 'system' ? '0ms • 16px / 1.5' : '1100ms • FOUT'}
              </span>
            </div>
            <p
              className={`transition-all ${
                fontMode === 'system'
                  ? 'text-[16px] leading-[1.5] text-slate-800 dark:text-slate-100'
                  : foutLoading
                  ? 'font-serif text-[12px] leading-tight text-slate-400 blur-[0.6px]'
                  : 'font-serif text-[13px] leading-tight text-slate-700 dark:text-slate-300'
              }`}
            >
              Văn bản thân bài cần tối thiểu 16px và line-height 1.5 (#11). System Font tải tức thì, tiết kiệm băng thông di động và khớp hoàn toàn với hệ điều hành của người dùng (#9).
            </p>
          </div>
        </div>

        {/* 3. Flat Design Affordance (#65) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3. Cứu nguy Flat Design thiếu Affordance (#65)
            </h3>
            <button
              type="button"
              onClick={() => {
                setFlatAffordance((v) => (v === 'flat-bad' ? 'affordance-good' : 'flat-bad'));
                setFixedFlat(true);
              }}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-700"
            >
              {flatAffordance === 'flat-bad' ? 'Bật Affordance chuẩn' : 'Xem lại Flat lỗi'}
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <p className="text-xs text-slate-500">
              {flatAffordance === 'flat-bad'
                ? '❌ Đố bạn biết chữ nào là tiêu đề, chữ nào là nút bấm được?'
                : '✅ Rõ ngay tức thì: Nút chính có nền đặc + đổ bóng nhẹ, link có gạch chân, badge là nhãn tĩnh.'}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="text-slate-700 dark:text-slate-200 font-medium">Trạng thái: Đang xử lý</span>
              {flatAffordance === 'flat-bad' ? (
                <>
                  <span className="text-slate-500">Hủy đơn hàng</span>
                  <span className="text-slate-600 dark:text-slate-300">Xác nhận thanh toán</span>
                  <span className="text-slate-500">Xem chính sách hoàn tiền</span>
                </>
              ) : (
                <>
                  <button type="button" className="rounded-lg border border-rose-300 dark:border-rose-700 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50">
                    Hủy đơn hàng
                  </button>
                  <button type="button" className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700">
                    Xác nhận thanh toán
                  </button>
                  <a href="#/ux101/lab/1" onClick={(e) => e.preventDefault()} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 underline underline-offset-2">
                    Xem chính sách hoàn tiền
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 4. Screen Reader Link-Skim (#67) & Tab Order (#71) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              4. Screen Reader Link-Skim (#67) & Tab Order (#71)
            </h3>
            <button
              type="button"
              onClick={() => {
                setLinkMode((m) => (m === 'bad' ? 'good' : 'bad'));
                setFixedLinks(true);
              }}
              className="rounded-lg bg-amber-600 px-3 py-1 text-xs font-bold text-white hover:bg-amber-700"
            >
              {linkMode === 'bad' ? 'Sửa tên Link rõ nghĩa' : 'Xem dạng "Click here" lỗi'}
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 text-slate-100 p-3.5 text-xs space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-amber-400">
              🔊 VoiceOver / NVDA — Danh sách liên kết trên trang:
            </div>
            {linkMode === 'bad' ? (
              <ul className="space-y-1 text-rose-300 font-mono">
                <li>• Link: "Click here"</li>
                <li>• Link: "Read more"</li>
                <li>• Link: "Here"</li>
                <li>• Link: "More info"</li>
              </ul>
            ) : (
              <ul className="space-y-1 text-emerald-300 font-mono">
                <li>• Link: "Tải báo cáo tài chính Quý 4 (PDF, 2.1MB)"</li>
                <li>• Link: "Xem biểu phí gói doanh nghiệp"</li>
                <li>• Link: "Đọc hướng dẫn bảo mật 2 lớp"</li>
                <li>• Link: "Liên hệ đội ngũ hỗ trợ kỹ thuật"</li>
              </ul>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Mô phỏng nhấn phím Tab (#68, #71):
              </span>
              <button
                type="button"
                onClick={() => {
                  setTabStep((s) => (s + 1) % tabItems.length);
                  setInspectedTab(true);
                }}
                className="rounded-lg border border-indigo-300 dark:border-indigo-700 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
              >
                Nhấn Tab → ({tabStep + 1}/{tabItems.length})
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tabItems.map((item, idx) => (
                <span
                  key={item}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all ${
                    idx === tabStep
                      ? 'bg-indigo-600 text-white ring-2 ring-indigo-300 font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
