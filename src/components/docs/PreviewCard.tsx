import { RotateCw } from 'lucide-react';
import type { ReactNode } from 'react';

type PreviewCardProps = {
  children: ReactNode;
  onRefresh: () => void;
};

export function PreviewCard({ children, onRefresh }: PreviewCardProps) {
  return (
    <section className="preview-card">
      <button type="button" className="refresh" onClick={onRefresh} aria-label="Refresh preview"><RotateCw size={15} /></button>
      <div className="preview-center">{children}</div>
    </section>
  );
}
