'use client'

import { useState } from 'react'

export default function LikeButton() {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setLiked(!liked)
    setCount(liked ? count - 1 : count + 1)
  }

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all
        ${liked
          ? 'bg-red-50 border-red-400 text-red-500'
          : 'bg-white border-gray-300 text-gray-500 hover:border-red-400'
        }`}
    >
      <span>{liked ? '❤️' : '🤍'}</span>
      <span>{count}</span>
    </button>
  )
}