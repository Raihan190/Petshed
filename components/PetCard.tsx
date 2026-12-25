'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Heart, MapPin } from 'lucide-react';
import type { Pet } from '@/lib/petshed-types';
import { usePetshed } from '@/lib/petshed-store';
import { AdoptAuthModal } from '@/components/AdoptAuthModal';

interface BlobTheme {
  fill: string;
  text: string;
  subText: string;
  wavePath: string;
  hoverTilt: number;
}

const BLOB_THEMES: Record<Pet['cardAccent'], BlobTheme> = {
  // Blush Pink (like Cleo / Zoya in reference video)
  lavender: {
    fill: '#FFB6C8',
    text: 'text-[#0F1C3F]',
    subText: 'text-[#0F1C3F]/80',
    wavePath: 'M0,56 C55,6 135,12 195,52 C240,80 285,78 320,60 L320,210 L0,210 Z',
    hoverTilt: -1.6,
  },
  // Electric Royal Violet (like Aurora / Pavlik in reference video)
  periwinkle: {
    fill: '#5D4BFF',
    text: 'text-white',
    subText: 'text-white/85',
    wavePath: 'M0,44 C48,14 115,62 175,38 C230,16 280,28 320,58 L320,210 L0,210 Z',
    hoverTilt: 1.5,
  },
  // Fresh Mint Green (like Lisa / Bonik in reference video)
  sky: {
    fill: '#8CE589',
    text: 'text-[#0F1C3F]',
    subText: 'text-[#0F1C3F]/80',
    wavePath: 'M0,62 C55,10 110,68 170,28 C225,-4 282,42 320,26 L320,210 L0,210 Z',
    hoverTilt: -1.4,
  },
  // Warm Honey Yellow (like Otis / Girl 5 months in reference video)
  peach: {
    fill: '#FFCE54',
    text: 'text-[#0F1C3F]',
    subText: 'text-[#0F1C3F]/80',
    wavePath: 'M0,48 C65,78 130,8 205,36 C255,54 290,46 320,32 L320,210 L0,210 Z',
    hoverTilt: 1.6,
  },
};

export function PetCard({ pet, index = 0 }: { pet: Pet; index?: number }) {
  const router = useRouter();
  const { state, isLoggedIn, toggleFavorite } = usePetshed();
  const [authPromptOpen, setAuthPromptOpen] = useState(false);
  const isFav = state.favorites.includes(pet.id);
  const theme = BLOB_THEMES[pet.cardAccent];

  const handleAdoptClick = () => {
    if (!isLoggedIn) {
      setAuthPromptOpen(true);
      return;
    }
    router.push(`/pet/${pet.id}`);
  };

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        transition={{
          duration: 0.38,
          delay: Math.min(index * 0.04, 0.16),
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: -8, rotate: theme.hoverTilt }}
        className="group relative flex h-[410px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#131F44] shadow-xl shadow-[#0F1C3F]/20 will-change-transform"
      >
        {/* Full-bleed Portrait Photo */}
        <Link
          href={`/pet/${pet.id}`}
          aria-label={`View ${pet.name} profile`}
          className="absolute inset-0 block"
        >
          <Image
            src={pet.image}
            alt={`${pet.name} — ${pet.breed} in ${pet.division}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-108"
            referrerPolicy="no-referrer"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0F1C3F]/30 to-transparent" />
        </Link>

        {/* Top-left Status / Code Pill */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-2">
          {pet.status !== 'Available' && (
            <span className="rounded-full bg-[#0F1C3F]/85 px-3 py-1 text-xs font-semibold text-[#FFDC5B] backdrop-blur-sm">
              {pet.status}
            </span>
          )}
        </div>

        {/* Organic Wavy-Blob Overlay rising from bottom (exact dogcat.com.ua/en signature) */}
        <div className="relative z-10 pt-10 transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <svg
            viewBox="0 0 320 210"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path d={theme.wavePath} fill={theme.fill} />
          </svg>

          <div className="relative z-10 px-5 pb-5 pt-9">
            <div className="flex items-baseline justify-between gap-2">
              <Link
                href={`/pet/${pet.id}`}
                className={`font-display text-2xl font-extrabold leading-tight transition-opacity hover:opacity-80 ${theme.text}`}
              >
                {pet.name}
              </Link>
              <span className={`font-mono text-[11px] font-semibold opacity-75 ${theme.text}`}>
                {pet.code}
              </span>
            </div>

            <p className={`mt-0.5 text-sm font-semibold ${theme.subText}`}>
              {pet.gender}, {pet.ageLabel}
            </p>

            <p className={`mt-1 flex items-center gap-1 text-xs font-medium ${theme.subText}`}>
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{pet.location}</span>
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleAdoptClick}
                aria-label={`To adopt ${pet.name}`}
                className="flex-1 inline-flex items-center justify-center rounded-full bg-[#F46036] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#0F1C3F]/15 transition-colors hover:bg-[#e14f26] whitespace-nowrap cursor-pointer"
              >
                To adopt
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleFavorite(pet.id)}
                aria-label={isFav ? `Remove ${pet.name} from saved pets` : `Save ${pet.name} to favorites`}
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

      <AdoptAuthModal
        open={authPromptOpen}
        onClose={() => setAuthPromptOpen(false)}
        petName={pet.name}
        redirectPath={`/pet/${pet.id}`}
      />
    </>
  );
}
