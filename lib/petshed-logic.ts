import type {
  AdoptionApplication,
  AuditLogEntry,
  BangladeshDivision,
  CompletedAdoption,
  DonationRecord,
  Gender,
  Pet,
  PetSize,
  PetStatus,
  Species,
  UserAccount,
  UserRole,
} from './petshed-types';

export interface PetFilters {
  species?: Species | 'all';
  gender?: Gender | 'all';
  size?: PetSize | 'all';
  division?: BangladeshDivision | 'all';
  status?: PetStatus | 'all';
  search?: string;
}

/**
 * Formats an amount in Bangladeshi Taka (BDT) using clean Indian/South Asian grouping or standard grouping.
 */
export function formatBdt(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `৳${safe.toLocaleString('en-BD')}`;
}

/**
 * Validates Bangladesh mobile phone numbers (+8801XXXXXXXXX or 01XXXXXXXXX).
 */
export function isValidBangladeshPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(\+?8801|01)[3-9]\d{8}$/.test(cleaned);
}

/**
 * Normalizes a valid BD phone into +880 1XXX-XXXXXX format.
 */
export function normalizeBangladeshPhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  let local = cleaned;
  if (local.startsWith('+880')) local = local.slice(3);
  else if (local.startsWith('880')) local = local.slice(2);
  if (/^01[3-9]\d{8}$/.test(local)) {
    return `+880 ${local.slice(1, 5)}-${local.slice(5)}`;
  }
  return raw.trim();
}

/**
 * Returns the dashboard route for a given user role.
 */
export function getDashboardPathForRole(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/dashboard/admin';
    case 'staff':
      return '/dashboard/staff';
    case 'adopter':
    default:
      return '/dashboard/adopter';
  }
}

/**
 * Returns true when a visitor clicking an adopt action must be prompted to create an account or log in.
 */
export function shouldPromptAdoptionAuth(currentUserId: string | null | undefined): boolean {
  return !currentUserId || currentUserId.trim().length === 0;
}

/**
 * Ensures post-auth redirect paths stay strictly within the app (blocks open redirects).
 */
export function sanitizeNextPath(nextPath: string | null | undefined, fallback = '/dashboard/adopter'): string {
  if (!nextPath) return fallback;
  const trimmed = nextPath.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  return trimmed;
}

/**
 * Filters pets deterministically by species, gender, size, division, status, and search query.
 */
