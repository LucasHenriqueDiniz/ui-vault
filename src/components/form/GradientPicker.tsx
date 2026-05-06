import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ColorPicker } from './ColorPicker';

type GradientPickerProps = {
  label: string;
  angle: number;
  startColor: string;
  endColor: string;
  onAngleChange: (value: number) => void;
  onStartColorChange: (value: string) => void;
  onEndColorChange: (value: string) => void;
};

export function GradientPicker({
  label,
  angle,
  startColor,
  endColor,
  onAngleChange,
  onStartColorChange,
  onEndColorChange,
}: GradientPickerProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', click);
    return () => document.removeEventListener('mousedown', click);
  }, []);

  const gradientValue = useMemo(
    () => `linear-gradient(${angle}deg, ${startColor} 0%, ${endColor} 100%)`,
    [angle, startColor, endColor]
  );

  const presets = [
    { a: 135, s: '#0e9aa7', e: '#164169' },
    { a: 125, s: '#ff7a18', e: '#af002d' },
    { a: 160, s: '#7f5af0', e: '#2cb67d' },
    { a: 90, s: '#06b6d4', e: '#3b82f6' },
  ];

  return (
    <div className="form-field gradient-picker-wrap" ref={wrapRef}>
      <span className="form-label">{label}</span>
      <button type="button" className="gradient-picker-trigger" onClick={() => setOpen(v => !v)}>
        <span className="gradient-picker-mini" style={{ background: gradientValue }} />
        <span className="gradient-picker-text">{angle}deg</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="gradient-picker-dropdown"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            <div className="gradient-preview" style={{ background: gradientValue }} />
            <div className="gradient-controls">
              <ColorPicker label="Start" value={startColor} onChange={onStartColorChange} debounceMs={0} />
              <ColorPicker label="End" value={endColor} onChange={onEndColorChange} debounceMs={0} />
            </div>
            <label className="gradient-angle">
              <span>Angle: {angle}deg</span>
              <input type="range" min={0} max={360} step={1} value={angle} onChange={e => onAngleChange(Number(e.target.value))} />
            </label>
            <div className="gradient-presets">
              {presets.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  className="gradient-preset"
                  style={{ background: `linear-gradient(${p.a}deg, ${p.s} 0%, ${p.e} 100%)` }}
                  onClick={() => {
                    onAngleChange(p.a);
                    onStartColorChange(p.s);
                    onEndColorChange(p.e);
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
