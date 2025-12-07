import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Academics at Risk e.V.',
  description: 'Supporting academics at risk worldwide',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
