import React, { useEffect, useState } from 'react';
import { ArrowRight, ShoppingCart, Sparkles } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface FigmaLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const FigmaLab5VariantsVariables: React.FC<FigmaLabProps> = ({ isCompleted, onComplete }) => {
  // Part 1: Orbit UI Component Set Variants (Ch.9 & Ch.17)
  const [variant, setVariant] = useState<'primary' | 'secondary' | 'ghost' | 'destructive'>('primary');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [state, setState] = useState<'default' | 'hover' | 'disabled'>('default');
  const [showLeadingIcon, setShowLeadingIcon] = useState(true);
  const [showTrailingIcon, setShowTrailingIcon] = useState(false);
  const [label, setLabel] = useState('Get Started');
  const [triedVariant, setTriedVariant] = useState(false);
  const [triedBoolean, setTriedBoolean] = useState(false);

  // Part 2: Variables & Conditional Logic (Ch.12)
  const [cartItemCount, setCartItemCount] = useState(0);
  const [checkoutResult, setCheckoutResult] = useState<'none' | 'empty-overlay' | 'checkout-screen'>('none');
  const [testedEmptyBranch, setTestedEmptyBranch] = useState(false);
  const [testedCheckoutBranch, setTestedCheckoutBranch] = useState(false);

  const allDone = triedVariant && triedBoolean && testedEmptyBranch && testedCheckoutBranch;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const handleCheckout = () => {
    if (cartItemCount > 0) {
      setCheckoutResult('checkout-screen');
      setTestedCheckoutBranch(true);
    } else {
      setCheckoutResult('empty-overlay');
      setTestedEmptyBranch(true);
    }
  };

  const variantClasses: Record<typeof variant, string> = {
    primary: 'bg-[#2563EB] text-white border-transparent',
    secondary: 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700',
    ghost: 'bg-transparent text-[#2563EB] border-transparent hover:bg-blue-50',
    destructive: 'bg-[#DC2626] text-white border-transparent',
  };

  const sizeClasses: Record<typeof size, string> = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-5 text-base',
  };

  const reset = () => {
    setVariant('primary');
    setSize('md');
    setState('default');
    setShowLeadingIcon(true);
    setShowTrailingIcon(false);
    setLabel('Get Started');
    setTriedVariant(false);
    setTriedBoolean(false);
    setCartItemCount(0);
    setCheckoutResult('none');
    setTestedEmptyBranch(false);
    setTestedCheckoutBranch(false);
  };

  return (
    <LabShell
      title="Figma Lab 5: Component Variants & Variables Conditional Logic"
      subtitle="Chapter 9, 12 & 17: Cấu hình Orbit UI Button Component Set (Variants + Boolean Properties) và chạy Prototype dùng biến số CartItemCount với rẽ nhánh If / Else."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab5-variants-variables.md"
      getExportMarkdown={() =>
        `# Figma Variants & Variables Spec\n- Button Props: Variant=${variant}, Size=${size}, State=${state}, LeadingIcon=${showLeadingIcon}, TrailingIcon=${showTrailingIcon}\n- Variable CartItemCount=${cartItemCount} -> Branch: ${checkoutResult}\n`
      }
      hints={[
        'Đổi Variant (Primary/Secondary/Ghost/Destructive) và bật/tắt Boolean Property (Leading/Trailing Icon) để thấy cách giảm hàng chục biến thể dư thừa.',
        'Ở Phần 2: Bấm "Proceed to Checkout" lúc CartItemCount = 0 (nhánh Else -> Empty Overlay), rồi bấm "+" tăng số lượng > 0 và bấm Checkout lại (nhánh If -> Checkout Screen).',
      ]}
      missions={[
        { id: 'vv1', label: 'Đổi Variant & Size của Orbit UI Button Component', done: triedVariant },
        { id: 'vv2', label: 'Bật/tắt Boolean Property (Icon trái/phải)', done: triedBoolean },
        { id: 'vv3', label: 'Chạy nhánh Else khi CartItemCount = 0', done: testedEmptyBranch },
        { id: 'vv4', label: 'Tăng CartItemCount > 0 & chạy nhánh If sang Checkout', done: testedCheckoutBranch },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Part 1: Component Variants */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            Phần 1 • Component Set: Orbit UI Button (Ch.9 & 17)
          </div>

          {/* Live Component Stage */}
          <div className="h-32 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
            <button
              type="button"
              disabled={state === 'disabled'}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border font-bold transition-all ${variantClasses[variant]} ${sizeClasses[size]} ${
                state === 'hover' ? 'brightness-90 scale-[1.02] shadow-md' : ''
              } ${state === 'disabled' ? 'opacity-45 cursor-not-allowed' : ''}`}
            >
              {showLeadingIcon && <Sparkles className="h-4 w-4" />}
              <span>{label}</span>
              {showTrailingIcon && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold mb-1">Variant</label>
              <select
                value={variant}
                onChange={(e) => {
                  setVariant(e.target.value as typeof variant);
                  setTriedVariant(true);
                }}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2"
              >
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="ghost">Ghost</option>
                <option value="destructive">Destructive</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">Size</label>
              <select
                value={size}
                onChange={(e) => {
                  setSize(e.target.value as typeof size);
                  setTriedVariant(true);
                }}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2"
              >
                <option value="sm">Small (32px)</option>
                <option value="md">Medium (40px)</option>
                <option value="lg">Large (48px)</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">State</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value as typeof state)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-2"
              >
                <option value="default">Default</option>
                <option value="hover">Hover</option>
                <option value="disabled">Disabled</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">Text Property (Override)</label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1 text-xs">
            <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={showLeadingIcon}
                onChange={() => {
                  setShowLeadingIcon((v) => !v);
                  setTriedBoolean(true);
                }}
                className="accent-violet-600"
              />
              Boolean: Show Leading Icon
            </label>
            <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={showTrailingIcon}
                onChange={() => {
                  setShowTrailingIcon((v) => !v);
                  setTriedBoolean(true);
                }}
                className="accent-violet-600"
              />
              Boolean: Show Trailing Icon
            </label>
          </div>
        </div>

        {/* Part 2: Variables & Conditional Logic */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Phần 2 • Variables & Conditional Logic (Ch.12.2–12.3)
          </div>

          {/* Live Variable Monitor */}
          <div className="rounded-xl bg-slate-950 text-emerald-300 p-3.5 font-mono text-xs space-y-1">
            <div className="text-[10px] text-slate-400">LOCAL NUMBER VARIABLE</div>
            <div className="flex items-center justify-between">
              <span>CartItemCount = <strong className="text-amber-300 text-sm">{cartItemCount}</strong></span>
              <span className="text-slate-400">if (CartItemCount &gt; 0)</span>
            </div>
          </div>

          {/* Interactive Cart Counter */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <ShoppingCart className="h-4 w-4 text-indigo-600" /> Giỏ hàng Prototype
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCartItemCount((c) => Math.max(0, c - 1))}
                  className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold hover:bg-slate-200"
                >
                  −
                </button>
                <span className="font-mono font-bold w-6 text-center">{cartItemCount}</span>
                <button
                  type="button"
                  onClick={() => setCartItemCount((c) => c + 1)}
                  className="h-8 w-8 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              Proceed to Checkout (Chạy Conditional Logic)
            </button>

            {checkoutResult === 'empty-overlay' && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200">
                <strong>Else Branch → Open Overlay: "Empty Cart"</strong>
                <p className="mt-1">Giỏ hàng đang có 0 sản phẩm. Hãy bấm nút "+" (Set Variable) rồi thử lại!</p>
              </div>
            )}
            {checkoutResult === 'checkout-screen' && (
              <div className="rounded-xl border border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs text-emerald-900 dark:text-emerald-200">
                <strong>If Branch → Navigate to "Checkout Screen" ✅</strong>
                <p className="mt-1">Đang thanh toán {cartItemCount} sản phẩm — chỉ cần 1 luồng Prototype thay vì vẽ 10 màn hình tĩnh!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
