import { useEffect } from 'react';

interface ShortcutHandlers {
  disabled?: boolean;
  onOpenSearch: () => void;
  onEscape: () => void;
  onPrevItem?: () => void;
  onNextItem?: () => void;
}

export function useKeyboardShortcuts({
  disabled = false,
  onOpenSearch,
  onEscape,
  onPrevItem,
  onNextItem,
}: ShortcutHandlers) {
  useEffect(() => {
    if (disabled) return;
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
        return;
      }

      if (e.key === 'Escape') {
        onEscape();
        return;
      }

      if (!isInput && e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        onOpenSearch();
        return;
      }

      if (!isInput && e.altKey && e.key === 'ArrowLeft' && onPrevItem) {
        e.preventDefault();
        onPrevItem();
      } else if (!isInput && e.altKey && e.key === 'ArrowRight' && onNextItem) {
        e.preventDefault();
        onNextItem();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [disabled, onOpenSearch, onEscape, onPrevItem, onNextItem]);
}
