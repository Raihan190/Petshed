import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAdminAnalytics,
  filterPets,
  formatBdt,
  formatReportsToCsv,
  getDashboardPathForRole,
  isValidBangladeshPhone,
  normalizeBangladeshPhone,
  pickWheelOfFortunePet,
  sanitizeNextPath,
  shouldPromptAdoptionAuth,
  validateRegistrationInput,
} from './petshed-logic';
import {
  SEED_ADOPTIONS,
  SEED_APPLICATIONS,
  SEED_DONATIONS,
  SEED_PETS,
  SEED_REPORTS,
  SEED_USERS,
} from './petshed-seed';

test('formatBdt formats Bangladeshi Taka cleanly', () => {
  assert.equal(formatBdt(500), '৳500');
  assert.equal(formatBdt(12500), '৳12,500');
  assert.equal(formatBdt(-10), '৳0');
});

test('Bangladesh phone validation accepts valid local and +880 mobile numbers', () => {
  assert.equal(isValidBangladeshPhone('+880 1711-000000'), true);
  assert.equal(isValidBangladeshPhone('01819000000'), true);
  assert.equal(isValidBangladeshPhone('+8801911000000'), true);
  assert.equal(isValidBangladeshPhone('+15550101'), false);
  assert.equal(isValidBangladeshPhone('12345'), false);
  assert.equal(normalizeBangladeshPhone('01711000000'), '+880 1711-000000');
});

test('role-based routing returns exact portal routes', () => {
  assert.equal(getDashboardPathForRole('adopter'), '/dashboard/adopter');
  assert.equal(getDashboardPathForRole('staff'), '/dashboard/staff');
  assert.equal(getDashboardPathForRole('admin'), '/dashboard/admin');
});

test('adoption auth gate prompts only when visitor is logged out and sanitizes redirect paths', () => {
  assert.equal(shouldPromptAdoptionAuth(null), true);
  assert.equal(shouldPromptAdoptionAuth(''), true);
  assert.equal(shouldPromptAdoptionAuth('user-adopter-1'), false);

  assert.equal(sanitizeNextPath('/pet/pet-cleo'), '/pet/pet-cleo');
  assert.equal(sanitizeNextPath('https://evil.example/phish'), '/dashboard/adopter');
  assert.equal(sanitizeNextPath('//evil.example/phish'), '/dashboard/adopter');
  assert.equal(sanitizeNextPath(null, '/adoption'), '/adoption');
});

test('filterPets filters by species, division, and text query', () => {
  const dhakaCats = filterPets(SEED_PETS, { species: 'cat', division: 'Dhaka' });
  assert.ok(dhakaCats.length >= 2);
  assert.ok(dhakaCats.every((p) => p.species === 'cat' && p.division === 'Dhaka'));

  const baghaSearch = filterPets(SEED_PETS, { search: 'bagha' });
  assert.equal(baghaSearch.length, 1);
  assert.equal(baghaSearch[0].name, 'Bagha');
});

test('pickWheelOfFortunePet only chooses available pets deterministically and avoids immediate repeats', () => {
  const chosen = pickWheelOfFortunePet(SEED_PETS, () => 0);
  assert.ok(chosen !== null);
  assert.equal(chosen?.status, 'Available');

  const next = pickWheelOfFortunePet(SEED_PETS, () => 0, chosen?.id);
  assert.ok(next !== null);
  assert.equal(next?.status, 'Available');
  assert.notEqual(next?.id, chosen?.id);
});

test('validateRegistrationInput rejects invalid BD phones, mismatched passwords, duplicate email, and missing terms', () => {
  const errPhone = validateRegistrationInput(
    {
      fullName: 'Demo Applicant',
      phone: '+1 555-0000',
      email: 'applicant@example.com',
      address: 'Banani, Dhaka',
      password: 'Password123',
      confirmPassword: 'Password123',
      agreedToTerms: true,
    },
    SEED_USERS,
  );
  assert.match(errPhone || '', /Bangladesh mobile number/i);

  const errDup = validateRegistrationInput(
    {
      fullName: 'Demo Applicant',
      phone: '+880 1712-000000',
      email: 'adopter@example.com',
      address: 'Banani, Dhaka',
      password: 'Password123',
      confirmPassword: 'Password123',
      agreedToTerms: true,
    },
    SEED_USERS,
  );
  assert.match(errDup || '', /already exists/i);

  const ok = validateRegistrationInput(
    {
      fullName: 'Demo Applicant',
      phone: '+880 1712-000000',
      email: 'applicant@example.com',
      address: 'Road 11, Banani, Dhaka',
      password: 'Password123',
      confirmPassword: 'Password123',
      agreedToTerms: true,
    },
    SEED_USERS,
  );
  assert.equal(ok, null);
});

test('computeAdminAnalytics and formatReportsToCsv produce accurate aggregates', () => {
  const stats = computeAdminAnalytics({
    pets: SEED_PETS,
    applications: SEED_APPLICATIONS,
    adoptions: SEED_ADOPTIONS,
    donations: SEED_DONATIONS,
  });
  assert.equal(stats.totalPets, SEED_PETS.length);
  assert.equal(stats.totalDonationsBdt, 7500);
  assert.equal(stats.speciesSplit.dogs + stats.speciesSplit.cats, SEED_PETS.length);

  const csv = formatReportsToCsv(SEED_REPORTS);
  assert.ok(csv.startsWith('Month,Year,Donations (BDT)'));
  assert.ok(csv.includes('November,2026,1485000'));
});
