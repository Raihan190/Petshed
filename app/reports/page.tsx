'use client';

import React from 'react';
import { Download, FileSpreadsheet } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { usePetshed } from '@/lib/petshed-store';
import { formatBdt, formatReportsToCsv } from '@/lib/petshed-logic';

export default function ReportsPage() {
  const { state } = usePetshed();

  const totalDonations = state.reports.reduce((s, r) => s + r.donationsBdt, 0);
  const totalAdopted = state.reports.reduce((s, r) => s + r.animalsAdopted, 0);
  const totalArrived = state.reports.reduce((s, r) => s + r.animalsArrived, 0);

  const handleExportCsv = () => {
    const csv = formatReportsToCsv(state.reports);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'petshed-bangladesh-financial-reports.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold">
              Financial & Intake Reports
            </h1>
            <p className="text-base sm:text-lg text-white/85">
              Complete monthly transparency for Petshed Bangladesh. Every taka donated and every
              rescued animal arriving or adopted is audited and published openly.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-6 py-3.5 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] whitespace-nowrap cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export Reports CSV</span>
          </button>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="rounded-[28px] bg-[#131F44] p-6">
            <p className="text-xs text-white/65">Audited Donations (Published Months)</p>
            <p className="mt-2 font-mono text-3xl font-extrabold text-[#FFDC5B] tabular-nums">
              {formatBdt(totalDonations)}
            </p>
          </div>
          <div className="rounded-[28px] bg-[#131F44] p-6">
            <p className="text-xs text-white/65">Animals Rehomed (Published Months)</p>
            <p className="mt-2 font-mono text-3xl font-extrabold text-white tabular-nums">
              {totalAdopted}
            </p>
          </div>
          <div className="rounded-[28px] bg-[#131F44] p-6">
            <p className="text-xs text-white/65">Rescued Arrivals (Published Months)</p>
            <p className="mt-2 font-mono text-3xl font-extrabold text-white tabular-nums">
              {totalArrived}
            </p>
          </div>
        </div>

        {/* Monthly Cards */}
        <div className="space-y-5">
          {state.reports.map((rep) => {
            const totalExpense = rep.foodMedicineBdt + rep.shelterOpsBdt + rep.sterilizationBdt;
            return (
              <article
                key={rep.id}
                className="rounded-[32px] bg-white p-6 sm:p-8 text-[#0F1C3F] shadow-xl"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#0F1C3F]/10">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-bold text-[#5D4BFF]">
                      <FileSpreadsheet className="h-4 w-4" />
                      <span>Published {rep.publishedAt} · BDT Audited Statement</span>
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-extrabold">
                      {rep.month} {rep.year}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#0F1C3F]/75 max-w-2xl">{rep.summary}</p>
                  </div>

                  <div className="flex items-center gap-6 shrink-0 font-mono tabular-nums">
                    <div>
                      <p className="text-xs text-[#0F1C3F]/60 font-sans">Donations Raised</p>
                      <p className="text-2xl font-extrabold text-[#5D4BFF]">
                        {formatBdt(rep.donationsBdt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#0F1C3F]/60 font-sans">Total Spent</p>
                      <p className="text-2xl font-extrabold text-[#0F1C3F]">
                        {formatBdt(totalExpense)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 font-mono tabular-nums text-sm">
                  <div className="rounded-2xl bg-[#F7F6FF] p-3.5">
                    <p className="text-[11px] font-sans text-[#0F1C3F]/60">Food & Medicine</p>
                    <p className="mt-1 font-bold">{formatBdt(rep.foodMedicineBdt)}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F7F6FF] p-3.5">
                    <p className="text-[11px] font-sans text-[#0F1C3F]/60">Shelter Ops</p>
                    <p className="mt-1 font-bold">{formatBdt(rep.shelterOpsBdt)}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F7F6FF] p-3.5">
                    <p className="text-[11px] font-sans text-[#0F1C3F]/60">Sterilization</p>
                    <p className="mt-1 font-bold">{formatBdt(rep.sterilizationBdt)}</p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8DB] p-3.5">
                    <p className="text-[11px] font-sans text-[#0F1C3F]/65">Adopted</p>
                    <p className="mt-1 font-bold text-[#0F1C3F]">{rep.animalsAdopted}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F7F6FF] p-3.5">
                    <p className="text-[11px] font-sans text-[#0F1C3F]/60">Arrived</p>
                    <p className="mt-1 font-bold">{rep.animalsArrived}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F7F6FF] p-3.5">
                    <p className="text-[11px] font-sans text-[#0F1C3F]/60">Under Care</p>
                    <p className="mt-1 font-bold">{rep.animalsUnderCare}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
