'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Gift,
  HeartHandshake,
  Home,
  Package,
  Users,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { usePetshed } from '@/lib/petshed-store';
import { isValidBangladeshPhone } from '@/lib/petshed-logic';

const WAYS = [
  {
    id: 'financial',
    icon: Gift,
    title: '01. Support financially',
    desc: 'One-time or monthly BDT contributions via bKash, Nagad, Rocket, or bank transfer keep food bowls full and our Dhaka clinic stocked.',
    cta: { label: 'Donate now (৳)', href: '/donate' },
  },
  {
    id: 'home',
    icon: Home,
    title: '02. Give a permanent home',
    desc: 'Adopt a vaccinated, sterilized dog or cat from our Purbachal, Gulshan-2, Chattogram, or Sylhet wings.',
    cta: { label: 'Browse adoptable pets', href: '/adoption' },
  },
  {
    id: 'goods',
    icon: Package,
    title: '03. Help with shelter goods',
    desc: 'Drop off dry kibble, rice, chicken, cat litter, cotton blankets, leashes, or vet gauze at Road 71, Gulshan-2, Dhaka (10 AM – 6 PM).',
    cta: { label: 'See drop-off locations', href: '/contact' },
  },
  {
    id: 'volunteer',
    icon: Users,
    title: '04. Weekend volunteering',
    desc: 'Walk dogs in Purbachal, socialize shy kittens, photograph adoptable pets, or assist during Dhaka AdoptMe Days.',
    cta: { label: 'Sign up below', href: '#volunteer-form' },
  },
  {
    id: 'care',
    icon: HeartHandshake,
    title: '05. Virtual Care Program',
    desc: 'Cannot adopt right now? Sponsor a specific senior dog or cat for ৳1,500/month and receive monthly photo updates from our caretakers.',
    cta: { label: 'Start monthly care', href: '/donate' },
  },
  {
    id: 'events',
    icon: Calendar,
    title: '06. Community adoption events',
    desc: 'Host a Petshed stall at your university (NSU, BRACU, DU, BUET) or corporate campus in Dhaka to help 15+ tails get adopted in a day.',
    cta: { label: 'Upcoming events', href: '/news' },
  },
];

export default function HowToHelpPage() {
  const { submitContactInquiry } = usePetshed();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [availability, setAvailability] = useState('Weekends (Fri-Sat) in Purbachal, Dhaka');
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidBangladeshPhone(phone)) {
      setError('Please enter a valid Bangladesh mobile number (+880 1XXX-XXXXXX).');
      return;
    }
    submitContactInquiry({
      name: name.trim(),
      email: email.trim() || 'volunteer@example.com',
      phone: phone.trim(),
      topic: 'Volunteering & Fostering',
      message: `Volunteer signup — Availability: ${availability}`,
    });
    setJoined(true);
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-14">
        <div className="max-w-2xl space-y-3">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold">How to help?</h1>
          <p className="text-base sm:text-lg text-white/85">
            Every kind gesture changes a life. Pick the way that fits your schedule and budget in
            Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WAYS.map((w) => {
            const Icon = w.icon;
            return (
              <div
                key={w.id}
                id={w.id}
                className="flex flex-col justify-between rounded-[32px] bg-[#131F44] p-7 border border-white/10 space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFDC5B] text-[#0F1C3F]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">{w.title}</h2>
                  <p className="text-sm leading-relaxed text-white/80">{w.desc}</p>
                </div>
                <Link
                  href={w.cta.href}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#FFDC5B] hover:underline"
                >
                  <span>{w.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Volunteer Signup Card */}
        <section
          id="volunteer-form"
          className="rounded-[40px] bg-[#FFDC5B] p-8 sm:p-12 text-[#0F1C3F] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#5D4BFF]">
              Petshed Volunteer Corps · Bangladesh
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-tight">
              Join our weekend sanctuary team
            </h2>
            <p className="text-sm leading-relaxed text-[#0F1C3F]/80">
              No prior experience needed—our Dhaka veterinarians provide a 30-minute orientation
              every Friday morning at Purbachal Sanctuary.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-[28px] bg-white p-6 sm:p-8 shadow-xl">
            {joined ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#5D4BFF]" />
                <h3 className="font-display text-2xl font-extrabold">
                  Sample volunteer signup saved
                </h3>
                <p className="text-sm text-[#0F1C3F]/75">
                  The demo saved this signup in your browser.
                </p>
                <button
                  type="button"
                  onClick={() => setJoined(false)}
                  className="rounded-full bg-[#5D4BFF] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
                >
                  Register another volunteer
                </button>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Full name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Bangladesh Phone (+880) *</span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1711-000000"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm font-mono focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com.bd"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Preferred Shift</span>
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    >
                      <option>Weekends (Fri-Sat) in Purbachal, Dhaka</option>
                      <option>Weekdays at Gulshan-2 Adoption Lounge</option>
                      <option>Chattogram Rescue Wing</option>
                      <option>Sylhet Foster Hub</option>
                    </select>
                  </label>
                </div>

                {error && (
                  <p role="alert" className="text-sm font-semibold text-[#DC2626]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F46036] py-3.5 text-sm font-bold text-white hover:bg-[#e14f26] cursor-pointer"
                >
                  Join Petshed Volunteers
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
