export async function getServerSideProps({ params }) {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_BACKEND_BASE + '/api/blog/' + params.slug)
    const post = await res.json()
    return { props: { post } }
  } catch (err) {
    console.error('Error fetching blog post', err)
    return { props: { post: null } }
  }
}

export default function BlogPost({ post }) {
  if (!post) {
    return (
      <main className="max-w-3xl mx-auto py-10">
        <h1 className="text-2xl font-bold mb-4">Post not found</h1>
        <p className="text-gray-600">The blog post could not be loaded.</p>
      </main>
    )
  }

  return (
    <main className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">{post.seo_title || post.title}</h1>
      {post.featured_image && (
        <img src={post.featured_image} alt={post.title} className="mb-6 rounded" />
      )}
      <article className="prose max-w-none">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </main>
  )
}
