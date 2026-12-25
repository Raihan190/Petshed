'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  ArrowRight,
  Heart,
  HeartHandshake,
  PawPrint,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RotatingSealBadge, ScrollReveal } from '@/components/MotionPrimitives';

const IF_YOU_ARE_CARDS = [
  {
    icon: ShieldCheck,
    text: 'You understand the importance of sterilization and vaccination',
  },
  {
    icon: HeartHandshake,
    text: 'You share a humane approach to raising four-legged friends',
  },
  {
    icon: PawPrint,
    text: 'Ready to take responsibility for the life and health of your tailed friend',
  },
  {
    icon: Sparkles,
    text: "You can't imagine your life without wet noses and fluffy hugs — then you'll definitely come to us!",
  },
];

const NEED_TO_KNOW_LEFT = [
  'Submit an adoption application and arrange an interview and a visit with the shelter before adopting a cat or dog.',
  'The interview is a mandatory stage of adoption. Our coordinator will ask you practical questions to help understand your readiness for a new family member, guide your choice of companion, and provide care advice.',
  'Our sanctuary manager has the right to decline an adoption if there are objective welfare concerns. Rescued tails should go to responsible Bangladeshi families ready to provide safe, loving homes.',
];

const NEED_TO_KNOW_RIGHT = [
  'Please note that the pre-adoption interview may take up to 30 minutes. Please call in advance to choose a convenient time. Our adoption desk is available daily from 10:00 AM to 6:00 PM BST.',
  'You can choose a friend by reviewing the profiles on our website, or consult with our Dhaka, Chattogram, or Sylhet shelter coordinators.',
  'We sign a free Animal Welfare & Transfer Charter with every adopter. Our team can share a preview copy before your visit.',
];

const IMPORTANT_THINGS_LEFT = [
  'All animals over 6 months old are sterilized and vaccinated. Puppies and kittens are rehomed with a commitment to sterilize after 6 months.',
  'We do not give animals to third parties, as surprise gifts, or to guard commercial sites without dedicated caretakers.',
  'You will need to visit our shelter in person to meet your companion. Transfers outside Dhaka division (Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh) are coordinated individually with safe transport.',
];

const IMPORTANT_THINGS_RIGHT = [
  'If you are adopting a cat, please bring a secure pet carrier. If adopting a dog, please bring a properly fitted collar and sturdy leash along with a copy of your Bangladesh NID.',
];

function PeekingEyes() {
  const prefersReduced = useReducedMotion();
  const eyesRef = useRef<HTMLSpanElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 24 });
  const y = useSpring(rawY, { stiffness: 260, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: PointerEvent) => {
      const el = eyesRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const scale = Math.min(1, dist / 220);
      rawX.set((dx / dist) * 4.5 * scale);
      rawY.set((dy / dist) * 2.5 * scale);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced, rawX, rawY]);

  return (
    <span
      ref={eyesRef}
      aria-hidden="true"
      className="inline-flex items-center gap-1.5 align-middle ml-3"
    >
      {[0, 1].map((eye) => (
        <span
          key={eye}
          className="relative inline-flex h-7 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#0F1C3F] bg-white shadow-sm"
        >
          <motion.span
            style={{ x, y }}
            className="h-3.5 w-3.5 rounded-full bg-[#0F1C3F]"
          />
        </span>
      ))}
    </span>
  );
}

