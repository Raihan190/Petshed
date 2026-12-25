'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Heart, PawPrint, RotateCcw } from 'lucide-react';
import { usePetshed } from '@/lib/petshed-store';
import { pickWheelOfFortunePet } from '@/lib/petshed-logic';
import { AdoptAuthModal } from '@/components/AdoptAuthModal';
import type { Pet } from '@/lib/petshed-types';

interface CardBlobStyle {
  fill: string;
  text: string;
  subText: string;
  wavePath: string;
}

const CARD_BLOB_STYLES: Record<Pet['cardAccent'], CardBlobStyle> = {
  lavender: {
    fill: '#FFB6C8',
    text: 'text-[#0F1C3F]',
    subText: 'text-[#0F1C3F]/80',
    wavePath: 'M0,58 C60,8 145,14 215,52 C265,78 300,72 320,54 L320,210 L0,210 Z',
  },
  peach: {
    fill: '#FFCE54',
    text: 'text-[#0F1C3F]',
    subText: 'text-[#0F1C3F]/80',
    wavePath: 'M0,48 C70,82 140,10 218,38 C264,54 294,46 320,30 L320,210 L0,210 Z',
  },
  periwinkle: {
    fill: '#5D4BFF',
    text: 'text-white',
    subText: 'text-white/85',
    wavePath: 'M0,46 C55,14 125,66 190,38 C240,18 286,32 320,58 L320,210 L0,210 Z',
  },
  sky: {
    fill: '#8CE589',
    text: 'text-[#0F1C3F]',
    subText: 'text-[#0F1C3F]/80',
    wavePath: 'M0,62 C55,12 115,66 178,28 C232,-2 284,42 320,26 L320,210 L0,210 Z',
  },
};

