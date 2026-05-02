import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Sanyi Diriba - Developer, Founder & Content Creator',
  description: 'Portfolio of Sanyi Diriba - Full-Stack Developer, AI Enthusiast, Founder with 7M+ views. Building amazing web solutions for businesses.',
  keywords: 'developer, portfolio, web development, founder, tech content creator',
  openGraph: {
    title: 'Sanyi Diriba - Developer & Founder',
    description: 'Full-Stack Developer, AI Enthusiast, Content Creator with 7M+ views and 40K+ followers',
    type: 'website',
    locale: 'en_US',
  },
  icons: {
    icon: [
      {
        url: '/icon.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.jpg',
        type: 'image/jpg',
      },
    ],
    apple: '/icon.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
