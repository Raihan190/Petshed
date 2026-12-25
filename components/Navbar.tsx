'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, LogOut, Menu, PawPrint, X } from 'lucide-react';
import { usePetshed } from '@/lib/petshed-store';

const NAV_LINKS = [
  { href: '/projects', label: 'Tail projects', bn: 'প্রকল্পসমূহ' },
  { href: '/how-to-help', label: 'How to help', bn: 'সাহায্য করুন' },
  { href: '/news', label: 'News', bn: 'সংবাদ' },
  { href: '/reports', label: 'Reports', bn: 'রিপোর্ট' },
  { href: '/contact', label: 'Contacts', bn: 'যোগাযোগ' },
  { href: '/dashboard/adopter', label: 'Portals', bn: 'পোর্টাল' },
];

export function Navbar({ variant }: { variant?: 'violet' | 'navy' | 'coral' }) {
  const pathname = usePathname();
  const { state, isLoggedIn, currentUser, logoutUser, toggleLanguage } = usePetshed();
  const [mobileOpen, setMobileOpen] = useState(false);

  const effectiveVariant: 'violet' | 'navy' | 'coral' =
    variant ?? (pathname === '/adoption' ? 'coral' : 'violet');

  const bgClass =
    effectiveVariant === 'navy'
      ? 'bg-[#0F1C3F]'
      : effectiveVariant === 'coral'
        ? 'bg-[#F46036]'
        : 'bg-[#5D4BFF]';

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-200 ${bgClass}`}>
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-5 py-4 lg:px-8">
        {/* Zone 1: Brand Logo + Language & Favorites */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[#FFDC5B] rounded-lg"
            aria-label="Petshed Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFDC5B] text-[#0F1C3F] transition-transform duration-150 group-hover:scale-105">
              <PawPrint className="h-5 w-5 fill-current" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              PETSHED
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language between English and Bangla"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-xs font-bold text-[#FFDC5B] transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.language === 'EN' ? 'BN' : 'EN'}
            </button>
            <Link
              href="/adoption?favorites=1"
              aria-label={`Saved pets (${state.favorites.length})`}
              className="relative flex h-9 items-center gap-1.5 rounded-full bg-white/12 px-3 text-xs font-bold text-[#FFDC5B] transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
            >
              <Heart className="h-3.5 w-3.5 fill-[#FFDC5B]" />
              <span className="font-mono tabular-nums">{state.favorites.length}</span>
            </Link>
          </div>
        </div>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === '/dashboard/adopter' && pathname?.startsWith('/dashboard'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#FFDC5B] ${
                  active ? 'text-[#FFDC5B] underline underline-offset-8 decoration-2' : ''
                }`}
              >
                {state.language === 'BN' ? item.bn : item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Donate & Adopt Action Buttons (matching dogcat.com.ua/en) */}
        <div className="flex items-center gap-2.5 shrink-0">
          {isLoggedIn && currentUser && (
            <button
              type="button"
              onClick={logoutUser}
              aria-label={`Log out ${currentUser.fullName}`}
              title={`Signed in as ${currentUser.fullName} — click to log out`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="max-w-[96px] truncate">{currentUser.fullName.split(' ')[0]}</span>
              <LogOut className="h-3.5 w-3.5 text-[#FFDC5B]" />
            </button>
          )}
          <Link
            href="/donate"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-white/12 px-5 py-2.5 text-sm font-semibold text-[#FFDC5B] transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            {state.language === 'BN' ? 'অনুদান' : 'Donate'}
          </Link>
          <Link
            href="/adoption"
            className="inline-flex items-center justify-center rounded-full bg-[#FFDC5B] px-5 py-2.5 text-sm font-bold text-[#0F1C3F] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#ffe478] whitespace-nowrap shrink-0"
          >
            {state.language === 'BN' ? 'দত্তক নিন' : 'Adopt'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/20 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0F1C3F] px-5 py-5">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
              >
                {state.language === 'BN' ? item.bn : item.label}
              </Link>
            ))}
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              About Shelter
            </Link>
            {isLoggedIn && currentUser && (
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  setMobileOpen(false);
                }}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[#FFDC5B] hover:bg-white/10 cursor-pointer"
              >
                <span>Log out ({currentUser.fullName.split(' ')[0]})</span>
                <LogOut className="h-4 w-4" />
              </button>
            )}
            <div className="mt-2 flex items-center gap-3 pt-3 border-t border-white/10">
              <Link
                href="/donate"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-white/15 py-2.5 text-center text-sm font-semibold text-[#FFDC5B]"
              >
                Donate (৳)
              </Link>
              <Link
                href="/adoption"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-[#FFDC5B] py-2.5 text-center text-sm font-bold text-[#0F1C3F]"
              >
                Adopt a Pet
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
