import Link from "next/link"

export default async function BlogPage() {
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/blog", { cache: "no-store" })
  const posts = await res.json()

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <ul className="space-y-4">
        {posts.map((post: any) => (
          <li key={post.id} className="border-b pb-4">
            <Link href={/blog/} className="text-xl text-blue-600 hover:underline">
              {post.title}
            </Link>
            <p className="text-gray-600">{post.seo_description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
