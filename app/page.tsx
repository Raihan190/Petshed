'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Play,
  ShieldCheck,
  Users,
  Heart,
  X,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WheelOfFortune } from '@/components/WheelOfFortune';
import { PetCard } from '@/components/PetCard';
import { DonateWidget } from '@/components/DonateWidget';
import {
  CountUpNumber,
  HoverCursorCard,
  IntroSplash,
  RotatingSealBadge,
  ScrollReveal,
} from '@/components/MotionPrimitives';
import { usePetshed } from '@/lib/petshed-store';
import { NEWS_ARTICLES, TAIL_PROJECTS } from '@/lib/petshed-seed';
import { formatBdt } from '@/lib/petshed-logic';
import type { MonthlyReport } from '@/lib/petshed-types';

const CAROUSEL_SLIDES = [
  {
    src: '/images/shelter-dhaka.jpg',
    caption: 'Purbachal Main Sanctuary — Dhaka caretakers during morning playtime',
  },
  {
    src: '/images/pet-dog-golden.jpg',
    caption: 'Shona enjoying afternoon sun in the Purbachal garden enclosure',
  },
  {
    src: '/images/pet-cat-ginger.jpg',
    caption: 'Gulshan-2 Cat Lounge — sunlit perches for rescued felines',
  },
];

const ADOPT_DECK_SLIDES = [
  {
    src: '/images/pet-dog-bagha.jpg',
    alt: 'Bagha waiting for a forever family at Petshed Bangladesh',
    caption: 'Bagha · Purbachal Sanctuary, Dhaka',
  },
  {
    src: '/images/pet-cat-cleo.jpg',
    alt: 'Cleo relaxing at Gulshan-2 Adoption Lounge',
    caption: 'Cleo · Gulshan-2 Lounge, Dhaka',
  },
  {
    src: '/images/pet-dog-golden.jpg',
    alt: 'Shona smiling in the sunny Dhaka play yard',
    caption: 'Shona · Purbachal Sanctuary, Dhaka',
  },
  {
    src: '/images/pet-cat-ginger.jpg',
    alt: 'Misty watching birds by the sunlit sanctuary window',
    caption: 'Misty · Gulshan-2 Lounge, Dhaka',
  },
];

const HOW_TO_HELP_ITEMS = [
  { title: 'Support financially', href: '/donate' },
  { title: 'Give home', href: '/adoption' },
  { title: 'Help with goods', href: '/how-to-help#goods' },
  { title: 'Volunteering', href: '/how-to-help#volunteer' },
  { title: 'Care program', href: '/how-to-help#care' },
  { title: 'Adoption Events', href: '/news' },
];

const PARTNERS = [
  'Dhaka Vet Care',
  'Purbachal Pet Clinic',
  'Bengal Paws Nutrition',
  'Chattogram Animal Aid',
  'Sylhet Humane Society',
  'bKash Charity Partner',
  'Baridhara Vet Lab',
  'Gulshan Pet Pharmacy',
];

