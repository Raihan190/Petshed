'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, Check, Plus, Trash2, X } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { usePetshed } from '@/lib/petshed-store';
import { BANGLADESH_DIVISIONS } from '@/lib/petshed-seed';
import type {
  BangladeshDivision,
  CompletedAdoption,
  Gender,
  PetSize,
  PetStatus,
  Species,
} from '@/lib/petshed-types';

const PET_IMAGES = [
  { label: 'Rescued Desi Golden Dog', value: '/images/pet-dog-golden.jpg' },
  { label: 'Black & Tan Puppy', value: '/images/pet-dog-bagha.jpg' },
  { label: 'Fluffy Golden Puppy', value: '/images/puppy-login.jpg' },
  { label: 'Ginger Tabby Cat', value: '/images/pet-cat-ginger.jpg' },
  { label: 'Grey & White Shorthair Cat', value: '/images/pet-cat-cleo.jpg' },
];

export default function StaffPortalPage() {
  const {
    state,
    activeStaff,
    addPet,
    updatePetStatus,
    deletePet,
    updateApplicationStatus,
    updateAppointmentStatus,
    toggleAdoptionFollowUp,
  } = usePetshed();

  const [activeTab, setActiveTab] = useState<'pets' | 'applications' | 'appointments' | 'adoptions'>('pets');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [certPreview, setCertPreview] = useState<CompletedAdoption | null>(null);

  // Add Pet Form
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<Species>('dog');
  const [breed, setBreed] = useState('Bangladeshi Pariah Mix');
  const [gender, setGender] = useState<Gender>('Boy');
  const [ageLabel, setAgeLabel] = useState('6 months');
  const [size, setSize] = useState<PetSize>('Medium');
  const [division, setDivision] = useState<BangladeshDivision>('Dhaka');
  const [location, setLocation] = useState('Purbachal Sanctuary, Dhaka');
  const [image, setImage] = useState(PET_IMAGES[0].value);
  const [description, setDescription] = useState('');
  const [medicalNotes, setMedicalNotes] = useState('Vaccinated and vet cleared.');

  const handleAddPet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addPet({
      name: name.trim(),
      species,
      breed: breed.trim() || 'Mixed Breed',
      gender,
      ageLabel: ageLabel.trim() || '1 year',
      ageMonths: 12,
      size,
      division,
      location: location.trim() || `${division} Shelter Wing`,
      status: 'Available',
      vaccinated: true,
      sterilized: true,
      microchipped: true,
      image,
      description:
        description.trim() || `Friendly rescued ${species} ready for a forever home in ${division}.`,
      medicalNotes: medicalNotes.trim() || 'Vet checked.',
      traits: ['Friendly', 'Vaccinated', 'Rescued in BD'],
    });
    setName('');
    setDescription('');
    setAddModalOpen(false);
  };

  return (
    <PortalShell
      role="staff"
      title={`Staff Portal — ${activeStaff.fullName}`}
      subtitle="Manage shelter pets, review adoption applications, confirm appointments, and issue Bangladesh adoption certificates."
      activeTab={activeTab}
      onSelectTab={(id) => setActiveTab(id as typeof activeTab)}
      tabs={[
        { id: 'pets', label: 'Manage pets', count: state.pets.length },
        { id: 'applications', label: 'Applications', count: state.applications.length },
        { id: 'appointments', label: 'Appointments', count: state.appointments.length },
        { id: 'adoptions', label: 'Adoptions', count: state.adoptions.length },
      ]}
      actionButton={
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-5 py-2.5 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Pet</span>
        </button>
      }
    >
      {/* TAB 1: MANAGE PETS */}
      {activeTab === 'pets' && (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#131F44]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-white/55">
              <tr>
                <th className="px-4 py-3.5">Pet</th>
                <th className="px-4 py-3.5">Code</th>
                <th className="px-4 py-3.5">Division</th>
                <th className="px-4 py-3.5">Age / Gender</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {state.pets.map((pet) => (
                <tr key={pet.id} className="hover:bg-white/4">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={pet.image}
                          alt={pet.name}
                          fill
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{pet.name}</p>
                        <p className="text-xs text-white/60 capitalize">
                          {pet.species} · {pet.breed}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-white/80">{pet.code}</td>
                  <td className="px-4 py-3.5 text-white/85">{pet.division}</td>
                  <td className="px-4 py-3.5 text-white/75">
                    {pet.gender}, {pet.ageLabel}
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      aria-label={`Change status for ${pet.name}`}
                      value={pet.status}
                      onChange={(e) => updatePetStatus(pet.id, e.target.value as PetStatus)}
                      className="rounded-lg border border-white/15 bg-[#1D2B58] px-2.5 py-1.5 text-xs font-semibold text-white focus:border-[#FFDC5B] focus:outline-none"
                    >
                      <option value="Available">Available</option>
                      <option value="Pending">Pending</option>
                      <option value="Adopted">Adopted</option>
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => deletePet(pet.id)}
                      aria-label={`Remove ${pet.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-white/70 hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: REVIEW APPLICATIONS */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {state.applications.map((app) => (
            <div
              key={app.id}
              className="rounded-2xl border border-white/10 bg-[#131F44] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/60">
                  <span>{app.id}</span>
                  <span>·</span>
                  <span className="font-bold text-[#FFDC5B]">{app.status}</span>
                  <span>·</span>
                  <span>{app.createdAt.slice(0, 10)}</span>
                </div>
                <h2 className="font-display text-xl font-bold">
                  {app.adopterName} → <span className="text-[#FFDC5B]">{app.petName}</span>
                </h2>
                <p className="text-xs text-white/75">
                  {app.adopterPhone} · {app.adopterAddress} · Housing: {app.housingType}
                </p>
                <p className="text-sm text-white/85 pt-1">{app.reason}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    updateApplicationStatus(app.id, 'Under Review', 'Home check in progress.')
                  }
                  className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                >
                  Review
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateApplicationStatus(
                      app.id,
                      'Approved',
                      'Approved by Petshed Dhaka coordinator. Certificate issued.',
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803d] cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Approve</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateApplicationStatus(
                      app.id,
                      'Rejected',
                      'Home environment mismatch — invited to meet other pets.',
                    )
                  }
                  className="rounded-full bg-[#DC2626]/85 px-4 py-2 text-xs font-bold text-white hover:bg-[#DC2626] cursor-pointer"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: MANAGE APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          {state.appointments.map((apt) => (
            <div
              key={apt.id}
              className="rounded-2xl border border-white/10 bg-[#131F44] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#FFDC5B]">
                  {apt.date} · {apt.timeSlot} · {apt.status}
                </p>
                <h2 className="font-display text-lg font-bold">
                  {apt.adopterName} — {apt.purpose} ({apt.petName})
                </h2>
                <p className="text-xs text-white/75">
                  {apt.branch} · {apt.adopterPhone}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                  className="rounded-full bg-[#5D4BFF] px-4 py-2 text-xs font-bold text-white hover:bg-[#4B3AE6] cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                  className="rounded-full bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803d] cursor-pointer"
                >
                  Complete
                </button>
                <button
                  type="button"
                  onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                  className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 hover:bg-[#DC2626] hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: COMPLETED ADOPTIONS */}
      {activeTab === 'adoptions' && (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#131F44]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-white/55">
              <tr>
                <th className="px-4 py-3.5">Certificate</th>
                <th className="px-4 py-3.5">Pet</th>
                <th className="px-4 py-3.5">Adopter</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">30-Day Follow-up</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {state.adoptions.map((adp) => (
                <tr key={adp.id} className="hover:bg-white/4">
                  <td className="px-4 py-3.5 font-mono text-xs text-[#FFDC5B]">
                    {adp.certificateNumber}
                  </td>
                  <td className="px-4 py-3.5 font-semibold">
                    {adp.petName}{' '}
                    <span className="text-xs font-normal text-white/60 capitalize">
                      ({adp.petSpecies})
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    {adp.adopterName}{' '}
                    <span className="text-xs text-white/60">· {adp.adopterDivision}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-white/75">{adp.adoptedAt}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleAdoptionFollowUp(adp.id)}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                    >
                      {adp.followUpStatus}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setCertPreview(adp)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFDC5B] px-3.5 py-1.5 text-xs font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>Certificate</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Pet Modal */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1128]/80 p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Add new shelter pet"
        >
          <div className="relative w-full max-w-xl rounded-3xl border border-white/15 bg-[#131F44] p-6 sm:p-8 text-white shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              aria-label="Close add pet dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-display text-2xl font-bold">Register New Shelter Pet</h2>
            <form onSubmit={handleAddPet} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Pet Name *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kalu or Mimi"
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Species</span>
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value as Species)}
                    className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white"
                  >
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Gender</span>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as Gender)}
                    className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3 py-2.5 text-sm text-white"
                  >
                    <option value="Boy">Boy</option>
                    <option value="Girl">Girl</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Age Label</span>
                  <input
                    type="text"
                    value={ageLabel}
                    onChange={(e) => setAgeLabel(e.target.value)}
                    placeholder="e.g. 6 months"
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-sm text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Size</span>
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value as PetSize)}
                    className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3 py-2.5 text-sm text-white"
                  >
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Breed</span>
                  <input
                    type="text"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Bangladesh Division</span>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value as BangladeshDivision)}
                    className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white"
                  >
                    {BANGLADESH_DIVISIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Shelter Location</span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Portrait Photo</span>
                  <select
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#1D2B58] px-3.5 py-2.5 text-sm text-white"
                  >
                    {PET_IMAGES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs text-white/75">Story & Personality</span>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Rescued location and temperament..."
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-white/75">Medical / Vaccination Notes</span>
                <input
                  type="text"
                  value={medicalNotes}
                  onChange={(e) => setMedicalNotes(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FFDC5B] py-3 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
              >
                Publish Pet to Petshed Catalog
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Adoption Certificate Preview Modal */}
      {certPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1128]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Adoption Certificate"
        >
          <div className="relative w-full max-w-lg rounded-[32px] border-4 border-[#FFDC5B] bg-white p-8 text-center text-[#0F1C3F] shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setCertPreview(null)}
              aria-label="Close certificate"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1C3F]/10 text-[#0F1C3F] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <Award className="mx-auto h-12 w-12 text-[#5D4BFF]" />
            <p className="font-mono text-xs font-bold text-[#5D4BFF]">
              PETSHED BANGLADESH FOUNDATION · {certPreview.certificateNumber}
            </p>
            <h2 className="font-display text-3xl font-extrabold">Certificate of Adoption</h2>
            <p className="text-sm text-[#0F1C3F]/80 leading-relaxed">
              This certifies that <strong>{certPreview.adopterName}</strong> ({certPreview.adopterDivision},
              Bangladesh) has officially adopted <strong>{certPreview.petName}</strong> (
              {certPreview.petSpecies}) on{' '}
              <span className="font-mono">{certPreview.adoptedAt}</span>.
            </p>
            <p className="text-xs text-[#0F1C3F]/60 pt-2 border-t border-[#0F1C3F]/10">
              Verified by Shelter Coordinator: {certPreview.approvedByStaff}
            </p>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
