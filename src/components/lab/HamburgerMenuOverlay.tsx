import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export type HamburgerMenuItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

type HamburgerMenuOverlayProps = {
  items: HamburgerMenuItem[];
  buttonTop?: string;
  buttonLeft?: string;
  buttonColor?: string;
  overlayBackground?: string;
  textColor?: string;
  keepOpenOnItemClick?: boolean;
};

export function HamburgerMenuOverlay({
  items,
  buttonTop = '42px',
  buttonLeft = '42px',
  buttonColor = '#0f223a',
  overlayBackground = 'linear-gradient(135deg, #0e9aa7 0%, #164169 100%)',
  textColor = '#ffffff',
  keepOpenOnItemClick = false,
}: HamburgerMenuOverlayProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [isOpen]);

  const handleItemClick = (item: HamburgerMenuItem) => {
    if (item.onClick) item.onClick();
    if (item.href && !item.onClick) window.location.href = item.href;
    if (!keepOpenOnItemClick) setIsOpen(false);
  };

  return (
    <div
      className="hm-wrap"
      style={{
        ['--hm-top' as string]: buttonTop,
        ['--hm-left' as string]: buttonLeft,
        ['--hm-text' as string]: textColor,
      }}
    >
      <button
        type="button"
        className="hm-trigger"
        style={{ background: buttonColor }}
        onClick={() => setIsOpen(v => !v)}
        aria-label="Open menu overlay"
      >
        <Menu className={isOpen ? 'hm-icon-out' : 'hm-icon-in'} size={20} />
        <X className={isOpen ? 'hm-icon-in' : 'hm-icon-out'} size={20} />
      </button>

      <div className={isOpen ? 'hm-overlay open' : 'hm-overlay'} style={{ background: overlayBackground }}>
        <ul className="hm-list">
          {items.map((item, index) => (
            <li
              key={`${item.label}-${index}`}
              className="hm-item"
              style={{ transitionDelay: isOpen ? `${index * 70}ms` : '0ms' }}
            >
              <button type="button" onClick={() => handleItemClick(item)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
