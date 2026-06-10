import { notFound } from 'next/navigation'
import LikeButton from '../../components/LikeButton'

type Post = {
  id: number
  title: string
  body: string
}

type Props = {
  params: Promise<{ id: string }>
}

async function getPost(id: string): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  if (!res.ok) notFound()
  return res.json()
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params
  const post = await getPost(id)

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
      <p className="text-gray-500 mb-6">포스트 ID: {post.id}</p>
      <p className="text-gray-700 leading-relaxed mb-8">{post.body}</p>
      <LikeButton />
    </div>
  )
}