'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';

const CHECKLIST_STEPS = [
  'Look through the questionnaires — choose your tailed friend',
  'Submit an adoption application and arrange an interview',
  'Agree on the date and time of arrival. So that I have time to prepare for our meeting.',
  'On day X, bring your NID and a good mood to sign the charter. For cats — a carrier, for dogs — a leash.',
];

// Height per vertical conveyor slot in pixels
const SLOT_STEP_PX = 124;

export function AdoptionChecklistSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const wheelLockRef = useRef<number>(0);

  // Subtle automatic progression through steps when visible and not hovered, matching the living conveyor feel
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CHECKLIST_STEPS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [prefersReduced, isPaused]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (Math.abs(e.deltaY) < 12) return;

    const goingDown = e.deltaY > 0;
    const canMoveDown = goingDown && activeIndex < CHECKLIST_STEPS.length - 1;
    const canMoveUp = !goingDown && activeIndex > 0;

    if (canMoveDown || canMoveUp) {
      e.preventDefault();
      if (now - wheelLockRef.current < 260) return;
      wheelLockRef.current = now;
      setActiveIndex((prev) =>
        goingDown
          ? Math.min(CHECKLIST_STEPS.length - 1, prev + 1)
          : Math.max(0, prev - 1),
      );
    }
  };

  return (
    <div className="mx-auto max-w-[1380px] grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      {/* LEFT CARD: Vivid Electric Violet + "Checklist to take the tail home" + Misty Cutout Sticker + Yellow Quote */}
      <div className="lg:col-span-6 relative flex min-h-[540px] sm:min-h-[600px] flex-col justify-between overflow-hidden rounded-[36px] bg-[#6654FF] px-7 pt-9 sm:px-11 sm:pt-11 shadow-xl">
        <h2 className="relative z-10 font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.02] tracking-tight text-white max-w-md">
          <span className="text-[#FFDC5B]">Checklist</span> to take the tail home
        </h2>

        {/* Misty Cat Cutout-Style Portrait with Crisp White Sticker Border rising from bottom */}
        <div className="relative mt-6 flex flex-1 items-end justify-center sm:justify-end sm:pr-4">
          <div className="relative h-[340px] w-[280px] sm:h-[400px] sm:w-[340px] overflow-hidden rounded-t-[170px] border-x-[6px] border-t-[6px] border-white bg-[#EAE7FF] shadow-2xl">
            <Image
              src="/images/pet-cat-ginger.jpg"
              alt="Misty, head of recruitment at Petshed Bangladesh"
              fill
              sizes="(max-width: 1024px) 280px, 340px"
              className="object-cover object-top scale-105"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating Yellow Quote Bubble pinned at bottom-left over portrait (matching 00:00-00:16) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-6 left-0 z-20 w-[260px] sm:w-[296px] rounded-[20px] bg-[#FFDC5B] p-4 sm:p-5 text-[#0F1C3F] shadow-2xl"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#0F1C3F]/15">
                <Image
                  src="/images/pet-cat-ginger.jpg"
                  alt="Misty avatar"
                  fill
                  sizes="28px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs sm:text-[13px] leading-none">
                <span className="font-bold text-[#0F1C3F]">Misty,</span>{' '}
                <span className="font-medium text-[#0F1C3F]/55">head of recruitment</span>
              </p>
            </div>
            <p className="mt-2.5 text-sm sm:text-[15px] font-semibold leading-snug text-[#0F1C3F]">
              Be responsible, first learn about the rules.
            </p>
          </motion.div>
        </div>
      </div>

      {/* RIGHT CARD: Deep Violet Vertical Conveyor Carousel of Tilted Checklist Pills (matching 00:00-00:16) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onWheel={handleWheel}
        className="lg:col-span-6 relative flex min-h-[540px] sm:min-h-[600px] flex-col justify-between overflow-hidden rounded-[36px] border border-white/12 bg-[#4C3AF0] px-6 py-8 sm:px-10 sm:py-10"
      >
        {/* Vertical Conveyor Viewport with Top & Bottom Soft Fade */}
        <div
          className="relative flex-1 min-h-[380px] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          }}
        >
          {/* Sliding Track: centers activeIndex vertically inside the conveyor window */}
          <motion.div
            animate={{ y: 126 - activeIndex * SLOT_STEP_PX }}
            transition={{
              type: 'spring',
              stiffness: 210,
              damping: 26,
              mass: 0.9,
            }}
            className="relative mx-auto flex max-w-[520px] flex-col gap-5 px-2 sm:px-4 will-change-transform"
          >
            {CHECKLIST_STEPS.map((stepText, idx) => {
              const isActive = activeIndex === idx;
              const distance = Math.abs(activeIndex - idx);
              return (
                <motion.button
                  key={stepText}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    scale: isActive ? 1.02 : 0.96,
                    rotate: 3.2,
                    opacity: isActive ? 1 : distance === 1 ? 0.34 : 0.14,
                  }}
                  whileHover={{ opacity: isActive ? 1 : 0.65 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 24,
                  }}
                  className={`flex min-h-[104px] w-full items-center gap-4 sm:gap-5 rounded-[44px] px-6 sm:px-8 py-5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDC5B] ${
                    isActive
                      ? 'bg-[#6A58FF] text-white shadow-2xl shadow-[#0F1C3F]/25'
                      : 'bg-white/10 text-white/90 hover:bg-white/16'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#FFDC5B] text-[#0F1C3F] shadow-md'
                        : 'bg-white/18 text-white/55'
                    }`}
                  >
                    <Check className="h-5 w-5 stroke-[2.8]" />
                  </span>
                  <span className="text-sm sm:text-base font-semibold leading-snug">
                    {stepText}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Footer Row matching 00:00-00:17 */}
        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-4 pt-4">
          <div className="flex items-center gap-4">
            <p className="text-sm sm:text-base font-medium leading-snug text-white/90">
              More about the rules at
              <br />
              the link
            </p>
            {/* Subtle Step Indicator Dots */}
            <div className="hidden sm:flex items-center gap-1.5" role="group" aria-label="Checklist steps">
              {CHECKLIST_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View checklist step ${idx + 1}`}
                  aria-current={activeIndex === idx ? 'step' : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-[#FFDC5B]' : 'w-2 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>
          </div>

          <Link
            href="/adoption-rules"
            className="inline-flex items-center justify-center rounded-full bg-[#F46036] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0F1C3F]/20 transition-colors hover:bg-white hover:text-[#0F1C3F] whitespace-nowrap"
          >
            Rules of Adoption
          </Link>
        </div>
      </div>
    </div>
  );
}
