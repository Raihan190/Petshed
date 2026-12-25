'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, X } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DonateWidget } from '@/components/DonateWidget';
import { TAIL_PROJECTS } from '@/lib/petshed-seed';
import { formatBdt } from '@/lib/petshed-logic';
import type { TailProject } from '@/lib/petshed-types';

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<TailProject | null>(null);

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold">Tail projects</h1>
          <p className="text-base sm:text-lg text-white/85">
            High-impact infrastructure, sterilization, and emergency rescue campaigns running
            across Dhaka, Chattogram, and Sylhet.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {TAIL_PROJECTS.map((proj) => {
            const pct = Math.min(100, Math.round((proj.raisedBdt / proj.goalBdt) * 100));
            return (
              <article
                key={proj.id}
                className="flex flex-col overflow-hidden rounded-[36px] bg-white text-[#0F1C3F] shadow-xl"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9 space-y-6">
                  <div>
                    <p className="text-xs font-bold text-[#5D4BFF]">
                      {proj.division}, Bangladesh · {proj.beneficiaries}
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-extrabold">{proj.title}</h2>
                    <p className="mt-1 text-sm font-semibold text-[#0F1C3F]/80">{proj.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#0F1C3F]/75">
                      {proj.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-xs font-bold tabular-nums">
                        <span>Raised: {formatBdt(proj.raisedBdt)}</span>
                        <span className="text-[#5D4BFF]">
                          {pct}% · Goal {formatBdt(proj.goalBdt)}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#EAE7FF]">
                        <div
                          className="h-full rounded-full bg-[#F46036]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#5D4BFF] px-6 py-3 text-sm font-bold text-white hover:bg-[#4B3AE6] transition-colors cursor-pointer"
                    >
                      <span>Support this project (৳)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <Footer />

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C3F]/80 p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Support ${selectedProject.title}`}
        >
          <div className="relative w-full max-w-2xl my-8">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project donation modal"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1C3F] text-white hover:bg-[#1D2B58] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <DonateWidget defaultProjectTitle={selectedProject.title} compact />
          </div>
        </div>
      )}
    </div>
  );
}
