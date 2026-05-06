import { AnimatePresence, motion } from 'framer-motion';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState, type ReactNode } from 'react';

function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(' ');
}

export type ToggleOption = {
  value: string;
  label: string;
};

export interface HoverPreviewToggleRef {
  next: () => void;
  previous: () => void;
}

type HoverPreviewToggleProps = {
  option1: ReactNode;
  option2: ReactNode;
  currentSide: 'first' | 'second';
  onSideChange: (side: 'first' | 'second') => void;
  styleVariant?: 'pill' | 'button' | 'minimal' | 'primary' | 'ghost';
};

export const HoverPreviewToggle = forwardRef<HoverPreviewToggleRef, HoverPreviewToggleProps>(
  ({ option1, option2, currentSide, onSideChange, styleVariant = 'pill' }, ref) => {
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const [lineDirection, setLineDirection] = useState<'down' | 'up'>('down');
    const [clicked, setClicked] = useState(false);
    const [justCommitted, setJustCommitted] = useState(false);

    useEffect(() => {
      if (!clicked) return;
      const timer = setTimeout(() => setClicked(false), 220);
      return () => clearTimeout(timer);
    }, [clicked]);

    const labels = useMemo(() => [option1, option2], [option1, option2]);
    const safeCurrentIndex = currentSide === 'second' ? 1 : 0;
    const displayIndex = previewIndex ?? safeCurrentIndex;
    const displayLabel = labels[displayIndex] ?? labels[0] ?? '';
    const nextIndex = safeCurrentIndex === 0 ? 1 : 0;
    const option1Label = typeof option1 === 'string' ? option1 : 'Option 1';
    const option2Label = typeof option2 === 'string' ? option2 : 'Option 2';
    const currentAria = safeCurrentIndex === 0 ? option1Label : option2Label;

    useEffect(() => {
      if (!justCommitted) return;
      const timer = setTimeout(() => setJustCommitted(false), 260);
      return () => clearTimeout(timer);
    }, [justCommitted]);

    useEffect(() => {
      if (!justCommitted) return;
      setPreviewIndex(null);
    }, [safeCurrentIndex, justCommitted]);

    const next = useCallback(() => {
      onSideChange(safeCurrentIndex === 0 ? 'second' : 'first');
    }, [safeCurrentIndex, onSideChange]);

    const previous = useCallback(() => {
      onSideChange(safeCurrentIndex === 0 ? 'second' : 'first');
    }, [safeCurrentIndex, onSideChange]);

    useImperativeHandle(ref, () => ({ next, previous }), [next, previous]);

    const handleMouseEnter = () => {
      setLineDirection('down');
      setPreviewIndex(nextIndex);
    };

    const handleMouseLeave = () => {
      if (justCommitted) {
        return;
      }
      setLineDirection('up');
      setPreviewIndex(null);
    };

    const handleClick = () => {
      const targetIndex = previewIndex ?? nextIndex;
      onSideChange(targetIndex === 0 ? 'first' : 'second');
      setPreviewIndex(null);
      setJustCommitted(true);
      setClicked(true);
    };

    return (
      <motion.button
        type="button"
        className={cn(
          'lang-switcher',
          `lang-switcher-${styleVariant}`,
          previewIndex !== null && 'lang-switcher-previewing',
          clicked && 'lang-switcher-clicked'
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        aria-label={`Current value: ${currentAria}. Hover previews next, click confirms.`}
        whileTap={{ scale: 0.97, y: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 22 }}
      >
        <span className="lang-switcher-text" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${displayIndex}`}
              className="lang-switcher-line"
              initial={{ y: lineDirection === 'down' ? '-100%' : '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: lineDirection === 'down' ? '100%' : '-100%', opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {displayLabel}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.button>
    );
  }
);

HoverPreviewToggle.displayName = 'HoverPreviewToggle';

export const HoverPreviewSwitch = HoverPreviewToggle;
export default HoverPreviewToggle;
