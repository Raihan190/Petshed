export type UserRole = 'adopter' | 'staff' | 'admin';

export type Species = 'dog' | 'cat';
export type Gender = 'Boy' | 'Girl';
export type PetSize = 'Small' | 'Medium' | 'Large';
export type PetStatus = 'Available' | 'Pending' | 'Adopted';

export type BangladeshDivision =
  | 'Dhaka'
  | 'Chattogram'
  | 'Sylhet'
  | 'Rajshahi'
  | 'Khulna'
  | 'Barishal'
  | 'Rangpur'
  | 'Mymensingh';

export interface Pet {
  id: string;
  code: string;
  name: string;
  species: Species;
  breed: string;
  gender: Gender;
  ageLabel: string;
  ageMonths: number;
  size: PetSize;
  division: BangladeshDivision;
  location: string;
  status: PetStatus;
  vaccinated: boolean;
  sterilized: boolean;
  microchipped: boolean;
  image: string;
  description: string;
  medicalNotes: string;
  traits: string[];
  intakeDate: string;
  cardAccent: 'lavender' | 'periwinkle' | 'sky' | 'peach';
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  division: BangladeshDivision;
  role: UserRole;
  status: 'Active' | 'Suspended';
  housingType?: string;
  hasOtherPets?: boolean;
  createdAt: string;
}

export type ApplicationStatus = 'Pending' | 'Under Review' | 'Approved' | 'Rejected' | 'Withdrawn';

export interface AdoptionApplication {
  id: string;
  petId: string;
  petName: string;
  petSpecies: Species;
  adopterId: string;
  adopterName: string;
  adopterEmail: string;
  adopterPhone: string;
  adopterAddress: string;
  housingType: string;
  experience: string;
  reason: string;
  status: ApplicationStatus;
  staffNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface ShelterAppointment {
  id: string;
  petId: string;
  petName: string;
  adopterId: string;
  adopterName: string;
  adopterPhone: string;
  branch: string;
  date: string;
  timeSlot: string;
  purpose: 'Meet & Greet' | 'Adoption Handover' | 'Volunteer Orientation';
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface CompletedAdoption {
  id: string;
  certificateNumber: string;
  petId: string;
  petName: string;
  petSpecies: Species;
  adopterId: string;
  adopterName: string;
  adopterDivision: BangladeshDivision;
  approvedByStaff: string;
  adoptedAt: string;
  followUpStatus: 'Scheduled' | 'Completed';
}

export interface MonthlyReport {
  id: string;
  month: string;
  year: number;
  donationsBdt: number;
  foodMedicineBdt: number;
  shelterOpsBdt: number;
  sterilizationBdt: number;
  animalsArrived: number;
  animalsAdopted: number;
  animalsUnderCare: number;
  summary: string;
  publishedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorEmail: string;
  actorRole: UserRole;
  action: string;
  targetType: 'Pet' | 'Application' | 'Appointment' | 'Adoption' | 'User' | 'Report' | 'Donation' | 'Auth';
  targetId: string;
  details: string;
  timestamp: string;
}

export interface DonationRecord {
  id: string;
  type: 'one-time' | 'monthly';
  amountBdt: number;
  method: 'bKash' | 'Nagad' | 'Rocket' | 'Card / SSLCommerz' | 'Bank Transfer';
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  projectTitle?: string;
  createdAt: string;
}

export interface TailProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  division: BangladeshDivision;
  raisedBdt: number;
  goalBdt: number;
  beneficiaries: string;
  image: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: 'Adoption Event' | 'Rescue Story' | 'Guide' | 'Award';
  excerpt: string;
  content: string[];
  image: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface PetshedState {
  pets: Pet[];
  users: UserAccount[];
  applications: AdoptionApplication[];
  appointments: ShelterAppointment[];
  adoptions: CompletedAdoption[];
  reports: MonthlyReport[];
  auditLogs: AuditLogEntry[];
  donations: DonationRecord[];
  inquiries: ContactInquiry[];
  favorites: string[];
  currentUserId: string | null;
  language: 'EN' | 'BN';
}
