import { Check, Code2, Copy, Flame, Globe, Lightbulb, Palette, Pause, Play, Rocket, SkipBack, SkipForward, Sparkles, Square, Star, Target, Terminal, TextSelect, Trophy, Wand2, Zap } from 'lucide-react';
import { useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import JSZip from 'jszip';
import { AVATARS } from './constants/avatars';
import { MOCK_IMAGES } from './constants/mockImages';
import { useDebounce } from './hooks/useDebounce';
import { useTheme } from './hooks/useTheme';
import type { WebPage } from './components/lab/BrowserProjectMock';
import type { BrowserCarouselItem } from './components/lab/BrowserCarousel';
import type { TestimonialEntry } from './components/lab/TestimonialCarousel';
import type { ComparisonItem } from './components/lab/SkillsGraph';
import { ComponentHeader } from './components/docs/ComponentHeader';
import { PreviewCard } from './components/docs/PreviewCard';
import { PropsTable } from './components/docs/PropsTable';
import { HomePage } from './pages/HomePage';
import { ComponentIndexPage } from './components/docs/ComponentIndexPage';

import { Sidebar } from './components/docs/Sidebar';
import { Toast } from './components/docs/Toast';
import { TopNav } from './components/docs/TopNav';

const AboutCharacterCard = lazy(() => import('./components/lab/about-character-card').then(m => ({ default: m.AboutCharacterCard })));
const BrowserProjectMock = lazy(() => import('./components/lab/browser-project-mock').then(m => ({ default: m.BrowserProjectMock })));
const ExperienceSolarJourney = lazy(() => import('./components/lab/experience-solar-journey').then(m => ({ default: m.ExperienceSolarJourney })));
const ExperienceTimelineTest = lazy(() => import('./components/lab/experience-timeline').then(m => ({ default: m.ExperienceTimelineTest })));
const BrowserCarousel = lazy(() => import('./components/lab/browser-carousel').then(m => ({ default: m.BrowserCarousel })));
const GitHubStars = lazy(() => import('./components/lab/github-stars').then(m => ({ default: m.GitHubStars })));
const TestimonialCarousel = lazy(() => import('./components/lab/testimonial-carousel').then(m => ({ default: m.TestimonialCarousel })));
const AnimatedHeading = lazy(() => import('./components/lab/animated-heading').then(m => ({ default: m.AnimatedHeading })));
const HoverPreviewSwitch = lazy(() => import('./components/lab/language-switcher').then(m => ({ default: m.HoverPreviewSwitch })));
const ThreeDButton = lazy(() => import('./components/lab/three-d-button').then(m => ({ default: m.ThreeDButton })));
const HamburgerMenuOverlay = lazy(() => import('./components/lab/HamburgerMenuOverlay').then(m => ({ default: m.HamburgerMenuOverlay })));
const RotatingText = lazy(() => import('./components/lab/rotating-text').then(m => ({ default: m.RotatingText })));
const SkillsGraph = lazy(() => import('./components/lab/skills-graph').then(m => ({ default: m.SkillsGraph })));
const MeteorShowerBackground = lazy(() => import('./components/lab/MeteorShowerBackground').then(m => ({ default: m.MeteorShowerBackground })));
const RainBackground = lazy(() => import('./components/lab/RainBackground').then(m => ({ default: m.RainBackground })));
const RainbowBackground = lazy(() => import('./components/lab/RainbowBackground').then(m => ({ default: m.RainbowBackground })));
const SnowBackground = lazy(() => import('./components/lab/SnowBackground').then(m => ({ default: m.SnowBackground })));
const StarrySkyBackground = lazy(() => import('./components/lab/StarrySkyBackground').then(m => ({ default: m.StarrySkyBackground })));
import { componentMeta } from './docs/config';
import type { ComponentId } from './docs/config';
import { componentById, componentBySlug } from './docs/registry';
import './components/lab/lab-components.css';
import './components/lab/character-styles.css';
import './components/lab/browser-styles.css';
import './components/lab/timeline-styles.css';
import './components/lab/journey-styles.css';
import './components/lab/language-switcher.css';
import './components/lab/three-d-button.css';
import './components/lab/hamburger-menu-overlay.css';
import './components/lab/skills-graph.css';
import './components/lab/testimonial-carousel.css';
import './components/lab/rotating-text.css';
import './components/lab/browser-carousel.css';
import './components/lab/github-stars.css';
import './components/lab/animated-heading.css';
import './components/lab/weather-backgrounds.css';
import './components/form/form-controls.css';
import { TextField, MultiTextField, SelectField, ToggleField, SliderField, IconSelectField } from './components/form/FormControls';
import { ColorPicker } from './components/form/ColorPicker';
import { GradientPicker } from './components/form/GradientPicker';



export default function App() {
  const { theme } = useTheme();
  const [isHome, setIsHome] = useState(true);
  const [isIndexActive, setIsIndexActive] = useState(false);
  const [activeComponent, setActiveComponent] = useState<ComponentId>('character');
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [pm] = useState<'pnpm' | 'npm' | 'yarn' | 'bun'>('pnpm');
  const [toast, setToast] = useState<string | null>(null);
  const [copiedBlock, setCopiedBlock] = useState<string | null>(null);
  const [rerenderKey, setRerenderKey] = useState(0);

  const [charMouseFollow, setCharMouseFollow] = useState(true);
  const [charFaceReaction, setCharFaceReaction] = useState(true);
  const [charWaves, setCharWaves] = useState(true);
  const [charFrontWaveInFront, setCharFrontWaveInFront] = useState(true);
  const [charFrameBorder, setCharFrameBorder] = useState(true);
  const [charFrameColorRaw, setCharFrameColorRaw] = useState('#d9e6f4');
  const [charShowBackgroundText, setCharShowBackgroundText] = useState(true);
  const [charBackgroundTextPrefix, setCharBackgroundTextPrefix] = useState("Hi i'm");
  const [charBackgroundText, setCharBackgroundText] = useState('LUCAS');
  const [charWaveBackColorRaw, setCharWaveBackColorRaw] = useState('#7bb8d6');
  const [charWaveFrontColorRaw, setCharWaveFrontColorRaw] = useState('#4f88bf');
  const [charBackgroundColorRaw, setCharBackgroundColorRaw] = useState('');
  const [charShowBubbles, setCharShowBubbles] = useState(true);
  const [charBubbleColorRaw, setCharBubbleColorRaw] = useState('#2dd4bf');

  const charWaveBackColor = useDebounce(charWaveBackColorRaw, 150);
  const charWaveFrontColor = useDebounce(charWaveFrontColorRaw, 150);
  const charBackgroundColor = useDebounce(charBackgroundColorRaw, 150);
  const charBubbleColor = useDebounce(charBubbleColorRaw, 150);
  const charFrameColor = useDebounce(charFrameColorRaw, 150);

  // Browser state
  const [browserControls, setBrowserControls] = useState(true);
  const [browserWindowActionStyle, setBrowserWindowActionStyle] = useState<'default' | 'mac'>('default');
  const [browserAddress, setBrowserAddress] = useState(true);
  const [browserNavButtons, setBrowserNavButtons] = useState(true);
  const [browserHomeBtn, setBrowserHomeBtn] = useState(true);
  const [browserRefreshBtn, setBrowserRefreshBtn] = useState(true);
  const [browserNewTabBtn, setBrowserNewTabBtn] = useState(true);
  const [browserTabClose, setBrowserTabClose] = useState(true);
  const [browserTooltips, setBrowserTooltips] = useState(true);
  const [browserAddressDropdown, setBrowserAddressDropdown] = useState(true);
  const [browserBgColorRaw, setBrowserBgColorRaw] = useState('#e8eff8');
  const [browserBorderColorRaw, setBrowserBorderColorRaw] = useState('#b6c7dc');
  const [browserTabBgColorRaw, setBrowserTabBgColorRaw] = useState('#dbe6f4');
  const [browserTabActiveBgColorRaw, setBrowserTabActiveBgColorRaw] = useState('#c8d8ec');
  const [browserAccentColorRaw, setBrowserAccentColorRaw] = useState('#3d78be');

  const browserBgColor = useDebounce(browserBgColorRaw, 150);
  const browserBorderColor = useDebounce(browserBorderColorRaw, 150);
  const browserTabBgColor = useDebounce(browserTabBgColorRaw, 150);
  const browserTabActiveBgColor = useDebounce(browserTabActiveBgColorRaw, 150);
  const browserAccentColor = useDebounce(browserAccentColorRaw, 150);
  const browserFixedWidth = '920px';
  const browserFixedHeight = 'min(62vh, 520px)';

  const [timelineAnimated, setTimelineAnimated] = useState(true);
  const [timelineArrows, setTimelineArrows] = useState(true);
  const [timelineIcons, setTimelineIcons] = useState(true);
  const [timelinePill, setTimelinePill] = useState(true);
  const [timelineLineCaps, setTimelineLineCaps] = useState(true);
  const [timelineAlternateSides, setTimelineAlternateSides] = useState(true);
  const [timelinePrimaryColorRaw, setTimelinePrimaryColorRaw] = useState('#4b63a8');
  const [timelineLineColorRaw, setTimelineLineColorRaw] = useState('#6586c7');
  const [timelineCardBgColorRaw, setTimelineCardBgColorRaw] = useState('#e8eff8');
  const [timelineIconBgColorRaw, setTimelineIconBgColorRaw] = useState('#5e78bd');
  const [timelineStiffness, setTimelineStiffness] = useState(210);
  const [timelineDamping, setTimelineDamping] = useState(28);
  const [journeyStars, setJourneyStars] = useState(true);
  const [journeyOrbiting, setJourneyOrbiting] = useState(true);
  const [journeyAxis, setJourneyAxis] = useState(true);
  const [journeyTabs, setJourneyTabs] = useState(true);
  const [journeyTitle, setJourneyTitle] = useState(true);
  const [journeyOrbitAuto, setJourneyOrbitAuto] = useState(true);
  const [journeyOrbitCount, setJourneyOrbitCount] = useState(3);

  useEffect(() => {
    if (theme === 'light') {
      setCharFrameColorRaw('#d9e6f4');
      setCharWaveBackColorRaw('#7bb8d6');
      setCharWaveFrontColorRaw('#4f88bf');
      setCharBackgroundColorRaw('');

      setBrowserBgColorRaw('#e8eff8');
      setBrowserBorderColorRaw('#b6c7dc');
      setBrowserTabBgColorRaw('#dbe6f4');
      setBrowserTabActiveBgColorRaw('#c8d8ec');
      setBrowserAccentColorRaw('#3d78be');

      setTimelinePrimaryColorRaw('#4b63a8');
      setTimelineLineColorRaw('#6586c7');
      setTimelineCardBgColorRaw('#e8eff8');
      setTimelineIconBgColorRaw('#5e78bd');
      return;
    }

    setCharFrameColorRaw('#08101d');
    setCharWaveBackColorRaw('#0a1322');
    setCharWaveFrontColorRaw('#123047');
    setCharBackgroundColorRaw('');

    setBrowserBgColorRaw('#1a1d2e');
    setBrowserBorderColorRaw('#2a2e45');
    setBrowserTabBgColorRaw('#141628');
    setBrowserTabActiveBgColorRaw('#252a40');
    setBrowserAccentColorRaw('#5b6eff');

    setTimelinePrimaryColorRaw('#222e74');
    setTimelineLineColorRaw('#6b79ff');
    setTimelineCardBgColorRaw('#13172a');
    setTimelineIconBgColorRaw('#2a3270');
  }, [theme]);

  // Language Switcher state
  const [toggleCurrentSide, setToggleCurrentSide] = useState<'first' | 'second'>('first');
  const [toggleStyleVariant, setToggleStyleVariant] = useState<'pill' | 'button' | 'minimal' | 'primary' | 'ghost'>('primary');
  const [threeDButtonStyle, setThreeDButtonStyle] = useState<'solid2' | 'neon' | 'glass'>('solid2');
  const [threeDButtonVariant] = useState<'normal' | 'primary' | 'danger' | 'success'>('normal');
  const [threeDButtonFaceColor] = useState('#3b82f6');
  const [threeDButtonDepthColor] = useState('#1d4ed8');
  const [threeDButtonTextColor] = useState('#ffffff');
  const [threeDButtonPlaying, setThreeDButtonPlaying] = useState(false);
  const [menuGradientStart, setMenuGradientStart] = useState('#0e9aa7');
  const [menuGradientEnd, setMenuGradientEnd] = useState('#164169');
  const [menuGradientAngle, setMenuGradientAngle] = useState(135);
  const [menuTextColor, setMenuTextColor] = useState('#ffffff');
  const [menuButtonColor, setMenuButtonColor] = useState('#0f223a');
  const [meteorStarCount, setMeteorStarCount] = useState(56);
  const [meteorCount, setMeteorCount] = useState(12);
  const [meteorSpeed, setMeteorSpeed] = useState(1);
  const [rainDropCount, setRainDropCount] = useState(48);
  const [rainSpeed, setRainSpeed] = useState(1);
  const [rainbowSparkleCount, setRainbowSparkleCount] = useState(24);
  const [rainbowCloudCount, setRainbowCloudCount] = useState(10);
  const [rainbowSpeed, setRainbowSpeed] = useState(1);
  const [snowFlakeCount, setSnowFlakeCount] = useState(60);
  const [snowSpeed, setSnowSpeed] = useState(1);
  const [starryStarCount, setStarryStarCount] = useState(90);
  const [starrySpeed, setStarrySpeed] = useState(1);
  const menuOverlayBg = `linear-gradient(${menuGradientAngle}deg, ${menuGradientStart} 0%, ${menuGradientEnd} 100%)`;

  // Skills Graph state
  const [skillsShowToggle, setSkillsShowToggle] = useState(true);
  const [skillsMaxYears, setSkillsMaxYears] = useState(6);
  const [skillsVisibleCount, setSkillsVisibleCount] = useState(6);
  const [skillsPrimaryLabel, setSkillsPrimaryLabel] = useState('Hands-on');
  const [skillsSecondaryLabel, setSkillsSecondaryLabel] = useState('Overall');
  const [skillsValueFormat, setSkillsValueFormat] = useState<'duration' | 'raw'>('duration');

  // TestimonialCarousel state
  const [testimonialInterval, setTestimonialInterval] = useState(4000);
  const [testimonialShowBg, setTestimonialShowBg] = useState(true);
  const [testimonialShowDots, setTestimonialShowDots] = useState(true);
  const [testimonialDotsStyle, setTestimonialDotsStyle] = useState<'dots' | 'avatar' | 'avatar-square'>('avatar');
  const [testimonialAnimation, setTestimonialAnimation] = useState<'vertical' | 'horizontal' | 'fade'>('vertical');
  const [testimonialShowEmoji, setTestimonialShowEmoji] = useState(true);

  // RotatingText state
  const [rotatingInterval, setRotatingInterval] = useState(2500);
  const [rotatingStagger, setRotatingStagger] = useState(0.02);
  const [rotatingSplitBy, setRotatingSplitBy] = useState<'characters' | 'words' | 'lines'>('characters');
  const [rotatingStaggerFrom, setRotatingStaggerFrom] = useState<'first' | 'last' | 'center' | 'random'>('first');
  const [rotatingStaticText, setRotatingStaticText] = useState('I build');
  const [rotatingTexts, setRotatingTexts] = useState(['apps', 'websites', 'experiences', 'components']);
  const [rotatingBackground, setRotatingBackground] = useState(true);
  const [rotatingBgColor, setRotatingBgColor] = useState('#1e3a5f');
  const [rotatingTextColor, setRotatingTextColor] = useState('#36c2d9');

  // BrowserCarousel state
  const [carouselItems] = useState<BrowserCarouselItem[]>([
    {
      id: 'cat',
      title: 'Cat Showcase',
      description: 'A playful landing page featuring animated cat illustrations and smooth scroll interactions.',
      browserContent: (
        <div style={{ width: '100%', height: '100%', background: '#0a1020', position: 'relative' }}>
          <img src={MOCK_IMAGES[0]} alt="Cat" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,11,20,0.9) 0%, transparent 60%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.2rem' }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>Cat Showcase</span>
            <span style={{ color: '#8aa3c7', fontSize: '0.8rem' }}>React &middot; Animation</span>
          </div>
        </div>
      ),
    },
    {
      id: 'dog',
      title: 'Dog Dashboard',
      description: 'A data-rich admin dashboard with real-time charts and dark mode support.',
      browserContent: (
        <div style={{ width: '100%', height: '100%', background: '#0a1020', position: 'relative' }}>
          <img src={MOCK_IMAGES[1]} alt="Dog" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,11,20,0.9) 0%, transparent 60%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.2rem' }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>Dog Dashboard</span>
            <span style={{ color: '#8aa3c7', fontSize: '0.8rem' }}>TypeScript &middot; Charts</span>
          </div>
        </div>
      ),
    },
    {
      id: 'frog',
      title: 'Frog Commerce',
      description: 'A playful e-commerce frontend with cart animations and checkout flow.',
      browserContent: (
        <div style={{ width: '100%', height: '100%', background: '#0a1020', position: 'relative' }}>
          <img src={MOCK_IMAGES[2]} alt="Frog" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,11,20,0.9) 0%, transparent 60%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.2rem' }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>Frog Commerce</span>
            <span style={{ color: '#8aa3c7', fontSize: '0.8rem' }}>Next.js &middot; Stripe</span>
          </div>
        </div>
      ),
    },
  ]);
  const [carouselShowDots, setCarouselShowDots] = useState(true);
  const [carouselShowHint, setCarouselShowHint] = useState(true);

  // GitHubStars state
  const ghUsername = 'LucasHenriqueDiniz';
  const ghRepo = 'portifolio-website';
  const [ghStars, setGhStars] = useState(128);
  const [ghFormatted, setGhFormatted] = useState(false);
  const [ghInView, setGhInView] = useState(true);
  const [ghShowStar, setGhShowStar] = useState(true);
  const [ghShowIcon, setGhShowIcon] = useState(true);
  const [ghAnimation, setGhAnimation] = useState<'spring' | 'slide' | 'fade' | 'none'>('spring');

  // AnimatedHeading state
  const [headingSub, setHeadingSub] = useState('Featured');
  const [headingWhite, setHeadingWhite] = useState('Product');
  const [headingBlue, setHeadingBlue] = useState('Highlights');
  const [headingAnimation, setHeadingAnimation] = useState<'sequenced' | 'fadeInUp' | 'slideInLeft' | 'zoomIn' | 'fadeIn'>('sequenced');
  const [headingIcon, setHeadingIcon] = useState<'text' | 'sparkles' | 'target' | 'rocket' | 'trophy' | 'zap' | 'star' | 'code' | 'palette' | 'bulb' | 'wand' | 'flame'>('sparkles');

  const headingIconOptions = useMemo(() => [
    { value: 'text', label: 'Text Select', icon: <TextSelect size={16} /> },
    { value: 'sparkles', label: 'Sparkles', icon: <Sparkles size={16} /> },
    { value: 'target', label: 'Target', icon: <Target size={16} /> },
    { value: 'rocket', label: 'Rocket', icon: <Rocket size={16} /> },
    { value: 'trophy', label: 'Trophy', icon: <Trophy size={16} /> },
    { value: 'zap', label: 'Zap', icon: <Zap size={16} /> },
    { value: 'star', label: 'Star', icon: <Star size={16} /> },
    { value: 'code', label: 'Code', icon: <Code2 size={16} /> },
    { value: 'palette', label: 'Palette', icon: <Palette size={16} /> },
    { value: 'bulb', label: 'Idea', icon: <Lightbulb size={16} /> },
    { value: 'wand', label: 'Magic', icon: <Wand2 size={16} /> },
    { value: 'flame', label: 'Flame', icon: <Flame size={16} /> },
  ], []);

  const headingIconNode = useMemo(() => {
    switch (headingIcon) {
      case 'sparkles':
        return <Sparkles size={28} />;
      case 'target':
        return <Target size={28} />;
      case 'rocket':
        return <Rocket size={28} />;
      case 'trophy':
        return <Trophy size={28} />;
      case 'zap':
        return <Zap size={28} />;
      case 'star':
        return <Star size={28} />;
      case 'code':
        return <Code2 size={28} />;
      case 'palette':
        return <Palette size={28} />;
      case 'bulb':
        return <Lightbulb size={28} />;
      case 'wand':
        return <Wand2 size={28} />;
      case 'flame':
        return <Flame size={28} />;
      default:
        return <TextSelect size={28} />;
    }
  }, [headingIcon]);

  const timelinePrimaryColor = useDebounce(timelinePrimaryColorRaw, 150);
  const timelineLineColor = useDebounce(timelineLineColorRaw, 150);
  const timelineCardBgColor = useDebounce(timelineCardBgColorRaw, 150);
  const timelineIconBgColor = useDebounce(timelineIconBgColorRaw, 150);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const buildLLMPrompt = () => {
    const docs = componentMeta[activeComponent];
    if (!docs.manual) return '';
    const deps = docs.manual.dependencies?.length ? docs.manual.dependencies.join(', ') : 'none';
    return `Recreate this React component exactly as described.

## Component: ${docs.title}

### Dependencies
${deps}

### Types
${docs.manual.types || 'N/A'}

### Usage Example
\`\`\`tsx
${docs.manual.usage}
\`\`\`

### Component Source (copy into Component.tsx)
\`\`\`tsx
${docs.manual.code}
\`\`\`

### Styles (copy into styles.css)
\`\`\`css
${docs.manual.css || '/* No additional CSS required */'}
\`\`\`

### Instructions
1. Install the dependencies listed above.
2. Create Component.tsx with the exact source code provided.
3. Create styles.css with the exact CSS provided.
4. Import and use as shown in the Usage Example.
5. Preserve all animations, interactions, and visual details 1:1.`;
  };

  const downloadComponentZip = async () => {
    const docs = componentMeta[activeComponent];
    if (!docs.manual) return;
    const item = componentById.get(activeComponent);
    const zip = new JSZip();
    const name = item?.slug || activeComponent;
    const folder = zip.folder(name);
    folder?.file('Component.tsx', docs.manual.code);
    if (docs.manual.css) folder?.file('styles.css', docs.manual.css);
    zip.file(
      'README.md',
      `# ${docs.title}\n\n## Install\n\n\`${docs.install?.[pm] || ''}\`\n\n## Usage\n\n\`\`\`tsx\n${docs.manual.usage}\n\`\`\`\n`
    );
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderCodeBlock = (title: string, content: string, subtitle?: string) => {
    const lines = content.split('\n');
    return (
      <div className="code-block-wrap">
        <div className="docs-block-head">
          <h3 className="docs-block-title">{title}</h3>
        </div>
        {subtitle ? <h4 className="docs-subtitle">{subtitle}</h4> : null}
        <div className="code-block-card">
          <button
            type="button"
            className="code-copy-icon"
            title="Copy"
            aria-label={`Copy ${title}`}
            onClick={async () => {
              await navigator.clipboard.writeText(content);
              setToast(`${title} copied`);
              setCopiedBlock(title);
              setTimeout(() => setCopiedBlock(prev => prev === title ? null : prev), 1500);
            }}
          >
            {copiedBlock === title ? <Check size={14} /> : <Copy size={14} />}
          </button>
          <div className="code-body">
            <div className="code-line-numbers" aria-hidden="true">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <pre>{content}</pre>
          </div>
        </div>
      </div>
    );
  };

  useEffect(() => {
    const parsePath = () => {
      const path = window.location.pathname;
      if (path === '/') {
        setIsHome(true);
        return;
      }
      const match = path.match(/^\/components\/([a-z0-9-]+)$/i);
      if (!match) {
        window.history.replaceState({}, '', '/');
        setIsHome(true);
        return;
      }
      const slug = match[1];
      const item = componentBySlug.get(slug);
      if (!item) {
        window.history.replaceState({}, '', '/');
        setIsHome(true);
        return;
      }
      setActiveComponent(item.id);
      setIsHome(false);
    };

    parsePath();
    const onPop = () => parsePath();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateToHome = () => {
    window.history.pushState({}, '', '/');
    setIsHome(true);
    setIsIndexActive(false);
  };

  const navigateToIndex = () => {
    window.history.pushState({}, '', '/index');
    setIsHome(false);
    setIsIndexActive(true);
  };

  const navigateToComponent = (id: ComponentId) => {
    const item = componentById.get(id);
    if (!item) return;
    window.history.pushState({}, '', `/components/${item.slug}`);
    setActiveComponent(id);
    setIsHome(false);
    setIsIndexActive(false);
  };

  const meta = componentMeta[activeComponent];

  const demoPages: WebPage[] = useMemo(
    () => [
      {
        id: 'cat-project',
        title: 'Cat',
        url: 'lucas.dev/cat',
      },
      {
        id: 'dog-project',
        title: 'Dog',
        url: 'lucas.dev/dog',
      },
      {
        id: 'frog-project',
        title: 'Frog',
        url: 'lucas.dev/frog',
      },
    ],
    []
  );

  const preview = useMemo(() => {
    if (activeComponent === 'character') {
      return (
        <AboutCharacterCard
          key={`${rerenderKey}-${theme}`}
          enableMouseFollow={charMouseFollow}
          enableFaceReaction={charFaceReaction}
          showWaves={charWaves}
          frontWaveInFront={charFrontWaveInFront}
          showFrameBorder={charFrameBorder}
          frameColor={charFrameColor}
          showBackgroundText={charShowBackgroundText}
          backgroundTextPrefix={charBackgroundTextPrefix}
          backgroundText={charBackgroundText}
          enableWaveParallax={charWaves}
          waveBackColor={charWaveBackColor}
          waveFrontColor={charWaveFrontColor}
          backgroundColor={charBackgroundColor || undefined}
          showBubbles={charShowBubbles}
          bubbleColor={charBubbleColor}
        />
      );
    }

    if (activeComponent === 'browser') {
      return (
        <BrowserProjectMock
          key={rerenderKey}
          pages={demoPages}
          initialOpenPages={[]}
          homeTitle="Creative Workspace"
          homeSubtitle="Choose a page to preview"
          homeUrl="browser://welcome"
          showWindowControls={browserControls}
          windowActionStyle={browserWindowActionStyle}
          showAddressBar={browserAddress}
          showNavButtons={browserNavButtons}
          showHomeButton={browserHomeBtn}
          showRefreshButton={browserRefreshBtn}
          showNewTabButton={browserNewTabBtn}
          showTabCloseButtons={browserTabClose}
          showTabTooltips={browserTooltips}
          showAddressDropdown={browserAddressDropdown}
          maxWidth={browserFixedWidth}
          minHeight={browserFixedHeight}
          headerBgColor={browserBgColor}
          borderColor={browserBorderColor}
          tabBgColor={browserTabBgColor}
          tabActiveBgColor={browserTabActiveBgColor}
          accentColor={browserAccentColor}
        />
      );
    }

    if (activeComponent === 'journey') {
      return (
        <ExperienceSolarJourney
          key={rerenderKey}
          showStars={journeyStars}
          orbitingPlanets={journeyOrbiting}
          showAxis={journeyAxis}
          showTabs={journeyTabs}
          showTitle={journeyTitle}
          orbitRings={journeyOrbitAuto ? 'auto' : journeyOrbitCount}
        />
      );
    }

    if (activeComponent === 'language') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
          <HoverPreviewSwitch
            key={rerenderKey}
            option1={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Globe size={14} /> English</span>}
            option2={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Terminal size={14} /> Portugues</span>}
            currentSide={toggleCurrentSide}
            onSideChange={setToggleCurrentSide}
            styleVariant={toggleStyleVariant}
          />
        </div>
      );
    }

    if (activeComponent === 'threedbutton') {
      return (
        <div style={{ minHeight: '300px', width: '100%', display: 'grid', placeItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <ThreeDButton
              key={`${rerenderKey}-play-${theme}`}
              label={threeDButtonPlaying ? <Pause size={18} /> : <Play size={18} />}
              styleVariant={threeDButtonStyle}
              variant={threeDButtonPlaying ? 'danger' : 'primary'}
              onClick={() => setThreeDButtonPlaying(v => !v)}
              faceColor={threeDButtonFaceColor}
              depthColor={threeDButtonDepthColor}
              textColor={threeDButtonTextColor}
            />
            <ThreeDButton
              key={`${rerenderKey}-stop-${theme}`}
              label={<Square size={14} />}
              styleVariant={threeDButtonStyle}
              variant={'danger'}
              onClick={() => setThreeDButtonPlaying(false)}
              faceColor={threeDButtonFaceColor}
              depthColor={threeDButtonDepthColor}
              textColor={threeDButtonTextColor}
            />
            <ThreeDButton
              key={`${rerenderKey}-prev-${theme}`}
              label={<SkipBack size={16} />}
              styleVariant={threeDButtonStyle}
              variant={threeDButtonVariant}
              faceColor={threeDButtonFaceColor}
              depthColor={threeDButtonDepthColor}
              textColor={threeDButtonTextColor}
            />
            <ThreeDButton
              key={`${rerenderKey}-next-${theme}`}
              label={<SkipForward size={16} />}
              styleVariant={threeDButtonStyle}
              variant={threeDButtonVariant}
              faceColor={threeDButtonFaceColor}
              depthColor={threeDButtonDepthColor}
              textColor={threeDButtonTextColor}
            />
          </div>
        </div>
      );
    }

    if (activeComponent === 'hamburger') {
      return (
        <HamburgerMenuOverlay
          key={rerenderKey}
          items={[
            { label: 'Home' },
            { label: 'Components' },
            { label: 'Pricing' },
            { label: 'Contact' },
          ]}
          buttonColor={menuButtonColor}
          overlayBackground={menuOverlayBg}
          textColor={menuTextColor}
        />
      );
    }

    if (activeComponent === 'skills') {
      const demoItems: ComparisonItem[] = [
        { label: 'React', secondaryValue: 4, primaryValue: 2.5, featured: true, icon: <Zap size={20} /> },
        { label: 'TypeScript', secondaryValue: 3.5, primaryValue: 2, featured: true, icon: <Terminal size={20} /> },
        { label: 'Node.js', secondaryValue: 3.5, primaryValue: 2.5, icon: <Globe size={20} /> },
        { label: 'Next.js', secondaryValue: 3, primaryValue: 2, featured: true, icon: <Zap size={20} /> },
        { label: 'Python', secondaryValue: 3, primaryValue: 2, icon: <Terminal size={20} /> },
        { label: 'PostgreSQL', secondaryValue: 3.5, primaryValue: 2, icon: <Globe size={20} /> },
        { label: 'Docker', secondaryValue: 2, primaryValue: 1, icon: <Zap size={20} /> },
        { label: 'Tailwind', secondaryValue: 3.5, primaryValue: 2, icon: <Terminal size={20} /> },
      ];
      return (
        <SkillsGraph
          key={rerenderKey}
          items={demoItems}
          maxValue={skillsMaxYears}
          primaryLabel={skillsPrimaryLabel}
          secondaryLabel={skillsSecondaryLabel}
          valueFormatter={skillsValueFormat === 'raw' ? ((v: number) => `${v.toFixed(1)}`) : undefined}
          showToggle={skillsShowToggle}
          initialVisibleCount={skillsVisibleCount}
        />
      );
    }

    if (activeComponent === 'testimonial') {
      const avatars = AVATARS;
      const demoEntries: TestimonialEntry[] = [
        { id: '1', name: 'Lucas', message: 'Incredible work on the animations! The attention to detail is amazing.', avatar: avatars[0], emoji: '🔥', role: 'developer' },
        { id: '2', name: 'Ana', message: 'Loved the portfolio design. Very clean and professional.', avatar: avatars[1], emoji: '✨', role: 'visitor' },
        { id: '3', name: 'Carlos', message: 'The timeline component is genius. Stealing this idea!', avatar: avatars[2], emoji: '🚀', role: 'developer' },
        { id: '4', name: 'Marina', message: 'How long did the orbital journey map take? Incredible!', avatar: avatars[3], emoji: '🌟', role: 'visitor' },
        { id: '5', name: 'Pedro', message: 'Best portfolio I have seen this year. Hands down.', avatar: avatars[4], emoji: '💯', role: 'developer' },
        { id: '6', name: 'Julia', message: 'The skills graph is so satisfying to watch. Great UX!', avatar: avatars[5], emoji: '⚡', role: 'developer' },
        { id: '7', name: 'Rafael', message: 'Impressive attention to micro-interactions. Inspiring!', avatar: avatars[6], emoji: '🎯', role: 'visitor' },
        { id: '8', name: 'Fernanda', message: 'The testimonial carousel is so smooth! Love the drag interaction.', avatar: avatars[7], emoji: '💫', role: 'designer' },
        { id: '9', name: 'Gabriel', message: 'This is exactly the kind of polish I aspire to achieve.', avatar: avatars[8], emoji: '🎨', role: 'developer' },
        { id: '10', name: 'Isabela', message: 'Every component tells a story. Beautiful work!', avatar: avatars[9], emoji: '🌸', role: 'visitor' },
      ];
      return (
        <TestimonialCarousel
          key={rerenderKey}
          entries={demoEntries}
          autoRotateInterval={testimonialInterval}
          showBackground={testimonialShowBg}
          showDots={testimonialShowDots}
          dotsStyle={testimonialDotsStyle}
          animation={testimonialAnimation}
          showEmoji={testimonialShowEmoji}
        />
      );
    }

    if (activeComponent === 'rotating') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
          <div className="rotating-hero">
            <span className="rotating-hero-static">{rotatingStaticText} </span>
            <span className="rotating-hero-slot">
              <RotatingText
                key={rerenderKey}
                texts={rotatingTexts}
                rotationInterval={rotatingInterval}
                staggerDuration={rotatingStagger}
                splitBy={rotatingSplitBy}
                staggerFrom={rotatingStaggerFrom}
                background={rotatingBackground}
                bgColor={rotatingBgColor}
                textColor={rotatingTextColor || undefined}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
              />
            </span>
          </div>
        </div>
      );
    }

    if (activeComponent === 'browsercarousel') {
      return (
        <BrowserCarousel
          key={rerenderKey}
          items={carouselItems}
          showDots={carouselShowDots}
          showHint={carouselShowHint}
        />
      );
    }

    if (activeComponent === 'meteorbg') {
      return (
        <div style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
          <MeteorShowerBackground key={`${rerenderKey}-${meteorStarCount}-${meteorCount}-${meteorSpeed}`} starCount={meteorStarCount} meteorCount={meteorCount} speed={meteorSpeed} />
        </div>
      );
    }

    if (activeComponent === 'rainbg') {
      return (
        <div style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
          <RainBackground key={`${rerenderKey}-${rainDropCount}-${rainSpeed}`} dropCount={rainDropCount} speed={rainSpeed} />
        </div>
      );
    }

    if (activeComponent === 'rainbowbg') {
      return (
        <div style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
          <RainbowBackground key={`${rerenderKey}-${rainbowSparkleCount}-${rainbowCloudCount}-${rainbowSpeed}`} sparkleCount={rainbowSparkleCount} cloudCount={rainbowCloudCount} speed={rainbowSpeed} />
        </div>
      );
    }

    if (activeComponent === 'snowbg') {
      return (
        <div style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
          <SnowBackground key={`${rerenderKey}-${snowFlakeCount}-${snowSpeed}`} flakeCount={snowFlakeCount} speed={snowSpeed} />
        </div>
      );
    }

    if (activeComponent === 'starrybg') {
      return (
        <div style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
          <StarrySkyBackground key={`${rerenderKey}-${starryStarCount}-${starrySpeed}`} starCount={starryStarCount} speed={starrySpeed} />
        </div>
      );
    }

    if (activeComponent === 'githubstars') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px', gap: '1rem' }}>
          <GitHubStars
            key={rerenderKey}
            username={ghUsername}
            repo={ghRepo}
            stars={ghStars}
            formatted={ghFormatted}
            inView={ghInView}
            showStar={ghShowStar}
            showIcon={ghShowIcon}
            animation={ghAnimation}
          />
        </div>
      );
    }

    if (activeComponent === 'sectiontitle') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px', padding: '2rem' }}>
          <AnimatedHeading
            key={rerenderKey}
            subTitle={headingSub}
            titleWhitePart={headingWhite}
            titleBluePart={headingBlue}
            icon={headingIconNode}
            animation={headingAnimation}
          />
        </div>
      );
    }

    return (
      <ExperienceTimelineTest
        key={rerenderKey}
        animated={timelineAnimated}
        showArrows={timelineArrows}
        showIcons={timelineIcons}
        showPill={timelinePill}
        showLineCaps={timelineLineCaps}
        alternateSides={timelineAlternateSides}
        primaryColor={timelinePrimaryColor}
        lineColor={timelineLineColor}
        cardOutlineColor={timelinePrimaryColor}
        cardBackgroundColor={timelineCardBgColor}
        iconBackgroundColor={timelineIconBgColor}
        dateBackgroundColor={timelinePrimaryColor}
        animationStiffness={timelineStiffness}
        animationDamping={timelineDamping}
      />
    );
  }, [
    activeComponent,
    browserAccentColor,
    browserAddress,
    browserAddressDropdown,
    browserBgColor,
    browserBorderColor,
    browserControls,
    browserWindowActionStyle,
    browserHomeBtn,
    browserFixedHeight,
    browserFixedWidth,
    browserNavButtons,
    browserNewTabBtn,
    browserRefreshBtn,
    browserTabActiveBgColor,
    browserTabBgColor,
    browserTabClose,
    browserTooltips,
    charBackgroundColor,
    charBubbleColor,
    charFaceReaction,
    charFrameColor,
    charFrontWaveInFront,
    charFrameBorder,
    charBackgroundText,
    charBackgroundTextPrefix,
    charShowBackgroundText,
    charMouseFollow,
    charShowBubbles,
    charWaves,
    charWaveBackColor,
    charWaveFrontColor,
    rerenderKey,
    timelineAnimated,
    timelineArrows,
    timelineIcons,
    timelinePill,
    timelineLineCaps,
    timelineAlternateSides,
    timelineCardBgColor,
    timelineDamping,
    timelineIconBgColor,
    timelineLineColor,
    timelinePrimaryColor,
    timelineStiffness,
    journeyStars,
    journeyOrbiting,
    journeyAxis,
    journeyTabs,
    journeyTitle,
    journeyOrbitAuto,
    journeyOrbitCount,
    toggleCurrentSide,
    toggleStyleVariant,
    threeDButtonStyle,
    threeDButtonVariant,
    threeDButtonFaceColor,
    threeDButtonDepthColor,
    threeDButtonTextColor,
    threeDButtonPlaying,
    menuOverlayBg,
    menuTextColor,
    menuButtonColor,
    meteorStarCount,
    meteorCount,
    meteorSpeed,
    rainDropCount,
    rainSpeed,
    rainbowSparkleCount,
    rainbowCloudCount,
    rainbowSpeed,
    snowFlakeCount,
    snowSpeed,
    starryStarCount,
    starrySpeed,
    skillsShowToggle,
    skillsMaxYears,
    skillsVisibleCount,
    skillsPrimaryLabel,
    skillsSecondaryLabel,
    skillsValueFormat,
    testimonialInterval,
    testimonialShowBg,
    testimonialShowDots,
    testimonialDotsStyle,
    testimonialAnimation,
    testimonialShowEmoji,
    rotatingInterval,
    rotatingStagger,
    rotatingSplitBy,
    rotatingStaggerFrom,
    rotatingStaticText,
    rotatingTexts,
    rotatingBackground,
    rotatingBgColor,
    rotatingTextColor,
    carouselItems,
    carouselShowDots,
    carouselShowHint,
    ghUsername,
    ghRepo,
    ghStars,
    ghFormatted,
    ghInView,
    ghShowStar,
    ghShowIcon,
    ghAnimation,
    headingSub,
    headingWhite,
    headingBlue,
    headingAnimation,
    headingIcon,
    headingIconNode,
    headingIconOptions,
  ]);

  return (
    <div className="docs-root">
      <TopNav />
      <div className="docs-layout">
        <Sidebar
          isHome={isHome}
          activeComponent={activeComponent}
          onSelectHome={navigateToHome}
          onSelectComponent={navigateToComponent}
          onSelectIndex={navigateToIndex}
          isIndexActive={isIndexActive}
        />
        <main className="main-content">
          {isHome ? (
            <HomePage onNavigateToIndex={navigateToIndex} />
          ) : isIndexActive ? (
            <ComponentIndexPage onNavigateComponent={navigateToComponent} />
          ) : (
            <>
              <ComponentHeader
                title={meta.title}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onCopyPrompt={async () => {
                  const prompt = buildLLMPrompt();
                  if (!prompt) {
                    setToast('No prompt available');
                    return;
                  }
                  await navigator.clipboard.writeText(prompt);
                  setToast('LLM prompt copied');
                }}
              />

              {activeTab === 'code' && (
                <section className="panel code-header-panel">
                  <div className="code-subtabs">
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Copy all manual sections"
                      onClick={async () => {
                        const parts: string[] = [];
                        if (meta.manual?.dependencies?.length) {
                          parts.push(`// Dependencies\n${pm} add ${meta.manual.dependencies.join(' ')}`);
                        }
                        if (meta.manual?.usage) parts.push(`// Usage\n${meta.manual.usage}`);
                        if (meta.manual?.code) parts.push(`// Code\n${meta.manual.code}`);
                        if (meta.manual?.css) parts.push(`// CSS\n${meta.manual.css}`);
                        if (meta.manual?.types) parts.push(`// Types\n${meta.manual.types}`);
                        if (meta.manual?.typeExample) parts.push(`// Type Example\n${meta.manual.typeExample}`);
                        await navigator.clipboard.writeText(parts.join('\n\n'));
                        setToast('All manual copied');
                      }}
                    >
                      <Copy size={14} />
                      Copy All
                    </button>
                    <button type="button" className="icon-btn" onClick={downloadComponentZip} aria-label="Download component as zip">Download</button>
                  </div>
                </section>
              )}

          {activeTab === 'preview' ? (
            <PreviewCard onRefresh={() => setRerenderKey(k => k + 1)}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeComponent}-${rerenderKey}`}
                  initial={{ opacity: 0, y: 20, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Suspense fallback={<div className="lazy-fallback">Loading component…</div>}>
                    {preview}
                  </Suspense>
                </motion.div>
              </AnimatePresence>
            </PreviewCard>
          ) : (
            <div className="code-stack">
              {renderCodeBlock('Dependencies', meta.manual?.dependencies?.length ? `${pm} add ${meta.manual.dependencies.join(' ')}` : 'No external dependencies.')}
              {renderCodeBlock('Usage', meta.manual?.usage || meta.usage)}
              {renderCodeBlock('Code', meta.manual?.code || meta.usage)}
              {meta.manual?.css && renderCodeBlock('CSS', meta.manual.css)}
              {meta.manual?.types && renderCodeBlock('Types', meta.manual.types)}
              {meta.manual?.typeExample && renderCodeBlock('Type Example', meta.manual.typeExample)}
            </div>
          )}

          {activeTab === 'preview' && (
            <>
              <h3 className="section-title">Customize</h3>
              <section className="panel customize-panel">
                <div className="controls-grid">
                  {activeComponent === 'character' && (
                    <>
                      <ToggleField label="Mouse Follow" checked={charMouseFollow} onChange={setCharMouseFollow} />
                      <ToggleField label="Face Reaction" checked={charFaceReaction} onChange={setCharFaceReaction} />
                      <ToggleField label="Show Waves" checked={charWaves} onChange={setCharWaves} />
                      <ToggleField label="Front Wave In Front" checked={charFrontWaveInFront} onChange={setCharFrontWaveInFront} />
                      <ToggleField label="Frame Border" checked={charFrameBorder} onChange={setCharFrameBorder} />
                      <ColorPicker label="Frame Color" value={charFrameColorRaw} onChange={setCharFrameColorRaw} />
                      <ToggleField label="Background Text" checked={charShowBackgroundText} onChange={setCharShowBackgroundText} />
                      <TextField label="Background Prefix" value={charBackgroundTextPrefix} onChange={setCharBackgroundTextPrefix} />
                      <TextField label="Background Text Value" value={charBackgroundText} onChange={setCharBackgroundText} />
                      <ToggleField label="Floating Bubbles" checked={charShowBubbles} onChange={setCharShowBubbles} />
                      <ColorPicker label="Wave Back Color" value={charWaveBackColorRaw} onChange={setCharWaveBackColorRaw} />
                      <ColorPicker label="Wave Front Color" value={charWaveFrontColorRaw} onChange={setCharWaveFrontColorRaw} />
                      <ColorPicker label="Background Color" value={charBackgroundColorRaw} onChange={setCharBackgroundColorRaw} />
                      <ColorPicker label="Bubble Color" value={charBubbleColorRaw} onChange={setCharBubbleColorRaw} />
                    </>
                  )}

                  {activeComponent === 'browser' && (
                    <>
                      <ToggleField label="Window Controls" checked={browserControls} onChange={setBrowserControls} />
                      <SelectField
                        label="Window Action Style"
                        value={browserWindowActionStyle}
                        options={[
                          { value: 'default', label: 'Default' },
                          { value: 'mac', label: 'Mac' },
                        ]}
                        onChange={v => setBrowserWindowActionStyle(v as 'default' | 'mac')}
                      />
                      <ToggleField label="Address Bar" checked={browserAddress} onChange={setBrowserAddress} />
                      <ToggleField label="Nav Buttons (Back/Forward)" checked={browserNavButtons} onChange={setBrowserNavButtons} />
                      <ToggleField label="Home Button" checked={browserHomeBtn} onChange={setBrowserHomeBtn} />
                      <ToggleField label="Refresh Button" checked={browserRefreshBtn} onChange={setBrowserRefreshBtn} />
                      <ToggleField label="New Tab (+)" checked={browserNewTabBtn} onChange={setBrowserNewTabBtn} />
                      <ToggleField label="Tab Close (x)" checked={browserTabClose} onChange={setBrowserTabClose} />
                      <ToggleField label="Tooltips" checked={browserTooltips} onChange={setBrowserTooltips} />
                      <ToggleField label="Address Dropdown" checked={browserAddressDropdown} onChange={setBrowserAddressDropdown} />
                      <ColorPicker label="Header Color" value={browserBgColorRaw} onChange={setBrowserBgColorRaw} />
                      <ColorPicker label="Border Color" value={browserBorderColorRaw} onChange={setBrowserBorderColorRaw} />
                      <ColorPicker label="Tab BG" value={browserTabBgColorRaw} onChange={setBrowserTabBgColorRaw} />
                      <ColorPicker label="Tab Active" value={browserTabActiveBgColorRaw} onChange={setBrowserTabActiveBgColorRaw} />
                      <ColorPicker label="Accent" value={browserAccentColorRaw} onChange={setBrowserAccentColorRaw} />
                    </>
                  )}

                  {activeComponent === 'timeline' && (
                    <>
                      <ToggleField label="Animated" checked={timelineAnimated} onChange={setTimelineAnimated} />
                      <ToggleField label="Show Arrows" checked={timelineArrows} onChange={setTimelineArrows} />
                      <ToggleField label="Show Icons" checked={timelineIcons} onChange={setTimelineIcons} />
                      <ToggleField label="Show Pill" checked={timelinePill} onChange={setTimelinePill} />
                      <ToggleField label="Show Line Caps" checked={timelineLineCaps} onChange={setTimelineLineCaps} />
                      <ToggleField label="Alternate Sides" checked={timelineAlternateSides} onChange={setTimelineAlternateSides} />
                      <ColorPicker label="Primary" value={timelinePrimaryColorRaw} onChange={setTimelinePrimaryColorRaw} />
                      <ColorPicker label="Line Color" value={timelineLineColorRaw} onChange={setTimelineLineColorRaw} />
                      <ColorPicker label="Card BG" value={timelineCardBgColorRaw} onChange={setTimelineCardBgColorRaw} />
                      <ColorPicker label="Icon BG" value={timelineIconBgColorRaw} onChange={setTimelineIconBgColorRaw} />
                      <SliderField label="Spring Stiffness" value={timelineStiffness} min={80} max={360} step={5} onChange={setTimelineStiffness} />
                      <SliderField label="Spring Damping" value={timelineDamping} min={10} max={50} step={1} onChange={setTimelineDamping} />
                    </>
                  )}

                  {activeComponent === 'journey' && (
                    <>
                      <ToggleField label="Show Stars" checked={journeyStars} onChange={setJourneyStars} />
                      <ToggleField label="Orbit Planets" checked={journeyOrbiting} onChange={setJourneyOrbiting} />
                      <ToggleField label="Show Axis" checked={journeyAxis} onChange={setJourneyAxis} />
                      <ToggleField label="Show Tabs" checked={journeyTabs} onChange={setJourneyTabs} />
                      <ToggleField label="Show Title" checked={journeyTitle} onChange={setJourneyTitle} />
                      <ToggleField label="Auto Orbit Rings" checked={journeyOrbitAuto} onChange={setJourneyOrbitAuto} />
                      <SliderField
                        label="Orbit Rings"
                        value={journeyOrbitCount}
                        min={1}
                        max={8}
                        step={1}
                        onChange={v => {
                          setJourneyOrbitAuto(false);
                          setJourneyOrbitCount(v);
                        }}
                      />
                    </>
                  )}

                  {activeComponent === 'language' && (
                    <>
                      <SelectField
                        label="Style Variant"
                        value={toggleStyleVariant}
                        options={[
                          { value: 'primary', label: 'Primary' },
                          { value: 'ghost', label: 'Ghost' },
                          { value: 'pill', label: 'Pill' },
                          { value: 'button', label: 'Button' },
                          { value: 'minimal', label: 'Minimal' },
                        ]}
                        onChange={v => setToggleStyleVariant(v as 'pill' | 'button' | 'minimal' | 'primary' | 'ghost')}
                      />
                    </>
                  )}

                  {activeComponent === 'hamburger' && (
                    <>
                      <ColorPicker label="Button Color" value={menuButtonColor} onChange={setMenuButtonColor} />
                      <ColorPicker label="Text Color" value={menuTextColor} onChange={setMenuTextColor} />
                      <GradientPicker
                        label="Overlay Gradient"
                        angle={menuGradientAngle}
                        startColor={menuGradientStart}
                        endColor={menuGradientEnd}
                        onAngleChange={setMenuGradientAngle}
                        onStartColorChange={setMenuGradientStart}
                        onEndColorChange={setMenuGradientEnd}
                      />
                    </>
                  )}

                  {activeComponent === 'threedbutton' && (
                    <>
                      <SelectField
                        label="Style"
                        value={threeDButtonStyle}
                        options={[
                          { value: 'solid2', label: 'Solid (2-color)' },
                          { value: 'neon', label: 'Neon' },
                          { value: 'glass', label: 'Glass' },
                        ]}
                        onChange={v => setThreeDButtonStyle(v as 'solid2' | 'neon' | 'glass')}
                      />
                    </>
                  )}

                  {activeComponent === 'skills' && (
                    <>
                      <ToggleField label="Show Toggle" checked={skillsShowToggle} onChange={setSkillsShowToggle} />
                      <TextField label="Primary Label" value={skillsPrimaryLabel} onChange={setSkillsPrimaryLabel} />
                      <TextField label="Secondary Label" value={skillsSecondaryLabel} onChange={setSkillsSecondaryLabel} />
                      <SelectField
                        label="Value Format"
                        value={skillsValueFormat}
                        options={[
                          { value: 'duration', label: 'Duration' },
                          { value: 'raw', label: 'Raw Number' },
                        ]}
                        onChange={v => setSkillsValueFormat(v as 'duration' | 'raw')}
                      />
                      <SliderField label="Max Value" value={skillsMaxYears} min={3} max={10} step={1} onChange={setSkillsMaxYears} />
                      <SliderField label="Visible Count" value={skillsVisibleCount} min={3} max={10} step={1} onChange={setSkillsVisibleCount} />
                    </>
                  )}

                  {activeComponent === 'testimonial' && (
                    <>
                      <SliderField
                        label="Rotate Interval"
                        value={testimonialInterval}
                        min={2000}
                        max={10000}
                        step={500}
                        format={v => `${v}ms`}
                        onChange={setTestimonialInterval}
                      />
                      <ToggleField label="Show Background" checked={testimonialShowBg} onChange={setTestimonialShowBg} />
                      <ToggleField label="Show Dots" checked={testimonialShowDots} onChange={setTestimonialShowDots} />
                      <SelectField
                        label="Dots Style"
                        value={testimonialDotsStyle}
                        options={[
                          { value: 'dots', label: 'Dots' },
                          { value: 'avatar', label: 'Avatar (circle)' },
                          { value: 'avatar-square', label: 'Avatar (square)' },
                        ]}
                        onChange={v => setTestimonialDotsStyle(v as 'dots' | 'avatar' | 'avatar-square')}
                      />
                      <SelectField
                        label="Animation"
                        value={testimonialAnimation}
                        options={[
                          { value: 'vertical', label: 'Vertical slide' },
                          { value: 'horizontal', label: 'Horizontal slide' },
                          { value: 'fade', label: 'Fade' },
                        ]}
                        onChange={v => setTestimonialAnimation(v as 'vertical' | 'horizontal' | 'fade')}
                      />
                      <ToggleField label="Show Emoji" checked={testimonialShowEmoji} onChange={setTestimonialShowEmoji} />
                    </>
                  )}

                  {activeComponent === 'rotating' && (
                    <>
                      <TextField
                        label="Static Text"
                        value={rotatingStaticText}
                        onChange={setRotatingStaticText}
                      />
                      <MultiTextField
                        label="Rotating Texts"
                        values={rotatingTexts}
                        onChange={setRotatingTexts}
                        placeholder="apps, websites, experiences..."
                      />
                      <ToggleField
                        label="Show Background"
                        checked={rotatingBackground}
                        onChange={v => {
                          setRotatingBackground(v);
                          setRotatingTextColor(v ? '#ffffff' : '#36c2d9');
                        }}
                      />
                      <ColorPicker
                        label="Background Color"
                        value={rotatingBgColor}
                        onChange={setRotatingBgColor}
                      />
                      <ColorPicker
                        label="Text Color"
                        value={rotatingTextColor}
                        onChange={setRotatingTextColor}
                      />
                      <SliderField
                        label="Rotation Interval"
                        value={rotatingInterval}
                        min={1000}
                        max={5000}
                        step={200}
                        format={v => `${v}ms`}
                        onChange={setRotatingInterval}
                      />
                      <SliderField
                        label="Stagger Duration"
                        value={rotatingStagger}
                        min={0}
                        max={0.05}
                        step={0.002}
                        format={v => `${v.toFixed(3)}s`}
                        onChange={setRotatingStagger}
                      />
                      <SelectField
                        label="Split By"
                        value={rotatingSplitBy}
                        options={[
                          { value: 'characters', label: 'Characters' },
                          { value: 'words', label: 'Words' },
                          { value: 'lines', label: 'Lines' },
                        ]}
                        onChange={v => setRotatingSplitBy(v as 'characters' | 'words' | 'lines')}
                      />
                      <SelectField
                        label="Stagger From"
                        value={rotatingStaggerFrom}
                        options={[
                          { value: 'first', label: 'First' },
                          { value: 'last', label: 'Last' },
                          { value: 'center', label: 'Center' },
                          { value: 'random', label: 'Random' },
                        ]}
                        onChange={v => setRotatingStaggerFrom(v as 'first' | 'last' | 'center' | 'random')}
                      />
                    </>
                  )}

                  {activeComponent === 'browsercarousel' && (
                    <>
                      <ToggleField label="Show Dots" checked={carouselShowDots} onChange={setCarouselShowDots} />
                      <ToggleField label="Show Hint" checked={carouselShowHint} onChange={setCarouselShowHint} />
                    </>
                  )}

                  {activeComponent === 'meteorbg' && (
                    <>
                      <SliderField
                        label="Stars"
                        value={meteorStarCount}
                        min={20}
                        max={180}
                        step={2}
                        onChange={setMeteorStarCount}
                      />
                      <SliderField
                        label="Meteors"
                        value={meteorCount}
                        min={4}
                        max={30}
                        step={1}
                        onChange={setMeteorCount}
                      />
                      <SliderField
                        label="Speed"
                        value={meteorSpeed}
                        min={0.4}
                        max={2.4}
                        step={0.1}
                        format={v => `${v.toFixed(1)}x`}
                        onChange={setMeteorSpeed}
                      />
                    </>
                  )}

                  {activeComponent === 'rainbg' && (
                    <>
                      <SliderField label="Drops" value={rainDropCount} min={20} max={180} step={2} onChange={setRainDropCount} />
                      <SliderField label="Speed" value={rainSpeed} min={0.4} max={2.4} step={0.1} format={v => `${v.toFixed(1)}x`} onChange={setRainSpeed} />
                    </>
                  )}

                  {activeComponent === 'rainbowbg' && (
                    <>
                      <SliderField label="Sparkles" value={rainbowSparkleCount} min={8} max={80} step={1} onChange={setRainbowSparkleCount} />
                      <SliderField label="Clouds" value={rainbowCloudCount} min={4} max={24} step={1} onChange={setRainbowCloudCount} />
                      <SliderField label="Speed" value={rainbowSpeed} min={0.4} max={2.4} step={0.1} format={v => `${v.toFixed(1)}x`} onChange={setRainbowSpeed} />
                    </>
                  )}

                  {activeComponent === 'snowbg' && (
                    <>
                      <SliderField label="Flakes" value={snowFlakeCount} min={16} max={220} step={2} onChange={setSnowFlakeCount} />
                      <SliderField label="Speed" value={snowSpeed} min={0.4} max={2.4} step={0.1} format={v => `${v.toFixed(1)}x`} onChange={setSnowSpeed} />
                    </>
                  )}

                  {activeComponent === 'starrybg' && (
                    <>
                      <SliderField label="Stars" value={starryStarCount} min={24} max={260} step={2} onChange={setStarryStarCount} />
                      <SliderField label="Speed" value={starrySpeed} min={0.4} max={2.4} step={0.1} format={v => `${v.toFixed(1)}x`} onChange={setStarrySpeed} />
                    </>
                  )}

                  {activeComponent === 'githubstars' && (
                    <>
                      <TextField label="Stars Count" value={String(ghStars)} onChange={v => setGhStars(Number(v) || 0)} />
                      <ToggleField label="Formatted (1.2k)" checked={ghFormatted} onChange={setGhFormatted} />
                      <ToggleField label="Animate in view" checked={ghInView} onChange={setGhInView} />
                      <ToggleField label="Show Star" checked={ghShowStar} onChange={setGhShowStar} />
                      <ToggleField label="Show Icon" checked={ghShowIcon} onChange={setGhShowIcon} />
                      <SelectField
                        label="Animation"
                        value={ghAnimation}
                        options={[
                          { value: 'spring', label: 'Spring' },
                          { value: 'slide', label: 'Slide' },
                          { value: 'fade', label: 'Fade' },
                          { value: 'none', label: 'None' },
                        ]}
                        onChange={v => setGhAnimation(v as 'spring' | 'slide' | 'fade' | 'none')}
                      />
                    </>
                  )}

                  {activeComponent === 'sectiontitle' && (
                    <>
                      <TextField label="Subtitle" value={headingSub} onChange={setHeadingSub} />
                      <TextField label="Title White" value={headingWhite} onChange={setHeadingWhite} />
                      <TextField label="Title Blue" value={headingBlue} onChange={setHeadingBlue} />
                      <IconSelectField
                        label="Icon"
                        value={headingIcon}
                        options={headingIconOptions}
                        onChange={v => setHeadingIcon(v as 'text' | 'sparkles' | 'target' | 'rocket' | 'trophy' | 'zap' | 'star' | 'code' | 'palette' | 'bulb' | 'wand' | 'flame')}
                      />
                      <SelectField
                        label="Animation"
                        value={headingAnimation}
                        options={[
                          { value: 'sequenced', label: 'Sequenced' },
                          { value: 'fadeInUp', label: 'Fade In Up' },
                          { value: 'slideInLeft', label: 'Slide In Left' },
                          { value: 'zoomIn', label: 'Zoom In' },
                          { value: 'fadeIn', label: 'Fade In' },
                        ]}
                        onChange={v => setHeadingAnimation(v as typeof headingAnimation)}
                      />
                    </>
                  )}
                </div>
              </section>

              <PropsTable rows={meta.props} />
            </>
          )}

          
            </>
          )}
        </main>
      </div>
      {toast && <Toast message={toast} />}
    </div>
  );
}
