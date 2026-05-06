import { Copy } from 'lucide-react';

type ComponentHeaderProps = {
  title: string;
  onCopyPrompt: () => void;
  activeTab: 'preview' | 'code';
  onTabChange: (tab: 'preview' | 'code') => void;
};

export function ComponentHeader({ title, onCopyPrompt, activeTab, onTabChange }: ComponentHeaderProps) {
  return (
    <div className="component-header">
      <h1>{title}</h1>
      <div className="header-row">
        <div className="tabs">
          <button type="button" className={activeTab === 'preview' ? 'tab active' : 'tab'} onClick={() => onTabChange('preview')}>Preview</button>
          <button type="button" className={activeTab === 'code' ? 'tab active' : 'tab'} onClick={() => onTabChange('code')}>Code</button>
        </div>
        <div className="header-actions">
          <button type="button" className="icon-btn action-prompt" onClick={onCopyPrompt} title="Copy LLM prompt">
            <Copy size={16} />
            <span>Prompt</span>
          </button>
        </div>
      </div>
    </div>
  );
}
