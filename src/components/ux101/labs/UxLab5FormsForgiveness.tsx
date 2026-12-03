import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertTriangle } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface UxLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const UxLab5FormsForgiveness: React.FC<UxLabProps> = ({ isCompleted, onComplete }) => {
  const [fixes, setFixes] = useState({
    allowPasteShowPw: false,
    emailTypoHelp: false,
    forgivingPhone: false,
    noAutoDecimal: false,
    smartDob: false,
    preserveAndHighlight: false,
  });

  const [email, setEmail] = useState('nam.nguyen@gmail.con');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [phone, setPhone] = useState('+84 912-345-678');
  const [amount, setAmount] = useState('150000');
  const [dobDay, setDobDay] = useState('15');
  const [dobMonth, setDobMonth] = useState('08');
  const [dobYear, setDobYear] = useState('1996');
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [testedSubmit, setTestedSubmit] = useState(false);

  const enabledFixesCount = Object.values(fixes).filter(Boolean).length;
  const allFixesOn = enabledFixesCount === 6;
  const allDone = allFixesOn && testedSubmit;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const toggleFix = (k: keyof typeof fixes) => {
    setFixes((prev) => ({ ...prev, [k]: !prev[k] }));
    setSubmitMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTestedSubmit(true);
    if (!fixes.preserveAndHighlight && !password) {
      // Bad UX: wipes the entire form!
      setEmail('');
      setPhone('');
      setAmount('');
      setSubmitMsg('❌ Ác mộng (#45): Thiếu mật khẩu -> Hệ thống XÓA SẠCH cả Form & chỉ báo "Error"!');
      return;
    }
    if (!password) {
      setSubmitMsg('⚠️ Chuẩn (#52): Giữ nguyên dữ liệu đã nhập và chỉ đích danh ô Mật khẩu đang trống.');
      return;
    }
    setSubmitMsg('✅ Form vượt qua kiểm định 7 nguyên tắc Will Grant (#39–#60)!');
  };

  const reset = () => {
    setFixes({
      allowPasteShowPw: false,
      emailTypoHelp: false,
      forgivingPhone: false,
      noAutoDecimal: false,
      smartDob: false,
      preserveAndHighlight: false,
    });
    setEmail('nam.nguyen@gmail.con');
    setPassword('');
    setPhone('+84 912-345-678');
    setAmount('150000');
    setSubmitMsg(null);
    setTestedSubmit(false);
  };

  const phoneRejected = !fixes.forgivingPhone && /[^0-9]/.test(phone);
  const emailHasTypo = email.endsWith('gmail.con');

  return (
    <LabShell
      title="UX Lab 5: Forms & User Data Forgiveness Lab"
      subtitle="Thực nghiệm Nguyên tắc #39–#60: Từng bước bật 6 bản vá Will Grant để biến một Form ác mộng (chặn Paste, lỗi SĐT, tự chèn .00, xóa sạch form) thành Form chuẩn mực."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="ux101-lab5-forms.md"
      getExportMarkdown={() =>
        `# UX Lab 5 — Form Forgiveness Audit\n- Fixes enabled: ${enabledFixesCount}/6\n- Form tested: ${testedSubmit}\n`
      }
      hints={[
        'Thử bấm "Gửi Form" khi chưa bật các bản vá để trải nghiệm nỗi đau bị xóa trắng form (#45) và từ chối SĐT có dấu gạch/cộng (#55).',
        'Bật đủ cả 6 công tắc bên trái, sau đó nhập mật khẩu và bấm "Gửi Form" để hoàn thành Lab.',
      ]}
      missions={[
        { id: 'f1', label: 'Bật đủ 6/6 bản vá Form Forgiveness (#39–#60)', done: allFixesOn },
        { id: 'f2', label: 'Kiểm thử gửi Form sau khi nâng cấp', done: testedSubmit },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {/* 6 Fix switches */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              6 Công Tắc Sửa Lỗi Form ({enabledFixesCount}/6)
            </h3>
            <button
              type="button"
              onClick={() =>
                setFixes({
                  allowPasteShowPw: true,
                  emailTypoHelp: true,
                  forgivingPhone: true,
                  noAutoDecimal: true,
                  smartDob: true,
                  preserveAndHighlight: true,
                })
              }
              className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Bật tất cả
            </button>
          </div>

          {(
            [
              ['allowPasteShowPw', '#40–#42: Cho phép Paste + nút Hiện mật khẩu'],
              ['emailTypoHelp', '#43: Không tự regex gắt + gợi ý sửa gmail.con'],
              ['forgivingPhone', '#55: Chấp nhận SĐT tự do (+84, khoảng trắng, gạch)'],
              ['noAutoDecimal', '#59: Bỏ bẫy tự chèn .00 làm gõ 100 thành 1.00'],
              ['smartDob', '#56: Ngày sinh dùng dropdown Ngày/Tháng + ô Năm'],
              ['preserveAndHighlight', '#45 & #52: Giữ dữ liệu khi lỗi & chỉ đích danh ô sai'],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer text-xs transition-colors ${
                fixes[key]
                  ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
            >
              <input
                type="checkbox"
                checked={fixes[key]}
                onChange={() => toggleFix(key)}
                className="mt-0.5 accent-emerald-600"
              />
              <span className="font-medium text-slate-700 dark:text-slate-200">{label}</span>
            </label>
          ))}
        </div>

        {/* Live Interactive Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Biểu mẫu Trực tiếp ({allFixesOn ? '✅ Chuẩn Will Grant' : '⚠️ Đang có lỗi UX'})
          </h3>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
            />
            {fixes.emailTypoHelp && emailHasTypo && (
              <div className="mt-1 flex items-center gap-2 text-xs text-amber-700 dark:text-amber-300">
                <span>Ý bạn là <strong>nam.nguyen@gmail.com</strong>?</span>
                <button
                  type="button"
                  onClick={() => setEmail('nam.nguyen@gmail.com')}
                  className="underline font-bold"
                >
                  Sửa ngay
                </button>
              </div>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Mật khẩu {!fixes.allowPasteShowPw && <span className="text-rose-500">(Đang chặn Paste!)</span>}
            </label>
            <div className="relative">
              <input
                type={fixes.allowPasteShowPw && showPw ? 'text' : 'password'}
                value={password}
                onPaste={(e) => {
                  if (!fixes.allowPasteShowPw) {
                    e.preventDefault();
                    setSubmitMsg('❌ Bad UX (#42): Chặn Paste phá hủy người dùng Password Manager!');
                  }
                }}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập hoặc dán mật khẩu..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 pr-10 text-sm"
              />
              {fixes.allowPasteShowPw && (
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  aria-label="Hiện/ẩn mật khẩu"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              )}
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Số điện thoại (type="tel")
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full rounded-xl border px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 ${
                phoneRejected ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {phoneRejected ? (
              <p className="mt-1 text-xs text-rose-600">
                ❌ Lỗi gắt (#55): Chỉ được nhập 10 chữ số liền nhau, cấm dấu + và khoảng trắng!
              </p>
            ) : (
              <p className="mt-1 text-xs text-emerald-600">
                ✅ Chấp nhận mọi định dạng SĐT, backend tự chuẩn hóa (strip spaces/dashes).
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Currency */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Số tiền chuyển khoản (VNĐ)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={fixes.noAutoDecimal ? amount : `${amount}.00`}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ''))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono"
              />
              {!fixes.noAutoDecimal && (
                <p className="mt-1 text-[11px] text-rose-600">❌ Tự chèn .00 gây nhập sai gấp 100 lần (#59).</p>
              )}
            </div>

            {/* DOB */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Ngày sinh (#56)
              </label>
              {!fixes.smartDob ? (
                <input
                  type="date"
                  defaultValue="1996-08-15"
                  className="w-full rounded-xl border border-rose-300 bg-rose-50/40 dark:bg-slate-800 px-3 py-2 text-sm"
                />
              ) : (
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={dobDay}
                    onChange={(e) => setDobDay(e.target.value)}
                    placeholder="DD"
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-2 text-xs text-center font-mono"
                  />
                  <select
                    value={dobMonth}
                    onChange={(e) => setDobMonth(e.target.value)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-1.5 py-2 text-xs"
                  >
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                        Th.{i + 1}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={dobYear}
                    onChange={(e) => setDobYear(e.target.value)}
                    placeholder="YYYY"
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-2 text-xs text-center font-mono"
                  />
                </div>
              )}
            </div>
          </div>

          {submitMsg && (
            <div className="flex items-start gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-xs font-medium text-slate-800 dark:text-slate-100">
              {submitMsg.startsWith('✅') ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              )}
              <span>{submitMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            Kiểm thử Gửi Biểu Mẫu
          </button>
        </form>
      </div>
    </LabShell>
  );
};
