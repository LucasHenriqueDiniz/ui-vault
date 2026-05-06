import { Copy, Heart } from 'lucide-react';
import { useState } from 'react';

type ComponentHeaderProps = {
  title: string;
  onFavorite: () => void;
  onCopyPrompt: () => void;
  activeTab: 'preview' | 'code';
  onTabChange: (tab: 'preview' | 'code') => void;
};

export function ComponentHeader({ title, onFavorite, onCopyPrompt, activeTab, onTabChange }: ComponentHeaderProps) {
  const [fav, setFav] = useState(false);
  return (
    <div className="component-header">
      <h1>{title}</h1>
      <div className="header-row">
        <div className="tabs">
          <button type="button" className={activeTab === 'preview' ? 'tab active' : 'tab'} onClick={() => onTabChange('preview')}>Preview</button>
          <button type="button" className={activeTab === 'code' ? 'tab active' : 'tab'} onClick={() => onTabChange('code')}>Code</button>
        </div>
        <div className="header-actions">
          <button type="button" className="icon-btn" onClick={() => { setFav(v => !v); onFavorite(); }} title="Favorite">
            <Heart size={16} fill={fav ? '#ff5e5e' : 'none'} stroke={fav ? '#ff5e5e' : 'currentColor'} />
          </button>
          <button type="button" className="icon-btn" onClick={onCopyPrompt} title="Copy LLM prompt">
            <Copy size={16} />
            <span>Prompt</span>
          </button>
        </div>
      </div>
    </div>
  );
}
