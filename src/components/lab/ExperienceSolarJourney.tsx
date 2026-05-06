import { AnimatePresence, motion } from 'framer-motion';
import { BriefcaseBusiness, Code2, GraduationCap, Rocket, Sparkles, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ElementType, type ReactNode } from 'react';

type JourneyPlanet = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'build' | 'ship' | 'scale';
  color: string;
  size: number;
  ring: number;
  icon: ElementType;
};

export type SolarJourneyItemInput = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  color?: string;
  size?: number;
  icon?: ElementType;
};

export type SolarJourneyContent = {
  build?: SolarJourneyItemInput[];
  ship?: SolarJourneyItemInput[];
  scale?: SolarJourneyItemInput[];
};

type ExperienceSolarJourneyProps = {
  animated?: boolean;
  showStars?: boolean;
  orbitingPlanets?: boolean;
  content?: SolarJourneyContent;
  orbitRings?: number | 'auto';
  showAxis?: boolean;
  showTabs?: boolean;
  showTitle?: boolean;
  titleContent?: ReactNode;
};

const defaultContent: SolarJourneyContent = {
  build: [
  {
    id: 'p1',
    title: 'Flagship Product Interfaces',
    subtitle: 'Senior Frontend Engineer',
    description: 'Led complex UI delivery for high-traffic products with modular systems and polished interactions.',
    color: '#00d2d2',
    size: 62,
    icon: BriefcaseBusiness,
  },
  {
    id: 'p3',
    title: 'Design System Acceleration',
    subtitle: 'UI Architecture',
    description: 'Turned visual language into scalable component primitives used across multiple squads.',
    color: '#14b8a6',
    size: 52,
    icon: Sparkles,
  },
],
  ship: [
  {
    id: 'p2',
    title: 'Performance Engineering',
    subtitle: 'Core Frontend Systems',
    description: 'Improved rendering and interaction performance by redesigning heavy UI flows and state boundaries.',
    color: '#a855f7',
    size: 56,
    icon: GraduationCap,
  },
],
  scale: [
  {
    id: 'p4',
    title: 'Open Source Product Lab',
    subtitle: 'Public Releases',
    description: 'Shipped public apps blending UX craft, motion-first interfaces, and maintainable frontend architecture.',
    color: '#3b82f6',
    size: 58,
    icon: Code2,
  },
  {
    id: 'p5',
    title: 'Cinematic Portfolio Systems',
    subtitle: 'Visual Engineering',
    description: 'Built immersive storytelling sections with animated SVG scenes and interaction-driven composition.',
    color: '#f97316',
    size: 60,
    icon: Rocket,
  },
],
};

const tabs = ['all', 'build', 'ship', 'scale'] as const;
type Tab = (typeof tabs)[number];

const tabLabel: Record<Tab, string> = {
  all: 'All',
  build: 'Build',
  ship: 'Ship',
  scale: 'Scale',
};

