import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* 히어로 섹션 */}
      <section className="py-20 flex flex-col items-center text-center gap-6">
        <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-5xl">
          👨‍💻
        </div>
        <div>
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-3">
            안녕하세요!
          </h1>
          <p className="text-xl text-blue-600 dark:text-blue-400 font-medium">
            풀스택 개발자를 꿈꾸는 개발자입니다
          </p>
        </div>
        <p className="text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
          Java/Spring 백엔드 개발자로 일하면서 React, Next.js를 공부하고 있어요.
          새로운 기술을 배우고 적용하는 것을 좋아합니다.
        </p>
        <div className="flex gap-4">
          <Link
            href="/projects"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            프로젝트 보기
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:border-blue-400 transition-colors font-medium"
          >
            소개 보기
          </Link>
        </div>
      </section>

      {/* 기술 스택 섹션 */}
      <section className="py-12 border-t border-gray-100 dark:border-gray-800">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
          기술 스택
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Java / Spring', icon: '☕', color: 'bg-orange-50 dark:bg-orange-900/20' },
            { name: 'React', icon: '⚛️', color: 'bg-blue-50 dark:bg-blue-900/20' },
            { name: 'Next.js', icon: '▲', color: 'bg-gray-50 dark:bg-gray-800' },
            { name: 'TypeScript', icon: '🔷', color: 'bg-blue-50 dark:bg-blue-900/20' },
            { name: 'PostgreSQL', icon: '🐘', color: 'bg-indigo-50 dark:bg-indigo-900/20' },
            { name: 'Tailwind CSS', icon: '🎨', color: 'bg-cyan-50 dark:bg-cyan-900/20' },
            { name: 'Zustand', icon: '🐻', color: 'bg-yellow-50 dark:bg-yellow-900/20' },
            { name: 'GeoServer', icon: '🗺️', color: 'bg-green-50 dark:bg-green-900/20' },
          ].map((tech) => (
            <div
              key={tech.name}
              className={`${tech.color} p-4 rounded-xl flex flex-col items-center gap-2 border border-gray-100 dark:border-gray-700`}
            >
              <span className="text-3xl">{tech.icon}</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}