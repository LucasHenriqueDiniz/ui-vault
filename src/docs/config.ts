export type ComponentId = 'character' | 'browser' | 'timeline' | 'journey' | 'language' | 'threedbutton' | 'hamburger' | 'skills' | 'testimonial' | 'rotating' | 'browsercarousel' | 'meteorbg' | 'rainbg' | 'rainbowbg' | 'snowbg' | 'starrybg' | 'githubstars' | 'sectiontitle';
export type SidebarItem = { label: string; id?: ComponentId; badge?: string; active?: boolean };
export type SidebarSection = { title: string; items: SidebarItem[] };
export type PropRow = { property: string; type: string; default: string; description: string };
export type InstallRow = { pnpm?: string; npm?: string; yarn?: string; bun?: string };
export type ManualDocs = {
  dependencies: string[];
  usage: string;
  code: string;
  css?: string;
  types?: string;
  typeExample?: string;
};
export type ComponentDocMeta = {
  title: string;
  usage: string;
  props: PropRow[];
  install?: InstallRow;
  cli?: string;
  manual?: ManualDocs;
  mediaThumb?: string;
  mediaVideo?: string;
};

import characterWavesRaw from '../components/lab/CharacterWaves.tsx?raw';
import characterCardRaw from '../components/lab/AboutCharacterCard.tsx?raw';
import browserRaw from '../components/lab/BrowserProjectMock.tsx?raw';
import timelineRaw from '../components/lab/ExperienceTimelineTest.tsx?raw';
import journeyRaw from '../components/lab/ExperienceSolarJourney.tsx?raw';

import languageRaw from '../components/lab/LanguageSwitcher.tsx?raw';
import threeDButtonRaw from '../components/lab/ThreeDButton.tsx?raw';
import hamburgerRaw from '../components/lab/HamburgerMenuOverlay.tsx?raw';
import skillsRaw from '../components/lab/SkillsGraph.tsx?raw';
import testimonialRaw from '../components/lab/TestimonialCarousel.tsx?raw';
import rotatingRaw from '../components/lab/RotatingText.tsx?raw';
import browserCarouselRaw from '../components/lab/BrowserCarousel.tsx?raw';
import meteorBgRaw from '../components/lab/MeteorShowerBackground.tsx?raw';
import rainBgRaw from '../components/lab/RainBackground.tsx?raw';
import rainbowBgRaw from '../components/lab/RainbowBackground.tsx?raw';
import snowBgRaw from '../components/lab/SnowBackground.tsx?raw';
import starryBgRaw from '../components/lab/StarrySkyBackground.tsx?raw';
import githubStarsRaw from '../components/lab/GitHubStars.tsx?raw';
import sectionTitleRaw from '../components/lab/AnimatedHeading.tsx?raw';

import characterCss from '../components/lab/character-styles.css?raw';
import browserCss from '../components/lab/browser-styles.css?raw';
import timelineCss from '../components/lab/timeline-styles.css?raw';
import journeyCss from '../components/lab/journey-styles.css?raw';
import languageCss from '../components/lab/language-switcher.css?raw';
import threeDButtonCss from '../components/lab/three-d-button.css?raw';
import hamburgerCss from '../components/lab/hamburger-menu-overlay.css?raw';
import skillsCss from '../components/lab/skills-graph.css?raw';
import testimonialCss from '../components/lab/testimonial-carousel.css?raw';
import rotatingCss from '../components/lab/rotating-text.css?raw';
import browserCarouselCss from '../components/lab/browser-carousel.css?raw';
import weatherBackgroundsCss from '../components/lab/weather-backgrounds.css?raw';
import githubStarsCss from '../components/lab/github-stars.css?raw';
import sectionTitleCss from '../components/lab/animated-heading.css?raw';

const characterCode = `${characterWavesRaw}\n\n// --- AboutCharacterCard.tsx ---\n${characterCardRaw.replace("import { CharacterWaves } from './CharacterWaves';\n", '')}`;

export const navLinks = ['Docs', 'Showcase', 'Tools', 'Sponsors'];

export const sidebarSections: SidebarSection[] = [
  {
    title: 'Portfolio Components',
    items: [
      { label: 'Character Hero', id: 'character', active: true },
      { label: 'Browser Mock', id: 'browser' },
      { label: 'Timeline', id: 'timeline' },
      { label: 'Orbital Journey Map', id: 'journey' },
    ],
  },
];

