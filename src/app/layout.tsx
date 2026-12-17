import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from './providers'

// Big numbers and Latin labels in the redesigned screens (Figma "Space Grotesk").
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['500', '700'],
})

const chulalongkorn = localFont({
  variable: '--font-chulalongkorn',
  src: [
    { path: '../../public/fonts/chula/CHULALONGKORNReg.otf', weight: '400', style: 'normal' },
    { path: '../../public/fonts/chula/CHULALONGKORNBold.otf', weight: '700', style: 'normal' },
  ],
})

export const metadata: Metadata = {
  title: 'Intania Music Fest 2027',
  description: 'ลงทะเบียน สะสม Point และรับบัตรเข้างาน Intania Music Fest 2027',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="th"
      className={`dark ${spaceGrotesk.variable} ${chulalongkorn.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
