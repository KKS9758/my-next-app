'use client'

type Props = {
  error: Error
  reset: () => void
}

export default function Error({ error, reset }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <p className="text-6xl">😢</p>
      <h2 className="text-2xl font-bold text-gray-800">문제가 발생했어요</h2>
      <p className="text-gray-500">{error.message}</p>
      <button
        onClick={reset}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        다시 시도
      </button>
    </div>
  )
}