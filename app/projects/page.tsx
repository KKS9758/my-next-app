const projects = [
  {
    id: 1,
    title: '메모 앱',
    desc: 'React + TypeScript + Zustand + React Query로 제작한 메모 관리 앱',
    stack: ['React', 'TypeScript', 'Zustand', 'React Query'],
    color: 'border-blue-200 dark:border-blue-800',
    icon: '📝',
  },
  {
    id: 2,
    title: 'Todo 앱',
    desc: 'useState, 컴포넌트 분리, props 등 React 기초를 익히며 제작한 앱',
    stack: ['React', 'TypeScript'],
    color: 'border-green-200 dark:border-green-800',
    icon: '✅',
  },
  {
    id: 3,
    title: '포트폴리오 페이지',
    desc: 'Next.js App Router + Tailwind CSS로 제작한 포트폴리오 사이트',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    color: 'border-purple-200 dark:border-purple-800',
    icon: '🚀',
  },
  {
    id: 4,
    title: '',
    desc: '',
    stack: ['Java', 'Spring', 'PostgreSQL', 'GeoServer'],
    color: 'border-orange-200 dark:border-orange-800',
    icon: '🏭',
  },
]

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">프로젝트</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">지금까지 만든 프로젝트들이에요.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`p-6 border-2 ${project.color} rounded-xl hover:shadow-md transition-all dark:bg-gray-800`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{project.icon}</span>
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                {project.title}
              </h2>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}