import { motion } from 'framer-motion';
import { memo } from 'react';

type AnimationType = 'sequenced' | 'fadeInUp' | 'slideInLeft' | 'zoomIn' | 'fadeIn';

type AnimatedHeadingProps = {
  subTitle: string;
  titleWhitePart: string;
  titleBluePart: string;
  icon?: React.ReactNode;
  animation?: AnimationType;
  className?: string;
};

const VIEWPORT = { once: true };
const BASE_DELAY = 0.2;

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: BASE_DELAY } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({ opacity: 1, transition: { duration: 0.7, delay } }),
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: BASE_DELAY + 0.8 } },
};

const zoomIn = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 260, damping: 20, delay: BASE_DELAY } },
};

const iconSpin = {
  hidden: { rotate: -180, scale: 0.3 },
  visible: {
    rotate: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 260, damping: 20, delay: BASE_DELAY + 0.8 },
  },
};

const DefaultIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <motion.rect
      x="2" y="2" width="12" height="12" rx="2" fill="#36c2d9"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, delay: BASE_DELAY + 1.0 }}
    />
    <motion.rect
      x="18" y="2" width="12" height="12" rx="2" fill="#36c2d9"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, delay: BASE_DELAY + 1.2 }}
    />
    <motion.rect
      x="2" y="18" width="12" height="12" rx="2" fill="#36c2d9"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, delay: BASE_DELAY + 1.4 }}
    />
  </svg>
);

export const AnimatedHeading = memo(({
  subTitle,
  titleWhitePart,
  titleBluePart,
  icon,
  animation = 'sequenced',
  className = '',
}: AnimatedHeadingProps) => {
  const getAnimation = () => {
    switch (animation) {
      case 'fadeInUp': return fadeInUp;
      case 'slideInLeft': return fadeInLeft;
      case 'zoomIn': return zoomIn;
      case 'fadeIn': return fadeIn;
      default: return fadeInUp;
    }
  };

  const anim = getAnimation();

  return (
    <h2 className={`animated-heading ${className}`}>
      <motion.span
        className="animated-heading-subtitle"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {subTitle}
      </motion.span>

      <motion.span
        className="animated-heading-main"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        custom={BASE_DELAY + 0.5}
        viewport={VIEWPORT}
      >
        <motion.span
          className="animated-heading-icon"
          variants={iconSpin}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {icon || <DefaultIcon />}
        </motion.span>

        <motion.span
          className="animated-heading-text"
          variants={anim}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <span className="animated-heading-white">{titleWhitePart}</span>
          <motion.span
            className="animated-heading-blue"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            custom={BASE_DELAY + 1.2}
            viewport={VIEWPORT}
          >
            {titleBluePart}
          </motion.span>
        </motion.span>
      </motion.span>
    </h2>
  );
});

AnimatedHeading.displayName = 'AnimatedHeading';
export default AnimatedHeading;
