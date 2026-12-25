import type { Metadata } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PetshedProvider } from '@/lib/petshed-store';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Petshed — Bangladesh Pet Adoption & Shelter System',
  description:
    "Bangladesh's largest animal shelter and pet adoption platform. Adopt rescued dogs and cats, support shelter projects, and manage adoptions across Bangladesh.",
  openGraph: {
    title: 'Petshed — Bangladesh Pet Adoption & Shelter System',
    description:
      "Bangladesh's largest animal shelter and pet adoption platform. Adopt rescued dogs and cats, support shelter projects, and manage adoptions across Bangladesh.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Petshed — Bangladesh Pet Adoption & Shelter System',
    description:
      "Bangladesh's largest animal shelter and pet adoption platform. Adopt rescued dogs and cats, support shelter projects, and manage adoptions across Bangladesh.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#5D4BFF] text-white antialiased">
        <PetshedProvider>{children}</PetshedProvider>
      </body>
    </html>
  );
}
