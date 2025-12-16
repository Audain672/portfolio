import type { Metadata } from 'next'
import './globals.css'
import Navbar from './components/Navbar'

export const metadata: Metadata = {
  title: "NGEUKEU MELI Audain — Portfolio",
  description: "Architecting robust software & Engineering AI solutions.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-grid antialiased">
        <Navbar />
        <div className="pt-20">{children}</div>
      </body>
    </html>
  )
}
