'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AdoptionApplication,
  ApplicationStatus,
  AppointmentStatus,
  BangladeshDivision,
  CompletedAdoption,
  ContactInquiry,
  DonationRecord,
  MonthlyReport,
  Pet,
  PetshedState,
  PetStatus,
  ShelterAppointment,
  UserAccount,
  UserRole,
} from './petshed-types';
import { INITIAL_STATE } from './petshed-seed';
import {
  createAuditEntry,
  normalizeBangladeshPhone,
  shouldPromptAdoptionAuth,
  validateRegistrationInput,
  type RegistrationInput,
} from './petshed-logic';

const STORAGE_KEY = 'petshed_bangladesh_state_v1';

interface PetshedContextValue {
  state: PetshedState;
  hydrated: boolean;
  currentUser: UserAccount | null;
  isLoggedIn: boolean;
  activeAdopter: UserAccount;
  activeStaff: UserAccount;
  activeAdmin: UserAccount;
  loginUser: (email: string, password: string) => { ok: boolean; error?: string; user?: UserAccount };
  registerUser: (input: RegistrationInput) => { ok: boolean; error?: string; user?: UserAccount };
  logoutUser: () => void;
  toggleFavorite: (petId: string) => void;
  toggleLanguage: () => void;
  submitDonation: (input: Omit<DonationRecord, 'id' | 'createdAt'>) => DonationRecord;
  submitApplication: (
    input: Omit<AdoptionApplication, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'adopterId'>,
  ) => AdoptionApplication;
  withdrawApplication: (applicationId: string) => void;
  updateApplicationStatus: (
    applicationId: string,
    status: ApplicationStatus,
    staffNotes?: string,
  ) => void;
  bookAppointment: (
    input: Omit<ShelterAppointment, 'id' | 'status' | 'createdAt' | 'adopterId'>,
  ) => ShelterAppointment;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  addPet: (input: Omit<Pet, 'id' | 'code' | 'intakeDate' | 'cardAccent'>) => Pet;
  updatePetStatus: (petId: string, status: PetStatus) => void;
  deletePet: (petId: string) => void;
  updateAdopterProfile: (updates: {
    fullName: string;
    phone: string;
    address: string;
    division: BangladeshDivision;
    housingType: string;
    hasOtherPets: boolean;
  }) => void;
  updateUserRole: (userId: string, role: UserRole) => void;
  toggleUserStatus: (userId: string) => void;
  publishMonthlyReport: (input: Omit<MonthlyReport, 'id' | 'publishedAt'>) => MonthlyReport;
  submitContactInquiry: (input: Omit<ContactInquiry, 'id' | 'createdAt'>) => ContactInquiry;
  toggleAdoptionFollowUp: (adoptionId: string) => void;
}

const PetshedContext = createContext<PetshedContextValue | null>(null);

