import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Plus, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

/* ========================================
   TextField
   ======================================== */
type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function TextField({ label, value, onChange, placeholder }: TextFieldProps) {
  return (
    <label className="form-field">
      <span className="form-label">{label}</span>
      <input
        type="text"
        className="form-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

/* ========================================
   MultiTextField — tags with add/remove
   ======================================== */
type MultiTextFieldProps = {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
};

export function MultiTextField({ label, values, onChange, placeholder }: MultiTextFieldProps) {
  const [input, setInput] = useState('');

  const add = () => {
    const trimmed = input.trim();
    if (trimmed && !values.includes(trimmed)) {
      onChange([...values, trimmed]);
      setInput('');
    }
  };

  const remove = (idx: number) => {
    onChange(values.filter((_, i) => i !== idx));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      add();
    }
  };

  return (
    <div className="form-field">
      <span className="form-label">{label}</span>
      <div className="form-tags-list">
        <AnimatePresence>
          {values.map((v, i) => (
            <motion.span
              key={`${v}-${i}`}
              className="form-tag"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
            >
              {v}
              <button type="button" className="form-tag-remove" onClick={() => remove(i)}>
                <X size={10} />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <div className="form-tags-add">
        <input
          type="text"
          className="form-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
        />
        <button type="button" className="form-tags-add-btn" onClick={add}>
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

/* ========================================
   SelectField (custom dropdown)
   ======================================== */
type SelectFieldProps = {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

export function SelectField({ label, value, options, onChange }: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find(o => o.value === value);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="form-field" ref={ref}>
      <span className="form-label">{label}</span>
      <button type="button" className="form-select-trigger" onClick={() => setOpen(!open)}>
        <span>{selected?.label || 'Select...'}</span>
        <ChevronDown size={14} className={open ? 'open' : ''} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="form-select-dropdown"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            {options.map(opt => (
              <button
                key={opt.value}
                type="button"
                className={`form-select-option ${opt.value === value ? 'active' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                {opt.label}
                {opt.value === value && <Check size={12} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ========================================
   IconSelectField (grid icon picker)
   ======================================== */
type IconSelectFieldProps = {
  label: string;
  value: string;
  options: { value: string; label: string; icon: ReactNode }[];
  onChange: (value: string) => void;
};

export function IconSelectField({ label, value, options, onChange }: IconSelectFieldProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find(o => o.value === value) || options[0];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="form-field" ref={ref}>
      <span className="form-label">{label}</span>
      <button type="button" className="form-select-trigger" onClick={() => setOpen(!open)}>
        <span className="form-icon-select-value">
          <span className="form-icon-select-preview">{selected?.icon}</span>
          <span>{selected?.label || 'Select icon'}</span>
        </span>
        <ChevronDown size={14} className={open ? 'open' : ''} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="form-select-dropdown form-icon-select-dropdown"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            <div className="form-icon-select-grid">
              {options.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  className={`form-icon-select-tile ${opt.value === value ? 'active' : ''}`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  title={opt.label}
                  aria-label={opt.label}
                >
                  <span className="form-icon-select-tile-icon">{opt.icon}</span>
                  <span className="form-icon-select-tile-label">{opt.label}</span>
                  {opt.value === value && <Check size={12} className="form-icon-select-tile-check" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ========================================
   ToggleField
   ======================================== */
type ToggleFieldProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleField({ label, checked, onChange }: ToggleFieldProps) {
  return (
    <label className="form-toggle">
      <span className="form-label">{label}</span>
      <button
        type="button"
        className={`form-toggle-track ${checked ? 'active' : ''}`}
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
      >
        <motion.span
          className="form-toggle-thumb"
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          style={{ left: checked ? 'calc(100% - 18px)' : '2px' }}
        />
      </button>
    </label>
  );
}

/* ========================================
   ColorField — preview only + hidden picker
   ======================================== */
type ColorFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  const pickerRef = useRef<HTMLInputElement>(null);

  return (
    <label className="form-field">
      <span className="form-label">{label}</span>
      <div className="form-color-row">
        <button
          type="button"
          className="form-color-preview-btn"
          style={{ background: value }}
          onClick={() => pickerRef.current?.click()}
          aria-label={`Color: ${value}`}
        />
        <span className="form-color-value">{value}</span>
        <input
          ref={pickerRef}
          type="color"
          className="form-color-picker-hidden"
          value={value}
          onChange={e => onChange(e.target.value)}
        />
      </div>
    </label>
  );
}

/* ========================================
   SliderField — visible thumb
   ======================================== */
type SliderFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format?: (v: number) => string;
  onChange: (value: number) => void;
};

export function SliderField({ label, value, min, max, step = 1, format, onChange }: SliderFieldProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="form-field">
      <div className="form-slider-header">
        <span className="form-label">{label}</span>
        <span className="form-slider-value">{format ? format(value) : value}</span>
      </div>
      <div className="form-slider-wrap">
        <div className="form-slider-track">
          <div className="form-slider-fill" style={{ width: `${pct}%` }} />
          <div className="form-slider-thumb" style={{ left: `${pct}%` }} />
        </div>
        <input
          type="range"
          className="form-slider-input"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
        />
      </div>
    </label>
  );
}
