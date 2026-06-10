import { NextResponse } from 'next/server'

const posts = [
  { id: 1, title: 'Next.js 시작하기', content: 'App Router 기초 학습', author: '김철수' },
  { id: 2, title: 'Tailwind CSS 입문', content: '유틸리티 클래스 방식 이해', author: '이영희' },
  { id: 3, title: 'TypeScript 적용', content: 'React + TS 패턴 학습', author: '박민준' },
]

type Props = {
  params: Promise<{ id: string }>
}

// GET /api/posts/1
export async function GET(_request: Request, { params }: Props) {
  const { id } = await params
  const post = posts.find((p) => p.id === Number(id))

  if (!post) {
    return NextResponse.json(
      { error: '포스트를 찾을 수 없어요' },
      { status: 404 }
    )
  }

  return NextResponse.json(post)
}

// DELETE /api/posts/1
export async function DELETE(_request: Request, { params }: Props) {
  const { id } = await params
  const index = posts.findIndex((p) => p.id === Number(id))

  if (index === -1) {
    return NextResponse.json(
      { error: '포스트를 찾을 수 없어요' },
      { status: 404 }
    )
  }

  posts.splice(index, 1)
  return NextResponse.json({ message: '삭제 완료' })
}