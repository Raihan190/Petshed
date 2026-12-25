'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, Heart, PawPrint } from 'lucide-react';

/**
 * Brisk session-once brand splash inspired by dogcat.com.ua/en (00:00-00:06).
 * Plays once per browser tab session, auto-dismisses cleanly, and skips on reduced motion or ?autostart=1.
 */
export function IntroSplash() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'showing' | 'done'>('idle');

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      if (prefersReduced) {
        setPhase('done');
        return;
      }
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('autostart') === '1' || window.sessionStorage.getItem('petshed_splash_seen') === '1') {
          setPhase('done');
          return;
        }
        window.sessionStorage.setItem('petshed_splash_seen', '1');
      } catch {
        setPhase('done');
        return;
      }
      setPhase('showing');
    }, 0);

    return () => window.clearTimeout(startTimer);
  }, [prefersReduced]);

  useEffect(() => {
    if (phase !== 'showing') return;
    const endTimer = window.setTimeout(() => {
      setPhase('done');
    }, 780);
    return () => window.clearTimeout(endTimer);
  }, [phase]);

  return (
    <AnimatePresence>
      {phase === 'showing' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#5D4BFF] pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: [0.72, 1.08, 1], opacity: 1 }}
            exit={{ scale: 0.45, y: -220, x: -340, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FFDC5B] text-[#0F1C3F] shadow-2xl">
              <PawPrint className="h-12 w-12 fill-current" />
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute -bottom-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F46036] text-white shadow-lg"
              >
                <Heart className="h-4 w-4 fill-current" />
              </motion.span>
            </div>
            <div className="text-left">
              <p className="font-display text-4xl font-extrabold tracking-tight text-white">
                PETSHED
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFDC5B]">
                Bangladesh
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Spring scroll-triggered reveal wrapper used across sections and cards.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 18,
  rotate = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  rotate?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{
        duration: 0.42,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated rolling counter that counts smoothly up to `target` when scrolled into view.
 */
export function CountUpNumber({
  target,
  prefix = '',
  suffix = '',
  formatLocale = true,
  className = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!inView || prefersReduced) return;
    const durationMs = 760;
    const startVal = Math.max(0, Math.floor(target * 0.62));
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      setDisplayValue(current);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, prefersReduced]);

  const formatted = formatLocale
    ? displayValue.toLocaleString('en-BD')
    : String(displayValue);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Continuously spinning circular seal badge matching dogcat.com.ua/en (00:40 & 00:56 & 01:11).
 */
export function RotatingSealBadge({
  text = '• THERE IS NO SUCH THING AS A LITTLE HELP •',
  size = 136,
  bgColor = '#FFDC5B',
  textColor = '#0F1C3F',
  className = '',
}: {
  text?: string;
  size?: number;
  bgColor?: string;
  textColor?: string;
  className?: string;
}) {
  const pathId = useId();

  return (
    <div
      style={{ width: size, height: size, backgroundColor: bgColor }}
      className={`relative flex items-center justify-center rounded-full shadow-xl select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 160"
        className="h-full w-full animate-spin-slow"
      >
        <defs>
          <path
            id={pathId}
            d="M 80, 80 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
          />
        </defs>
        <text
          fill={textColor}
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="2.1"
          className="font-display uppercase"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div
        className="absolute flex h-12 w-12 items-center justify-center rounded-full border-2"
        style={{ borderColor: textColor, color: textColor }}
      >
        <PawPrint className="h-6 w-6" />
      </div>
    </div>
  );
}

/**
 * Magnetic yellow "Learn more ↗" circular cursor follower badge for Tail Projects & News cards
 * matching 00:42-00:45 in the reference recording.
 */
export function HoverCursorCard({
  children,
  label = '• LEARN MORE • LEARN MORE ',
  className = '',
}: {
  children: React.ReactNode;
  label?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathId = useId();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left - 44);
    rawY.set(e.clientY - rect.top - 44);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={(e) => {
        handleMouseMove(e);
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative ${className}`}
    >
      {children}

      {/* Floating Yellow "Learn more" Cursor Badge (Desktop pointers) */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        initial={false}
        animate={{
          opacity: hovered ? 1 : 0,
          scale: hovered ? 1 : 0.6,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none hidden md:flex absolute left-0 top-0 z-30 h-[88px] w-[88px] items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F] shadow-xl"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
          <defs>
            <path
              id={pathId}
              d="M 60, 60 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
            />
          </defs>
          <text
            fill="#0F1C3F"
            fontSize="11"
            fontWeight="800"
            letterSpacing="2"
            className="font-display uppercase"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {label}
            </textPath>
          </text>
        </svg>
        <ArrowUpRight className="absolute h-5 w-5 text-[#0F1C3F]" />
      </motion.div>
    </div>
  );
}
