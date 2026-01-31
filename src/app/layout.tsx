import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Providers } from '@/components/providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Ultimate Facts - Reality > Revelation',
    template: '%s | Ultimate Facts',
  },
  description: 'Community-driven responses to religious claims, backed by evidence',
  keywords: ['facts', 'evidence', 'claims', 'religion', 'science'],
  authors: [{ name: 'Ultimate Facts' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ultimatefacts.com',
    siteName: 'Ultimate Facts',
    title: 'Ultimate Facts - Reality > Revelation',
    description: 'Community-driven responses to religious claims, backed by evidence',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ultimate Facts',
    description: 'Community-driven responses to religious claims, backed by evidence',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
