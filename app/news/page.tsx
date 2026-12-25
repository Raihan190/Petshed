'use client';

import React, { Suspense, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { X } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { NEWS_ARTICLES } from '@/lib/petshed-seed';
import type { NewsArticle } from '@/lib/petshed-types';

const CATEGORIES = ['All', 'Adoption Event', 'Rescue Story', 'Guide', 'Award'] as const;

function NewsContent() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get('article');
  const initialArticle = NEWS_ARTICLES.find((a) => a.slug === initialSlug) ?? null;

  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(initialArticle);

  const visible =
    category === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === category);

  return (
    <main className="mx-auto max-w-[1380px] px-5 py-12 lg:px-8 lg:py-16 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold">News & Events</h1>
          <p className="text-base sm:text-lg text-white/85">
            Rescue updates, Dhaka AdoptMe Days festivals, and practical care guides for Bangladeshi
            pet parents.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#FFDC5B] text-[#0F1C3F]'
                  : 'bg-white/12 text-white hover:bg-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((article) => (
          <article
            key={article.id}
            className="flex flex-col overflow-hidden rounded-[32px] bg-[#131F44] border border-white/10"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#FFDC5B]">
                  {article.category} · {article.date}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-white">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{article.excerpt}</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="rounded-full bg-[#FFDC5B] px-6 py-2.5 text-sm font-bold text-[#0F1C3F] hover:bg-[#ffe478] cursor-pointer"
                >
                  Read full story
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C3F]/80 p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[32px] bg-white text-[#0F1C3F] shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1C3F]/85 text-white hover:bg-[#0F1C3F] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-7 sm:p-9 space-y-4">
              <p className="text-xs font-bold text-[#5D4BFF]">
                {selectedArticle.category} · {selectedArticle.date}
              </p>
              <h2 className="font-display text-3xl font-extrabold leading-tight">
                {selectedArticle.title}
              </h2>
              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#0F1C3F]/80">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-[#5D4BFF] text-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1380px] px-5 py-20 text-center text-white/80">
            Loading Petshed news...
          </div>
        }
      >
        <NewsContent />
      </Suspense>
      <Footer />
    </div>
  );
}
