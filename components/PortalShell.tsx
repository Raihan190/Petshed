'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Heart,
  PawPrint,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { UserRole } from '@/lib/petshed-types';

export interface PortalTabItem {
  id: string;
  label: string;
  count?: number;
}

interface PortalShellProps {
  role: UserRole;
  title: string;
  subtitle: string;
  tabs: PortalTabItem[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  actionButton?: React.ReactNode;
  children: React.ReactNode;
}

const ROLE_LINKS: { role: UserRole; label: string; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { role: 'adopter', label: 'Adopter', href: '/dashboard/adopter', icon: Heart },
  { role: 'staff', label: 'Staff', href: '/dashboard/staff', icon: Users },
  { role: 'admin', label: 'Admin', href: '/dashboard/admin', icon: ShieldCheck },
];

export function PortalShell({
  role,
  title,
  subtitle,
  tabs,
  activeTab,
  onSelectTab,
  actionButton,
  children,
}: PortalShellProps) {
  return (
    <div className="min-h-screen bg-[#0D1633] text-white flex flex-col lg:flex-row">
      {/* Left Workspace Sidebar */}
      <aside className="w-full lg:w-[270px] shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0A1128] p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFDC5B] text-[#0F1C3F]">
                <PawPrint className="h-5 w-5 fill-current" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">PETSHED</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-white/65 hover:text-[#FFDC5B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Site</span>
            </Link>
          </div>

          {/* Direct Role Switcher (No Auth Wall) */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45 px-2">
              Workspace Role
            </p>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-1.5">
              {ROLE_LINKS.map((item) => {
                const Icon = item.icon;
                const active = item.role === role;
                return (
                  <Link
                    key={item.role}
                    href={item.href}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#5D4BFF] text-white'
                        : 'text-white/70 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#FFDC5B]' : ''}`} />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Section Navigation Tabs */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45 px-2">
              Sections
            </p>
            <nav aria-label={`${role} sections`} className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FFDC5B] text-[#0F1C3F] font-bold'
                        : 'text-white/75 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {typeof tab.count === 'number' && (
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          active ? 'text-[#0F1C3F]/80' : 'text-white/50'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="hidden lg:block mb-10 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/70 space-y-1">
          <p className="font-semibold text-white">Petshed Bangladesh</p>
          <p>Dhaka · Chattogram · Sylhet</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="border-b border-white/10 bg-[#0D1633]/90 px-6 py-5 lg:px-10">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-white/55">
                Petshed System / {role.charAt(0).toUpperCase() + role.slice(1)} Portal
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                {title}
              </h1>
              <p className="text-sm text-white/70 mt-0.5">{subtitle}</p>
            </div>
            {actionButton && <div className="shrink-0">{actionButton}</div>}
          </div>
        </header>

        <main className="flex-1 px-6 py-7 lg:px-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
