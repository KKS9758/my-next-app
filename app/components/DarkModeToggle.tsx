'use client'

import { useState, useEffect } from 'react'

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <button
      onClick={() => setDark(!dark)}
      className="text-xl px-2 py-1 rounded-lg hover:bg-gray-700 transition-colors"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  )
}