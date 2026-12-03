import React, { useState } from 'react';
import { ArrowLeft, Puzzle, Sparkles, BookOpen } from 'lucide-react';
import { FIGMA_PLUGINS, FREE_ICON_LIBRARIES } from '../../data/figma';

interface FigmaPluginsViewProps {
  onNavigate: (hash: string) => void;
}

const DAILY_RESOURCES = [
  { name: 'Mobbin', role: 'Thư viện hàng trăm nghìn màn hình thật từ các app hàng đầu (Airbnb, Stripe, Linear...)', tag: 'UI Patterns' },
  { name: 'Screenlane', role: 'Cập nhật luồng Onboarding, Checkout, Empty State chuẩn mực mỗi tuần', tag: 'Mobile Flows' },
  { name: 'Awwwards', role: 'Nguồn cảm hứng bố cục web, motion và typography sáng tạo', tag: 'Web Design' },
  { name: 'Figma Config (YouTube)', role: 'Các bài nói chuyện cập nhật tính năng & tư duy hệ thống từ đội ngũ Figma', tag: 'Mastery' },
];

const RECOMMENDED_BOOKS = [
  { title: 'Don’t Make Me Think', author: 'Steve Krug', note: 'Kinh thánh về khả năng sử dụng (Usability) và thiết kế web trực quan.' },
  { title: 'The Design of Everyday Things', author: 'Don Norman', note: 'Hiểu sâu về Affordance, Signifier, Feedback và Mô hình tâm trí.' },
  { title: 'Refactoring UI', author: 'Adam Wathan & Steve Schoger', note: 'Chiến thuật cụ thể để thiết kế UI đẹp, sắc nét cho Developer & Designer.' },
  { title: 'Designing Interfaces', author: 'Jenifer Tidwell', note: 'Bách khoa toàn thư về các mẫu thiết kế tương tác UI.' },
];

export const FigmaPluginsView: React.FC<FigmaPluginsViewProps> = ({ onNavigate }) => {
  const [cat, setCat] = useState<'All' | 'Assets' | 'Systems & Handoff' | 'Accessibility' | 'Workflow'>('All');

  const filtered = cat === 'All' ? FIGMA_PLUGINS : FIGMA_PLUGINS.filter((p) => p.category === cat);

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-14">
      <div className="rounded-3xl border border-sky-200 dark:border-sky-900/60 bg-white dark:bg-slate-900 p-6 space-y-3">
        <button
          type="button"
          onClick={() => onNavigate('#/figma')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Figma
        </button>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
          <Puzzle className="h-4 w-4" /> CHAPTER 19 & 20 • PLUGINS, ICON KITS & TÀI NGUYÊN NÂNG TRÌNH
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          8 Must-Have Plugins, 5 Bộ Icon Miễn Phí & Thói Quen Daily Looking
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Mở rộng sức mạnh Figma đúng chỗ — chỉ cài plugin thực sự tiết kiệm giờ làm việc mỗi ngày.
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {(['All', 'Assets', 'Systems & Handoff', 'Accessibility', 'Workflow'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                cat === c
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c === 'All' ? 'Tất cả (8)' : c}
            </button>
          ))}
        </div>
      </div>

      {/* 8 Plugins */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((pl) => (
          <div
            key={pl.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{pl.name}</h2>
              <span className="rounded-md bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300">
                {pl.category}
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{pl.description}</p>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-[11px] text-slate-600 dark:text-slate-300">
              <strong>Khi nào dùng:</strong> {pl.whenToUse}
            </div>
          </div>
        ))}
      </div>

      {/* 5 Free Icon Kits */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-emerald-500" /> 5 Bộ Icon Miễn Phí Tốt Nhất Cho Figma (Ch.7.4)
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FREE_ICON_LIBRARIES.map((lib) => (
            <div key={lib.name} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900 dark:text-white">{lib.name}</span>
                <span className="font-mono text-[10px] font-bold text-emerald-600">{lib.count}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{lib.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Looking & 4 Books */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            👀 Thói quen "Daily Looking" 10 phút mỗi ngày (Ch.20.3)
          </h3>
          <div className="space-y-2">
            {DAILY_RESOURCES.map((r) => (
              <div key={r.name} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{r.name}</span>
                  <span className="text-[10px] font-semibold text-slate-400">{r.tag}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{r.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <BookOpen className="h-4 w-4 text-amber-500" /> 4 Cuốn Sách Nên Đọc Tiếp (Ch.20.4)
          </div>
          <div className="space-y-2">
            {RECOMMENDED_BOOKS.map((b) => (
              <div key={b.title} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {b.title} <span className="font-normal text-slate-400">— {b.author}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{b.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
