'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface AdoptAuthModalProps {
  open: boolean;
  onClose: () => void;
  petName?: string;
  redirectPath: string;
}

export function AdoptAuthModal({
  open,
  onClose,
  petName,
  redirectPath,
}: AdoptAuthModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const encodedNext = encodeURIComponent(redirectPath);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C3F]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="adopt-auth-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-2xl bg-white p-7 sm:p-8 text-[#0F1C3F] shadow-2xl"
          >
            {/* Top-left Circular Close Button matching user reference */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close adoption account prompt"
              className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#5D4BFF] text-[#0F1C3F] transition-colors hover:bg-[#5D4BFF]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5D4BFF] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="adopt-auth-modal-title"
              className="font-display text-2xl sm:text-[26px] font-extrabold leading-tight tracking-tight text-[#0F1C3F]"
            >
              Create an account to register your interest in adoption.
            </h2>

            {petName && (
              <p className="mt-2 text-sm text-[#0F1C3F]/65">
                Sign in or create a free Petshed account to apply for {petName}.
              </p>
            )}

            <div className="mt-6 space-y-3">
              <Link
                href={`/register?next=${encodedNext}`}
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-full bg-[#0F1C3F] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1c2f63]"
              >
                Create an account
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-full border border-[#0F1C3F]/35 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F1C3F] transition-colors hover:bg-[#F5F4FF] cursor-pointer"
              >
                Not just yet
              </button>
            </div>

            <p className="mt-6 text-center text-base text-[#0F1C3F]">
              Already have an account?{' '}
              <Link
                href={`/login?next=${encodedNext}`}
                onClick={onClose}
                className="font-semibold text-[#0F1C3F] underline underline-offset-4 hover:text-[#5D4BFF]"
              >
                Log in here
              </Link>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
