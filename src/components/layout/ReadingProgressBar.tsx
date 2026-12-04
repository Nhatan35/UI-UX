import React, { useEffect, useState } from 'react';
import type { TrackId } from '../../types/curriculum';

interface ReadingProgressBarProps {
  activeTrack: TrackId;
  visible: boolean;
}

export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = ({ activeTrack, visible }) => {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!visible) {
      setPct(0);
      return;
    }
    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setPct(Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [visible]);

  if (!visible) return null;

  const barGradient =
    activeTrack === 'ux101'
      ? 'from-amber-500 to-orange-500'
      : activeTrack === 'figma'
      ? 'from-emerald-500 to-teal-500'
      : activeTrack === 'db'
      ? 'from-cyan-500 to-sky-500'
      : activeTrack === 'backend'
      ? 'from-violet-500 to-purple-500'
      : activeTrack === 'restapi'
      ? 'from-rose-500 to-pink-500'
      : 'from-indigo-500 to-violet-500';

  return (
    <div
      className="fixed top-15 left-0 right-0 z-30 h-1 bg-slate-200/60 dark:bg-slate-800/70 pointer-events-none"
      role="progressbar"
      aria-label="Tiến độ đọc bài hiện tại"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full bg-gradient-to-r ${barGradient} transition-[width] duration-150 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};
