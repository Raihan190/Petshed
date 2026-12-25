'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Mail, MapPin, PawPrint } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#4E3DF2] text-white border-t border-white/12">
      <div className="mx-auto max-w-[1380px] px-5 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFDC5B] text-[#0F1C3F]">
                <PawPrint className="h-6 w-6 fill-current" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight">PETSHED</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/80 max-w-xs">
              The biggest pet adoption and rescue shelter network in Bangladesh. Serving Dhaka,
              Chattogram, Sylhet, and all 8 divisions.
            </p>
            <p className="text-xs text-white/60">© 2026 Petshed Bangladesh Foundation</p>
          </div>

          {/* Public Pages */}
          <div>
            <h3 className="font-display text-base font-bold text-[#FFDC5B] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/adoption" className="hover:text-[#FFDC5B] transition-colors">
                  Adopt a pet
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#FFDC5B] transition-colors">
                  Tail projects
                </Link>
              </li>
              <li>
                <Link href="/how-to-help" className="hover:text-[#FFDC5B] transition-colors">
                  How to help
                </Link>
              </li>
              <li>
                <Link href="/reports" className="hover:text-[#FFDC5B] transition-colors">
                  Financial reports (BDT)
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFDC5B] transition-colors">
                  About shelter
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFDC5B] transition-colors">
                  Contacts
                </Link>
              </li>
            </ul>
          </div>

          {/* System Portals */}
          <div>
            <h3 className="font-display text-base font-bold text-[#FFDC5B] mb-4">
              Shelter System
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/dashboard/adopter" className="hover:text-[#FFDC5B] transition-colors">
                  Adopter Portal
                </Link>
              </li>
              <li>
                <Link href="/dashboard/staff" className="hover:text-[#FFDC5B] transition-colors">
                  Staff Management Portal
                </Link>
              </li>
              <li>
                <Link href="/dashboard/admin" className="hover:text-[#FFDC5B] transition-colors">
                  Admin Oversight & Analytics
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#FFDC5B] transition-colors">
                  Login UI Template
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#FFDC5B] transition-colors">
                  Registration UI Template
                </Link>
              </li>
            </ul>
          </div>

          {/* Bangladesh Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-[#FFDC5B]">Bangladesh HQ</h3>
            <div className="space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#FFDC5B]" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <Link
                href="/contact"
                className="flex items-center gap-2.5 hover:text-[#FFDC5B] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FFDC5B]" />
                <span>Contact form</span>
              </Link>
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F] hover:scale-105 transition-transform cursor-pointer"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70">
          <div className="flex items-center gap-4">
            <span>Bangladesh Animal Welfare Charter</span>
            <span aria-hidden="true">·</span>
            <span>Transparent Monthly BDT Audits</span>
          </div>
          <div>Open daily 10:00 AM – 6:00 PM BST (Dhaka, Chattogram & Sylhet)</div>
        </div>
      </div>
    </footer>
  );
}
