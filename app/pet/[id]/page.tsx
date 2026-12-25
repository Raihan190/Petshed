'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
  Stethoscope,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AdoptAuthModal } from '@/components/AdoptAuthModal';
import { usePetshed } from '@/lib/petshed-store';
import { SHELTER_BRANCHES } from '@/lib/petshed-seed';
import { isValidBangladeshPhone } from '@/lib/petshed-logic';

const TIME_SLOTS = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '02:00 PM - 03:00 PM',
  '04:00 PM - 05:00 PM',
];

export default function PetDetailPage() {
  const params = useParams();
  const petId = typeof params?.id === 'string' ? params.id : '';
  const { state, isLoggedIn, activeAdopter, toggleFavorite, submitApplication, bookAppointment } = usePetshed();

  const pet = state.pets.find((p) => p.id === petId);
  const [activeTab, setActiveTab] = useState<'adopt' | 'visit'>('adopt');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Adoption application form state (defaults dynamically to signed-in user after hydration)
  const [adopterNameOverride, setAdopterName] = useState<string | null>(null);
  const [adopterEmailOverride, setAdopterEmail] = useState<string | null>(null);
  const [adopterPhoneOverride, setAdopterPhone] = useState<string | null>(null);
  const [adopterAddressOverride, setAdopterAddress] = useState<string | null>(null);
  const [housingTypeOverride, setHousingType] = useState<string | null>(null);
  const adopterName = adopterNameOverride ?? activeAdopter.fullName;
  const adopterEmail = adopterEmailOverride ?? activeAdopter.email;
  const adopterPhone = adopterPhoneOverride ?? activeAdopter.phone;
  const adopterAddress = adopterAddressOverride ?? activeAdopter.address;
  const housingType = housingTypeOverride ?? (activeAdopter.housingType || 'Apartment (Pet-Friendly)');
  const [experience, setExperience] = useState('');
  const [reason, setReason] = useState('');
  const [adoptError, setAdoptError] = useState<string | null>(null);
  const [adoptSuccessId, setAdoptSuccessId] = useState<string | null>(null);

  // Visit appointment form state
  const [visitDate, setVisitDate] = useState('2026-12-29');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [branch, setBranch] = useState<string>(SHELTER_BRANCHES[0]);
  const [visitNotes, setVisitNotes] = useState('');
  const [visitError, setVisitError] = useState<string | null>(null);
  const [visitSuccessId, setVisitSuccessId] = useState<string | null>(null);

  if (!pet) {
    return (
      <div className="min-h-screen bg-[#5D4BFF] text-white">
        <Navbar />
        <main className="mx-auto max-w-3xl px-5 py-24 text-center space-y-5">
          <h1 className="font-display text-4xl font-extrabold">Pet profile not found</h1>
          <p className="text-white/80">
            This companion may have already been archived or the link is outdated.
          </p>
          <Link
            href="/adoption"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-7 py-3.5 text-sm font-bold text-[#0F1C3F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all shelter pets</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isFav = state.favorites.includes(pet.id);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    setAdoptError(null);
    if (adopterName.trim().length < 2) {
      setAdoptError('Please enter your full name.');
      return;
    }
    if (!isValidBangladeshPhone(adopterPhone)) {
      setAdoptError('Please enter a valid Bangladesh mobile number (+880 1XXX-XXXXXX).');
      return;
    }
    if (adopterAddress.trim().length < 5) {
      setAdoptError('Please provide your Bangladesh residential address.');
      return;
    }
    if (reason.trim().length < 10) {
      setAdoptError('Please share a short note about why you would like to adopt this pet.');
      return;
    }
    const created = submitApplication({
      petId: pet.id,
      petName: pet.name,
      petSpecies: pet.species,
      adopterName: adopterName.trim(),
      adopterEmail: adopterEmail.trim(),
      adopterPhone: adopterPhone.trim(),
      adopterAddress: adopterAddress.trim(),
      housingType,
      experience: experience.trim() || 'First-time adopter ready to learn',
      reason: reason.trim(),
    });
    setAdoptSuccessId(created.id);
    setReason('');
    setExperience('');
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitError(null);
    if (!visitDate) {
      setVisitError('Please select a visit date.');
      return;
    }
    if (!isValidBangladeshPhone(adopterPhone)) {
      setVisitError('Please provide a valid Bangladesh mobile number for appointment confirmation.');
      return;
    }
    const created = bookAppointment({
      petId: pet.id,
      petName: pet.name,
      adopterName: adopterName.trim() || activeAdopter.fullName,
      adopterPhone: adopterPhone.trim(),
      branch,
      date: visitDate,
      timeSlot,
      purpose: 'Meet & Greet',
      notes: visitNotes.trim() || undefined,
    });
    setVisitSuccessId(created.id);
    setVisitNotes('');
  };

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-10 lg:px-8 lg:py-14 space-y-10">
        <Link
          href="/adoption"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFDC5B] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all tails</span>
        </Link>

        {/* Pet Hero Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Photo + Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[36px] bg-[#131F44]">
              <Image
                src={pet.image}
                alt={`${pet.name}, ${pet.breed}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="rounded-[32px] bg-[#131F44] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#FFDC5B]">
                    {pet.code} · {pet.status}
                  </p>
                  <h1 className="font-display text-4xl sm:text-5xl font-extrabold mt-1">
                    {pet.name}
                  </h1>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-white/80">
                    <span>{pet.breed}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {pet.gender}, {pet.ageLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pet.size}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavorite(pet.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                    isFav
                      ? 'bg-[#FFDC5B] text-[#0F1C3F]'
                      : 'bg-white/12 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                  <span>{isFav ? 'Saved' : 'Save pet'}</span>
                </button>
              </div>

              <p className="flex items-center gap-2 text-sm text-white/85">
                <MapPin className="h-4 w-4 text-[#FFDC5B] shrink-0" />
                <span>
                  {pet.location} ({pet.division} Division, Bangladesh)
                </span>
              </p>

              <p className="text-base leading-relaxed text-white/90">{pet.description}</p>

              <div className="border-t border-white/12 pt-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#FFDC5B]">
                  <Stethoscope className="h-4 w-4" />
                  <span>Veterinary & Readiness Summary</span>
                </div>
                <p className="text-sm text-white/80">{pet.medicalNotes}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-white/90 pt-1">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#FFDC5B]" />
                    Vaccinated: {pet.vaccinated ? 'Yes' : 'Scheduled'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#FFDC5B]" />
                    Sterilized: {pet.sterilized ? 'Yes' : 'Voucher Included'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#FFDC5B]" />
                    Traits: {pet.traits.join(' · ')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Action Panel: Adopt Application / Book Shelter Visit */}
          <div className="lg:col-span-6 rounded-[36px] bg-white p-6 sm:p-10 text-[#0F1C3F] shadow-2xl">
            <div role="tablist" className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F2F0FF] p-1.5 mb-7">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'adopt'}
                onClick={() => setActiveTab('adopt')}
                className={`rounded-xl py-3 text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === 'adopt'
                    ? 'bg-[#5D4BFF] text-white'
                    : 'text-[#0F1C3F]/75 hover:text-[#0F1C3F]'
                }`}
              >
                Apply to Adopt {pet.name}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'visit'}
                onClick={() => setActiveTab('visit')}
                className={`rounded-xl py-3 text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === 'visit'
                    ? 'bg-[#5D4BFF] text-white'
                    : 'text-[#0F1C3F]/75 hover:text-[#0F1C3F]'
                }`}
              >
                Book Shelter Visit
              </button>
            </div>

            {activeTab === 'adopt' ? (
              !isLoggedIn ? (
                <div className="py-6 space-y-6">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                      Ready to adopt {pet.name}?
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F1C3F]/75">
                      {pet.name} is looking for a forever home in Bangladesh. Adoptions are free of
                      commercial charge—we only verify a safe, loving home.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      disabled={pet.status === 'Adopted'}
                      onClick={() => setAuthModalOpen(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F1C3F] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1c2f63] disabled:opacity-50 cursor-pointer"
                    >
                      <Star className="h-4 w-4" />
                      <span>
                        {pet.status === 'Adopted'
                          ? `${pet.name} has already been adopted`
                          : 'Apply to adopt'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(pet.id)}
                      className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                        isFav
                          ? 'border-[#5D4BFF] bg-[#F2F0FF] text-[#5D4BFF]'
                          : 'border-[#0F1C3F]/25 bg-white text-[#0F1C3F] hover:bg-[#F5F4FF]'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                      <span>{isFav ? 'Saved to favourites' : 'Add to favourites'}</span>
                    </button>
                  </div>

                  <div className="rounded-2xl bg-[#F6F5FF] p-5 space-y-2 text-xs text-[#0F1C3F]/75">
                    <p className="font-bold text-[#0F1C3F]">How adoption works at Petshed Bangladesh</p>
                    <p>1. Register or sign in to submit your adoption interest for {pet.name}.</p>
                    <p>2. Meet {pet.name} at our Dhaka or regional shelter lounge.</p>
                    <p>3. Complete handover with printed vaccination booklet &amp; 30-day vet support.</p>
                  </div>
                </div>
              ) : adoptSuccessId ? (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="font-display text-3xl font-extrabold">Application submitted!</h2>
                  <p className="text-sm text-[#0F1C3F]/75 max-w-md mx-auto">
                    Your adoption application for <strong>{pet.name}</strong> has been logged (Ref:{' '}
                    <span className="font-mono">{adoptSuccessId}</span>). Track approval status
                    live in the Adopter Portal or review it inside the Staff Portal.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Link
                      href="/dashboard/adopter"
                      className="rounded-full bg-[#5D4BFF] px-6 py-3 text-sm font-bold text-white hover:bg-[#4B3AE6]"
                    >
                      View in Adopter Portal
                    </Link>
                    <button
                      type="button"
                      onClick={() => setAdoptSuccessId(null)}
                      className="rounded-full border border-[#0F1C3F]/20 px-5 py-3 text-sm font-semibold hover:bg-[#F7F6FF] cursor-pointer"
                    >
                      Submit another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold">
                      Adoption Application
                    </h2>
                    <p className="text-xs text-[#0F1C3F]/65 mt-1">
                      Adoptions across Bangladesh are free of commercial charge—we only verify a
                      safe, loving home.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold">Full name *</span>
                      <input
                        type="text"
                        required
                        value={adopterName}
                        onChange={(e) => setAdopterName(e.target.value)}
                        className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold">Bangladesh Phone (+880) *</span>
                      <input
                        type="tel"
                        required
                        value={adopterPhone}
                        onChange={(e) => setAdopterPhone(e.target.value)}
                        placeholder="+880 1711-000000"
                        className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm font-mono focus:border-[#5D4BFF] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold">Email address *</span>
                      <input
                        type="email"
                        required
                        value={adopterEmail}
                        onChange={(e) => setAdopterEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold">Housing setup</span>
                      <select
                        value={housingType}
                        onChange={(e) => setHousingType(e.target.value)}
                        className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                      >
                        <option>Apartment (Pet-Friendly)</option>
                        <option>Apartment with netted balcony</option>
                        <option>Independent House with Yard</option>
                        <option>Shared Family Residence</option>
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Bangladesh Address *</span>
                    <input
                      type="text"
                      required
                      value={adopterAddress}
                      onChange={(e) => setAdopterAddress(e.target.value)}
                      placeholder="House, Road, Area, City (e.g. Banani, Dhaka)"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Previous pet experience</span>
                    <input
                      type="text"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="e.g. Grew up with Desi dogs / First-time cat parent"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">
                      Why do you want to adopt {pet.name}? *
                    </span>
                    <textarea
                      rows={3}
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Tell our Dhaka adoption team about your home routine..."
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>

                  {adoptError && (
                    <p role="alert" className="text-sm font-semibold text-[#DC2626]">
                      {adoptError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={pet.status === 'Adopted'}
                    className="w-full rounded-full bg-[#F46036] py-3.5 text-base font-bold text-white transition-colors hover:bg-[#e14f26] disabled:opacity-50 cursor-pointer"
                  >
                    {pet.status === 'Adopted'
                      ? `${pet.name} has already been adopted`
                      : `Submit Adoption Application for ${pet.name}`}
                  </button>
                </form>
              )
            ) : visitSuccessId ? (
              <div className="py-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F]">
                  <Calendar className="h-7 w-7" />
                </div>
                <h2 className="font-display text-3xl font-extrabold">Visit scheduled!</h2>
                <p className="text-sm text-[#0F1C3F]/75 max-w-md mx-auto">
                  Your meet-and-greet appointment for <strong>{pet.name}</strong> on{' '}
                  <strong className="font-mono">{visitDate}</strong> ({timeSlot}) is saved (Ref:{' '}
                  <span className="font-mono">{visitSuccessId}</span>).
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Link
                    href="/dashboard/adopter"
                    className="rounded-full bg-[#5D4BFF] px-6 py-3 text-sm font-bold text-white hover:bg-[#4B3AE6]"
                  >
                    Manage Appointments
                  </Link>
                  <button
                    type="button"
                    onClick={() => setVisitSuccessId(null)}
                    className="rounded-full border border-[#0F1C3F]/20 px-5 py-3 text-sm font-semibold hover:bg-[#F7F6FF] cursor-pointer"
                  >
                    Book another slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleVisitSubmit} className="space-y-4">
                <div>
                  <h2 className="font-display text-2xl font-extrabold">
                    Schedule a Meet & Greet
                  </h2>
                  <p className="text-xs text-[#0F1C3F]/65 mt-1">
                    Visit {pet.name} in person at our Bangladesh shelter lounge.
                  </p>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Shelter Branch</span>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                  >
                    {SHELTER_BRANCHES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Preferred Date *</span>
                    <input
                      type="date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm font-mono focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Time Slot (BST)</span>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Visitor Phone (+880) *</span>
                  <input
                    type="tel"
                    required
                    value={adopterPhone}
                    onChange={(e) => setAdopterPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm font-mono focus:border-[#5D4BFF] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Notes (optional)</span>
                  <textarea
                    rows={3}
                    value={visitNotes}
                    onChange={(e) => setVisitNotes(e.target.value)}
                    placeholder="Bringing family members, questions for the vet..."
                    className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                  />
                </label>

                {visitError && (
                  <p role="alert" className="text-sm font-semibold text-[#DC2626]">
                    {visitError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#5D4BFF] py-3.5 text-base font-bold text-white transition-colors hover:bg-[#4B3AE6] cursor-pointer"
                >
                  Confirm Meet & Greet Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />

      <AdoptAuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        petName={pet.name}
        redirectPath={`/pet/${pet.id}`}
      />
    </div>
  );
}
