'use client'

import Link from 'next/link'
import { useState } from 'react'
import DarkModeToggle from './DarkModeToggle'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-gray-900 text-white px-6 py-4">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-400 hover:text-blue-300">
          ⚡ My Next App
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="hover:text-blue-400 transition-colors">홈</Link>
          <Link href="/about" className="hover:text-blue-400 transition-colors">소개</Link>
          <Link href="/projects" className="hover:text-blue-400 transition-colors">프로젝트</Link>
          <Link href="/blog" className="hover:text-blue-400 transition-colors">블로그</Link>
          <DarkModeToggle />
        </div>

        <div className="md:hidden flex items-center gap-3">
          <DarkModeToggle />
          <button
            className="text-white text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 mt-4 px-2">
          <Link href="/" className="hover:text-blue-400 transition-colors" onClick={() => setMenuOpen(false)}>홈</Link>
          <Link href="/about" className="hover:text-blue-400 transition-colors" onClick={() => setMenuOpen(false)}>소개</Link>
          <Link href="/projects" className="hover:text-blue-400 transition-colors" onClick={() => setMenuOpen(false)}>프로젝트</Link>
          <Link href="/blog" className="hover:text-blue-400 transition-colors" onClick={() => setMenuOpen(false)}>블로그</Link>
        </div>
      )}
    </nav>
  )
}