export default function AdoptionRulesPage() {
  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar variant="violet" />

      <main className="px-5 pt-8 pb-20 lg:px-8 space-y-12">
        {/* 1. TITLE WITH CURSOR-TRACKING EYES + HERO BANNER CARD (00:19-00:20) */}
        <section className="mx-auto max-w-[1380px] space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white flex flex-wrap items-center"
          >
            <span>Adoption rules</span>
            <PeekingEyes />
          </motion.h1>

          <ScrollReveal className="relative overflow-hidden rounded-[36px] bg-[#4C3BED] px-7 pt-8 pb-8 sm:px-12 sm:pt-10 lg:pb-0 shadow-2xl">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 lg:pb-10">
                <p className="font-display text-2xl sm:text-3xl font-bold leading-snug text-white/95">
                  If you want to give a home to a four-legged friend, it is better to familiarize
                  yourself with the basic rules
                </p>
              </div>

              {/* Center Dog Portrait Cutout */}
              <div className="lg:col-span-3 flex justify-center self-end">
                <div className="relative h-[220px] w-[195px] overflow-hidden rounded-t-[100px] border-x-[5px] border-t-[5px] border-white bg-[#EAE7FF] shadow-xl">
                  <Image
                    src="/images/pet-dog-bagha.jpg"
                    alt="Bagha, adoption ambassador at Petshed Bangladesh"
                    fill
                    sizes="195px"
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Right Yellow Speech Card */}
              <div className="lg:col-span-4 lg:pb-10">
                <div className="rounded-[24px] bg-[#FFDC5B] p-6 text-[#0F1C3F] shadow-xl">
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[#0F1C3F]/15">
                      <Image
                        src="/images/pet-cat-ginger.jpg"
                        alt="Misty avatar"
                        fill
                        sizes="28px"
                        className="object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-xs">
                      <strong className="font-bold">Misty,</strong>{' '}
                      <span className="text-[#0F1C3F]/60">head of recruitment</span>
                    </p>
                  </div>
                  <p className="mt-3 text-sm sm:text-base font-bold leading-snug">
                    Start with an adoption application if you want to take home a cat or dog.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 2. "IF YOU ARE:" 4-CARD GRID (00:20-00:21) */}
        <section className="mx-auto max-w-[1380px] space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              If you are:
            </h2>
            <Heart className="h-5 w-5 text-[#FFDC5B] fill-current" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {IF_YOU_ARE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <ScrollReveal
                  key={card.text}
                  delay={idx * 0.05}
                  className="flex flex-col items-center justify-center rounded-[28px] bg-[#6A58FF] p-7 text-center shadow-lg transition-transform hover:-translate-y-1"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFDC5B] text-[#0F1C3F] shadow-md">
                    <Icon className="h-8 w-8" />
                  </div>
                  <p className="mt-5 text-sm sm:text-base font-semibold leading-snug text-white">
                    {card.text}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* 3. "WHAT DO YOU NEED TO KNOW?" FRAMED TWO-COLUMN CARD (00:22-00:24) */}
        <section className="mx-auto max-w-[1380px]">
          <ScrollReveal className="relative overflow-hidden rounded-[36px] border border-white/15 bg-[#513FF0] p-7 sm:p-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-8">
              What do you need to know?
            </h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <ul className="space-y-6">
                {NEED_TO_KNOW_LEFT.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-white/90">
                    <PawPrint className="mt-1 h-4 w-4 shrink-0 text-[#FFDC5B] fill-current" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-between gap-8">
                <ul className="space-y-6">
                  {NEED_TO_KNOW_RIGHT.map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-white/90">
                      <PawPrint className="mt-1 h-4 w-4 shrink-0 text-[#FFDC5B] fill-current" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {/* Rotating "Be responsible" Yellow Seal (00:23-00:24) */}
                <div className="flex justify-end pt-2">
                  <RotatingSealBadge
                    text="• BE RESPONSIBLE • BE RESPONSIBLE •"
                    size={132}
                    bgColor="#FFDC5B"
                    textColor="#0F1C3F"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 4. "BRIEFLY ABOUT THE IMPORTANT THINGS:" FRAMED TWO-COLUMN CARD (00:24-00:27) */}
        <section className="mx-auto max-w-[1380px] space-y-6">
          <ScrollReveal className="relative overflow-hidden rounded-[36px] border border-white/15 bg-[#513FF0] p-7 sm:p-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-8">
              Briefly about the important things:
            </h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <ul className="space-y-6">
                {IMPORTANT_THINGS_LEFT.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-white/90">
                    <PawPrint className="mt-1 h-4 w-4 shrink-0 text-[#FFDC5B] fill-current" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-between gap-8">
                <ul className="space-y-6">
                  {IMPORTANT_THINGS_RIGHT.map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-white/90">
                      <PawPrint className="mt-1 h-4 w-4 shrink-0 text-[#FFDC5B] fill-current" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {/* Rotating "Take care of animals — sterilize!" Yellow Seal (00:26) */}
                <div className="flex justify-end pt-2">
                  <RotatingSealBadge
                    text="• TAKE CARE OF ANIMALS • STERILIZE •"
                    size={138}
                    bgColor="#FFDC5B"
                    textColor="#0F1C3F"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Full-width Coral CTA "Return to tail selection" (00:27-00:28) */}
          <Link
            href="/adoption"
            className="block w-full rounded-full bg-[#F46036] py-4 text-center font-display text-base font-bold text-white shadow-xl transition-colors hover:bg-[#FFCEBA] hover:text-[#0F1C3F]"
          >
            Return to tail selection
          </Link>
        </section>

        {/* 5. BOTTOM SOFT-LAVENDER "I WANT TO HELP THE TAILS" SPINNING RING SECTION (00:28-00:29) */}
        <section className="mx-auto max-w-[1380px]">
          <ScrollReveal className="relative overflow-hidden rounded-[44px] bg-[#8A7BFF] p-8 sm:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-3 flex justify-center overflow-hidden opacity-10"
            >
              <span className="font-display text-[110px] sm:text-[170px] font-extrabold tracking-widest leading-none whitespace-nowrap">
                FIND A FRIEND
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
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
                  A couple of clicks and the rescued dogs and cats across Bangladesh will be happy!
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
                    <span>Donate</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Subtle Breadcrumb Bar (00:30) */}
          <nav aria-label="Breadcrumb" className="mt-6 flex items-center gap-2 text-xs font-medium text-white/70">
            <Link href="/" className="hover:text-[#FFDC5B]">
              Home
            </Link>
            <span aria-hidden="true">·</span>
            <span className="text-white">Adoption rules</span>
          </nav>
        </section>
      </main>

      <Footer />
    </div>
  );
}
