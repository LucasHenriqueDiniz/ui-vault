import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type ThreeDButtonProps = {
  label?: ReactNode;
  onClick?: () => void;
  styleVariant?: 'solid2' | 'neon' | 'glass';
  variant?: 'normal' | 'primary' | 'danger' | 'success';
  faceColor?: string;
  depthColor?: string;
  textColor?: string;
};

export function ThreeDButton({
  label = '3D Action',
  onClick,
  styleVariant = 'solid2',
  variant = 'normal',
  faceColor = '#3b82f6',
  depthColor = '#1d4ed8',
  textColor = '#ffffff',
}: ThreeDButtonProps) {
  const baseShadow = '0 7px 0 color-mix(in srgb, var(--border-subtle) 72%, transparent), 0 10px 20px rgba(0, 0, 0, 0.22)';
  const hoverShadow = '0 5px 0 color-mix(in srgb, var(--border-subtle) 72%, transparent), 0 8px 16px rgba(0, 0, 0, 0.2)';
  const tapShadow = '0 2px 0 color-mix(in srgb, var(--border-subtle) 72%, transparent), 0 4px 10px rgba(0, 0, 0, 0.18)';

  return (
    <motion.button
      type="button"
      className={`three-d-button three-d-button-style-${styleVariant} three-d-button-tone-${variant}`}
      style={{
        ['--tdb-face' as string]: faceColor,
        ['--tdb-depth' as string]: depthColor,
        ['--tdb-text' as string]: textColor,
      }}
      initial={{ y: 0, scale: 1, boxShadow: baseShadow }}
      whileHover={{ y: 1, scale: 0.998, boxShadow: hoverShadow }}
      whileTap={{ y: 4, scale: 0.992, boxShadow: tapShadow }}
      transition={{ type: 'spring', stiffness: 360, damping: 24, mass: 0.6 }}
      onClick={onClick}
    >
      <span>{label}</span>
    </motion.button>
  );
}
