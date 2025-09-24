import Link from 'next/link'

export async function getServerSideProps() {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_BACKEND_BASE + '/api/blog')
    const posts = await res.json()
    return { props: { posts } }
  } catch (err) {
    console.error('Error fetching blog posts', err)
    return { props: { posts: [] } }
  }
}

export default function BlogIndex({ posts }) {
  return (
    <main className="max-w-4xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      {posts.length === 0 && <p className="text-gray-600">No posts available yet.</p>}
      <ul>
        {posts.map(post => (
          <li key={post.id} className="mb-6">
            <Link href={'/blog/' + post.slug} className="text-blue-600 text-xl hover:underline">
              {post.seo_title || post.title}
            </Link>
            <p className="text-gray-600">{post.seo_description || ''}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