export function PetshedProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PetshedState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<PetshedState>;
          if (parsed && Array.isArray(parsed.pets) && Array.isArray(parsed.users)) {
            setState((prev) => ({
              ...prev,
              ...parsed,
            }));
          }
        }
      } catch {
        // Fall back to deterministic seed state
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const currentUser = useMemo(() => {
    if (shouldPromptAdoptionAuth(state.currentUserId)) return null;
    return state.users.find((u) => u.id === state.currentUserId) ?? null;
  }, [state.currentUserId, state.users]);

  const isLoggedIn = currentUser !== null;

  const activeAdopter = useMemo(
    () => currentUser ?? state.users.find((u) => u.role === 'adopter') ?? state.users[0],
    [currentUser, state.users],
  );
  const activeStaff = useMemo(
    () => state.users.find((u) => u.role === 'staff') ?? state.users[0],
    [state.users],
  );
  const activeAdmin = useMemo(
    () => state.users.find((u) => u.role === 'admin') ?? state.users[0],
    [state.users],
  );

  const loginUser = (
    rawEmail: string,
    password: string,
  ): { ok: boolean; error?: string; user?: UserAccount } => {
    const email = rawEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (password.trim().length < 4) {
      return { ok: false, error: 'Please enter your password (at least 4 characters).' };
    }

    const existing = state.users.find((u) => u.email.toLowerCase() === email);
    if (existing) {
      if (existing.status === 'Suspended') {
        return { ok: false, error: 'This account has been suspended. Please contact shelter support.' };
      }
      setState((prev) => ({
        ...prev,
        currentUserId: existing.id,
        auditLogs: [
          createAuditEntry({
            actor: existing,
            action: 'Signed In',
            targetType: 'Auth',
            targetId: existing.id,
            details: `${existing.fullName} signed in to Petshed.`,
          }),
          ...prev.auditLogs,
        ],
      }));
      return { ok: true, user: existing };
    }

    const inferredName = email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      fullName: inferredName || 'Petshed Adopter',
      email,
      phone: '+880 1711-000000',
      address: 'Dhaka, Bangladesh',
      division: 'Dhaka',
      role: 'adopter',
      status: 'Active',
      housingType: 'Apartment (Pet-Friendly)',
      hasOtherPets: false,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUserId: newUser.id,
      auditLogs: [
        createAuditEntry({
          actor: newUser,
          action: 'Signed In',
          targetType: 'Auth',
          targetId: newUser.id,
          details: `${newUser.fullName} signed in to Petshed.`,
        }),
        ...prev.auditLogs,
      ],
    }));

    return { ok: true, user: newUser };
  };

  const registerUser = (
    input: RegistrationInput,
  ): { ok: boolean; error?: string; user?: UserAccount } => {
    const validationError = validateRegistrationInput(input, state.users);
    if (validationError) {
      return { ok: false, error: validationError };
    }

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      phone: normalizeBangladeshPhone(input.phone),
      address: input.address.trim(),
      division: 'Dhaka',
      role: 'adopter',
      status: 'Active',
      housingType: 'Apartment (Pet-Friendly)',
      hasOtherPets: false,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUserId: newUser.id,
      auditLogs: [
        createAuditEntry({
          actor: newUser,
          action: 'Registered Account',
          targetType: 'Auth',
          targetId: newUser.id,
          details: `${newUser.fullName} created an adopter account (${newUser.email}).`,
        }),
        ...prev.auditLogs,
      ],
    }));

    return { ok: true, user: newUser };
  };

  const logoutUser = () => {
    setState((prev) => ({
      ...prev,
      currentUserId: null,
    }));
  };

  const toggleFavorite = (petId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(petId);
      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((id) => id !== petId)
          : [...prev.favorites, petId],
      };
    });
  };

  const toggleLanguage = () => {
    setState((prev) => ({
      ...prev,
      language: prev.language === 'EN' ? 'BN' : 'EN',
    }));
  };

  const submitDonation = (input: Omit<DonationRecord, 'id' | 'createdAt'>): DonationRecord => {
    const record: DonationRecord = {
      ...input,
      donorPhone: input.donorPhone ? normalizeBangladeshPhone(input.donorPhone) : '',
      id: `don-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      donations: [record, ...prev.donations],
      auditLogs: [
        createAuditEntry({
          actor: {
            fullName: input.donorName || 'Anonymous Patron',
            email: input.donorEmail || 'patron@example.com',
            role: 'adopter',
          },
          action: 'Recorded Charitable Donation',
          targetType: 'Donation',
          targetId: record.id,
          details: `${input.type === 'monthly' ? 'Monthly' : 'One-time'} donation of ৳${input.amountBdt.toLocaleString('en-BD')} via ${input.method}.`,
        }),
        ...prev.auditLogs,
      ],
    }));
    return record;
  };

  const submitApplication = (
    input: Omit<AdoptionApplication, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'adopterId'>,
  ): AdoptionApplication => {
    const now = new Date().toISOString();
    const app: AdoptionApplication = {
      ...input,
      adopterId: activeAdopter.id,
      adopterPhone: normalizeBangladeshPhone(input.adopterPhone),
      id: `app-${Date.now()}`,
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      applications: [app, ...prev.applications],
      auditLogs: [
        createAuditEntry({
          actor: activeAdopter,
          action: 'Submitted Adoption Application',
          targetType: 'Application',
          targetId: app.id,
          details: `Applied to adopt ${app.petName} (${app.petSpecies}).`,
        }),
        ...prev.auditLogs,
      ],
    }));
    return app;
  };

  const withdrawApplication = (applicationId: string) => {
    setState((prev) => {
      const target = prev.applications.find((a) => a.id === applicationId);
      if (!target) return prev;
      return {
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === applicationId
            ? { ...a, status: 'Withdrawn', updatedAt: new Date().toISOString() }
            : a,
        ),
        auditLogs: [
          createAuditEntry({
            actor: activeAdopter,
            action: 'Withdrew Application',
            targetType: 'Application',
            targetId: applicationId,
            details: `Adopter withdrew application for ${target.petName}.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const updateApplicationStatus = (
    applicationId: string,
    status: ApplicationStatus,
    staffNotes?: string,
  ) => {
    setState((prev) => {
      const target = prev.applications.find((a) => a.id === applicationId);
      if (!target) return prev;
      const now = new Date().toISOString();

      let nextPets = prev.pets;
      let nextAdoptions = prev.adoptions;

      if (status === 'Approved') {
        nextPets = prev.pets.map((p) =>
          p.id === target.petId ? { ...p, status: 'Adopted' } : p,
        );
        const alreadyRecorded = prev.adoptions.some((ad) => ad.petId === target.petId);
        if (!alreadyRecorded) {
          const adopterUser = prev.users.find((u) => u.id === target.adopterId);
          const cert: CompletedAdoption = {
            id: `adp-${Date.now()}`,
            certificateNumber: `PS-CERT-2026-${String(420 + prev.adoptions.length + 1).padStart(4, '0')}`,
            petId: target.petId,
            petName: target.petName,
            petSpecies: target.petSpecies,
            adopterId: target.adopterId,
            adopterName: target.adopterName,
            adopterDivision: adopterUser?.division ?? 'Dhaka',
            approvedByStaff: activeStaff.fullName,
            adoptedAt: now.slice(0, 10),
            followUpStatus: 'Scheduled',
          };
          nextAdoptions = [cert, ...prev.adoptions];
        }
      } else if (status === 'Under Review') {
        nextPets = prev.pets.map((p) =>
          p.id === target.petId && p.status === 'Available' ? { ...p, status: 'Pending' } : p,
        );
      }

      return {
        ...prev,
        pets: nextPets,
        adoptions: nextAdoptions,
        applications: prev.applications.map((a) =>
          a.id === applicationId
            ? { ...a, status, staffNotes: staffNotes ?? a.staffNotes, updatedAt: now }
            : a,
        ),
        auditLogs: [
          createAuditEntry({
            actor: activeStaff,
            action: `Application ${status}`,
            targetType: 'Application',
            targetId: applicationId,
            details: `Set ${target.petName} application (${target.adopterName}) to ${status}.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const bookAppointment = (
    input: Omit<ShelterAppointment, 'id' | 'status' | 'createdAt' | 'adopterId'>,
  ): ShelterAppointment => {
    const apt: ShelterAppointment = {
      ...input,
      adopterId: activeAdopter.id,
      adopterPhone: normalizeBangladeshPhone(input.adopterPhone),
      id: `apt-${Date.now()}`,
      status: 'Scheduled',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      appointments: [apt, ...prev.appointments],
      auditLogs: [
        createAuditEntry({
          actor: activeAdopter,
          action: 'Booked Shelter Appointment',
          targetType: 'Appointment',
          targetId: apt.id,
          details: `Booked ${apt.purpose} for ${apt.petName} on ${apt.date} (${apt.timeSlot}).`,
        }),
        ...prev.auditLogs,
      ],
    }));
    return apt;
  };

  const updateAppointmentStatus = (appointmentId: string, status: AppointmentStatus) => {
    setState((prev) => {
      const target = prev.appointments.find((a) => a.id === appointmentId);
      if (!target) return prev;
      return {
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId ? { ...a, status } : a,
        ),
        auditLogs: [
          createAuditEntry({
            actor: activeStaff,
            action: `Appointment ${status}`,
            targetType: 'Appointment',
            targetId: appointmentId,
            details: `Marked ${target.adopterName}'s visit for ${target.petName} as ${status}.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const addPet = (input: Omit<Pet, 'id' | 'code' | 'intakeDate' | 'cardAccent'>): Pet => {
    const accents: Pet['cardAccent'][] = ['lavender', 'periwinkle', 'sky', 'peach'];
    const divPrefix = input.division.slice(0, 3).toUpperCase();
    const newPet: Pet = {
      ...input,
      id: `pet-${Date.now()}`,
      code: `PS-${divPrefix}-${Math.floor(400 + Math.random() * 500)}`,
      intakeDate: new Date().toISOString().slice(0, 10),
      cardAccent: accents[Math.floor(Math.random() * accents.length)],
    };
    setState((prev) => ({
      ...prev,
      pets: [newPet, ...prev.pets],
      auditLogs: [
        createAuditEntry({
          actor: activeStaff,
          action: 'Added Shelter Pet',
          targetType: 'Pet',
          targetId: newPet.id,
          details: `Registered ${newPet.name} (${newPet.species}, ${newPet.division}) with ID ${newPet.code}.`,
        }),
        ...prev.auditLogs,
      ],
    }));
    return newPet;
  };

  const updatePetStatus = (petId: string, status: PetStatus) => {
    setState((prev) => {
      const pet = prev.pets.find((p) => p.id === petId);
      if (!pet) return prev;
      return {
        ...prev,
        pets: prev.pets.map((p) => (p.id === petId ? { ...p, status } : p)),
        auditLogs: [
          createAuditEntry({
            actor: activeStaff,
            action: 'Updated Pet Status',
            targetType: 'Pet',
            targetId: petId,
            details: `Changed ${pet.name} status from ${pet.status} to ${status}.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const deletePet = (petId: string) => {
    setState((prev) => {
      const pet = prev.pets.find((p) => p.id === petId);
      if (!pet) return prev;
      return {
        ...prev,
        pets: prev.pets.filter((p) => p.id !== petId),
        auditLogs: [
          createAuditEntry({
            actor: activeStaff,
            action: 'Removed Pet Record',
            targetType: 'Pet',
            targetId: petId,
            details: `Removed ${pet.name} (${pet.code}) from active roster.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const updateAdopterProfile = (updates: {
    fullName: string;
    phone: string;
    address: string;
    division: BangladeshDivision;
    housingType: string;
    hasOtherPets: boolean;
  }) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeAdopter.id
          ? {
              ...u,
              ...updates,
              phone: normalizeBangladeshPhone(updates.phone),
            }
          : u,
      ),
      auditLogs: [
        createAuditEntry({
          actor: activeAdopter,
          action: 'Updated Adopter Profile',
          targetType: 'User',
          targetId: activeAdopter.id,
          details: `Updated contact details and housing info (${updates.division}).`,
        }),
        ...prev.auditLogs,
      ],
    }));
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    setState((prev) => {
      const user = prev.users.find((u) => u.id === userId);
      if (!user) return prev;
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
        auditLogs: [
          createAuditEntry({
            actor: activeAdmin,
            action: 'Changed User Role',
            targetType: 'User',
            targetId: userId,
            details: `Reassigned ${user.fullName} from ${user.role} to ${role}.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const toggleUserStatus = (userId: string) => {
    setState((prev) => {
      const user = prev.users.find((u) => u.id === userId);
      if (!user) return prev;
      const nextStatus = user.status === 'Active' ? 'Suspended' : 'Active';
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u)),
        auditLogs: [
          createAuditEntry({
            actor: activeAdmin,
            action: 'Updated User Status',
            targetType: 'User',
            targetId: userId,
            details: `Set ${user.fullName}'s account status to ${nextStatus}.`,
          }),
          ...prev.auditLogs,
        ],
      };
    });
  };

  const publishMonthlyReport = (
    input: Omit<MonthlyReport, 'id' | 'publishedAt'>,
  ): MonthlyReport => {
    const report: MonthlyReport = {
      ...input,
      id: `rep-${input.year}-${input.month.toLowerCase()}-${Date.now()}`,
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      reports: [report, ...prev.reports],
      auditLogs: [
        createAuditEntry({
          actor: activeAdmin,
          action: 'Published Monthly Report',
          targetType: 'Report',
          targetId: report.id,
          details: `Published ${report.month} ${report.year} report (৳${report.donationsBdt.toLocaleString('en-BD')} raised).`,
        }),
        ...prev.auditLogs,
      ],
    }));
    return report;
  };

  const submitContactInquiry = (
    input: Omit<ContactInquiry, 'id' | 'createdAt'>,
  ): ContactInquiry => {
    const inquiry: ContactInquiry = {
      ...input,
      phone: input.phone ? normalizeBangladeshPhone(input.phone) : '',
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      inquiries: [inquiry, ...prev.inquiries],
    }));
    return inquiry;
  };

  const toggleAdoptionFollowUp = (adoptionId: string) => {
    setState((prev) => ({
      ...prev,
      adoptions: prev.adoptions.map((a) =>
        a.id === adoptionId
          ? { ...a, followUpStatus: a.followUpStatus === 'Scheduled' ? 'Completed' : 'Scheduled' }
          : a,
      ),
    }));
  };

  const value: PetshedContextValue = {
    state,
    hydrated,
    currentUser,
    isLoggedIn,
    activeAdopter,
    activeStaff,
    activeAdmin,
    loginUser,
    registerUser,
    logoutUser,
    toggleFavorite,
    toggleLanguage,
    submitDonation,
    submitApplication,
    withdrawApplication,
    updateApplicationStatus,
    bookAppointment,
    updateAppointmentStatus,
    addPet,
    updatePetStatus,
    deletePet,
    updateAdopterProfile,
    updateUserRole,
    toggleUserStatus,
    publishMonthlyReport,
    submitContactInquiry,
    toggleAdoptionFollowUp,
  };

  return <PetshedContext.Provider value={value}>{children}</PetshedContext.Provider>;
}

export function usePetshed() {
  const ctx = useContext(PetshedContext);
  if (!ctx) {
    throw new Error('usePetshed must be used inside PetshedProvider');
  }
  return ctx;
}
