import { NextResponse } from 'next/server'

const posts = [
  { id: 1, title: 'Next.js 시작하기', content: 'App Router 기초 학습', author: '김철수' },
  { id: 2, title: 'Tailwind CSS 입문', content: '유틸리티 클래스 방식 이해', author: '이영희' },
  { id: 3, title: 'TypeScript 적용', content: 'React + TS 패턴 학습', author: '박민준' },
]

// GET /api/posts
export async function GET() {
  return NextResponse.json(posts)
}

// POST /api/posts
export async function POST(request: Request) {
  const body = await request.json()

  if (!body.title || !body.content) {
    return NextResponse.json(
      { error: '제목과 내용을 입력해주세요' },
      { status: 400 }
    )
  }

  const newPost = {
    id: Date.now(),
    title: body.title,
    content: body.content,
    author: body.author ?? '익명',
  }

  posts.push(newPost)
  return NextResponse.json(newPost, { status: 201 })
}