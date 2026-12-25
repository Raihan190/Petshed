'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, HeartHandshake, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const MILESTONES = [
  {
    year: '2018',
    title: 'First 18 Rescued Puppies in Uttara',
    text: 'Founded by a group of Dhaka veterinarians and students responding to monsoon street rescues.',
  },
  {
    year: '2021',
    title: 'Purbachal 3-Acre Sanctuary Opens',
    text: 'Built flood-safe raised kennels, a dedicated feline isolation ward, and an in-house surgery room.',
  },
  {
    year: '2024',
    title: 'Expansion to Chattogram & Sylhet',
    text: 'Launched regional foster hubs and mobile CNVR sterilization drives across 8 Bangladesh divisions.',
  },
  {
    year: '2026',
    title: '10,400+ Tails Rehomed Nationwide',
    text: 'Digital adoption portal, verified appointment scheduling, and transparent monthly BDT audits.',
  },
];

const ADOPTION_STEPS = [
  {
    step: '01',
    title: 'Choose your companion',
    desc: 'Browse vaccinated dogs and cats by division, size, and temperament.',
  },
  {
    step: '02',
    title: 'Submit adoption form',
    desc: 'Share your home environment—our counselors help match first-time and experienced adopters.',
  },
  {
    step: '03',
    title: 'Meet & Greet visit',
    desc: 'Spend time with your chosen pet at our Gulshan-2 Lounge or Purbachal Sanctuary.',
  },
  {
    step: '04',
    title: 'Forever home & follow-up',
    desc: 'Receive your adoption certificate, vaccination booklet, and 30-day vet guidance.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-14">
        {/* Hero */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-bold text-[#FFDC5B]">About Petshed Bangladesh</p>
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold leading-[1.02] text-balance">
              Building a kinder Bangladesh for every stray tail
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-white/85">
              Petshed is Bangladesh&apos;s largest non-profit animal rescue and adoption network.
              We rescue injured street dogs and abandoned cats, provide full veterinary recovery,
              and connect them with verified families nationwide.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/adoption"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-7 py-3.5 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478]"
              >
                <span>Meet our pets</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reports"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <span>See BDT Financial Reports</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[36px] bg-[#131F44]">
              <Image
                src="/images/shelter-dhaka.jpg"
                alt="Petshed shelter caretakers in Dhaka, Bangladesh"
                fill
                priority
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[32px] bg-[#131F44] p-7 space-y-3">
            <Stethoscope className="h-7 w-7 text-[#FFDC5B]" />
            <h2 className="font-display text-2xl font-bold">In-House Vet Clinic</h2>
            <p className="text-sm leading-relaxed text-white/80">
              Every arrival receives immediate anti-rabies, DHPPiL/FVRCP vaccines, parasite care,
              and humane sterilization before adoption.
            </p>
          </div>
          <div className="rounded-[32px] bg-[#131F44] p-7 space-y-3">
            <ShieldCheck className="h-7 w-7 text-[#F46036]" />
            <h2 className="font-display text-2xl font-bold">100% Public BDT Audits</h2>
            <p className="text-sm leading-relaxed text-white/80">
              Every taka donated via bKash, Nagad, or bank transfer is published monthly with food,
              medical, and shelter operation breakdowns.
            </p>
          </div>
          <div className="rounded-[32px] bg-[#131F44] p-7 space-y-3">
            <HeartHandshake className="h-7 w-7 text-[#8A7BFF]" />
            <h2 className="font-display text-2xl font-bold">Zero Adoption Fees</h2>
            <p className="text-sm leading-relaxed text-white/80">
              We never sell animals. Adoption is completely free for screened Bangladeshi families
              who commit to lifelong humane care.
            </p>
          </div>
        </section>

        {/* History Timeline */}
        <section className="rounded-[40px] bg-[#F7F6FF] p-8 sm:p-12 text-[#0F1C3F]">
          <h2 className="font-display text-4xl font-extrabold mb-8">Our journey in Bangladesh</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <div key={m.year} className="rounded-[24px] bg-white p-6 border border-[#0F1C3F]/10 space-y-2">
                <p className="font-mono text-2xl font-extrabold text-[#5D4BFF] tabular-nums">
                  {m.year}
                </p>
                <h3 className="font-display text-xl font-bold">{m.title}</h3>
                <p className="text-sm leading-relaxed text-[#0F1C3F]/75">{m.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Adoption Process */}
        <section className="rounded-[40px] bg-[#131F44] p-8 sm:p-12">
          <h2 className="font-display text-4xl font-extrabold mb-8">How adoption works</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADOPTION_STEPS.map((s) => (
              <div key={s.step} className="rounded-[24px] border border-white/12 bg-white/6 p-6 space-y-3">
                <span className="font-mono text-sm font-bold text-[#FFDC5B]">{s.step}.</span>
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-white/75">
            <MapPin className="h-4 w-4 text-[#FFDC5B]" />
            <span>
              Main Sanctuary: Sector 14, Purbachal, Dhaka · Adoption Lounge: Road 71, Gulshan-2,
              Dhaka
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
