"use client"
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8">
      <nav className="glass glass-border backdrop-blur-md mx-auto max-w-6xl px-4 py-3 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="#" className="text-sm font-semibold tracking-wide">
            <span className="text-white">NGEUKEU MELI Audain</span>
          </Link>
          <span className="ml-2 text-xs text-muted-foreground text-gray-400">Architecting robust software &amp; Engineering AI solutions</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="#about" className="text-sm text-gray-300 hover:text-white">About</a>
          <a href="#stack" className="text-sm text-gray-300 hover:text-white">Stack</a>
          <a href="#projects" className="text-sm text-gray-300 hover:text-white">Projects</a>
          <a href="#contact" className="text-sm text-gray-300 hover:text-white">Contact</a>
        </div>

        <div className="md:hidden">
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="p-2 rounded-md bg-transparent border border-transparent hover:bg-white/3">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="stroke-current text-white">
              <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="mt-3 md:hidden mx-auto max-w-3xl px-4">
          <div className="glass p-4 rounded-lg flex flex-col gap-3">
            <a href="#about" onClick={() => setOpen(false)} className="py-2">About</a>
            <a href="#stack" onClick={() => setOpen(false)} className="py-2">Stack</a>
            <a href="#projects" onClick={() => setOpen(false)} className="py-2">Projects</a>
            <a href="#contact" onClick={() => setOpen(false)} className="py-2">Contact</a>
          </div>
        </div>
      )}
    </header>
  )
}
