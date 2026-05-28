import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist-sans'
})
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Cyplesystem | Smart Space Intelligence Platform',
  description: 'Cyplesystem transforms physical environments into real-time, AI-powered operational intelligence systems. See everything. Understand everything. Predict everything.',
  keywords: ['space intelligence', 'AI analytics', 'real-time monitoring', 'enterprise', 'occupancy intelligence', 'smart buildings'],
  authors: [{ name: 'Cyplesystem' }],
  openGraph: {
    title: 'Cyplesystem | Smart Space Intelligence Platform',
    description: 'Transform buildings into living, adaptive systems with AI-powered real-time intelligence.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a14',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