export function filterPets(pets: Pet[], filters: PetFilters): Pet[] {
  const q = (filters.search || '').trim().toLowerCase();
  return pets.filter((pet) => {
    if (filters.species && filters.species !== 'all' && pet.species !== filters.species) {
      return false;
    }
    if (filters.gender && filters.gender !== 'all' && pet.gender !== filters.gender) {
      return false;
    }
    if (filters.size && filters.size !== 'all' && pet.size !== filters.size) {
      return false;
    }
    if (filters.division && filters.division !== 'all' && pet.division !== filters.division) {
      return false;
    }
    if (filters.status && filters.status !== 'all' && pet.status !== filters.status) {
      return false;
    }
    if (q) {
      const haystack = `${pet.name} ${pet.breed} ${pet.location} ${pet.division} ${pet.code} ${pet.traits.join(' ')}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

/**
 * Picks a random available pet (accepting an injectable RNG for deterministic testing
 * and an optional excludePetId so consecutive spins always reveal a fresh pet).
 */
export function pickWheelOfFortunePet(
  pets: Pet[],
  randomFn: () => number = Math.random,
  excludePetId?: string,
): Pet | null {
  const available = pets.filter((p) => p.status === 'Available');
  if (available.length === 0) return null;
  const pool =
    excludePetId && available.length > 1
      ? available.filter((p) => p.id !== excludePetId)
      : available;
  const idx = Math.floor(Math.min(0.999999, Math.max(0, randomFn())) * pool.length);
  return pool[idx] ?? pool[0];
}

export interface RegistrationInput {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  password: string;
  confirmPassword: string;
  agreedToTerms: boolean;
}

export function validateRegistrationInput(
  input: RegistrationInput,
  existingUsers: Pick<UserAccount, 'email'>[],
): string | null {
  if (input.fullName.trim().length < 2) {
    return 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidBangladeshPhone(input.phone)) {
    return 'Please enter a valid Bangladesh mobile number (e.g., +880 1711-000000).';
  }
  const email = input.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Please enter a valid email address.';
  }
  if (existingUsers.some((u) => u.email.toLowerCase() === email)) {
    return 'An account with this email already exists.';
  }
  if (input.address.trim().length < 5) {
    return 'Please enter your Bangladesh address (area and city).';
  }
  if (input.password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  if (input.password !== input.confirmPassword) {
    return 'Passwords do not match.';
  }
  if (!input.agreedToTerms) {
    return 'You must agree to the terms and conditions to create an account.';
  }
  return null;
}

export interface AdminAnalyticsSummary {
  totalPets: number;
  availablePets: number;
  adoptedPetsCount: number;
  totalApplications: number;
  pendingApplications: number;
  approvalRatePct: number;
  totalDonationsBdt: number;
  byDivision: { division: BangladeshDivision; count: number }[];
  speciesSplit: { dogs: number; cats: number };
}

export function computeAdminAnalytics(params: {
  pets: Pet[];
  applications: AdoptionApplication[];
  adoptions: CompletedAdoption[];
  donations: DonationRecord[];
}): AdminAnalyticsSummary {
  const { pets, applications, adoptions, donations } = params;
  const availablePets = pets.filter((p) => p.status === 'Available').length;
  const pendingApplications = applications.filter(
    (a) => a.status === 'Pending' || a.status === 'Under Review',
  ).length;
  const decided = applications.filter((a) => a.status === 'Approved' || a.status === 'Rejected');
  const approvedCount = applications.filter((a) => a.status === 'Approved').length;
  const approvalRatePct =
    decided.length > 0 ? Math.round((approvedCount / decided.length) * 100) : 100;

  const totalDonationsBdt = donations.reduce((sum, d) => sum + d.amountBdt, 0);

  const divMap = new Map<BangladeshDivision, number>();
  for (const pet of pets) {
    divMap.set(pet.division, (divMap.get(pet.division) || 0) + 1);
  }
  const byDivision = Array.from(divMap.entries())
    .map(([division, count]) => ({ division, count }))
    .sort((a, b) => b.count - a.count);

  const dogs = pets.filter((p) => p.species === 'dog').length;
  const cats = pets.filter((p) => p.species === 'cat').length;

  return {
    totalPets: pets.length,
    availablePets,
    adoptedPetsCount: adoptions.length,
    totalApplications: applications.length,
    pendingApplications,
    approvalRatePct,
    totalDonationsBdt,
    byDivision,
    speciesSplit: { dogs, cats },
  };
}

export function createAuditEntry(params: {
  actor: Pick<UserAccount, 'fullName' | 'email' | 'role'>;
  action: string;
  targetType: AuditLogEntry['targetType'];
  targetId: string;
  details: string;
}): AuditLogEntry {
  return {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    actorName: params.actor.fullName,
    actorEmail: params.actor.email,
    actorRole: params.actor.role,
    action: params.action,
    targetType: params.targetType,
    targetId: params.targetId,
    details: params.details,
    timestamp: new Date().toISOString(),
  };
}

export function formatReportsToCsv(
  reports: {
    month: string;
    year: number;
    donationsBdt: number;
    foodMedicineBdt: number;
    shelterOpsBdt: number;
    sterilizationBdt: number;
    animalsArrived: number;
    animalsAdopted: number;
    animalsUnderCare: number;
  }[],
): string {
  const header = [
    'Month',
    'Year',
    'Donations (BDT)',
    'Food & Medicine (BDT)',
    'Shelter Operations (BDT)',
    'Sterilization (BDT)',
    'Animals Arrived',
    'Animals Adopted',
    'Animals Under Care',
  ].join(',');

  const rows = reports.map((r) =>
    [
      r.month,
      r.year,
      r.donationsBdt,
      r.foodMedicineBdt,
      r.shelterOpsBdt,
      r.sterilizationBdt,
      r.animalsArrived,
      r.animalsAdopted,
      r.animalsUnderCare,
    ].join(','),
  );

  return [header, ...rows].join('\n');
}
