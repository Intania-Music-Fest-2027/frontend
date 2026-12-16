import type { Metadata } from 'next'
import { Anuphan, Noto_Sans_Thai, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from './providers'

const notoSansThai = Noto_Sans_Thai({
  variable: '--font-noto-sans-thai',
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
})

// Card and button text in the redesigned screens (Figma "Anuphan").
const anuphan = Anuphan({
  variable: '--font-anuphan',
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600'],
})

// Big numbers and Latin labels in the redesigned screens (Figma "Space Grotesk").
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['500', '700'],
})

export const metadata: Metadata = {
  title: 'Intania Music Fest 2027',
  description: 'ลงทะเบียน สะสม Point และรับบัตรเข้างาน Intania Music Fest 2027',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="th"
      className={`dark ${notoSansThai.variable} ${anuphan.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
