// portfolio/src/components/CinematicHero.tsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThreeCanvas } from './ThreeCanvas';
import { Terminal } from 'lucide-react';

const ROLES = [
  'Frontend Engineer',
  'Security Architect',
  'UI/UX Craftsman',
  'Performance Optimizer'
];

// Stagger children animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const letterVariants = {
  hidden: { y: '110%', rotateX: -80, opacity: 0 },
  visible: {
    y: '0%',
    rotateX: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      damping: 20,
      stiffness: 100,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

const MaskedText: React.FC<{ text: string; className?: string; style?: React.CSSProperties }> = ({ text, className, style }) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexWrap: 'wrap', overflow: 'hidden', perspective: '600px', ...style }}
      className={className}
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          variants={letterVariants}
          style={{
            display: 'inline-block',
            transformOrigin: 'bottom',
            willChange: 'transform',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.div>
  );
};

export const CinematicHero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex(prev => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="cinematic-hero">
      {/* Full-screen Three.js Background */}
      <div className="hero-canvas-bg">
        <ThreeCanvas />
      </div>

      {/* Animated gradient vignette */}
      <motion.div
        className="hero-vignette"
        animate={{
          background: `radial-gradient(ellipse at ${50 + mousePos.x * 5}% ${50 + mousePos.y * 5}%, transparent 30%, var(--bg) 75%)`,
        }}
        transition={{ type: 'tween', duration: 0.3 }}
      />

      {/* Floating decorative orbs */}
      <motion.div
        className="hero-orb hero-orb-1"
        animate={{
          x: mousePos.x * -30,
          y: mousePos.y * -30,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 100 }}
      />
      <motion.div
        className="hero-orb hero-orb-2"
        animate={{
          x: mousePos.x * 20,
          y: mousePos.y * 20,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 100 }}
      />

      {/* Main Content */}
      <div className="hero-content">
        {/* Floating badge */}
        <motion.div
          className="hero-badge"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
          whileHover={{ scale: 1.05, borderColor: 'var(--accent)' }}
        >
          <motion.span
            className="hero-badge-dot"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span>Available for International Roles</span>
        </motion.div>

        {/* Massive Typography */}
        <div className="hero-title-block">
          <MaskedText
            text="I craft"
            style={{ fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 800, letterSpacing: '-0.015em', lineHeight: 1.15, justifyContent: 'center' }}
          />
          <MaskedText
            text="interfaces"
            style={{ fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 800, letterSpacing: '-0.015em', lineHeight: 1.15, color: 'var(--accent)', textShadow: '0 0 60px rgba(var(--accent-rgb), 0.3)', justifyContent: 'center' }}
          />
          <MaskedText
            text="that perform."
            style={{ fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 800, letterSpacing: '-0.015em', lineHeight: 1.15, justifyContent: 'center' }}
          />
        </div>

        {/* Description & Role Group */}
        <div className="hero-description-block">
          {/* Rotating Role */}
          <motion.div
            className="hero-role-ticker"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.2}
          >
            <span className="hero-role-label">Currently operating as</span>
            <div className="hero-role-window">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  className="hero-role-text"
                  initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -30, opacity: 0, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="hero-subtitle"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.4}
          >
            Bridging <strong>UI/UX craftsmanship</strong> with <strong>vulnerability management</strong> and <strong>network forensics</strong>.
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          className="hero-cta-row"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.6}
        >
          <motion.a
            href="#philosophy"
            className="hero-cta-primary"
            whileHover={{ scale: 1.04, boxShadow: '0 8px 40px rgba(var(--accent-rgb), 0.3)' }}
            whileTap={{ scale: 0.97 }}
          >
            <Terminal size={18} />
            Run System Audit
          </motion.a>
          <motion.a
            href="#projects"
            className="hero-cta-secondary"
            whileHover={{ scale: 1.04, borderColor: 'var(--accent)' }}
            whileTap={{ scale: 0.97 }}
          >
            View Case Studies
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
