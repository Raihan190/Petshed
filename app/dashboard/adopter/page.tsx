'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, CheckCircle2, Heart, MapPin, Plus, Search, X } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { usePetshed } from '@/lib/petshed-store';
import { BANGLADESH_DIVISIONS, SHELTER_BRANCHES } from '@/lib/petshed-seed';
import { filterPets, isValidBangladeshPhone } from '@/lib/petshed-logic';
import type { BangladeshDivision } from '@/lib/petshed-types';

export default function AdopterPortalPage() {
  const {
    state,
    activeAdopter,
    toggleFavorite,
    withdrawApplication,
    bookAppointment,
    updateAdopterProfile,
  } = usePetshed();

  const [activeTab, setActiveTab] = useState<'browse' | 'applications' | 'appointments' | 'profile'>('browse');
  const [search, setSearch] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState<'all' | 'dog' | 'cat'>('all');

  // Appointment Modal State
  const [bookingOpen, setBookingOpen] = useState(false);
  const [aptPetId, setAptPetId] = useState(state.pets[0]?.id ?? '');
  const [aptBranch, setAptBranch] = useState<string>(SHELTER_BRANCHES[0]);
  const [aptDate, setAptDate] = useState('2026-12-29');
  const [aptSlot, setAptSlot] = useState('11:00 AM - 12:00 PM');
  const [aptPurpose, setAptPurpose] = useState<'Meet & Greet' | 'Adoption Handover' | 'Volunteer Orientation'>('Meet & Greet');
  const [aptNotes, setAptNotes] = useState('');

  // Profile Form State
  const [fullName, setFullName] = useState(activeAdopter.fullName);
  const [phone, setPhone] = useState(activeAdopter.phone);
  const [address, setAddress] = useState(activeAdopter.address);
  const [division, setDivision] = useState<BangladeshDivision>(activeAdopter.division);
  const [housingType, setHousingType] = useState(activeAdopter.housingType || 'Apartment (Pet-Friendly)');
  const [hasOtherPets, setHasOtherPets] = useState(Boolean(activeAdopter.hasOtherPets));
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const myApplications = state.applications.filter((a) => a.adopterId === activeAdopter.id);
  const myAppointments = state.appointments.filter((a) => a.adopterId === activeAdopter.id);
  const browsablePets = filterPets(state.pets, { species: speciesFilter, search });

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenPet = state.pets.find((p) => p.id === aptPetId) ?? state.pets[0];
    bookAppointment({
      petId: chosenPet.id,
      petName: chosenPet.name,
      adopterName: activeAdopter.fullName,
      adopterPhone: activeAdopter.phone,
      branch: aptBranch,
      date: aptDate,
      timeSlot: aptSlot,
      purpose: aptPurpose,
      notes: aptNotes.trim() || undefined,
    });
    setBookingOpen(false);
    setAptNotes('');
    setActiveTab('appointments');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSaved(false);
    if (fullName.trim().length < 2) {
      setProfileError('Please enter your full name.');
      return;
    }
    if (!isValidBangladeshPhone(phone)) {
      setProfileError('Please enter a valid Bangladesh mobile number (+880 1XXX-XXXXXX).');
      return;
    }
    updateAdopterProfile({
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      division,
      housingType,
      hasOtherPets,
    });
    setProfileSaved(true);
  };

  return (
    <PortalShell
      role="adopter"
      title={`Adopter Portal — ${activeAdopter.fullName}`}
      subtitle="Browse pets, track adoption applications, schedule shelter visits, and manage your Bangladesh adopter profile."
      activeTab={activeTab}
      onSelectTab={(id) => setActiveTab(id as typeof activeTab)}
      tabs={[
        { id: 'browse', label: 'Browse pets', count: state.pets.length },
        { id: 'applications', label: 'Applications', count: myApplications.length },
        { id: 'appointments', label: 'Appointments', count: myAppointments.length },
        { id: 'profile', label: 'Profile' },
      ]}
      actionButton={
        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-5 py-2.5 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Book Shelter Visit</span>
        </button>
      }
    >
      {/* TAB 1: BROWSE PETS */}
      {activeTab === 'browse' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {(['all', 'dog', 'cat'] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeciesFilter(sp)}
                  className={`rounded-full px-4 py-2 text-xs font-bold cursor-pointer ${
                    speciesFilter === sp
                      ? 'bg-[#FFDC5B] text-[#0F1C3F]'
                      : 'bg-white/10 text-white hover:bg-white/16'
                  }`}
                >
                  {sp === 'all' ? 'All Pets' : sp === 'dog' ? 'Dogs' : 'Cats'}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pets by name or city..."
                aria-label="Search shelter pets"
                className="w-full rounded-xl border border-white/15 bg-white/8 py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/45 focus:border-[#FFDC5B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {browsablePets.map((pet) => {
              const isFav = state.favorites.includes(pet.id);
              return (
                <div
                  key={pet.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#131F44] flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={pet.image}
                      alt={pet.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-display text-xl font-bold">{pet.name}</h2>
                        <span className="font-mono text-xs text-[#FFDC5B]">{pet.status}</span>
                      </div>
                      <p className="text-xs text-white/70 mt-1">
                        {pet.breed} · {pet.gender}, {pet.ageLabel}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-white/65">
                        <MapPin className="h-3.5 w-3.5 text-[#FFDC5B]" />
                        <span>{pet.location}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/pet/${pet.id}`}
                        className="flex-1 rounded-full bg-[#F46036] py-2.5 text-center text-xs font-bold text-white hover:bg-[#e14f26]"
                      >
                        Apply / Meet {pet.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(pet.id)}
                        aria-label={`Toggle favorite for ${pet.name}`}
                        className={`flex h-9 w-9 items-center justify-center rounded-full cursor-pointer ${
                          isFav
                            ? 'bg-[#FFDC5B] text-[#0F1C3F]'
                            : 'bg-white/12 text-white hover:bg-white/20'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: MY APPLICATIONS */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {myApplications.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-10 text-center space-y-3">
              <p className="font-display text-xl font-bold">No adoption applications yet</p>
              <p className="text-sm text-white/70">
                Choose a companion from Browse Pets to submit your first application.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('browse')}
                className="rounded-full bg-[#FFDC5B] px-6 py-2.5 text-sm font-bold text-[#0F1C3F] cursor-pointer"
              >
                Browse Pets
              </button>
            </div>
          ) : (
            myApplications.map((app) => (
              <div
                key={app.id}
                className="rounded-2xl border border-white/10 bg-[#131F44] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/60">
                    <span>{app.id}</span>
                    <span>·</span>
                    <span>Submitted {app.createdAt.slice(0, 10)}</span>
                    <span>·</span>
                    <span className="font-bold text-[#FFDC5B]">Status: {app.status}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold">
                    {app.petName}{' '}
                    <span className="text-sm font-normal text-white/65 capitalize">
                      ({app.petSpecies})
                    </span>
                  </h2>
                  <p className="text-sm text-white/80">{app.reason}</p>
                  {app.staffNotes && (
                    <p className="text-xs text-[#FFDC5B]/90 pt-1">
                      Shelter note: {app.staffNotes}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href={`/pet/${app.petId}`}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold hover:bg-white/10"
                  >
                    View Pet
                  </Link>
                  {(app.status === 'Pending' || app.status === 'Under Review') && (
                    <button
                      type="button"
                      onClick={() => withdrawApplication(app.id)}
                      className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          {myAppointments.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-10 text-center space-y-3">
              <p className="font-display text-xl font-bold">No shelter appointments scheduled</p>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="rounded-full bg-[#FFDC5B] px-6 py-2.5 text-sm font-bold text-[#0F1C3F] cursor-pointer"
              >
                Book Meet & Greet
              </button>
            </div>
          ) : (
            myAppointments.map((apt) => (
              <div
                key={apt.id}
                className="rounded-2xl border border-white/10 bg-[#131F44] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#FFDC5B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>
                      {apt.date} · {apt.timeSlot}
                    </span>
                    <span>·</span>
                    <span>{apt.status}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold">
                    {apt.purpose} — {apt.petName}
                  </h2>
                  <p className="text-xs text-white/75">{apt.branch}</p>
                  {apt.notes && <p className="text-xs text-white/60">Note: {apt.notes}</p>}
                </div>
                <Link
                  href={`/pet/${apt.petId}`}
                  className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold hover:bg-white/10 whitespace-nowrap"
                >
                  Pet Profile
                </Link>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: PROFILE */}
      {activeTab === 'profile' && (
        <form
          onSubmit={handleProfileSave}
          className="max-w-2xl rounded-2xl border border-white/10 bg-[#131F44] p-6 sm:p-8 space-y-5"
        >
          <div>
            <h2 className="font-display text-2xl font-bold">Adopter Profile (Bangladesh)</h2>
            <p className="text-xs text-white/65 mt-1">
              Used to pre-fill adoption applications and shelter appointment passes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-white/75">Full name</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-white/75">Bangladesh Phone (+880)</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-mono text-white focus:border-[#FFDC5B] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-white/75">Division</span>
              <select
                value={division}
                onChange={(e) => setDivision(e.target.value as BangladeshDivision)}
                className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
              >
                {BANGLADESH_DIVISIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-white/75">Housing Type</span>
              <input
                type="text"
                value={housingType}
                onChange={(e) => setHousingType(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs text-white/75">Residential Address</span>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>

          <label className="flex items-center gap-2.5 text-sm text-white/85 cursor-pointer">
            <input
              type="checkbox"
              checked={hasOtherPets}
              onChange={(e) => setHasOtherPets(e.target.checked)}
              className="h-4 w-4 accent-[#FFDC5B]"
            />
            <span>I currently have other vaccinated pets at home</span>
          </label>

          {profileError && (
            <p role="alert" className="text-sm font-semibold text-[#F46036]">
              {profileError}
            </p>
          )}
          {profileSaved && (
            <p className="flex items-center gap-2 text-sm font-semibold text-[#FFDC5B]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Profile updated successfully.</span>
            </p>
          )}

          <button
            type="submit"
            className="rounded-full bg-[#FFDC5B] px-7 py-3 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
          >
            Save Profile Changes
          </button>
        </form>
      )}

      {/* Book Appointment Modal */}
      {bookingOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1128]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Book Shelter Appointment"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#131F44] p-6 sm:p-8 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              aria-label="Close booking dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-display text-2xl font-bold">Book a Shelter Visit</h2>
            <form onSubmit={handleBookAppointment} className="mt-5 space-y-4">
              <label className="block space-y-1">
                <span className="text-xs text-white/75">Select Pet to Meet</span>
                <select
                  value={aptPetId}
                  onChange={(e) => setAptPetId(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white"
                >
                  {state.pets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.species} · {p.division})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-white/75">Bangladesh Shelter Branch</span>
                <select
                  value={aptBranch}
                  onChange={(e) => setAptBranch(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white"
                >
                  {SHELTER_BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Date</span>
                  <input
                    type="date"
                    required
                    value={aptDate}
                    onChange={(e) => setAptDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-sm font-mono text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Purpose</span>
                  <select
                    value={aptPurpose}
                    onChange={(e) => setAptPurpose(e.target.value as typeof aptPurpose)}
                    className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3 py-2.5 text-sm text-white"
                  >
                    <option>Meet & Greet</option>
                    <option>Adoption Handover</option>
                    <option>Volunteer Orientation</option>
                  </select>
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs text-white/75">Time Slot (BST)</span>
                <select
                  value={aptSlot}
                  onChange={(e) => setAptSlot(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white"
                >
                  <option>10:00 AM - 11:00 AM</option>
                  <option>11:00 AM - 12:00 PM</option>
                  <option>02:00 PM - 03:00 PM</option>
                  <option>04:00 PM - 05:00 PM</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-white/75">Notes (optional)</span>
                <input
                  type="text"
                  value={aptNotes}
                  onChange={(e) => setAptNotes(e.target.value)}
                  placeholder="Any special requests..."
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-[#FFDC5B] py-3 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