export default function HomePage() {
  const { state } = usePetshed();
  const [slideIdx, setSlideIdx] = useState(0);
  const [deckIdx, setDeckIdx] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [previewReport, setPreviewReport] = useState<MonthlyReport | null>(null);

  const cats = state.pets.filter((p) => p.species === 'cat').slice(0, 4);
  const dogs = state.pets.filter((p) => p.species === 'dog').slice(0, 4);
  const latestReports = state.reports.slice(0, 3);
  const totalAdoptedCounter = 10420 + state.adoptions.length;
  const totalDonations = state.donations.reduce((s, d) => s + d.amountBdt, 0);

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <IntroSplash />
      <Navbar />

      <main>
        {/* 1. HERO SECTION (Exact dogcat.com.ua/en composition + kinetic reveal) */}
        <section className="relative overflow-hidden px-5 pt-8 pb-16 lg:px-8 lg:pt-12 lg:pb-24">
          <div className="mx-auto max-w-[1380px]">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-center text-[clamp(2.8rem,7.2vw,6.8rem)] font-bold leading-[0.98] tracking-tight text-white text-balance"
            >
              The biggest shelter in Bangladesh
            </motion.h1>

            <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Mission Tagline */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-3 text-center lg:text-left"
              >
                <p className="text-base sm:text-lg leading-relaxed text-white/90 max-w-xs mx-auto lg:mx-0">
                  Petshed is about people with kind hearts who rescue and rehome animals across
                  Bangladesh.
                </p>
                <div className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-xs text-[#FFDC5B] font-medium">
                  <span>Dhaka</span>
                  <span aria-hidden="true">·</span>
                  <span>Chattogram</span>
                  <span aria-hidden="true">·</span>
                  <span>Sylhet</span>
                </div>
              </motion.div>

              {/* Center Wheel of Fortune */}
              <div className="lg:col-span-6 flex justify-center">
                <WheelOfFortune />
              </div>

              {/* Right Video Trigger */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-3 flex justify-center lg:justify-end"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setVideoModalOpen(true)}
                  className="group inline-flex items-center gap-4 rounded-full bg-white/10 py-3 pl-3 pr-6 text-left transition-colors hover:bg-white/18 cursor-pointer"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#FFDC5B] group-hover:text-[#0F1C3F]">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                  <span className="text-sm font-medium leading-snug text-white/95">
                    Tour our Dhaka
                    <br />
                    sanctuary
                  </span>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. TAILPARTY / ABOUT SHELTER FOLDER-TABBED LAVENDER CARD (matching 00:12-00:16) */}
        <section className="px-5 pb-16 lg:px-8">
          <ScrollReveal className="mx-auto max-w-[1380px]">
            {/* Attached Top-Left Folder Tab */}
            <div className="inline-flex items-center gap-3 rounded-t-[28px] bg-[#8A7BFF] px-6 pt-4 pb-3">
              <span className="inline-block rounded-full bg-[#FFDC5B] px-4 py-1 font-display text-xs font-extrabold tracking-wider text-[#0F1C3F]">
                TAILPARTY
              </span>
              <span className="text-sm font-medium text-white/90">
                · (more than 3,000 rescued animals)
              </span>
            </div>

            <div className="overflow-hidden rounded-b-[40px] rounded-tr-[40px] bg-[#8A7BFF] p-6 sm:p-10 lg:p-14 shadow-2xl shadow-[#0F1C3F]/15">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                {/* Interactive Shelter Photo Carousel with Stacked Tilted Sticker Pills */}
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[#5D4BFF]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={CAROUSEL_SLIDES[slideIdx].src}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={CAROUSEL_SLIDES[slideIdx].src}
                          alt={CAROUSEL_SLIDES[slideIdx].caption}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Stacked Tilted Dark-Navy Sticker Pills matching 00:14-00:15 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:flex absolute left-5 top-5 z-10 flex-col items-start gap-1.5"
                    >
                      <motion.span
                        initial={{ opacity: 0, rotate: -6, x: -16 }}
                        whileInView={{ opacity: 1, rotate: -3, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="rounded-xl bg-[#0F1C3F]/92 px-3.5 py-1.5 font-display text-sm font-extrabold text-[#FFDC5B] shadow-lg backdrop-blur-sm"
                      >
                        Petshed
                      </motion.span>
                      <motion.span
                        initial={{ opacity: 0, rotate: 4, x: -16 }}
                        whileInView={{ opacity: 1, rotate: 1.5, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.2 }}
                        className="rounded-xl bg-[#0F1C3F]/92 px-3.5 py-1.5 font-display text-sm font-bold text-white shadow-lg backdrop-blur-sm"
                      >
                        and our love
                      </motion.span>
                      <motion.span
                        initial={{ opacity: 0, rotate: -5, x: -16 }}
                        whileInView={{ opacity: 1, rotate: -2, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.3 }}
                        className="rounded-xl bg-[#0F1C3F]/92 px-3.5 py-1.5 font-display text-sm font-bold text-white shadow-lg backdrop-blur-sm"
                      >
                        for animals
                      </motion.span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1C3F]/85 via-[#0F1C3F]/30 to-transparent p-5">
                      <p className="text-sm font-medium text-white">
                        {CAROUSEL_SLIDES[slideIdx].caption}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {CAROUSEL_SLIDES.map((s, i) => (
                        <button
                          key={s.caption}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`View shelter slide ${i + 1}`}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            i === slideIdx ? 'w-8 bg-[#FFDC5B]' : 'w-2.5 bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((i) => (i - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)
                        }
                        aria-label="Previous sanctuary photo"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((i) => (i + 1) % CAROUSEL_SLIDES.length)}
                        aria-label="Next sanctuary photo"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Big Impact Headline & CTA */}
                <div className="lg:col-span-6 space-y-6">
                  <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white text-balance">
                    Over{' '}
                    <span className="text-[#FFDC5B]">
                      {totalAdoptedCounter.toLocaleString('en-BD')}
                    </span>{' '}
                    animals have found their people
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-white/90 max-w-xl">
                    Since 2018 we have been vaccinating, sterilizing, and finding permanent
                    Bangladeshi homes for rescued dogs and cats—humanely solving homelessness from
                    Dhaka to Chattogram and Sylhet.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-7 py-3.5 text-sm font-bold text-[#0F1C3F] transition-transform duration-150 hover:scale-[1.04]"
                    >
                      <span>About the shelter</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/adoption"
                      className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      <span>Browse available pets</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. FINANCIAL REPORTS & ANIMATED CORAL COUNTER PILL BAR (matching 00:17-00:21) */}
        <section className="px-5 py-14 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-[1380px]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              {/* Left Financial Reports List */}
              <ScrollReveal className="lg:col-span-7 space-y-6">
                <h2 className="font-display text-4xl sm:text-6xl font-bold leading-none">
                  Financial reports
                </h2>
                <p className="max-w-xl text-base leading-relaxed text-white/85">
                  We stay 100% transparent and honest with our Bangladeshi patrons. Each month we
                  publish audited BDT financial reports alongside animal intake and adoption data.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {latestReports.map((rep, idx) => (
                    <motion.button
                      key={rep.id}
                      type="button"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      onClick={() => setPreviewReport(rep)}
                      className="group rounded-[24px] border border-white/20 bg-white/10 p-5 text-left transition-colors hover:bg-white/18 cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[#FFDC5B]">
                        <FileText className="h-5 w-5" />
                        <span className="font-mono text-xs">{rep.year}</span>
                      </div>
                      <p className="mt-4 font-display text-xl font-bold text-white group-hover:text-[#FFDC5B]">
                        {rep.month}
                      </p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-white/80">
                        {formatBdt(rep.donationsBdt)} raised
                      </p>
                    </motion.button>
                  ))}
                </div>

                <div>
                  <Link
                    href="/reports"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-7 py-3.5 text-sm font-bold text-[#0F1C3F] transition-transform hover:scale-[1.03]"
                  >
                    <span>View all monthly reports</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* Right Mascot Quote Card with Yellow Speech Bubble (matching 00:18) */}
              <ScrollReveal delay={0.14} className="lg:col-span-5">
                <div className="relative rounded-[36px] bg-[#7565FF] p-6 sm:p-8 flex flex-col items-center gap-5 shadow-xl">
                  <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-[#FFDC5B] shadow-lg">
                    <Image
                      src="/images/pet-dog-bagha.jpg"
                      alt="Bagha, Chief Paw Accountant"
                      fill
                      sizes="144px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.2 }}
                    className="w-full rounded-[24px] bg-[#FFDC5B] p-5 text-[#0F1C3F] shadow-lg"
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0F1C3F]/65">
                      Bagha, controller of accountants
                    </p>
                    <p className="mt-1.5 text-sm sm:text-base font-semibold leading-relaxed text-[#0F1C3F]">
                      &ldquo;Woof! I personally confirm that every single taka from bKash, Nagad,
                      and bank patrons passes my whiskered inspection.&rdquo;
                    </p>
                  </motion.div>
                </div>
              </ScrollReveal>
            </div>

            {/* Signature Full-Width Coral-Orange Animated Impact Counter Bar (matching 00:19-00:21) */}
            <ScrollReveal delay={0.1} className="mt-14">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 rounded-[40px] bg-[#F46036] px-8 py-10 sm:px-12 sm:py-12 text-center shadow-2xl shadow-[#0F1C3F]/20">
                <div>
                  <p className="font-display font-mono tabular-nums text-5xl sm:text-6xl font-extrabold text-white">
                    <CountUpNumber target={2018} formatLocale={false} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/90">
                    Year Petshed Bangladesh was founded
                  </p>
                </div>
                <div className="sm:border-x sm:border-white/25 sm:px-4">
                  <p className="font-display font-mono tabular-nums text-5xl sm:text-6xl font-extrabold text-white">
                    <CountUpNumber target={totalAdoptedCounter} prefix="+ " />
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/90">
                    Animals have found their people
                  </p>
                </div>
                <div>
                  <p className="font-display font-mono tabular-nums text-5xl sm:text-6xl font-extrabold text-white">
                    <CountUpNumber target={612} prefix="+ " />
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/90">
                    Under shelter care · {formatBdt(totalDonations)} live donations logged
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* GIANT TILTED SCROLLING MARQUEE RIBBON (matching 00:20-00:25 "I WANT TO HELP THE TAILS") */}
        <div className="overflow-hidden py-6">
          <div className="-rotate-[1.6deg] scale-[1.03] bg-[#4D3CF0] py-6 border-y border-white/15">
            <div className="animate-marquee flex items-center gap-12">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white/25 whitespace-nowrap"
                >
                  I want to help the tails <span className="mx-6 text-[#FFDC5B]/75">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4. INTERACTIVE DONATION SECTION (SUNSHINE YELLOW + CORAL SUN HALO) */}
        <section className="px-5 py-12 lg:px-8 lg:py-16">
          <ScrollReveal className="mx-auto max-w-[1380px]">
            <DonateWidget />
          </ScrollReveal>
        </section>

        {/* 5. ADOPT SECTION (WAVY-BLOB PORTRAIT CARDS + VERTICAL MORE TABS + FULL-WIDTH CORAL CTA) */}
        <section className="px-5 py-12 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1380px] space-y-10">
            <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-5xl sm:text-6xl font-extrabold">Adopt</h2>
                <p className="mt-2 text-white/80 text-base">
                  Vaccinated, vet-checked dogs and cats waiting for loving homes in Bangladesh.
                </p>
              </div>
              <Link
                href="/adoption"
                className="text-sm font-bold text-[#FFDC5B] hover:underline whitespace-nowrap"
              >
                Filter by division, age & size →
              </Link>
            </ScrollReveal>

            {/* Cats Row with Right-Side Vertical "More cats →" Tab (matching 00:32-00:35) */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-[#FFDC5B]">Cats</h3>
                <Link
                  href="/adoption?species=cat"
                  className="text-sm font-semibold text-white/85 hover:text-[#FFDC5B]"
                >
                  All cats →
                </Link>
              </div>
              <div className="flex flex-col lg:flex-row gap-5 items-stretch">
                <div className="flex-1 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {cats.map((pet, idx) => (
                    <PetCard key={pet.id} pet={pet} index={idx} />
                  ))}
                </div>
                <Link
                  href="/adoption?species=cat"
                  aria-label="Browse more cats"
                  className="hidden lg:flex w-14 shrink-0 flex-col items-center justify-center gap-3 rounded-[28px] bg-white/14 text-white transition-colors hover:bg-[#FFDC5B] hover:text-[#0F1C3F]"
                >
                  <span className="[writing-mode:vertical-rl] font-display text-sm font-bold tracking-wide">
                    More cats
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Dogs Row with Right-Side Vertical "More dogs →" Tab */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-[#FFDC5B]">Dogs</h3>
                <Link
                  href="/adoption?species=dog"
                  className="text-sm font-semibold text-white/85 hover:text-[#FFDC5B]"
                >
                  All dogs →
                </Link>
              </div>
              <div className="flex flex-col lg:flex-row gap-5 items-stretch">
                <div className="flex-1 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {dogs.map((pet, idx) => (
                    <PetCard key={pet.id} pet={pet} index={idx} />
                  ))}
                </div>
                <Link
                  href="/adoption?species=dog"
                  aria-label="Browse more dogs"
                  className="hidden lg:flex w-14 shrink-0 flex-col items-center justify-center gap-3 rounded-[28px] bg-white/14 text-white transition-colors hover:bg-[#FFDC5B] hover:text-[#0F1C3F]"
                >
                  <span className="[writing-mode:vertical-rl] font-display text-sm font-bold tracking-wide">
                    More dogs
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Full-width Coral CTA matching 00:38 */}
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Link
                href="/adoption"
                className="block w-full rounded-full bg-[#F46036] py-5 text-center font-display text-lg sm:text-xl font-bold text-white shadow-xl shadow-[#0F1C3F]/20 transition-colors hover:bg-[#e14f26]"
              >
                All tails of the shelter
              </Link>
            </motion.div>
          </div>
        </section>

        {/* 6. HOW TO HELP? SPLIT SECTION + ROTATING CIRCULAR SEAL BADGE (matching 00:39-00:41) */}
        <section className="px-5 py-12 lg:px-8 lg:py-16">
          <div className="relative mx-auto max-w-[1380px] grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
            {/* Left Yellow Panel with Electric Violet Speech Bubble */}
            <ScrollReveal className="flex flex-col justify-between overflow-hidden rounded-[40px] bg-[#FFDC5B] p-8 sm:p-12 text-[#0F1C3F]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] shadow-lg">
                <Image
                  src="/images/pet-dog-golden.jpg"
                  alt="Shona the rescued golden dog at Petshed"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-8 rounded-[26px] bg-[#5D4BFF] p-6 text-white shadow-xl">
                <p className="text-xs font-bold uppercase tracking-wide text-[#FFDC5B]">
                  Shona, adoption ambassador
                </p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold leading-snug">
                  Helping tailed friends find their superhumans across Dhaka, Chattogram, and
                  Sylhet.
                </p>
              </div>
            </ScrollReveal>

            {/* Right Deep Midnight Navy Panel */}
            <ScrollReveal
              delay={0.12}
              className="relative flex flex-col justify-between rounded-[40px] bg-[#131F44] p-8 sm:p-12 text-white"
            >
              <div>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold">How to help?</h2>
                <p className="mt-3 text-base text-white/75 max-w-md">
                  We have many ways to help rescued tails in Bangladesh. Choose the one that suits
                  you best.
                </p>

                <ul className="mt-8 divide-y divide-white/12">
                  {HOW_TO_HELP_ITEMS.map((item, idx) => (
                    <li key={item.title}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between py-4 text-lg font-semibold text-white/85 transition-colors hover:text-[#FFDC5B]"
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs text-white/45 group-hover:text-[#FFDC5B]">
                            0{idx + 1}
                          </span>
                          <span className="transition-transform duration-150 group-hover:translate-x-1">
                            {item.title}
                          </span>
                        </span>
                        <ArrowRight className="h-5 w-5 text-white/45 transition-transform group-hover:translate-x-1.5 group-hover:text-[#FFDC5B]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <Link
                  href="/how-to-help"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F46036] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#e14f26] transition-colors"
                >
                  <span>Find out more</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Continuously Spinning Seal Badge overlapping bottom-right corner (matching 00:40-00:41) */}
              <div className="hidden sm:block absolute -bottom-8 -right-4 z-20">
                <RotatingSealBadge
                  text="• THERE IS NO SUCH THING AS A LITTLE HELP •"
                  size={146}
                  bgColor="#FFDC5B"
                  textColor="#0F1C3F"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 7. TAIL PROJECTS ON SUNSHINE YELLOW CANVAS + MAGNETIC "LEARN MORE" CURSOR (matching 00:42-00:43) */}
        <section className="px-5 py-12 lg:px-8 lg:py-16">
          <ScrollReveal className="mx-auto max-w-[1380px] rounded-[44px] bg-[#FFDC5B] p-8 sm:p-12 lg:p-16 text-[#0F1C3F]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold">Tail projects</h2>
                <p className="mt-2 text-base text-[#0F1C3F]/80">
                  Targeted rescue, sterilization, and enclosure-building programs across Bangladesh.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1C3F] px-6 py-3 text-sm font-bold text-white hover:bg-[#1e2f63] whitespace-nowrap"
              >
                <span>All tail projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {TAIL_PROJECTS.slice(0, 2).map((proj, idx) => {
                const pct = Math.min(100, Math.round((proj.raisedBdt / proj.goalBdt) * 100));
                return (
                  <HoverCursorCard key={proj.id}>
                    <Link
                      href="/projects"
                      className="group flex h-full flex-col overflow-hidden rounded-[32px] bg-white shadow-xl shadow-[#0F1C3F]/10 transition-transform duration-300 hover:-translate-y-1.5"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        {/* Geometric Corner Accent matching 00:42 */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full ${
                            idx === 0 ? 'bg-[#5D4BFF]' : 'bg-[#F46036]'
                          }`}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-5">
                        <div>
                          <p className="text-xs font-bold text-[#5D4BFF]">
                            {proj.division}, Bangladesh · {proj.beneficiaries}
                          </p>
                          <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#0F1C3F]">
                            {proj.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#0F1C3F]/75">
                            {proj.description}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-mono font-semibold tabular-nums">
                            <span>Raised: {formatBdt(proj.raisedBdt)}</span>
                            <span className="text-[#5D4BFF]">
                              {pct}% of {formatBdt(proj.goalBdt)}
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE7FF]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${pct}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full bg-[#F46036]"
                            />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </HoverCursorCard>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        {/* 8. NEWS SECTION — FULL-BLEED EDITORIAL PHOTO CARDS + MAGNETIC CURSOR (matching 00:44-00:46) */}
        <section className="px-5 py-12 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1380px]">
            <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold">News</h2>
              <Link
                href="/news"
                className="text-sm font-bold text-[#FFDC5B] hover:underline whitespace-nowrap"
              >
                All news →
              </Link>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NEWS_ARTICLES.map((article, idx) => (
                <ScrollReveal key={article.id} delay={idx * 0.06}>
                  <HoverCursorCard className="h-full">
                    <Link
                      href={`/news?article=${article.slug}`}
                      className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#131F44] shadow-xl transition-transform duration-300 hover:-translate-y-1.5"
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-108"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1C3F]/95 via-[#0F1C3F]/45 to-transparent" />
                      <div className="relative z-10 p-6 space-y-2">
                        <p className="text-xs font-bold text-[#FFDC5B]">
                          {article.category} · {article.date}
                        </p>
                        <h3 className="font-display text-xl font-bold leading-snug text-white group-hover:text-[#FFDC5B] transition-colors">
                          {article.title}
                        </h3>
                        <span className="inline-block pt-1 text-xs font-semibold text-white/80 group-hover:text-white">
                          Read story →
                        </span>
                      </div>
                    </Link>
                  </HoverCursorCard>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/news"
                className="block w-full rounded-full bg-white/14 py-4 text-center font-display text-base font-bold text-white transition-colors hover:bg-white/22"
              >
                All news
              </Link>
            </div>
          </div>
        </section>

        {/* 9. PARTNERS & SHELTER PORTAL ARCHITECTURE OVERVIEW */}
        <section className="px-5 py-12 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1380px] space-y-12">
            <ScrollReveal>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-8">Partners</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {PARTNERS.map((partner) => (
                  <div
                    key={partner}
                    className="flex h-24 items-center justify-center rounded-[24px] border border-white/15 bg-white/8 px-4 text-center font-display text-base font-bold text-white/90 transition-colors hover:bg-white/14"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Architecture Portals Direct Access Strip */}
            <ScrollReveal className="rounded-[40px] bg-[#131F44] p-8 sm:p-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                    Petshed Shelter System Portals
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-white/75 max-w-2xl">
                    Direct access to our Adopter, Staff, and Admin workspaces—manage adoption
                    applications, shelter appointments, pets, analytics, audit logs, and reports.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <Link
                  href="/dashboard/adopter"
                  className="group rounded-[28px] border border-white/12 bg-white/6 p-6 transition-all hover:-translate-y-1 hover:bg-white/12"
                >
                  <Heart className="h-7 w-7 text-[#FFDC5B]" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-[#FFDC5B]">
                    Adopter Portal
                  </h3>
                  <p className="mt-2 text-sm text-white/75">
                    Browse pets · Track Applications · Book Appointments · Manage Profile
                  </p>
                </Link>

                <Link
                  href="/dashboard/staff"
                  className="group rounded-[28px] border border-white/12 bg-white/6 p-6 transition-all hover:-translate-y-1 hover:bg-white/12"
                >
                  <Users className="h-7 w-7 text-[#F46036]" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-[#FFDC5B]">
                    Staff Portal
                  </h3>
                  <p className="mt-2 text-sm text-white/75">
                    Manage pets · Review Applications · Confirm Appointments · Adoptions Registry
                  </p>
                </Link>

                <Link
                  href="/dashboard/admin"
                  className="group rounded-[28px] border border-white/12 bg-white/6 p-6 transition-all hover:-translate-y-1 hover:bg-white/12"
                >
                  <ShieldCheck className="h-7 w-7 text-[#8A7BFF]" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-[#FFDC5B]">
                    Admin Portal
                  </h3>
                  <p className="mt-2 text-sm text-white/75">
                    Manage users · Analytics · Audit logs · Monthly BDT Reports
                  </p>
                </Link>
              </div>
            </ScrollReveal>

            {/* 10. CORAL-ORANGE BOTTOM ADOPT CALLOUT WITH FANNED PHOTO DECK (matching 00:47-00:50) */}
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-[44px] bg-[#F46036] p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
                {/* Giant Faint Background "ADOPT" Watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-x-0 top-4 flex justify-center overflow-hidden opacity-10"
                >
                  <span className="font-display text-[130px] sm:text-[210px] font-extrabold tracking-widest leading-none whitespace-nowrap">
                    ADOPT · ADOPT
                  </span>
                </div>

                <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                  {/* Left Headline & Copy */}
                  <div className="lg:col-span-6 space-y-5">
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.03] text-balance">
                      Here you can find your four-legged friend
                    </h2>
                    <p className="text-base sm:text-lg text-white/90 max-w-lg">
                      In our Bangladesh shelters, there are companions for everyone—big, small,
                      playful puppies, gentle apartment cats, and loyal Desi dogs.
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/adoption"
                        className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-8 py-4 font-display text-base font-extrabold text-[#0F1C3F] shadow-xl transition-transform hover:scale-105"
                      >
                        <span>Pick up a friend</span>
                        <ArrowRight className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Fanned/Stacked 3D Photo Deck + Yellow Binoculars Badge */}
                  <div className="lg:col-span-6 relative flex flex-col items-center">
                    <div className="relative h-[340px] sm:h-[380px] w-full max-w-[360px]">
                      {/* Back decorative stacked card layers */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 -rotate-6 scale-[0.94] rounded-[30px] bg-[#0F1C3F]/35 border border-white/20"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 rotate-6 scale-[0.96] rounded-[30px] bg-[#FFDC5B]/35 border border-white/25"
                      />

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={ADOPT_DECK_SLIDES[deckIdx].src}
                          initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.94, rotate: 3 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          onClick={() => setDeckIdx((i) => (i + 1) % ADOPT_DECK_SLIDES.length)}
                          className="relative h-full w-full overflow-hidden rounded-[30px] border-2 border-white/30 bg-[#131F44] shadow-2xl cursor-pointer"
                        >
                          <Image
                            src={ADOPT_DECK_SLIDES[deckIdx].src}
                            alt={ADOPT_DECK_SLIDES[deckIdx].alt}
                            fill
                            sizes="360px"
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1C3F]/85 to-transparent p-5">
                            <p className="text-sm font-bold text-white">
                              {ADOPT_DECK_SLIDES[deckIdx].caption}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      {/* Floating Yellow Circular Badge with CTA (matching 00:49) */}
                      <motion.div
                        whileHover={{ scale: 1.06, rotate: 4 }}
                        className="hidden sm:flex absolute -bottom-6 -right-12 z-20 h-36 w-36 flex-col items-center justify-center rounded-full bg-[#FFDC5B] p-3 text-center text-[#0F1C3F] shadow-2xl border-4 border-white/40"
                      >
                        <Link
                          href="/adoption"
                          className="rounded-full bg-[#5D4BFF] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#4B3AE6]"
                        >
                          Pick up a friend
                        </Link>
                        <div className="mt-2 flex items-center gap-1" aria-hidden="true">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0F1C3F] bg-white text-[11px] text-[#F46036]">
                            ♥
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0F1C3F] bg-white text-[11px] text-[#F46036]">
                            ♥
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Deck Pagination Dots */}
                    <div className="mt-6 flex items-center gap-2">
                      {ADOPT_DECK_SLIDES.map((s, i) => (
                        <button
                          key={s.caption}
                          type="button"
                          onClick={() => setDeckIdx(i)}
                          aria-label={`View featured pet ${i + 1}`}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            i === deckIdx ? 'w-8 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />

      {/* Sanctuary Tour Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C3F]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Petshed Dhaka Sanctuary Tour"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[32px] bg-[#131F44] text-white shadow-2xl border border-white/15">
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Close sanctuary tour"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1C3F]/85 text-white hover:bg-[#0F1C3F] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-video w-full">
              <Image
                src="/images/shelter-dhaka.jpg"
                alt="Petshed Purbachal Main Sanctuary in Dhaka"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-2xl font-bold text-[#FFDC5B]">
                Inside Petshed Purbachal Sanctuary, Dhaka
              </h3>
              <p className="text-sm leading-relaxed text-white/85">
                Spanning 3 acres in Sector 14, Purbachal, our main Bangladesh sanctuary houses over
                600 rescued dogs and cats with an on-site veterinary clinic, quarantine recovery
                rooms, and shaded grassy play yards. Open for public meet-and-greet appointments
                every day from 10:00 AM to 6:00 PM.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/dashboard/adopter"
                  onClick={() => setVideoModalOpen(false)}
                  className="rounded-full bg-[#F46036] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#e14f26]"
                >
                  Book a Shelter Visit
                </Link>
                <Link
                  href="/about"
                  onClick={() => setVideoModalOpen(false)}
                  className="rounded-full bg-white/12 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Read Our Full Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report Preview Modal */}
      {previewReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C3F]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Financial Report Summary"
        >
          <div className="relative w-full max-w-lg rounded-[32px] bg-white p-6 sm:p-8 text-[#0F1C3F] shadow-2xl">
            <button
              type="button"
              onClick={() => setPreviewReport(null)}
              aria-label="Close report summary"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1C3F]/10 text-[#0F1C3F] hover:bg-[#0F1C3F]/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-bold text-[#5D4BFF]">
              Published {previewReport.publishedAt} · Audited BDT Statement
            </p>
            <h3 className="mt-1 font-display text-3xl font-extrabold">
              {previewReport.month} {previewReport.year} Report
            </h3>
            <p className="mt-3 text-sm text-[#0F1C3F]/75">{previewReport.summary}</p>
            <div className="mt-5 space-y-2.5 rounded-2xl bg-[#F7F6FF] p-4 font-mono text-sm tabular-nums">
              <div className="flex justify-between">
                <span>Total Donations</span>
                <strong className="text-[#5D4BFF]">{formatBdt(previewReport.donationsBdt)}</strong>
              </div>
              <div className="flex justify-between">
                <span>Food & Medicine</span>
                <span>{formatBdt(previewReport.foodMedicineBdt)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shelter Operations</span>
                <span>{formatBdt(previewReport.shelterOpsBdt)}</span>
              </div>
              <div className="flex justify-between">
                <span>Sterilization & Vaccines</span>
                <span>{formatBdt(previewReport.sterilizationBdt)}</span>
              </div>
              <div className="flex justify-between border-t border-[#0F1C3F]/10 pt-2">
                <span>Adopted / Arrived</span>
                <strong>
                  {previewReport.animalsAdopted} adopted · {previewReport.animalsArrived} arrived
                </strong>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Link
                href="/reports"
                onClick={() => setPreviewReport(null)}
                className="rounded-full bg-[#5D4BFF] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#4B3AE6]"
              >
                Open Full Reports Page
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
