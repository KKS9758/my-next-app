export default function AboutPage() {
  const experiences = [
    {
      period: '2024 ~ 현재',
      company: '씨이엔코퍼레이션(주)',
      role: '백엔드 개발자',
      desc: 'Java/Spring 개발, PostgreSQL, GeoServer 관리',
    },
  ]

  const studies = [
    { title: 'React 완성', desc: 'useState, Router, Zustand, React Query, TypeScript' },
    { title: 'Next.js 학습', desc: 'App Router, SSR, API Routes, Tailwind CSS' },
    { title: '정보처리기사 준비', desc: '국가기술자격증 취득 준비 중' },
  ]

  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">소개</h1>

      {/* 경력 섹션 */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-4">
          💼 경력
        </h2>
        <div className="flex flex-col gap-4">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="p-5 border border-gray-200 dark:border-gray-700 rounded-xl dark:bg-gray-800"
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-gray-800 dark:text-white">{exp.company}</h3>
                <span className="text-sm text-blue-500 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                  {exp.period}
                </span>
              </div>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-2">{exp.role}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 학습 섹션 */}
      <section>
        <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-4">
          📚 학습 현황
        </h2>
        <div className="flex flex-col gap-3">
          {studies.map((study) => (
            <div
              key={study.title}
              className="flex items-start gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-xl dark:bg-gray-800"
            >
              <span className="text-green-500 mt-0.5">✓</span>
              <div>
                <p className="font-medium text-gray-800 dark:text-white">{study.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{study.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}