export const componentMeta: Record<ComponentId, ComponentDocMeta> = {
  character: {
    title: 'Character Hero',
    usage: '<AboutCharacterCard enableMouseFollow enableFaceReaction showWaves frontWaveInFront />',
    mediaThumb: '/components/character/character.png',
    mediaVideo: '/components/character/character.mp4',
    props: [
      { property: 'enableMouseFollow', type: 'boolean', default: 'true', description: 'Moves eyes following pointer.' },
      { property: 'enableFaceReaction', type: 'boolean', default: 'true', description: 'Eyelid and eyebrow reaction on face hit area.' },
      { property: 'enableBreathing', type: 'boolean', default: 'false', description: 'Floating breathing idle motion (off by default).' },
      { property: 'enableTilt', type: 'boolean', default: 'false', description: 'Subtle body tilt based on pointer (off by default).' },
      { property: 'showWaves', type: 'boolean', default: 'true', description: 'Renders decorative background waves.' },
      { property: 'frontWaveInFront', type: 'boolean', default: 'false', description: 'Places only the front wave layer over the character.' },
      { property: 'showFrameBorder', type: 'boolean', default: 'true', description: 'Show outer frame border around the hero card.' },
      { property: 'frameColor', type: 'string', default: '"#08101d"', description: 'Outer frame color when border frame is enabled.' },
      { property: 'showBackgroundText', type: 'boolean', default: 'true', description: 'Show large background text behind the character.' },
      { property: 'backgroundTextPrefix', type: 'string', default: '"Hi i\'m"', description: 'Small line shown above the main background text.' },
      { property: 'backgroundText', type: 'string', default: '"LUCAS"', description: 'Custom content for the large background text.' },
      { property: 'waveBackColor', type: 'string', default: '"#0a1322"', description: 'Background wave color.' },
      { property: 'waveFrontColor', type: 'string', default: '"#123047"', description: 'Front wave color.' },
      { property: 'backgroundColor', type: 'string', default: 'undefined', description: 'Custom background color override.' },
      { property: 'showBubbles', type: 'boolean', default: 'false', description: 'Show floating bubble animation.' },
      { property: 'bubbleColor', type: 'string', default: '"#2dd4bf"', description: 'Color of floating bubbles.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<AboutCharacterCard enableMouseFollow enableFaceReaction showWaves frontWaveInFront />',
      code: characterCode,
      css: characterCss,
      types: 'type AboutCharacterCardProps = {\n  showWaves?: boolean\n  frontWaveInFront?: boolean\n  showFrameBorder?: boolean\n  backgroundText?: string\n}',
      typeExample: "const heroProps = {\n  showWaves: true,\n  frontWaveInFront: true,\n  showBubbles: true\n};",
    },
  },
  browser: {
    title: 'Browser Mock',
    usage: '<BrowserProjectMock pages={projectPages} showWindowControls showAddressBar showNavButtons />',
    mediaThumb: '/components/browser/browser.png',
    mediaVideo: '/components/browser/browser.mp4',
    props: [
      { property: 'pages', type: 'WebPage[]', default: '[]', description: 'Available web pages. Each becomes a navigable tab.' },
      { property: 'showWindowControls', type: 'boolean', default: 'true', description: 'Minimize/Maximize/Close buttons on right.' },
      { property: 'windowActionStyle', type: '"default" | "mac"', default: '"default"', description: 'Visual style of window actions.' },
      { property: 'showAddressBar', type: 'boolean', default: 'true', description: 'Navigation toolbar.' },
      { property: 'showNavButtons', type: 'boolean', default: 'true', description: 'Back/Forward buttons.' },
      { property: 'showHomeButton', type: 'boolean', default: 'true', description: 'Home button.' },
      { property: 'showRefreshButton', type: 'boolean', default: 'true', description: 'Refresh button.' },
      { property: 'showNewTabButton', type: 'boolean', default: 'true', description: '(+) new tab button.' },
      { property: 'showTabCloseButtons', type: 'boolean', default: 'true', description: '(x) on each tab.' },
      { property: 'showTabTooltips', type: 'boolean', default: 'true', description: 'Tooltips on hover.' },
      { property: 'showAddressDropdown', type: 'boolean', default: 'true', description: 'Address bar dropdown with all pages.' },
      { property: 'homeUrl', type: 'string', default: '"browser://new-tab"', description: 'Custom URL shown for home tabs.' },
      { property: 'onClosedContent', type: 'ReactNode | (reopen: () => void) => ReactNode', default: 'undefined', description: 'Content shown after Close action. Default is Reopen button.' },
      { property: 'accentColor', type: 'string', default: '"#5b6eff"', description: 'Accent color for highlights.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion lucide-react',
      npm: 'npm i framer-motion lucide-react',
      yarn: 'yarn add framer-motion lucide-react',
      bun: 'bun add framer-motion lucide-react',
    },
    manual: {
      dependencies: ['framer-motion', 'lucide-react'],
      usage: '<BrowserProjectMock pages={projectPages} showWindowControls showAddressBar showNavButtons />',
      code: browserRaw,
      css: browserCss,
      types: 'type WebPage = {\n  id: string\n  title: string\n  url: string\n  icon?: ReactNode\n  content?: ReactNode\n}',
      typeExample: "const pages: WebPage[] = [\n  { id: 'demo', title: 'Demo', url: 'demo.dev' }\n];",
    },
  },
  timeline: {
    title: 'Timeline',
    usage: '<ExperienceTimelineTest animated showArrows showIcons primaryColor="#222e74" lineColor="#6b79ff" />',
    mediaThumb: '/components/timeline/timeline.png',
    mediaVideo: '/components/timeline/timeline.mp4',
    props: [
      { property: 'animated', type: 'boolean', default: 'true', description: 'Enable center scroll-follow movement.' },
      { property: 'showArrows', type: 'boolean', default: 'true', description: 'Show layered side arrows.' },
      { property: 'showIcons', type: 'boolean', default: 'true', description: 'Show center timeline icon.' },
      { property: 'showPill', type: 'boolean', default: 'true', description: 'Show center pill content.' },
      { property: 'showLineCaps', type: 'boolean', default: 'true', description: 'Show start/end caps on timeline line.' },
      { property: 'alternateSides', type: 'boolean', default: 'true', description: 'Alternate card side per item.' },
      { property: 'entries', type: 'TimelineEntry[]', default: 'timelineEntries', description: 'Custom data source.' },
      { property: 'lineColor', type: 'string', default: '"#6b79ff"', description: 'Center line and timeline accent color.' },
      { property: 'primaryColor', type: 'string', default: '"#222e74"', description: 'Primary color for header pills and accents.' },
      { property: 'cardBackgroundColor', type: 'string', default: '"#13172a"', description: 'Card background color.' },
      { property: 'cardOutlineColor', type: 'string', default: '"rgb(0, 98, 190)"', description: 'Card/arrow outline color.' },
      { property: 'iconBackgroundColor', type: 'string', default: '"#2a3270"', description: 'Center icon badge background.' },
      { property: 'dateBackgroundColor', type: 'string', default: '"#222e74"', description: 'Date pill background color.' },
      { property: 'animationStiffness', type: 'number', default: '210', description: 'Framer spring stiffness for center movement.' },
      { property: 'animationDamping', type: 'number', default: '28', description: 'Framer spring damping for center movement.' },
      { property: 'lineStartLabel', type: 'string', default: '"Start"', description: 'Label shown on top line cap.' },
      { property: 'lineEndLabel', type: 'string', default: '"Now"', description: 'Label shown on bottom line cap.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion lucide-react',
      npm: 'npm i framer-motion lucide-react',
      yarn: 'yarn add framer-motion lucide-react',
      bun: 'bun add framer-motion lucide-react',
    },
    manual: {
      dependencies: ['framer-motion', 'lucide-react'],
      usage: '<ExperienceTimelineTest showArrows showIcons showPill />',
      code: timelineRaw,
      css: timelineCss,
      types: 'type TimelineEntry = {\n  pillContent: string\n  title: string\n  subtitle: string\n  description: string\n  icon?: ElementType\n  content?: ReactNode\n}',
      typeExample: "const entry: TimelineEntry = {\n  pillContent: '2026',\n  title: 'Launch',\n  subtitle: 'Product',\n  description: 'Initial public release'\n};",
    },
  },
  journey: {
    title: 'Orbital Journey Map',
    usage: '<ExperienceSolarJourney animated showStars orbitingPlanets showAxis orbitRings="auto" />',
    mediaThumb: '/components/orbital-journey/orbital-journey.png',
    mediaVideo: '/components/orbital-journey/orbital-journey.mp4',
    props: [
      { property: 'animated', type: 'boolean', default: 'true', description: 'Enable orbit/sun/planet animations.' },
      { property: 'showStars', type: 'boolean', default: 'true', description: 'Render animated stars background.' },
      { property: 'orbitingPlanets', type: 'boolean', default: 'true', description: 'Enable planets revolving around the sun.' },
      { property: 'showAxis', type: 'boolean', default: 'true', description: 'Show horizontal and vertical center guide lines.' },
      { property: 'showTabs', type: 'boolean', default: 'true', description: 'Show category tabs (auto-hides when only one group exists).' },
      { property: 'showTitle', type: 'boolean', default: 'true', description: 'Show title pill at top.' },
      { property: 'titleContent', type: 'ReactNode', default: 'undefined', description: 'Custom title content.' },
      { property: 'orbitRings', type: "number | 'auto'", default: "'auto'", description: 'Orbit rings count. Auto derives from item count.' },
      { property: 'content', type: 'SolarJourneyContent', default: 'defaultContent', description: 'Grouped content per tab: build, ship, scale.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion lucide-react',
      npm: 'npm i framer-motion lucide-react',
      yarn: 'yarn add framer-motion lucide-react',
      bun: 'bun add framer-motion lucide-react',
    },
    cli: 'npx ui-vault add orbital-journey-map',
    manual: {
      dependencies: ['framer-motion', 'lucide-react'],
      usage: '<ExperienceSolarJourney showStars orbitingPlanets showAxis orbitRings="auto" />',
      code: journeyRaw,
      css: journeyCss,
      types: 'type SolarJourneyContent = {\n  build?: SolarJourneyItemInput[]\n  ship?: SolarJourneyItemInput[]\n  scale?: SolarJourneyItemInput[]\n}',
      typeExample: "const content = {\n  build: [{ id: 'b1', title: 'Design', subtitle: 'Build', description: 'UI foundation' }]\n};",
    },
  },
  language: {
    title: 'Hover Preview Toggle',
    usage: '<HoverPreviewToggle option1="Preview" option2="Code" currentSide="first" onSideChange={setSide} />',
    mediaThumb: '/components/preview-toggle/preview-toggle.png',
    mediaVideo: '/components/preview-toggle/preview-toggle.mp4',
    props: [
      { property: 'option1', type: 'ReactNode', default: 'required', description: 'First option content (text or React node).' },
      { property: 'option2', type: 'ReactNode', default: 'required', description: 'Second option content (text or React node).' },
      { property: 'currentSide', type: '"first" | "second"', default: '"first"', description: 'Currently selected side.' },
      { property: 'onSideChange', type: '(side: "first" | "second") => void', default: 'undefined', description: 'Callback when the hovered preview is confirmed by click.' },
      { property: 'styleVariant', type: '"pill" | "button" | "minimal" | "primary" | "ghost"', default: '"pill"', description: 'Visual style preset.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion lucide-react',
      npm: 'npm i framer-motion lucide-react',
      yarn: 'yarn add framer-motion lucide-react',
      bun: 'bun add framer-motion lucide-react',
    },
    manual: {
      dependencies: ['framer-motion', 'lucide-react'],
      usage: '<HoverPreviewToggle option1="Preview" option2="Code" currentSide="first" onSideChange={setSide} />',
      code: languageRaw,
      css: languageCss,
      types: 'type HoverPreviewToggleProps = {\n  option1: ReactNode\n  option2: ReactNode\n  currentSide: "first" | "second"\n  onSideChange: (side: "first" | "second") => void\n  styleVariant?: "pill" | "button" | "minimal" | "primary" | "ghost"\n}',
      typeExample: "const [side, setSide] = useState<'first' | 'second'>('first');\n<HoverPreviewToggle option1='Preview' option2='Code' currentSide={side} onSideChange={setSide} />",
    },
  },
  threedbutton: {
    title: '3D Button',
    usage: '<ThreeDButton styleVariant="solid2" variant="primary" label={<Play size={16} />} />',
    mediaThumb: '/components/3d-button/3d-button.png',
    mediaVideo: '/components/3d-button/3d-button.mp4',
    props: [
      { property: 'label', type: 'ReactNode', default: '"3D Action"', description: 'Text or icon rendered inside the button.' },
      { property: 'onClick', type: '() => void', default: 'undefined', description: 'Click callback for button action.' },
      { property: 'styleVariant', type: '"solid2" | "neon" | "glass"', default: '"solid2"', description: 'Visual style system for the 3D button surface.' },
      { property: 'variant', type: '"normal" | "primary" | "danger" | "success"', default: '"normal"', description: 'Semantic color tone layer applied over the style.' },
      { property: 'faceColor', type: 'string', default: '"#3b82f6"', description: 'Face color used by style variants that support custom colors.' },
      { property: 'depthColor', type: 'string', default: '"#1d4ed8"', description: 'Depth/shadow layer color used for 3D extrusion.' },
      { property: 'textColor', type: 'string', default: '"#ffffff"', description: 'Text or icon color inside the button.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<ThreeDButton styleVariant="solid2" variant="primary" label={<Play size={16} />} />',
      code: threeDButtonRaw,
      css: threeDButtonCss,
      types: 'type ThreeDButtonProps = {\n  label?: ReactNode\n  onClick?: () => void\n  styleVariant?: "solid2" | "neon" | "glass"\n  variant?: "normal" | "primary" | "danger" | "success"\n  faceColor?: string\n  depthColor?: string\n  textColor?: string\n}',
      typeExample: '<ThreeDButton styleVariant="solid2" variant="danger" label={<Pause size={16} />} />',
    },
  },
  hamburger: {
    title: 'Hamburger Menu Overlay',
    usage: '<HamburgerMenuOverlay items={menuItems} buttonTop="42px" buttonLeft="42px" />',
    mediaThumb: '/components/hamburguer-menu/hamburguer-menu.png',
    mediaVideo: '/components/hamburguer-menu/hamburguer-menu.mp4',
    props: [
      { property: 'items', type: 'HamburgerMenuItem[]', default: '[]', description: 'Menu items rendered in the overlay.' },
      { property: 'buttonTop', type: 'string', default: '"42px"', description: 'Button top position.' },
      { property: 'buttonLeft', type: 'string', default: '"42px"', description: 'Button left position.' },
      { property: 'overlayBackground', type: 'string', default: 'gradient', description: 'Overlay background color or gradient.' },
      { property: 'textColor', type: 'string', default: '"#ffffff"', description: 'Menu text and icon color.' },
    ],
    install: {
      pnpm: 'pnpm add lucide-react',
      npm: 'npm i lucide-react',
      yarn: 'yarn add lucide-react',
      bun: 'bun add lucide-react',
    },
    manual: {
      dependencies: ['lucide-react'],
      usage: '<HamburgerMenuOverlay items={[{ label: "Home" }, { label: "Docs" }]} />',
      code: hamburgerRaw,
      css: hamburgerCss,
      types: 'type HamburgerMenuItem = {\n  label: string\n  href?: string\n  onClick?: () => void\n}',
      typeExample: 'const menuItems = [{ label: "Home" }, { label: "Pricing" }];',
    },
  },
  skills: {
    title: 'Skills Graph',
    usage: '<SkillsGraph items={items} maxValue={6} primaryLabel="Hands-on" secondaryLabel="Overall" />',
    mediaThumb: '/components/skills-graph/skills-graph.png',
    mediaVideo: '/components/skills-graph/skills-graph.mp4',
    props: [
      { property: 'items', type: 'ComparisonItem[]', default: '[]', description: 'Array of comparable entries with label and two values.' },
      { property: 'maxValue', type: 'number', default: '6', description: 'Max value for bar width calculation.' },
      { property: 'primaryLabel', type: 'string', default: '"Primary"', description: 'Label for the foreground value series.' },
      { property: 'secondaryLabel', type: 'string', default: '"Secondary"', description: 'Label for the background value series.' },
      { property: 'showToggle', type: 'boolean', default: 'true', description: 'Show "show all" toggle when skills exceed initialVisibleCount.' },
      { property: 'initialVisibleCount', type: 'number', default: '6', description: 'Number of skills initially visible.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<SkillsGraph items={items} primaryLabel="Hands-on" secondaryLabel="Overall" />',
      code: skillsRaw,
      css: skillsCss,
      types: 'type ComparisonItem = {\n  label: string\n  secondaryValue: number\n  primaryValue: number\n  color?: string\n  featured?: boolean\n  icon?: ReactNode\n}',
      typeExample: "const items = [\n  { label: 'React', secondaryValue: 4, primaryValue: 2.5, featured: true },\n  { label: 'TypeScript', secondaryValue: 3.5, primaryValue: 2 }\n];",
    },
  },
  testimonial: {
    title: 'Testimonial Carousel',
    usage: '<TestimonialCarousel entries={entries} autoRotateInterval={5000} />',
    mediaThumb: '/components/testimonials/testimonials.png',
    mediaVideo: '/components/testimonials/testimonials.mp4',
    props: [
      { property: 'entries', type: 'TestimonialEntry[]', default: '[]', description: 'Array of testimonial entries with id, name, message, avatar, emoji, role.' },
      { property: 'autoRotateInterval', type: 'number', default: '4000', description: 'Auto-rotate interval in milliseconds.' },
      { property: 'showBackground', type: 'boolean', default: 'true', description: 'Show background avatar grid.' },
      { property: 'showDots', type: 'boolean', default: 'true', description: 'Show navigation dots.' },
      { property: 'dotsStyle', type: '"dots" | "avatar" | "avatar-square"', default: '"avatar"', description: 'Navigation dot style.' },
      { property: 'animation', type: '"vertical" | "horizontal" | "fade"', default: '"vertical"', description: 'Slide animation direction.' },
      { property: 'showEmoji', type: 'boolean', default: 'true', description: 'Show emoji badge on avatar.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion lucide-react',
      npm: 'npm i framer-motion lucide-react',
      yarn: 'yarn add framer-motion lucide-react',
      bun: 'bun add framer-motion lucide-react',
    },
    manual: {
      dependencies: ['framer-motion', 'lucide-react'],
      usage: '<TestimonialCarousel entries={entries} showDots dotsStyle="avatar" />',
      code: testimonialRaw,
      css: testimonialCss,
      types: 'type TestimonialEntry = {\n  id: string\n  name: string\n  message: string\n  avatar?: string\n  emoji?: string\n  role?: "developer" | "visitor" | "designer" | "maintainer"\n}',
      typeExample: "const entries = [\n  { id: '1', name: 'Lucas', message: 'Great portfolio!', emoji: '🔥', role: 'developer' }\n];",
    },
  },
  rotating: {
    title: 'Rotating Text',
    usage: '<RotatingText texts={roles} rotationInterval={2800} staggerDuration={0.012} />',
    mediaThumb: '/components/rotating-text/rotating-text.png',
    mediaVideo: '/components/rotating-text/rotating-text.mp4',
    props: [
      { property: 'texts', type: 'string[]', default: '[]', description: 'Array of strings to rotate through.' },
      { property: 'rotationInterval', type: 'number', default: '2800', description: 'Milliseconds between rotations.' },
      { property: 'staggerDuration', type: 'number', default: '0.012', description: 'Delay between each character animation.' },
      { property: 'staggerFrom', type: '"first" | "last" | "center" | "random" | number', default: '"first"', description: 'Stagger direction.' },
      { property: 'splitBy', type: '"characters" | "words" | "lines"', default: '"characters"', description: 'Split mode for animation.' },
      { property: 'loop', type: 'boolean', default: 'true', description: 'Loop back to first text.' },
      { property: 'auto', type: 'boolean', default: 'true', description: 'Auto-rotate on interval.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<RotatingText texts={roles} rotationInterval={2800} />',
      code: rotatingRaw,
      css: rotatingCss,
      types: 'interface RotatingTextProps {\n  texts: string[]\n  rotationInterval?: number\n  staggerDuration?: number\n  loop?: boolean\n  auto?: boolean\n}',
      typeExample: "const roles = ['front-end pleno', 'full-stack', 'entusiasta de UI/UX'];",
    },
  },
  browsercarousel: {
    title: 'Browser Carousel',
    usage: '<BrowserCarousel items={items} showDots showHint />',
    mediaThumb: '/components/browser-carousel/browser-carousel.png',
    mediaVideo: '/components/browser-carousel/browser-carousel.mp4',
    props: [
      { property: 'items', type: 'BrowserCarouselItem[]', default: '[]', description: 'Array of items with id, title, description, browserContent, and optional panelContent.' },
      { property: 'showDots', type: 'boolean', default: 'true', description: 'Show progress dots below the panel nav.' },
      { property: 'showHint', type: 'boolean', default: 'true', description: 'Show hint tooltip floating below the browser tab bar.' },
      { property: 'hintText', type: 'string', default: '"Click a tab to navigate"', description: 'Custom hint tooltip text.' },
      { property: 'accentColor', type: 'string', default: '"#36c2d9"', description: 'Accent color for highlights.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<BrowserCarousel items={items} showDots showHint />',
      code: browserCarouselRaw,
      css: browserCarouselCss,
      types: 'type BrowserCarouselItem = {\n  id: string\n  title: string\n  description?: string\n  browserContent: ReactNode\n  panelContent?: ReactNode\n}',
      typeExample: "const items = [{ id: 'proj', title: 'My App', description: '...', browserContent: <img src='...' /> }];",
    },
  },
  meteorbg: {
    title: 'Meteor Shower Background',
    usage: '<MeteorShowerBackground starCount={56} meteorCount={12} speed={1} />',
    mediaThumb: '/components/meteor-shower/meteor-shower.png',
    mediaVideo: '/components/meteor-shower/meteor-shower.mp4',
    props: [
      { property: 'starCount', type: 'number', default: '56', description: 'Number of twinkling background stars.' },
      { property: 'meteorCount', type: 'number', default: '12', description: 'Number of falling meteors.' },
      { property: 'speed', type: 'number', default: '1', description: 'Animation speed multiplier.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<MeteorShowerBackground starCount={56} meteorCount={12} speed={1} />',
      code: meteorBgRaw,
      css: weatherBackgroundsCss,
      types: 'type MeteorShowerBackgroundProps = { starCount?: number; meteorCount?: number; speed?: number }',
    },
  },
  rainbg: {
    title: 'Rain Background',
    usage: '<RainBackground dropCount={48} speed={1} />',
    mediaThumb: '/components/rain/rain.png',
    mediaVideo: '/components/rain/rain.mp4',
    props: [
      { property: 'dropCount', type: 'number', default: '48', description: 'Number of rain drops in main layer.' },
      { property: 'speed', type: 'number', default: '1', description: 'Animation speed multiplier.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<RainBackground dropCount={48} speed={1} />',
      code: rainBgRaw,
      css: weatherBackgroundsCss,
      types: 'type RainBackgroundProps = { dropCount?: number; speed?: number }',
    },
  },
  rainbowbg: {
    title: 'Rainbow Background',
    usage: '<RainbowBackground />',
    mediaThumb: '/components/rainbow/rainbow.png',
    mediaVideo: '/components/rainbow/rainbow.mp4',
    props: [
      { property: 'sparkleCount', type: 'number', default: '24', description: 'Number of sparkle particles.' },
      { property: 'cloudCount', type: 'number', default: '10', description: 'Number of floating cloud blobs.' },
      { property: 'speed', type: 'number', default: '1', description: 'Animation speed multiplier.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<RainbowBackground />',
      code: rainbowBgRaw,
      css: weatherBackgroundsCss,
      types: 'type RainbowBackgroundProps = { sparkleCount?: number; cloudCount?: number; speed?: number }',
    },
  },
  snowbg: {
    title: 'Snow Background',
    usage: '<SnowBackground flakeCount={60} speed={1} />',
    mediaThumb: '/components/snow/snow.png',
    mediaVideo: '/components/snow/snow.mp4',
    props: [
      { property: 'flakeCount', type: 'number', default: '60', description: 'Number of snow flakes.' },
      { property: 'speed', type: 'number', default: '1', description: 'Animation speed multiplier.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<SnowBackground flakeCount={60} speed={1} />',
      code: snowBgRaw,
      css: weatherBackgroundsCss,
      types: 'type SnowBackgroundProps = { flakeCount?: number; speed?: number }',
    },
  },
  starrybg: {
    title: 'Starry Sky Background',
    usage: '<StarrySkyBackground starCount={90} speed={1} />',
    mediaThumb: '/components/starry-sky/starry-sky.png',
    mediaVideo: '/components/starry-sky/starry-sky.mp4',
    props: [
      { property: 'starCount', type: 'number', default: '90', description: 'Number of twinkling stars.' },
      { property: 'speed', type: 'number', default: '1', description: 'Animation speed multiplier.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<StarrySkyBackground starCount={90} speed={1} />',
      code: starryBgRaw,
      css: weatherBackgroundsCss,
      types: 'type StarrySkyBackgroundProps = { starCount?: number; speed?: number }',
    },
  },
  githubstars: {
    title: 'GitHub Stars Badge',
    usage: '<GitHubStars username="LucasHenriqueDiniz" repo="portifolio-website" stars={42} />',
    mediaThumb: '/components/github-stars/github-stars.png',
    mediaVideo: '/components/github-stars/github-stars.mp4',
    props: [
      { property: 'username', type: 'string', default: 'required', description: 'GitHub username/organization.' },
      { property: 'repo', type: 'string', default: 'required', description: 'Repository name.' },
      { property: 'stars', type: 'number', default: '0', description: 'Star count to animate to.' },
      { property: 'formatted', type: 'boolean', default: 'false', description: 'Format as 1.2k vs 1,234.' },
      { property: 'inView', type: 'boolean', default: 'true', description: 'Only animate when in viewport.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion lucide-react',
      npm: 'npm i framer-motion lucide-react',
      yarn: 'yarn add framer-motion lucide-react',
      bun: 'bun add framer-motion lucide-react',
    },
    manual: {
      dependencies: ['framer-motion', 'lucide-react'],
      usage: '<GitHubStars username="user" repo="repo" stars={128} formatted />',
      code: githubStarsRaw,
      css: githubStarsCss,
      types: 'type GitHubStarsProps = {\n  username: string\n  repo: string\n  stars: number\n  formatted?: boolean\n  inView?: boolean\n}',
      typeExample: "<GitHubStars username='facebook' repo='react' stars={228000} formatted />",
    },
  },
  sectiontitle: {
    title: 'Animated Heading',
    usage: '<AnimatedHeading subTitle="My" titleWhitePart="Career" titleBluePart="Timeline" icon={<Icon />} animation="sequenced" />',
    mediaThumb: '/components/heading/heading.png',
    mediaVideo: '/components/heading/heading.mp4',
    props: [
      { property: 'subTitle', type: 'string', default: 'required', description: 'Small text above the main title.' },
      { property: 'titleWhitePart', type: 'string', default: 'required', description: 'First part of the title (foreground color).' },
      { property: 'titleBluePart', type: 'string', default: 'required', description: 'Second part of the title (accent color).' },
      { property: 'icon', type: 'ReactNode', default: 'undefined', description: 'Custom icon. Defaults to animated 3-square SVG.' },
      { property: 'animation', type: '"sequenced" | "fadeInUp" | "slideInLeft" | "zoomIn" | "fadeIn"', default: '"sequenced"', description: 'Entrance animation type.' },
    ],
    install: {
      pnpm: 'pnpm add framer-motion',
      npm: 'npm i framer-motion',
      yarn: 'yarn add framer-motion',
      bun: 'bun add framer-motion',
    },
    manual: {
      dependencies: ['framer-motion'],
      usage: '<AnimatedHeading subTitle="My" titleWhitePart="Career" titleBluePart="Timeline" animation="sequenced" />',
      code: sectionTitleRaw,
      css: sectionTitleCss,
      types: 'type AnimatedHeadingProps = {\n  subTitle: string\n  titleWhitePart: string\n  titleBluePart: string\n  icon?: ReactNode\n  animation?: "sequenced" | "fadeInUp" | "slideInLeft" | "zoomIn" | "fadeIn"\n}',
      typeExample: "<AnimatedHeading subTitle='Featured' titleWhitePart='My' titleBluePart='Projects' animation='zoomIn' />",
    },
  },
};