export function WheelOfFortune() {
  const router = useRouter();
  const { state, isLoggedIn, toggleFavorite } = usePetshed();
  const prefersReduced = useReducedMotion();
  const arcId = useId();

  const [hoveredBtn, setHoveredBtn] = useState(false);
  const [matchedPet, setMatchedPet] = useState<Pet | null>(null);
  const [swapping, setSwapping] = useState(false);
  const [tryCount, setTryCount] = useState(0);
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  const binocularsRef = useRef<HTMLDivElement | null>(null);
  const swapTimerRef = useRef<number | null>(null);

  // Smooth cursor-tracking motion values for the two coral hearts inside the binoculars
  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const springEyeX = useSpring(rawEyeX, { stiffness: 260, damping: 24, mass: 0.45 });
  const springEyeY = useSpring(rawEyeY, { stiffness: 260, damping: 24, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || matchedPet) {
      rawEyeX.set(0);
      rawEyeY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const el = binocularsRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const clampedFactor = Math.min(1, dist / 240);
      const maxX = 8.5;
      const maxY = 6.5;
      rawEyeX.set((dx / dist) * maxX * clampedFactor);
      rawEyeY.set((dy / dist) * maxY * clampedFactor);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReduced, matchedPet, rawEyeX, rawEyeY]);

  useEffect(() => {
    if (!matchedPet) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !authPromptOpen) {
        setMatchedPet(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [matchedPet, authPromptOpen]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

  const handleFindFriend = () => {
    const chosen = pickWheelOfFortunePet(state.pets);
    if (!chosen) return;
    setSwapping(true);
    setMatchedPet(chosen);
    swapTimerRef.current = window.setTimeout(() => {
      setSwapping(false);
    }, 80);
  };

  const handleTryAgain = () => {
    if (swapping) return;
    setTryCount((c) => c + 1);
    setSwapping(true);
    const currentId = matchedPet?.id;

    // Open arms outward while old card shrinks away, then land fresh pet card into the hug
    swapTimerRef.current = window.setTimeout(() => {
      const next = pickWheelOfFortunePet(state.pets, Math.random, currentId);
      if (next) {
        setMatchedPet(next);
      }
      setSwapping(false);
    }, prefersReduced ? 40 : 270);
  };

  const handleAdoptClick = () => {
    if (!matchedPet) return;
    if (!isLoggedIn) {
      setAuthPromptOpen(true);
      return;
    }
    router.push(`/pet/${matchedPet.id}`);
  };

  const isFav = matchedPet ? state.favorites.includes(matchedPet.id) : false;
  const blobStyle = matchedPet ? CARD_BLOB_STYLES[matchedPet.cardAccent] : CARD_BLOB_STYLES.lavender;

  return (
    <div className="relative flex min-h-[348px] w-full items-center justify-center">
      <AnimatePresence mode="wait">
        {!matchedPet ? (
          /* ================= STATE 1: YELLOW WHEEL + PINK HANDS BINOCULARS WITH CURSOR-TRACKING HEARTS ================= */
          <motion.div
            key="wheel-idle"
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.72, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[300px] w-[300px] sm:h-[346px] sm:w-[346px] items-center justify-center select-none"
          >
            {/* Sunshine Yellow Circle */}
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-[#FFDC5B] shadow-2xl shadow-[#0F1C3F]/25">
              {/* Rotating Curved Text Arc + Paw Prints — rotates clockwise smoothly on hovering "Find a friend" (matching 00:00-00:04) */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ rotate: prefersReduced ? 0 : hoveredBtn ? 12 : -12 }}
                transition={{ type: 'spring', stiffness: 120, damping: 16, mass: 0.8 }}
                className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
              >
                <svg
                  viewBox="0 0 320 320"
                  className="h-full w-full"
                >
                  <defs>
                    <path
                      id={arcId}
                      d="M 42,168 A 118,118 0 0,1 278,168"
                    />
                  </defs>
                  <text
                    fill="#0F1C3F"
                    fontSize="24"
                    fontWeight="800"
                    letterSpacing="2.8"
                    className="font-display uppercase"
                  >
                    <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
                      WHEEL OF FORTUNE
                    </textPath>
                  </text>
                </svg>

                {/* Left & Right Cute Paw-Print Accents rotating together with the text arc */}
                <PawPrint
                  className="absolute left-[26px] top-[156px] sm:left-[32px] sm:top-[182px] h-4 w-4 -rotate-12 fill-[#0F1C3F] text-[#0F1C3F]"
                />
                <PawPrint
                  className="absolute right-[26px] top-[156px] sm:right-[32px] sm:top-[182px] h-4 w-4 rotate-12 fill-[#0F1C3F] text-[#0F1C3F]"
                />
              </motion.div>

              {/* Central "Find a friend" Pill Button (violet idle -> crisp white hover -> lavender press) */}
              <motion.button
                type="button"
                onClick={handleFindFriend}
                onMouseEnter={() => setHoveredBtn(true)}
                onMouseLeave={() => setHoveredBtn(false)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95, backgroundColor: '#9184FF', color: '#0F1C3F' }}
                className={`relative z-20 -translate-y-7 sm:-translate-y-8 rounded-full px-8 py-3.5 text-sm sm:text-base font-bold shadow-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1C3F] cursor-pointer whitespace-nowrap ${
                  hoveredBtn
                    ? 'bg-white text-[#0F1C3F]'
                    : 'bg-[#5D4BFF] text-white hover:bg-white hover:text-[#0F1C3F]'
                }`}
              >
                Find a friend
              </motion.button>

              {/* Illustrated Pink Hands Holding Binoculars with Cursor-Tracking Coral Hearts */}
              <div
                ref={binocularsRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 left-1/2 z-10 w-[264px] sm:w-[298px] -translate-x-1/2"
              >
                <div className="relative h-[132px] sm:h-[146px] w-full">
                  {/* Illustrated Pink Hands + White Binocular Barrels */}
                  <svg
                    viewBox="0 0 320 160"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full overflow-visible"
                  >
                    {/* Back wrists / lower palm curves */}
                    <path
                      d="M66 118 C68 142 88 156 120 156 L124 126 Z"
                      fill="#F59CD8"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M174 114 C180 144 202 158 240 158 L252 114 Z"
                      fill="#F59CD8"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />

                    {/* Binocular Body (Left Barrel + Bridge + Right Barrel) */}
                    <path
                      d="M54 34 L126 30 C138 30 144 40 144 54 L144 96 C144 108 134 116 120 116 L58 118 Z"
                      fill="#F3F2FA"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    {/* Subtle barrel shading lines */}
                    <path
                      d="M94 34 L122 33 M98 114 L122 113"
                      stroke="#0F1C3F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.35"
                    />
                    {/* Center hinge bridge */}
                    <rect
                      x="112"
                      y="62"
                      width="32"
                      height="24"
                      rx="6"
                      fill="#E5E4F5"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                    />
                    {/* Right Barrel */}
                    <path
                      d="M138 30 L214 26 C228 26 236 38 236 56 L236 96 C236 110 226 120 210 120 L142 120 Z"
                      fill="#FFFFFF"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    {/* Decorative ridge bands on right barrel */}
                    <path
                      d="M188 28 C196 48 196 98 186 119 M200 27 C208 48 208 98 198 119"
                      stroke="#0F1C3F"
                      strokeWidth="2.2"
                      opacity="0.35"
                    />

                    {/* Left Pink Hand Curled Fingers gripping top of Left Barrel */}
                    <path
                      d="M66 36 C64 20 77 14 86 24 C89 15 103 14 108 25 C113 17 126 19 128 32 L126 42 L68 44 Z"
                      fill="#F59CD8"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M86 24 L84 38 M108 25 L106 38"
                      stroke="#0F1C3F"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Right Pink Hand + Curled Fingers gripping top & right side of Right Barrel */}
                    <path
                      d="M160 32 C160 16 174 13 182 23 C186 14 201 13 207 24 C213 16 227 17 232 28 C242 22 256 28 262 46 C272 74 276 106 266 132 C254 150 224 156 198 152 C192 134 198 116 210 106 C206 94 204 72 204 54 C204 42 192 38 176 38 L160 36 Z"
                      fill="#F59CD8"
                      stroke="#0F1C3F"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M182 23 L182 37 M207 24 L206 39 M232 28 L230 46"
                      stroke="#0F1C3F"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Left Lens Outer Rim (White) + Dark Interior */}
                    <circle
                      cx="64"
                      cy="78"
                      r="40"
                      fill="#FFFFFF"
                      stroke="#0F1C3F"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="64"
                      cy="78"
                      r="30"
                      fill="#181F30"
                      stroke="#0F1C3F"
                      strokeWidth="2.5"
                    />

                    {/* Right Lens Outer Rim (White) + Dark Interior */}
                    <circle
                      cx="148"
                      cy="78"
                      r="40"
                      fill="#FFFFFF"
                      stroke="#0F1C3F"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="148"
                      cy="78"
                      r="30"
                      fill="#181F30"
                      stroke="#0F1C3F"
                      strokeWidth="2.5"
                    />
                  </svg>

                  {/* Left Lens Cursor-Tracking Coral Heart */}
                  <div
                    className="absolute flex items-center justify-center overflow-hidden rounded-full"
                    style={{
                      left: '10.6%',
                      top: '30%',
                      width: '18.75%',
                      height: '37.5%',
                    }}
                  >
                    <motion.div
                      style={{ x: springEyeX, y: springEyeY }}
                      animate={{ scale: hoveredBtn ? 1.12 : 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="flex items-center justify-center"
                    >
                      <Heart className="h-7 w-7 sm:h-8 sm:w-8 fill-[#F46036] text-[#F46036]" />
                    </motion.div>
                  </div>

                  {/* Right Lens Cursor-Tracking Coral Heart */}
                  <div
                    className="absolute flex items-center justify-center overflow-hidden rounded-full"
                    style={{
                      left: '36.85%',
                      top: '30%',
                      width: '18.75%',
                      height: '37.5%',
                    }}
                  >
                    <motion.div
                      style={{ x: springEyeX, y: springEyeY }}
                      animate={{ scale: hoveredBtn ? 1.12 : 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="flex items-center justify-center"
                    >
                      <Heart className="h-7 w-7 sm:h-8 sm:w-8 fill-[#F46036] text-[#F46036]" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ================= STATE 2: INLINE HUGGING-ARMS TILTED PET CARD DEAD-CENTERED + "TRY AGAIN" (00:06-00:14) ================= */
          <motion.div
            key="wheel-revealed"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.28 }}
            className="relative z-20 mx-auto -mt-4 sm:-mt-12 flex flex-col items-center justify-center"
          >
            {/* Hugged Pet Card + Two Violet Illustrated Hugging Arms + Sparkles (Dead-centered in Hero) */}
            <div className="relative mx-auto flex items-center justify-center w-[280px] sm:w-[316px] h-[388px] sm:h-[422px]">
              {/* Left Illustrated Violet Hugging Arm (opens outward on Try again, hugs inward on land) */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 210 120"
                fill="none"
                initial={{ x: -70, rotate: -14, opacity: 0 }}
                animate={
                  swapping
                    ? { x: -46, rotate: -12, opacity: 1 }
                    : { x: 0, rotate: 0, opacity: 1 }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="pointer-events-none absolute -left-[78px] sm:-left-[104px] top-[34%] z-30 w-[195px] sm:w-[225px] drop-shadow-md"
              >
                <path
                  d="M4 34 C38 82 96 92 146 68 C154 64 166 56 174 52 C180 49 186 55 178 60 C172 64 166 67 166 67 C176 62 192 56 196 62 C200 67 186 73 174 77 C185 74 198 71 200 77 C202 83 186 86 172 87 C183 87 194 87 194 93 C194 98 178 99 162 96 C140 105 84 114 34 86 C16 76 6 60 2 46"
                  fill="#5D4BFF"
                  stroke="#0F1C3F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>

              {/* Right Illustrated Violet Hugging Arm (opens outward on Try again, hugs inward on land) */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 210 130"
                fill="none"
                initial={{ x: 70, rotate: 14, opacity: 0 }}
                animate={
                  swapping
                    ? { x: 46, rotate: 12, opacity: 1 }
                    : { x: 0, rotate: 0, opacity: 1 }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="pointer-events-none absolute -right-[78px] sm:-right-[104px] top-[42%] z-30 w-[195px] sm:w-[225px] drop-shadow-md"
              >
                <path
                  d="M206 16 C198 76 160 116 98 112 C74 110 52 98 34 88 C22 82 14 77 17 72 C20 67 34 72 44 76 C30 68 10 58 14 52 C18 47 34 55 48 63 C34 53 16 42 21 37 C26 32 42 42 54 52 C44 42 35 33 40 29 C46 25 58 36 68 48 C96 66 138 72 162 50 C174 38 180 22 182 8"
                  fill="#5D4BFF"
                  stroke="#0F1C3F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>

              {/* Twinkling 4-Point Sparkles around the card (matching 00:09, 00:11, 00:14) */}
              <AnimatePresence>
                {!swapping && (
                  <>
                    <motion.svg
                      key={`sparkle-bl-${matchedPet.id}`}
                      aria-hidden="true"
                      viewBox="0 0 36 36"
                      initial={{ scale: 0, rotate: -30, opacity: 0 }}
                      animate={{ scale: [0, 1.15, 1], rotate: 0, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 }}
                      className="pointer-events-none absolute -left-5 bottom-12 z-20 h-9 w-9"
                    >
                      <path
                        d="M18 2 C19.5 12 24 16.5 34 18 C24 19.5 19.5 24 18 34 C16.5 24 12 19.5 2 18 C12 16.5 16.5 12 18 2 Z"
                        fill="#F46036"
                      />
                    </motion.svg>
                    <motion.svg
                      key={`sparkle-tr-${matchedPet.id}`}
                      aria-hidden="true"
                      viewBox="0 0 28 28"
                      initial={{ scale: 0, rotate: 20, opacity: 0 }}
                      animate={{ scale: [0, 1.2, 1], rotate: 0, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.35, delay: 0.14 }}
                      className="pointer-events-none absolute -right-3 top-6 z-20 h-6 w-6"
                    >
                      <path
                        d="M14 1 C15 9 19 13 27 14 C19 15 15 19 14 27 C13 19 9 15 1 14 C9 13 13 9 14 1 Z"
                        fill="#FFDC5B"
                      />
                    </motion.svg>
                  </>
                )}
              </AnimatePresence>

              {/* Zooming Tilted Wavy-Blob Pet Card */}
              <AnimatePresence mode="wait">
                {!swapping && (
                  <motion.article
                    key={matchedPet.id}
                    aria-label={`Matched pet: ${matchedPet.name}`}
                    initial={{ scale: 0.22, opacity: 0, rotate: -10, y: 12 }}
                    animate={{ scale: 1, opacity: 1, rotate: -2.4, y: 0 }}
                    exit={{ scale: 0.18, opacity: 0, rotate: 8, y: -10 }}
                    transition={{
                      type: 'spring',
                      stiffness: 290,
                      damping: 22,
                    }}
                    className="relative z-10 flex h-full w-full flex-col justify-end overflow-hidden rounded-[28px] bg-[#131F44] shadow-2xl shadow-[#0F1C3F]/35 will-change-transform"
                  >
                    {/* Pet Portrait Photo */}
                    <Link
                      href={`/pet/${matchedPet.id}`}
                      aria-label={`View ${matchedPet.name} profile`}
                      className="absolute inset-0 block"
                    >
                      <Image
                        src={matchedPet.image}
                        alt={`${matchedPet.name} — ${matchedPet.breed} in ${matchedPet.division}`}
                        fill
                        sizes="320px"
                        className="object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </Link>

                    {/* Organic Wavy-Blob Colored Bottom Area */}
                    <div className="relative z-10 pt-10">
                      <svg
                        viewBox="0 0 320 210"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        aria-hidden="true"
                      >
                        <path d={blobStyle.wavePath} fill={blobStyle.fill} />
                      </svg>

                      <div className="relative z-10 px-5 pb-5 pt-9 text-left">
                        <Link
                          href={`/pet/${matchedPet.id}`}
                          className={`block font-display text-2xl sm:text-[28px] font-extrabold leading-tight hover:opacity-80 ${blobStyle.text}`}
                        >
                          {matchedPet.name}
                        </Link>
                        <p className={`mt-0.5 text-sm font-semibold ${blobStyle.subText}`}>
                          {matchedPet.gender}, {matchedPet.ageLabel}
                        </p>

                        <div className="mt-4 flex items-center gap-2.5">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={handleAdoptClick}
                            aria-label={`To adopt ${matchedPet.name}`}
                            className="inline-flex items-center justify-center rounded-full bg-[#F46036] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#0F1C3F]/15 transition-colors hover:bg-[#e14f26] cursor-pointer whitespace-nowrap"
                          >
                            To adopt
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            onClick={() => toggleFavorite(matchedPet.id)}
                            aria-label={
                              isFav
                                ? `Remove ${matchedPet.name} from saved pets`
                                : `Save ${matchedPet.name} to favorites`
                            }
                            aria-pressed={isFav}
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-md shadow-[#0F1C3F]/15 transition-colors cursor-pointer ${
                              isFav
                                ? 'bg-[#0F1C3F] text-[#FFDC5B]'
                                : 'bg-[#F46036] text-white hover:bg-[#e14f26]'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>

            {/* "Try again" Circular Yellow-to-White Button — stacked below on mobile, positioned absolutely to the right on desktop so card stays dead-centered */}
            <motion.button
              type="button"
              onClick={handleTryAgain}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="group relative z-30 mt-6 sm:mt-0 sm:absolute sm:left-[calc(100%+76px)] sm:bottom-10 inline-flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFDC5B] rounded-full whitespace-nowrap"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F] shadow-xl transition-colors duration-200 group-hover:bg-white">
                <motion.span
                  animate={{ rotate: tryCount * -360 }}
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <RotateCcw className="h-5 w-5" />
                </motion.span>
              </span>
              <span className="text-left text-sm sm:text-base font-bold leading-tight text-white">
                Try
                <br />
                again
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Adopt Auth Gate Modal when logged out */}
      {matchedPet && (
        <AdoptAuthModal
          open={authPromptOpen}
          onClose={() => setAuthPromptOpen(false)}
          petName={matchedPet.name}
          redirectPath={`/pet/${matchedPet.id}`}
        />
      )}
    </div>
  );
}
