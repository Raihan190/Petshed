'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { PawPrint } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { usePetshed } from '@/lib/petshed-store';
import { sanitizeNextPath } from '@/lib/petshed-logic';

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerUser } = usePetshed();

  const nextParam = searchParams.get('next');
  const nextPath = sanitizeNextPath(nextParam, '/dashboard/adopter');
  const loginHref = nextParam
    ? `/login?next=${encodeURIComponent(nextPath)}`
    : '/login';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = registerUser({
      fullName,
      phone,
      email,
      address,
      password,
      confirmPassword,
      agreedToTerms: agreed,
    });
    if (!result.ok) {
      setError(result.error || 'Could not create account.');
      return;
    }
    router.push(nextPath);
  };

  return (
    <div className="w-full max-w-3xl rounded-[32px] border border-white/12 bg-[#141A29] p-6 sm:p-10 shadow-2xl space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FFDC5B]">
          <PawPrint className="h-5 w-5" />
          <span>Petshed Bangladesh</span>
        </div>
        <h1 className="font-display text-4xl font-extrabold text-white">
          Create your account
        </h1>
        <p className="text-sm text-white/65">
          Use fictional details to try registration in this browser.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-white/85">Full name</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter full name"
              className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-white/85">Phone number (+880)</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1711-000000"
              className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm font-mono text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-white/85">Email address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-white/85">Address (Bangladesh)</span>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House, Road, Dhaka / Chattogram"
              className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-white/85">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-white/85">Confirm password</span>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
            />
          </label>
        </div>

        <label className="flex items-center gap-2.5 text-xs text-white/75 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="h-4 w-4 accent-[#2E7D6B]"
          />
          <span>I agree to the terms and conditions.</span>
        </label>

        {error && (
          <p role="alert" className="text-sm font-semibold text-[#F46036]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-[#2E7D6B] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#25695a] cursor-pointer"
        >
          Create account
        </button>
      </form>

      <p className="text-center text-xs text-white/65">
        Already have an account?{' '}
        <Link href={loginHref} className="font-semibold text-[#FFDC5B] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#0D1633] text-white flex flex-col">
      <Navbar variant="navy" />

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <Suspense fallback={null}>
          <RegisterFormContent />
        </Suspense>
      </main>
    </div>
  );
}
