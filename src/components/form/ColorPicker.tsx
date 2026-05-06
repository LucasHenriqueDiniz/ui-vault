import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

/* --- HSV utils --- */
function hsvToHex(h: number, s: number, v: number): string {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d + 6) % 6 * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { h, s: max === 0 ? 0 : d / max, v: max };
}

const PRESETS = [
  '#e53e3e','#dd6b20','#d69e2e','#38a169','#319795','#3182ce','#5b6eff',
  '#805ad5','#d53f8c','#1a202c','#2d3748','#4a5568','#718096','#a0aec0',
  '#e2e8f0','#ffffff',
];

/* ========================================
   ColorPicker — compact trigger + dropdown
   ======================================== */
type ColorPickerProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  debounceMs?: number;
};

export function ColorPicker({ label, value, onChange, debounceMs = 150 }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);

  const hsv = hexToHsv(value);
  const [hue, setHue] = useState(hsv.h);
  const [sat, setSat] = useState(hsv.s);
  const [val, setVal] = useState(hsv.v);
  const [draggingSV, setDraggingSV] = useState(false);
  const [draggingHue, setDraggingHue] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const internalHexRef = useRef<string | null>(null);

  const currentHex = hsvToHex(hue, sat, val);

  useEffect(() => {
    if (debounceMs <= 0) {
      internalHexRef.current = currentHex.toLowerCase();
      onChange(currentHex);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      internalHexRef.current = currentHex.toLowerCase();
      onChange(currentHex);
    }, debounceMs);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [currentHex, onChange, debounceMs]);

  useEffect(() => {
    if (draggingSV || draggingHue) return;
    const incoming = value.toLowerCase();
    if (internalHexRef.current && incoming === internalHexRef.current) {
      internalHexRef.current = null;
      return;
    }
    const h = hexToHsv(value);
    const current = hsvToHex(hue, sat, val).toLowerCase();
    if (current === incoming) return;
    setHue(h.h);
    setSat(h.s);
    setVal(h.v);
  }, [value, draggingSV, draggingHue, hue, sat, val]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', click);
    return () => document.removeEventListener('mousedown', click);
  }, []);

  /* ---- Drag handlers for SV box ---- */
  const updateSV = useCallback((clientX: number, clientY: number) => {
    const el = svRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const s = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const v = 1 - Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    setSat(s);
    setVal(v);
  }, []);

  const setHueFromPointer = useCallback((clientX: number, track: HTMLElement) => {
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setHue(Math.round(ratio * 360));
  }, []);

  useEffect(() => {
    if (!draggingSV) return;
    const move = (e: MouseEvent) => updateSV(e.clientX, e.clientY);
    const up = () => setDraggingSV(false);
    const touchMove = (e: TouchEvent) => {
      e.preventDefault();
      updateSV(e.touches[0].clientX, e.touches[0].clientY);
    };
    const touchEnd = () => setDraggingSV(false);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    document.addEventListener('touchmove', touchMove, { passive: false });
    document.addEventListener('touchend', touchEnd);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      document.removeEventListener('touchmove', touchMove);
      document.removeEventListener('touchend', touchEnd);
    };
  }, [draggingSV, updateSV]);

  useEffect(() => {
    if (!draggingHue) return;
    const move = (e: MouseEvent) => {
      const el = hueRef.current;
      if (!el) return;
      setHueFromPointer(e.clientX, el);
    };
    const up = () => setDraggingHue(false);
    const touchMove = (e: TouchEvent) => {
      e.preventDefault();
      const el = hueRef.current;
      if (!el) return;
      setHueFromPointer(e.touches[0].clientX, el);
    };
    const touchEnd = () => setDraggingHue(false);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    document.addEventListener('touchmove', touchMove, { passive: false });
    document.addEventListener('touchend', touchEnd);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      document.removeEventListener('touchmove', touchMove);
      document.removeEventListener('touchend', touchEnd);
    };
  }, [draggingHue, setHueFromPointer]);

  const applyPreset = useCallback((hex: string) => {
    const h = hexToHsv(hex);
    setHue(h.h); setSat(h.s); setVal(h.v);
    onChange(hex);
  }, [onChange]);

  return (
    <div className="form-field color-picker-wrap" ref={wrapRef}>
      <span className="form-label">{label}</span>

      {/* Trigger */}
      <button type="button" className="color-picker-trigger" onClick={() => setOpen(!open)}>
        <span className="color-picker-dot" style={{ background: currentHex }} />
        <span className="color-picker-hex-text">{currentHex}</span>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="color-picker-dropdown"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            {/* SV box — draggable */}
            <div
              ref={svRef}
              className="color-picker-sv"
              style={{ background: `linear-gradient(to right, #fff, ${hsvToHex(hue, 1, 1)})` }}
              onMouseDown={e => {
                setDraggingSV(true);
                updateSV(e.clientX, e.clientY);
              }}
              onTouchStart={e => {
                setDraggingSV(true);
                updateSV(e.touches[0].clientX, e.touches[0].clientY);
              }}
            >
              <div
                className="color-picker-sv-cursor"
                style={{ left: `${sat * 100}%`, top: `${(1 - val) * 100}%`, background: currentHex }}
              />
            </div>

            {/* Hue slider */}
            <div className="color-picker-hue-wrap" ref={hueRef}>
              <div className="color-picker-hue-track" />
              <div className="color-picker-hue-thumb" style={{ left: `${(hue / 360) * 100}%`, background: hsvToHex(hue, 1, 1) }} />
              <input
                type="range"
                min={0} max={360} step={1}
                value={hue}
                onChange={e => setHue(Number(e.target.value))}
                onMouseDown={() => setDraggingHue(true)}
                onMouseUp={() => setDraggingHue(false)}
                onTouchStart={() => setDraggingHue(true)}
                onTouchEnd={() => setDraggingHue(false)}
                className="color-picker-hue-input"
              />
            </div>

            {/* Presets */}
            <div className="color-picker-swatches">
              {PRESETS.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`color-picker-swatch ${c.toLowerCase() === currentHex.toLowerCase() ? 'active' : ''}`}
                  style={{ background: c }}
                  onClick={() => applyPreset(c)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
