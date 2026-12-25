'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, Heart, RotateCcw, Search } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PetCard } from '@/components/PetCard';
import { AdoptionChecklistSection } from '@/components/AdoptionChecklistSection';
import { RotatingSealBadge, ScrollReveal } from '@/components/MotionPrimitives';
import { usePetshed } from '@/lib/petshed-store';
import { filterPets } from '@/lib/petshed-logic';
import { BANGLADESH_DIVISIONS } from '@/lib/petshed-seed';
import type { BangladeshDivision, Gender, PetSize, Species } from '@/lib/petshed-types';

function AdoptionCatalogContent() {
  const searchParams = useSearchParams();
  const { state } = usePetshed();

  const initialSpecies = (searchParams.get('species') as Species | null) || 'all';
  const initialFavs = searchParams.get('favorites') === '1';

  const [species, setSpecies] = useState<Species | 'all'>(
    initialSpecies === 'dog' || initialSpecies === 'cat' ? initialSpecies : 'all',
  );
  const [gender, setGender] = useState<Gender | 'all'>('all');
  const [size, setSize] = useState<PetSize | 'all'>('all');
  const [division, setDivision] = useState<BangladeshDivision | 'all'>('all');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(initialFavs);
  const [search, setSearch] = useState<string>('');

  const filteredPets = useMemo(() => {
    const base = filterPets(state.pets, {
      species,
      gender,
      size,
      division,
      search,
    });
    return onlyFavorites ? base.filter((p) => state.favorites.includes(p.id)) : base;
  }, [state.pets, state.favorites, species, gender, size, division, search, onlyFavorites]);

  const resetFilters = () => {
    setSpecies('all');
    setGender('all');
    setSize('all');
    setDivision('all');
    setOnlyFavorites(false);
    setSearch('');
  };

  return (
    <main className="space-y-14 pb-20">
      {/* 1. CORAL-ORANGE HERO BANNER WITH TILTED FEATURE CARD (matching 00:55-00:57) */}
      <section className="relative overflow-hidden rounded-b-[48px] bg-[#F46036] px-5 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-[1380px] grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.98] text-white text-balance">
              Here you can find your four-legged friend
            </h1>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/90">
              In our Bangladesh shelters, there are companions for everyone—big, small, playful
              puppies, gentle apartment cats, and loyal Desi dogs.
            </p>
          </motion.div>

          {/* Right Tilted Pet Card + Dark Sticker + Rotating Seal */}
          <motion.div
            initial={{ opacity: 0, rotate: 10, y: 24 }}
            animate={{ opacity: 1, rotate: 5, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[330px] overflow-hidden rounded-[32px] bg-[#5D4BFF] shadow-2xl border-4 border-white/20">
              <div className="relative aspect-[4/4.2] w-full">
                <Image
                  src="/images/pet-cat-cleo.jpg"
                  alt="Cleo waiting to be adopted at Petshed Bangladesh"
                  fill
                  priority
                  sizes="330px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-[#5D4BFF] p-5 space-y-2 text-center">
                <div className="-mt-12 relative z-10 inline-block -rotate-2 rounded-2xl bg-[#0F1C3F] px-4 py-2.5 shadow-xl">
                  <p className="font-display text-lg font-extrabold text-white leading-tight">
                    Before taking me home,
                  </p>
                </div>
                <p className="inline-block rotate-1 rounded-xl bg-[#F46036] px-3.5 py-1.5 text-xs font-bold text-white shadow-md">
                  please read the adoption rules below
                </p>
              </div>
            </div>

            <div className="hidden sm:block absolute -bottom-7 right-2 lg:-right-4 z-20">
              <RotatingSealBadge
                text="• RESPONSIBLE ADOPTION BANGLADESH •"
                size={112}
                bgColor="#FFDC5B"
                textColor="#0F1C3F"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE VERTICAL CONVEYOR CHECKLIST SECTION (matching 00:00-00:17) */}
      <section className="px-5 lg:px-8">
        <AdoptionChecklistSection />
      </section>

      {/* 3. SUNSHINE YELLOW FOLDER-TAB CATALOG ("ADOPT A PET", matching 01:04-01:09) */}
      <section className="px-5 lg:px-8">
        <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[44px] bg-[#FFDC5B] pt-10 shadow-2xl">
          {/* Giant Faint Watermark Header */}
          <div className="px-6 sm:px-10 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0F1C3F]/20 leading-none select-none">
              ADOPT A PET
            </h2>
            <p className="text-sm font-bold text-[#0F1C3F]">
              Showing <span className="font-mono">{filteredPets.length}</span>{' '}
              {filteredPets.length === 1 ? 'pet' : 'pets'} in Bangladesh
            </p>
          </div>

          {/* Attached Folder Tabs (All animals | Dogs | Cats | Saved) */}
          <div className="px-4 sm:px-8 flex flex-wrap items-end gap-1.5" role="tablist" aria-label="Filter by species">
            {(['all', 'dog', 'cat'] as const).map((sp) => {
              const active = !onlyFavorites && species === sp;
              return (
                <button
                  key={sp}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSpecies(sp);
                    setOnlyFavorites(false);
                  }}
                  className={`rounded-t-[24px] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#5D4BFF] text-white'
                      : 'bg-[#4636D8] text-white/80 hover:bg-[#5342EA] hover:text-white'
                  }`}
                >
                  {sp === 'all' ? 'All animals' : sp === 'dog' ? 'Dogs' : 'Cats'}
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={onlyFavorites}
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-t-[24px] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                onlyFavorites
                  ? 'bg-[#5D4BFF] text-[#FFDC5B]'
                  : 'bg-[#4636D8] text-white/85 hover:bg-[#5342EA]'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-current' : ''}`} />
              <span>Saved ({state.favorites.length})</span>
            </button>
          </div>

          {/* Electric Violet Catalog Body */}
          <div className="bg-[#5D4BFF] px-5 py-8 sm:px-8 sm:py-10 space-y-8">
            {/* Filter Controls */}
            <div className="rounded-[28px] bg-[#131F44]/65 p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="relative lg:col-span-2">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, breed, Dhaka..."
                    aria-label="Search pets"
                    className="w-full rounded-2xl border border-white/20 bg-white/10 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/55 focus:border-[#FFDC5B] focus:outline-none"
                  />
                </div>

                <select
                  aria-label="Bangladesh Division"
                  value={division}
                  onChange={(e) => setDivision(e.target.value as BangladeshDivision | 'all')}
                  className="w-full rounded-2xl border border-white/15 bg-[#1D2B58] px-4 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
                >
                  <option value="all">All Divisions</option>
                  {BANGLADESH_DIVISIONS.map((div) => (
                    <option key={div} value={div}>
                      {div}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender | 'all')}
                  className="w-full rounded-2xl border border-white/15 bg-[#1D2B58] px-4 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
                >
                  <option value="all">Any gender</option>
                  <option value="Girl">Girl</option>
                  <option value="Boy">Boy</option>
                </select>

                <div className="flex gap-2">
                  <select
                    aria-label="Size"
                    value={size}
                    onChange={(e) => setSize(e.target.value as PetSize | 'all')}
                    className="flex-1 rounded-2xl border border-white/15 bg-[#1D2B58] px-3 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
                  >
                    <option value="all">Size</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                  <button
                    type="button"
                    onClick={resetFilters}
                    aria-label="Reset filters"
                    title="Reset filters"
                    className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-2xl border border-white/20 text-white/90 hover:bg-white/12 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Wavy-Blob Pet Cards Grid */}
            {filteredPets.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredPets.map((pet, idx) => (
                  <PetCard key={pet.id} pet={pet} index={idx} />
                ))}
              </div>
            ) : (
              <div className="rounded-[32px] bg-[#131F44] p-12 text-center space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#FFDC5B]">
                  No tails matched those filters
                </h3>
                <p className="text-sm text-white/75 max-w-md mx-auto">
                  Try clearing your search or broadening the Bangladesh division filter to see all
                  available dogs and cats.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-[#FFDC5B] px-7 py-3 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
                >
                  Show all pets
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM SOFT-LAVENDER "I WANT TO HELP THE TAILS" SPINNING RING SECTION (matching 01:10-01:12) */}
      <section className="px-5 lg:px-8">
        <ScrollReveal className="mx-auto max-w-[1380px] overflow-hidden rounded-[44px] bg-[#8A7BFF] p-8 sm:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full bg-[#F46036] shadow-2xl">
                <RotatingSealBadge
                  text="• THERE IS NO SUCH THING AS A LITTLE HELP •"
                  size={172}
                  bgColor="#FFDC5B"
                  textColor="#0F1C3F"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.03] text-white">
                I want to help the tails
              </h2>
              <p className="text-base sm:text-lg text-white/90 max-w-xl mx-auto lg:mx-0">
                A couple of clicks and hundreds of rescued dogs and cats across Bangladesh will
                have food, vaccines, and safe monsoon shelter.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/how-to-help"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F46036] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#e14f26] transition-colors"
                >
                  <span>Find out more</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2 rounded-full bg-white/18 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/28 transition-colors"
                >
                  <span>Donate (৳)</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}

export default function AdoptionPage() {
  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1380px] px-5 py-20 text-center text-white/80">
            Loading Bangladesh pet catalog...
          </div>
        }
      >
        <AdoptionCatalogContent />
      </Suspense>
      <Footer />
    </div>
  );
}
