import Link from 'next/link'

const posts = [
  { id: 1, title: 'Next.js 시작하기', desc: 'App Router 기초 학습' },
  { id: 2, title: 'Tailwind CSS 입문', desc: '유틸리티 클래스 방식 이해' },
  { id: 3, title: 'TypeScript 적용', desc: 'React + TS 패턴 학습' },
]

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-6">블로그</h1>
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className="block p-5 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all"
          >
            <h2 className="text-xl font-semibold text-gray-800">{post.title}</h2>
            <p className="mt-1 text-gray-500">{post.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}