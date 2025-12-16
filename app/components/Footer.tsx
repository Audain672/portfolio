"use client"
import Link from 'next/link'

export default function Footer(){
  return (
    <footer className="mt-12 py-8 text-sm text-gray-400">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div>Designed with Next.js • © NGEUKEU MELI Audain</div>
        <div className="flex gap-4">
          <Link href="https://github.com/" className="hover:text-white">GitHub</Link>
          <Link href="https://linkedin.com/" className="hover:text-white">LinkedIn</Link>
        </div>
      </div>
    </footer>
  )
}
