'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, Heart, HeartHandshake, PawPrint } from 'lucide-react';
import { usePetshed } from '@/lib/petshed-store';
import { formatBdt, isValidBangladeshPhone } from '@/lib/petshed-logic';
import type { DonationRecord } from '@/lib/petshed-types';

const PRESET_AMOUNTS = [200, 500, 1000, 2500, 5000];
const PAYMENT_METHODS: DonationRecord['method'][] = [
  'bKash',
  'Nagad',
  'Rocket',
  'Card / SSLCommerz',
  'Bank Transfer',
];

export function DonateWidget({
  defaultProjectTitle,
  compact = false,
}: {
  defaultProjectTitle?: string;
  compact?: boolean;
}) {
  const { submitDonation } = usePetshed();
  const [mode, setMode] = useState<'one-time' | 'monthly'>('one-time');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [method, setMethod] = useState<DonationRecord['method']>('bKash');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRecord, setLastRecord] = useState<DonationRecord | null>(null);

  const effectiveAmount = customAmount.trim() ? Number(customAmount) : selectedAmount;

  const handleContinue = () => {
    setError(null);
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 50) {
      setError('Minimum contribution is ৳50 BDT.');
      return;
    }
    setStep(2);
  };

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!agreed) {
      setError('Please confirm that this is a sample donation.');
      return;
    }
    if (donorPhone.trim() && !isValidBangladeshPhone(donorPhone)) {
      setError('Enter a valid Bangladesh phone number (e.g. +880 1711-000000) or leave blank.');
      return;
    }
    const rec = submitDonation({
      type: mode,
      amountBdt: Math.round(effectiveAmount),
      method,
      donorName: donorName.trim() || 'Kind Patron',
      donorEmail: donorEmail.trim() || 'patron@example.com',
      donorPhone: donorPhone.trim(),
      projectTitle: defaultProjectTitle,
    });
    setLastRecord(rec);
    setStep(3);
  };

  const resetForm = () => {
    setStep(1);
    setError(null);
    setLastRecord(null);
  };

  return (
    <div
      className={`relative overflow-hidden ${
        compact ? '' : 'rounded-[44px] bg-[#FFDC5B] px-5 py-16 sm:px-10 lg:px-16 lg:py-24'
      }`}
    >
      {/* Signature Coral-Orange Sun Halo behind the tilted card (matching 00:25-00:30 in reference video) */}
      {!compact && (
        <>
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F46036]"
          />
          {/* Floating playful violet paw/heart emblems around the sun rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:flex animate-float-gentle absolute left-10 top-1/2 -translate-y-1/2 h-20 w-20 items-center justify-center rounded-full bg-[#5D4BFF] text-[#FFDC5B] shadow-xl border-4 border-[#0F1C3F]"
          >
            <PawPrint className="h-9 w-9 fill-current" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:flex animate-float-gentle absolute right-10 top-1/2 -translate-y-1/2 h-20 w-20 items-center justify-center rounded-full bg-[#5D4BFF] text-[#FFDC5B] shadow-xl border-4 border-[#0F1C3F]"
            style={{ animationDelay: '1.2s' }}
          >
            <Heart className="h-9 w-9 fill-current" />
          </div>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Tabs matching dogcat.com.ua/en */}
        <motion.div
          animate={{ rotate: compact ? 0 : mode === 'one-time' ? -1.4 : 1.1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="mx-auto max-w-2xl will-change-transform"
        >
          <div role="tablist" aria-label="Donation frequency" className="grid grid-cols-2">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'one-time'}
              onClick={() => {
                setMode('one-time');
                if (step === 3) resetForm();
              }}
              className={`rounded-t-[24px] px-4 py-4 text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                mode === 'one-time'
                  ? 'bg-[#5D4BFF] text-[#FFDC5B] border-b-2 border-[#FFDC5B]'
                  : 'bg-[#7C6CFF] text-white/90 hover:bg-[#6E5DFF]'
              }`}
            >
              One-time assistance
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'monthly'}
              onClick={() => {
                setMode('monthly');
                if (step === 3) resetForm();
              }}
              className={`rounded-t-[24px] px-4 py-4 text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                mode === 'monthly'
                  ? 'bg-[#5D4BFF] text-[#FFDC5B] border-b-2 border-[#FFDC5B]'
                  : 'bg-[#7C6CFF] text-white/90 hover:bg-[#6E5DFF]'
              }`}
            >
              Monthly allowance
            </button>
          </div>

          <div className="rounded-b-[32px] bg-[#5D4BFF] p-6 sm:p-10 text-white shadow-2xl shadow-[#0F1C3F]/25">
            <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key={`step-1-${mode}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="space-y-6 text-center"
              >
                <div>
                  {defaultProjectTitle && (
                    <p className="text-xs font-semibold text-[#FFDC5B] mb-2">
                      Supporting: {defaultProjectTitle}
                    </p>
                  )}
                  <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-balance">
                    {mode === 'one-time'
                      ? 'Choose the amount of one-time contribution'
                      : 'Choose the amount of monthly contribution'}
                  </h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PRESET_AMOUNTS.map((amt) => {
                    const active = !customAmount.trim() && selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount('');
                          setError(null);
                        }}
                        className={`rounded-full border px-4 py-3 text-sm sm:text-base font-bold font-mono tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-[#FFDC5B] bg-[#FFDC5B] text-[#0F1C3F]'
                            : 'border-white/45 bg-transparent text-white hover:border-[#FFDC5B]'
                        }`}
                      >
                        {formatBdt(amt)}
                      </button>
                    );
                  })}

                  <label className="relative block">
                    <span className="sr-only">Another amount in BDT</span>
                    <input
                      type="number"
                      min={50}
                      placeholder="Another ৳"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setError(null);
                      }}
                      className="w-full rounded-full border border-white/45 bg-white/10 px-4 py-3 text-center text-sm sm:text-base font-mono font-semibold text-white placeholder:text-white/70 focus:border-[#FFDC5B] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="text-left">
                  <p className="text-xs font-medium text-white/80 mb-2">
                    Bangladesh Payment Method
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PAYMENT_METHODS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMethod(m)}
                        className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          method === m
                            ? 'bg-white text-[#0F1C3F]'
                            : 'bg-white/12 text-white hover:bg-white/20'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#FFDC5B]">
                    {error}
                  </p>
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleContinue}
                  className="w-full rounded-full bg-[#F46036] py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#0F1C3F] cursor-pointer shadow-lg shadow-[#0F1C3F]/20"
                >
                  Continue · {formatBdt(Number.isFinite(effectiveAmount) ? effectiveAmount : 0)}
                </motion.button>

                <p className="text-xs text-white/75">
                  A couple of clicks and the rescued tails in Bangladesh will be happy
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.form
                key="step-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
                onSubmit={handleComplete}
                className="space-y-5"
              >
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFDC5B] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to amount ({formatBdt(effectiveAmount)} via {method})</span>
                </button>

                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Enter your data <span className="text-white/65 font-normal">(optional)</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-white/85">Your name</span>
                    <input
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Demo Donor"
                      className="w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/55 focus:border-[#FFDC5B] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-white/85">Your email</span>
                    <input
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="you@example.com.bd"
                      className="w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/55 focus:border-[#FFDC5B] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-white/85">
                    Bangladesh Phone Number (+880)
                  </span>
                  <input
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+880 1711-000000"
                    className="w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-mono text-white placeholder:text-white/55 focus:border-[#FFDC5B] focus:outline-none"
                  />
                </label>

                <label className="flex items-start gap-3 text-xs text-white/85 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded accent-[#FFDC5B]"
                  />
                  <span>
                    I understand that this is a sample donation and no payment will be processed.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#FFDC5B]">
                    {error}
                  </p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-full bg-[#F46036] py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#0F1C3F] cursor-pointer shadow-lg shadow-[#0F1C3F]/20"
                >
                  Record sample {formatBdt(effectiveAmount)} donation
                </motion.button>
              </motion.form>
            )}

            {step === 3 && lastRecord && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5 py-4 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="font-display text-3xl font-extrabold">
                  Sample donation recorded
                </h3>
                <p className="text-sm text-white/85 max-w-md mx-auto">
                  Thank you, <strong className="text-[#FFDC5B]">{lastRecord.donorName}</strong>! Your{' '}
                  {lastRecord.type} contribution of{' '}
                  <strong className="font-mono text-[#FFDC5B]">
                    {formatBdt(lastRecord.amountBdt)}
                  </strong>{' '}
                  via {lastRecord.method} has been saved in this browser.
                </p>
                <div className="mx-auto max-w-sm rounded-2xl bg-white/10 p-4 text-xs text-white/80 font-mono">
                  Demo reference {lastRecord.id.toUpperCase()}
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-7 py-3.5 text-sm font-bold text-[#0F1C3F] hover:bg-white transition-colors cursor-pointer"
                >
                  <HeartHandshake className="h-4 w-4" />
                  <span>Help the tails again</span>
                </button>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
