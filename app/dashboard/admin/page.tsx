'use client';

import React, { useMemo, useState } from 'react';
import { Download, Plus, Search, X } from 'lucide-react';
import { PortalShell } from '@/components/PortalShell';
import { usePetshed } from '@/lib/petshed-store';
import { computeAdminAnalytics, formatBdt, formatReportsToCsv } from '@/lib/petshed-logic';
import type { AuditLogEntry, UserRole } from '@/lib/petshed-types';

export default function AdminPortalPage() {
  const {
    state,
    activeAdmin,
    updateUserRole,
    toggleUserStatus,
    publishMonthlyReport,
  } = usePetshed();

  const [activeTab, setActiveTab] = useState<'users' | 'analytics' | 'audit' | 'reports'>('users');
  const [userSearch, setUserSearch] = useState('');
  const [auditFilter, setAuditFilter] = useState<AuditLogEntry['targetType'] | 'All'>('All');
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Publish Report Form State
  const [month, setMonth] = useState('December');
  const [year, setYear] = useState(2026);
  const [donationsBdt, setDonationsBdt] = useState(1620000);
  const [foodMedicineBdt, setFoodMedicineBdt] = useState(860000);
  const [shelterOpsBdt, setShelterOpsBdt] = useState(410000);
  const [sterilizationBdt, setSterilizationBdt] = useState(265000);
  const [animalsArrived, setAnimalsArrived] = useState(58);
  const [animalsAdopted, setAnimalsAdopted] = useState(84);
  const [animalsUnderCare, setAnimalsUnderCare] = useState(586);
  const [summary, setSummary] = useState(
    'Winter Dhaka rescue drive and Gulshan AdoptMe Weekend completed with 84 adoptions.',
  );

  const analytics = useMemo(
    () =>
      computeAdminAnalytics({
        pets: state.pets,
        applications: state.applications,
        adoptions: state.adoptions,
        donations: state.donations,
      }),
    [state.pets, state.applications, state.adoptions, state.donations],
  );

  const filteredUsers = state.users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.fullName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.division.toLowerCase().includes(q)
    );
  });

  const filteredLogs =
    auditFilter === 'All'
      ? state.auditLogs
      : state.auditLogs.filter((l) => l.targetType === auditFilter);

  const handlePublishReport = (e: React.FormEvent) => {
    e.preventDefault();
    publishMonthlyReport({
      month,
      year,
      donationsBdt: Number(donationsBdt),
      foodMedicineBdt: Number(foodMedicineBdt),
      shelterOpsBdt: Number(shelterOpsBdt),
      sterilizationBdt: Number(sterilizationBdt),
      animalsArrived: Number(animalsArrived),
      animalsAdopted: Number(animalsAdopted),
      animalsUnderCare: Number(animalsUnderCare),
      summary: summary.trim(),
    });
    setReportModalOpen(false);
    setActiveTab('reports');
  };

  const handleExportCsv = () => {
    const csv = formatReportsToCsv(state.reports);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'petshed-bangladesh-admin-reports.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const maxDivCount = Math.max(1, ...analytics.byDivision.map((d) => d.count));

  return (
    <PortalShell
      role="admin"
      title={`Admin Portal — ${activeAdmin.fullName}`}
      subtitle="Manage users & roles, inspect Bangladesh shelter analytics, review audit logs, and publish transparent monthly BDT reports."
      activeTab={activeTab}
      onSelectTab={(id) => setActiveTab(id as typeof activeTab)}
      tabs={[
        { id: 'users', label: 'Manage users', count: state.users.length },
        { id: 'analytics', label: 'Analytics' },
        { id: 'audit', label: 'Audit logs', count: state.auditLogs.length },
        { id: 'reports', label: 'Reports', count: state.reports.length },
      ]}
      actionButton={
        <button
          type="button"
          onClick={() => setReportModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFDC5B] px-5 py-2.5 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Publish BDT Report</span>
        </button>
      }
    >
      {/* TAB 1: MANAGE USERS */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
            <input
              type="search"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search user name, email, division..."
              aria-label="Search users"
              className="w-full rounded-xl border border-white/15 bg-white/8 py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/45 focus:border-[#FFDC5B] focus:outline-none"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#131F44]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase text-white/55">
                <tr>
                  <th className="px-4 py-3.5">User</th>
                  <th className="px-4 py-3.5">Phone / Division</th>
                  <th className="px-4 py-3.5">Role</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-white/4">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{u.fullName}</p>
                      <p className="text-xs text-white/60">{u.email}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs text-white/85">{u.phone}</p>
                      <p className="text-xs text-white/55">{u.division}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        aria-label={`Change role for ${u.fullName}`}
                        value={u.role}
                        onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                        className="rounded-lg border border-white/15 bg-[#1D2B58] px-2.5 py-1.5 text-xs font-semibold capitalize text-white"
                      >
                        <option value="adopter">adopter</option>
                        <option value="staff">staff</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs">
                      <span
                        className={
                          u.status === 'Active' ? 'text-[#4ADE80]' : 'text-[#F87171]'
                        }
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => toggleUserStatus(u.id)}
                        className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                      >
                        {u.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono tabular-nums">
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-5">
              <p className="font-sans text-xs text-white/60">Active Shelter Pets</p>
              <p className="mt-2 text-3xl font-extrabold text-white">{analytics.totalPets}</p>
              <p className="font-sans text-xs text-[#FFDC5B] mt-1">
                {analytics.availablePets} ready for adoption
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-5">
              <p className="font-sans text-xs text-white/60">Adoption Applications</p>
              <p className="mt-2 text-3xl font-extrabold text-white">
                {analytics.totalApplications}
              </p>
              <p className="font-sans text-xs text-white/65 mt-1">
                {analytics.pendingApplications} awaiting review
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-5">
              <p className="font-sans text-xs text-white/60">Completed Adoptions</p>
              <p className="mt-2 text-3xl font-extrabold text-[#4ADE80]">
                {analytics.adoptedPetsCount}
              </p>
              <p className="font-sans text-xs text-white/65 mt-1">
                Approval rate: {analytics.approvalRatePct}%
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-5">
              <p className="font-sans text-xs text-white/60">Logged Live Donations</p>
              <p className="mt-2 text-3xl font-extrabold text-[#FFDC5B]">
                {formatBdt(analytics.totalDonationsBdt)}
              </p>
              <p className="font-sans text-xs text-white/65 mt-1">
                {state.donations.length} patron records
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pets by Bangladesh Division */}
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">Pets by Bangladesh Division</h2>
              <div className="space-y-3">
                {analytics.byDivision.map((row) => (
                  <div key={row.division} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>{row.division}</span>
                      <span className="font-mono tabular-nums text-[#FFDC5B]">
                        {row.count} pets
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#5D4BFF]"
                        style={{ width: `${Math.round((row.count / maxDivCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Species Breakdown */}
            <div className="rounded-2xl border border-white/10 bg-[#131F44] p-6 space-y-5">
              <h2 className="font-display text-xl font-bold">Species Distribution</h2>
              <div className="grid grid-cols-2 gap-4 font-mono tabular-nums">
                <div className="rounded-2xl bg-white/6 p-5">
                  <p className="font-sans text-xs text-white/65">Dogs</p>
                  <p className="mt-2 text-4xl font-extrabold text-[#FFDC5B]">
                    {analytics.speciesSplit.dogs}
                  </p>
                  <p className="font-sans text-xs text-white/60 mt-1">
                    {Math.round(
                      (analytics.speciesSplit.dogs / Math.max(1, analytics.totalPets)) * 100,
                    )}
                    % of roster
                  </p>
                </div>
                <div className="rounded-2xl bg-white/6 p-5">
                  <p className="font-sans text-xs text-white/65">Cats</p>
                  <p className="mt-2 text-4xl font-extrabold text-[#F46036]">
                    {analytics.speciesSplit.cats}
                  </p>
                  <p className="font-sans text-xs text-white/60 mt-1">
                    {Math.round(
                      (analytics.speciesSplit.cats / Math.max(1, analytics.totalPets)) * 100,
                    )}
                    % of roster
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Pet', 'Application', 'Appointment', 'User', 'Report', 'Donation'] as const).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setAuditFilter(f)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    auditFilter === f
                      ? 'bg-[#FFDC5B] text-[#0F1C3F]'
                      : 'bg-white/10 text-white hover:bg-white/18'
                  }`}
                >
                  {f}
                </button>
              ),
            )}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#131F44]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase text-white/55">
                <tr>
                  <th className="px-4 py-3.5">Timestamp</th>
                  <th className="px-4 py-3.5">Actor</th>
                  <th className="px-4 py-3.5">Action</th>
                  <th className="px-4 py-3.5">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/4">
                    <td className="px-4 py-3.5 font-mono text-xs text-white/65 whitespace-nowrap tabular-nums">
                      {log.timestamp.replace('T', ' ').slice(0, 16)}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{log.actorName}</p>
                      <p className="text-xs text-white/55 capitalize">{log.actorRole}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#FFDC5B]">{log.action}</p>
                      <p className="font-mono text-[11px] text-white/50">
                        {log.targetType} · {log.targetId}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-white/80 max-w-md">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Export All Reports (CSV)</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#131F44]">
            <table className="w-full text-left text-sm font-mono tabular-nums">
              <thead className="border-b border-white/10 font-sans text-xs uppercase text-white/55">
                <tr>
                  <th className="px-4 py-3.5">Month</th>
                  <th className="px-4 py-3.5 text-right">Donations (BDT)</th>
                  <th className="px-4 py-3.5 text-right">Food & Meds</th>
                  <th className="px-4 py-3.5 text-right">Sterilization</th>
                  <th className="px-4 py-3.5 text-right">Adopted</th>
                  <th className="px-4 py-3.5 text-right">Arrived</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {state.reports.map((rep) => (
                  <tr key={rep.id} className="hover:bg-white/4">
                    <td className="px-4 py-3.5 font-sans font-semibold text-white">
                      {rep.month} {rep.year}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#FFDC5B] font-bold">
                      {formatBdt(rep.donationsBdt)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-white/85">
                      {formatBdt(rep.foodMedicineBdt)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-white/85">
                      {formatBdt(rep.sterilizationBdt)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#4ADE80] font-bold">
                      {rep.animalsAdopted}
                    </td>
                    <td className="px-4 py-3.5 text-right text-white/80">{rep.animalsArrived}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Publish Report Modal */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1128]/80 p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Publish Monthly Financial Report"
        >
          <div className="relative w-full max-w-xl rounded-3xl border border-white/15 bg-[#131F44] p-6 sm:p-8 text-white shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setReportModalOpen(false)}
              aria-label="Close publish report dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-display text-2xl font-bold">Publish Monthly BDT Report</h2>
            <form onSubmit={handlePublishReport} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Month</span>
                  <input
                    type="text"
                    required
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Year</span>
                  <input
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-mono text-white"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Donations Raised (BDT)</span>
                  <input
                    type="number"
                    required
                    value={donationsBdt}
                    onChange={(e) => setDonationsBdt(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-mono text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Food & Medicine (BDT)</span>
                  <input
                    type="number"
                    required
                    value={foodMedicineBdt}
                    onChange={(e) => setFoodMedicineBdt(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-mono text-white"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Shelter Ops (BDT)</span>
                  <input
                    type="number"
                    required
                    value={shelterOpsBdt}
                    onChange={(e) => setShelterOpsBdt(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-mono text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Sterilization (BDT)</span>
                  <input
                    type="number"
                    required
                    value={sterilizationBdt}
                    onChange={(e) => setSterilizationBdt(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-mono text-white"
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Arrived</span>
                  <input
                    type="number"
                    required
                    value={animalsArrived}
                    onChange={(e) => setAnimalsArrived(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-sm font-mono text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Adopted</span>
                  <input
                    type="number"
                    required
                    value={animalsAdopted}
                    onChange={(e) => setAnimalsAdopted(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-sm font-mono text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-white/75">Under Care</span>
                  <input
                    type="number"
                    required
                    value={animalsUnderCare}
                    onChange={(e) => setAnimalsUnderCare(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-sm font-mono text-white"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs text-white/75">Monthly Summary</span>
                <textarea
                  rows={2}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FFDC5B] py-3 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
              >
                Publish Report to Public Website
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
