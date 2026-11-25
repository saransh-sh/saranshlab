import type { Metadata, Viewport } from 'next';
import { Figtree, IBM_Plex_Mono, Inter } from 'next/font/google';
import { LenisProvider } from '@/components/providers/LenisProvider';
import { profileData, socialLinks } from '@/data/profile';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#05070D',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(profileData.domain),
  title: {
    default: `${profileData.displayName} — ${profileData.roleTag}`,
    template: `%s | ${profileData.displayName}`,
  },
  description: profileData.heroIntro,
  keywords: [
    profileData.displayName,
    'Software Engineer',
    'Full-Stack Developer',
    'AI Builder',
    'Backend Engineering',
    'FastAPI',
    'Next.js',
    'TypeScript',
    'Medi-Caps University',
    'Indore',
  ],
  authors: [{ name: profileData.displayName, url: profileData.domain }],
  creator: profileData.displayName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: profileData.domain,
    siteName: profileData.brandMark,
    title: `${profileData.displayName} — ${profileData.headline}`,
    description: profileData.heroIntro,
    images: [
      {
        url: profileData.portrait.src,
        width: profileData.portrait.width,
        height: profileData.portrait.height,
        alt: profileData.portrait.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profileData.displayName} — ${profileData.roleTag}`,
    description: profileData.heroIntro,
    images: [profileData.portrait.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profileData.displayName,
  url: profileData.domain,
  email: `mailto:${profileData.email}`,
  jobTitle: profileData.cvTagline,
  description: profileData.profileSummary,
  image: `${profileData.domain}${profileData.portrait.src}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Indore',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: profileData.education.institution,
  },
  sameAs: socialLinks
    .filter((link) => link.id !== 'portfolio')
    .map((link) => link.url),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