export function ExperienceSolarJourney({
  animated = true,
  showStars = true,
  orbitingPlanets = true,
  content = defaultContent,
  orbitRings = 'auto',
  showAxis = true,
  showTabs = true,
  showTitle = true,
  titleContent,
}: ExperienceSolarJourneyProps) {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [displayTab, setDisplayTab] = useState<Tab>('all');
  const [phase, setPhase] = useState<'idle' | 'out' | 'in'>('idle');
  const [selected, setSelected] = useState<JourneyPlanet | null>(null);
  const [hovered, setHovered] = useState<{ title: string; x: number; y: number } | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const allPlanets = useMemo<JourneyPlanet[]>(() => {
    const professional = (content.build ?? []).map((item, idx) => ({
      ...item,
      type: 'build' as const,
      color: item.color ?? '#00d2d2',
      size: item.size ?? 56,
      ring: Math.floor(idx / 2),
      icon: item.icon ?? BriefcaseBusiness,
    }));
    const academic = (content.ship ?? []).map((item, idx) => ({
      ...item,
      type: 'ship' as const,
      color: item.color ?? '#a855f7',
      size: item.size ?? 56,
      ring: Math.floor(idx / 2),
      icon: item.icon ?? GraduationCap,
    }));
    const projects = (content.scale ?? []).map((item, idx) => ({
      ...item,
      type: 'scale' as const,
      color: item.color ?? '#3b82f6',
      size: item.size ?? 56,
      ring: Math.floor(idx / 2),
      icon: item.icon ?? Code2,
    }));
    return [...professional, ...academic, ...projects];
  }, [content]);

  const filtered = useMemo(() => {
    return displayTab === 'all' ? allPlanets : allPlanets.filter(p => p.type === displayTab);
  }, [displayTab, allPlanets]);

  const availableTabs = useMemo(() => {
    const list: Array<Exclude<Tab, 'all'>> = [];
    if ((content.build ?? []).length > 0) list.push('build');
    if ((content.ship ?? []).length > 0) list.push('ship');
    if ((content.scale ?? []).length > 0) list.push('scale');
    return list;
  }, [content]);

  const shouldShowTabs = showTabs && availableTabs.length > 1;

  useEffect(() => {
    if (activeTab === displayTab) return;
    setPhase('out');
    const outTimer = window.setTimeout(() => {
      setDisplayTab(activeTab);
      setPhase('in');
      const inTimer = window.setTimeout(() => setPhase('idle'), 420);
      return () => window.clearTimeout(inTimer);
    }, 260);
    return () => window.clearTimeout(outTimer);
  }, [activeTab, displayTab]);

  useEffect(() => {
    if (!wrapRef.current) return;
    const obs = new ResizeObserver(entries => {
      const rect = entries[0]?.contentRect;
      if (rect) setSize({ width: rect.width, height: rect.height });
    });
    obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) setSize({ width: rect.width, height: rect.height });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let raf = 0;
    let dpr = window.devicePixelRatio || 1;
    let stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.3,
      v: Math.random() * 0.00028 + 0.00004,
    }));

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h));
      grad.addColorStop(0, '#0a0e27');
      grad.addColorStop(1, '#000000');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (showStars) {
        for (const s of stars) {
          const x = s.x * w;
          const y = s.y * h;
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.fill();
          s.y += s.v;
          if (s.y > 1) {
            s.y = 0;
            s.x = Math.random();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [showStars]);

  const centerX = size.width / 2;
  const centerY = size.height / 2;
  const hasSize = size.width > 0 && size.height > 0;
  const baseRadius = Math.max(150, Math.min(size.width, size.height) * 0.24);
  const anglePool = [-Math.PI / 2, Math.PI / 2, 0, Math.PI, -Math.PI / 4, Math.PI / 4, (3 * Math.PI) / 4, (-3 * Math.PI) / 4];

  const ringCount = useMemo(() => {
    if (orbitRings === 'auto') {
      return Math.max(1, Math.ceil(allPlanets.length / 2));
    }
    return Math.max(1, orbitRings);
  }, [orbitRings, allPlanets.length]);

  return (
    <section className="solar-wrap" ref={wrapRef} aria-label="Orbital journey map">
      <canvas ref={canvasRef} className="solar-canvas" aria-hidden="true" />
      <div className="solar-overlay">
        {showTitle ? (
          <div className="solar-title-pill">
            {titleContent ?? (
              <>
                <Rocket size={18} />
                <span>Orbital Journey Map</span>
              </>
            )}
          </div>
        ) : null}
        {shouldShowTabs ? (
          <div className="solar-tabs">
            {tabs.map(tab => (
              <button key={tab} className={`solar-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tabLabel[tab]}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className={`solar-stage ${hovered ? 'hover-paused' : ''}`}>
        {showAxis ? (
          <>
            <div className="solar-axis solar-axis-v" />
            <div className="solar-axis solar-axis-h" />
          </>
        ) : null}

        {hasSize
          ? Array.from({ length: ringCount }, (_, r) => (
              <div key={r} className="solar-ring" style={{ width: baseRadius * 2 + r * 150, height: baseRadius * 2 + r * 150, left: centerX, top: centerY }} />
            ))
          : null}

        {hasSize ? (
          <div className="solar-sun-anchor" style={{ left: centerX, top: centerY }}>
            <motion.div className="solar-sun" animate={animated ? { rotate: 360 } : { rotate: 0 }} transition={{ repeat: Infinity, duration: 28, ease: 'linear' }} />
          </div>
        ) : null}

        {hasSize ? <AnimatePresence mode="wait">
          <motion.div key={displayTab} className="solar-planets-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
            {filtered.map((p, idx) => {
              const ringIndex = idx % ringCount;
              const ringRadius = baseRadius + ringIndex * 75;
              const baseAngleDeg = (anglePool[idx % anglePool.length] * 180) / Math.PI;
              const Icon = p.icon;
              const toCenter = phase === 'out';
              const fromCenter = phase === 'in';

              return (
                <motion.div
                  key={p.id}
                  className="solar-planet-anchor"
                  style={{ zIndex: toCenter ? 3 : 7 }}
                  initial={{ left: centerX, top: centerY, opacity: 0 }}
                  animate={toCenter ? { left: centerX, top: centerY, opacity: 0 } : { left: centerX, top: centerY, opacity: 1 }}
                  transition={{
                    left: { type: 'spring', stiffness: 170, damping: 20 },
                    top: { type: 'spring', stiffness: 170, damping: 20 },
                    opacity: { duration: 0.2 },
                  }}
                >
                  <div className="solar-orbit-arm" style={{ transform: `rotate(${baseAngleDeg}deg)` }}>
                    <div
                      className={`solar-orbit-spin ${orbitingPlanets && animated ? 'is-orbiting' : ''}`}
                      style={{
                        ['--orbit-duration' as string]: `${42 + ringIndex * 26}s`,
                        animationDuration: `${42 + ringIndex * 26}s`,
                      }}
                    >
                    <motion.div
                      className="solar-planet-shell"
                      initial={{ left: 0 }}
                      animate={{ left: toCenter ? 0 : ringRadius }}
                      transition={{ left: { type: 'spring', stiffness: 180, damping: 22 } }}
                    >
                      <motion.button
                        className="solar-planet"
                        style={{ width: p.size, height: p.size, background: p.color }}
                        initial={{ scale: fromCenter ? 0.66 : 0.72 }}
                        animate={toCenter ? { scale: 0.62 } : { scale: 1 }}
                        transition={{ scale: { type: 'spring', stiffness: 220, damping: 22 } }}
                        whileHover={{ scale: 1.08 }}
                        aria-label={`${p.title}: ${p.subtitle}`}
                    onMouseEnter={e => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const wrapRect = wrapRef.current?.getBoundingClientRect();
                      if (!wrapRect) return;
                      setHovered({
                        title: p.title,
                        x: rect.left - wrapRect.left + rect.width / 2,
                        y: rect.top - wrapRect.top,
                      });
                    }}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => setSelected(p)}
                      >
                        <span className="solar-planet-icon-static" style={{ transform: `rotate(${-baseAngleDeg}deg)` }}>
                          <span className="solar-planet-icon-wrap">
                            <Icon size={20} />
                          </span>
                        </span>
                      </motion.button>
                    </motion.div>
                  </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence> : null}

        <AnimatePresence>
          {hovered ? (
            <motion.div
              className="solar-tooltip"
              style={{ left: hovered.x, top: hovered.y - 44 }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 3 }}
            >
              <strong>{hovered.title}</strong>
              <span>{filtered.find(p => p.title === hovered.title)?.subtitle}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div className="solar-modal-backdrop" role="presentation" aria-label="Close modal" onClick={() => setSelected(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <motion.article
              className="solar-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="solar-modal-title"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scaleX: 0.68, scaleY: 0.84 }}
              animate={{ opacity: 1, scaleX: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleX: 0.74, scaleY: 0.9 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            >
              <button className="solar-close" aria-label="Close modal" onClick={() => setSelected(null)}><X size={16} /></button>
              <h3 id="solar-modal-title">{selected.title}</h3>
              <p className="solar-subtitle">{selected.subtitle}</p>
              <p>{selected.description}</p>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
