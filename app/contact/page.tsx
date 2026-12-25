'use client';

import React, { useState } from 'react';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { usePetshed } from '@/lib/petshed-store';
import { isValidBangladeshPhone } from '@/lib/petshed-logic';

const LOCATIONS = [
  {
    name: 'Purbachal Main Sanctuary (Dhaka)',
    address: 'Purbachal, Dhaka',
    hours: 'Daily 10:00 AM – 6:00 PM BST',
  },
  {
    name: 'Gulshan-2 Adoption Lounge (Dhaka)',
    address: 'Gulshan, Dhaka',
    hours: 'Tue – Sun, 11:00 AM – 7:00 PM BST',
  },
  {
    name: 'Chattogram Rescue Wing',
    address: 'Nasirabad, Chattogram',
    hours: 'Sat – Thu, 10:00 AM – 5:30 PM BST',
  },
  {
    name: 'Sylhet Foster Coordination Hub',
    address: 'Zindabazar, Sylhet',
    hours: 'Sat – Thu, 10:30 AM – 5:00 PM BST',
  },
];

export default function ContactPage() {
  const { submitContactInquiry } = usePetshed();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Adoption Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim() && !isValidBangladeshPhone(phone)) {
      setError('Please enter a valid Bangladesh mobile number (+880 1XXX-XXXXXX).');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }
    submitContactInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />

      <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-12">
        <div className="space-y-3">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold">Contact us</h1>
          <p className="max-w-2xl text-base sm:text-lg text-white/85">
            Reach our Dhaka HQ, Purbachal Sanctuary, or regional rescue coordinators across
            Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-6 rounded-[36px] bg-white p-7 sm:p-10 text-[#0F1C3F] shadow-2xl">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFDC5B] text-[#0F1C3F]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="font-display text-3xl font-extrabold">Sample inquiry saved</h2>
                <p className="text-sm text-[#0F1C3F]/75 max-w-md mx-auto">
                  The demo saved this inquiry in your browser.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full bg-[#5D4BFF] px-7 py-3 text-sm font-bold text-white hover:bg-[#4B3AE6] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-3xl font-extrabold">Send a message</h2>
                <p className="text-sm text-[#0F1C3F]/70">
                  Questions about adopting, volunteering, corporate sponsorship, or reporting an
                  injured stray in Bangladesh.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Full name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Email *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com.bd"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Bangladesh Phone (+880)</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1711-000000"
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm font-mono focus:border-[#5D4BFF] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Topic</span>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                    >
                      <option>Adoption Inquiry</option>
                      <option>Emergency Rescue (Dhaka/BD)</option>
                      <option>Volunteering & Fostering</option>
                      <option>Corporate Enclosure Sponsorship</option>
                      <option>Donations & BDT Receipts</option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Message *</span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your location in Bangladesh and how we can help..."
                    className="w-full rounded-xl border border-[#0F1C3F]/15 px-3.5 py-2.5 text-sm focus:border-[#5D4BFF] focus:outline-none"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-sm font-semibold text-[#DC2626]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F46036] py-3.5 text-base font-bold text-white hover:bg-[#e14f26] transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Bangladesh Branches */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[32px] bg-[#FFDC5B] p-6 sm:p-8 text-[#0F1C3F] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider">Demo contact form</p>
              <p className="text-sm font-medium">Sample inquiries are saved in this browser.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LOCATIONS.map((loc) => (
                <div
                  key={loc.name}
                  className="rounded-[28px] bg-[#131F44] p-5 space-y-2.5 border border-white/10"
                >
                  <h3 className="font-display text-lg font-bold text-[#FFDC5B]">{loc.name}</h3>
                  <p className="flex items-start gap-2 text-xs text-white/85">
                    <MapPin className="h-4 w-4 shrink-0 text-[#FFDC5B]" />
                    <span>{loc.address}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs text-white/75">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-white/60" />
                    <span>{loc.hours}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
