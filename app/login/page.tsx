'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, PawPrint } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { usePetshed } from '@/lib/petshed-store';
import { sanitizeNextPath } from '@/lib/petshed-logic';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginUser } = usePetshed();

  const nextParam = searchParams.get('next');
  const nextPath = sanitizeNextPath(nextParam, '/dashboard/adopter');
  const registerHref = nextParam
    ? `/register?next=${encodeURIComponent(nextPath)}`
    : '/register';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = loginUser(email, password);
    if (!result.ok) {
      setError(result.error || 'Unable to sign in.');
      return;
    }
    router.push(nextPath);
  };

  return (
    <div className="w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/12 bg-[#141A29] p-6 sm:p-8 shadow-2xl">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-stretch">
        {/* Left Puppy Portrait matching wireframe 5.1 */}
        <div className="md:col-span-6 flex flex-col justify-between gap-4">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#D8C2A8]">
            <Image
              src="/images/puppy-login.jpg"
              alt="Smiling golden puppy waiting for a home at Petshed Bangladesh"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              priority
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="font-display text-2xl font-bold text-white">
            Your new best friend is waiting.
          </p>
        </div>

        {/* Right Form matching wireframe 5.1 */}
        <div className="md:col-span-6 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FFDC5B]">
              <PawPrint className="h-5 w-5" />
              <span>Petshed Bangladesh</span>
            </div>
            <h1 className="font-display text-4xl font-extrabold text-white">Welcome back</h1>
            <p className="text-sm text-white/65">
              Try the demo with a sample email such as adopter@example.com and a made-up password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-white/85">Email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com.bd"
                className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
              />
            </label>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-xs font-semibold text-white/85">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-[#1C2336] px-4 py-3 pr-11 text-sm text-white placeholder:text-white/40 focus:border-[#FFDC5B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/55 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-white/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[#2E7D6B]"
                />
                <span>Remember me</span>
              </label>
              <Link href="/contact" className="text-[#4CC9A7] hover:underline">
                Forgot password?
              </Link>
            </div>

            {error && (
              <p role="alert" className="text-sm font-semibold text-[#F46036]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#2E7D6B] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#25695a] cursor-pointer"
            >
              Sign in
            </button>
          </form>

          <p className="text-center text-xs text-white/65">
            Don&apos;t have an account?{' '}
            <Link href={registerHref} className="font-semibold text-[#FFDC5B] hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#0D1633] text-white flex flex-col">
      <Navbar variant="navy" />

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <Suspense fallback={null}>
          <LoginFormContent />
        </Suspense>
      </main>
    </div>
  );
}
