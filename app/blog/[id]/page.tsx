export default async function BlogPost({ params }: { params: { id: string } }) {
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/blog/" + params.id, { cache: "no-store" })
  const post = await res.json()

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      {post.featured_image && (
        <img src={post.featured_image} alt={post.title} className="mb-6 rounded" />
      )}
      <article className="prose">{post.content}</article>
    </main>
  )
}
