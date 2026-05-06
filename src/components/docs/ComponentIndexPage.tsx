import { useRef } from 'react';
import { componentRegistry } from '../../docs/registry';
import type { ComponentId } from '../../docs/config';

type ComponentIndexPageProps = {
  onNavigateComponent: (id: ComponentId) => void;
};

export function ComponentIndexPage({ onNavigateComponent }: ComponentIndexPageProps) {
  const videoRefs = useRef<Record<string, HTMLVideoElement>>({});

  const handleMouseEnter = (id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      video.play().catch(() => {
        // Autoplay might be blocked, silent fail
      });
    }
  };

  const handleMouseLeave = (id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <section className="component-index-wrap">
      <div className="component-index-header">
        <h1>Component Library</h1>
      </div>
      <div className="component-index-grid-new">
        {componentRegistry.map((item: any) => (
          <button
            key={item.id}
            type="button"
            className="component-card-image"
            onClick={() => onNavigateComponent(item.id)}
            style={{
              backgroundImage: `url('${item.mediaThumb || item.image}')`,
            }}
            onMouseEnter={() => handleMouseEnter(item.id)}
            onMouseLeave={() => handleMouseLeave(item.id)}
          >
            {item.mediaVideo && (
              <video
                ref={(el) => {
                  if (el) videoRefs.current[item.id] = el;
                }}
                className="component-card-video"
                muted
                loop
                playsInline
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              >
                <source src={item.mediaVideo} type="video/mp4" />
              </video>
            )}
            <div className="component-card-overlay">
              <h3>{item.title}</h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
