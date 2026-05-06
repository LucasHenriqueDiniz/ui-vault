import { useRef, useEffect } from 'react';
import type { ComparisonItem } from '../SkillsGraph';

type VideoCardProps = {
  item: ComparisonItem;
  isHovered: boolean;
  formattedValue: string;
};

export function VideoCard({ item, isHovered, formattedValue }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current || !item.video) return;

    if (isHovered) {
      videoRef.current.play().catch(() => {
        // Video play might fail due to browser autoplay policies
      });
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered, item.video]);

  if (!item.video) {
    return (
      <>
        {item.icon ? (
          <div className="skills-icon-wrapper">{item.icon}</div>
        ) : (
          <span className="skills-icon-fallback">{item.label.slice(0, 2)}</span>
        )}
        <div className="skills-icon-meta">
          <span className="skills-icon-name">{item.label}</span>
          <span className="skills-icon-exp">{formattedValue}</span>
        </div>
      </>
    );
  }

  return (
    <div className="video-card-wrapper">
      <video
        ref={videoRef}
        src={item.video}
        poster={item.videoThumbnail}
        loop
        muted
        className="video-card"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div className="skills-icon-meta skills-icon-meta-overlay">
        <span className="skills-icon-name">{item.label}</span>
        <span className="skills-icon-exp">{formattedValue}</span>
      </div>
    </div>
  );
}
