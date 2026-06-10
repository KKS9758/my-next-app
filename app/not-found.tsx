import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <p className="text-8xl font-bold text-gray-200">404</p>
      <h2 className="text-2xl font-bold text-gray-800">페이지를 찾을 수 없어요</h2>
      <p className="text-gray-500">요청하신 페이지가 존재하지 않아요.</p>
      <Link
        href="/"
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        홈으로 돌아가기
      </Link>
    </div>
  )
}