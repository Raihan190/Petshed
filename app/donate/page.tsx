'use client';

import React from 'react';
import { Building2, HeartHandshake } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DonateWidget } from '@/components/DonateWidget';
import { usePetshed } from '@/lib/petshed-store';
import { formatBdt } from '@/lib/petshed-logic';

export default function DonatePage() {
  const { state } = usePetshed();

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-balance">
            Support rescued tails in Bangladesh
          </h1>
          <p className="text-base sm:text-lg text-white/85">
            ৳500 feeds a shelter dog for a week. ৳2,500 covers complete vaccination and humane
            sterilization in Dhaka.
          </p>
        </div>

        <DonateWidget />

        {/* Direct Bangladesh Transfer & Recent Patrons */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-[32px] bg-[#131F44] p-7 sm:p-9 space-y-5">
            <div className="flex items-center gap-2.5 text-[#FFDC5B]">
              <Building2 className="h-6 w-6" />
              <h2 className="font-display text-2xl font-bold text-white">
                Payment availability
              </h2>
            </div>
            <p className="text-sm text-white/75">
              This demo records sample donations in your browser. Live payments are unavailable.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-[32px] bg-[#131F44] p-7 sm:p-9 space-y-5">
            <div className="flex items-center gap-2.5 text-[#FFDC5B]">
              <HeartHandshake className="h-6 w-6" />
              <h2 className="font-display text-2xl font-bold text-white">
                Sample Contributions
              </h2>
            </div>
            <div className="divide-y divide-white/10">
              {state.donations.slice(0, 6).map((d) => (
                <div key={d.id} className="flex items-center justify-between py-3.5 text-sm">
                  <div>
                    <p className="font-semibold text-white">{d.donorName}</p>
                    <p className="text-xs text-white/65">
                      {d.method} · {d.type === 'monthly' ? 'Monthly patron' : 'One-time'}
                      {d.projectTitle ? ` · ${d.projectTitle}` : ''}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-[#FFDC5B] tabular-nums">
                    {formatBdt(d.amountBdt)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
