import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 shadow bg-white sticky top-0 z-10">
        <div className="text-xl font-bold">GotReferences</div>
        <nav className="space-x-6">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/services">Services</Link>
          <Link href="/dashboard">Dashboard</Link>
        </nav>
        <div>
          <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Sign in</Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gray-100 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Ideas, Solutions & Inspiration for Every Project</h1>
        <p className="text-lg text-gray-600 mb-6">
          GotReferences is where people learn, share, and professionals earn credibility.
        </p>
        <div className="space-x-4">
          <Link href="/blog" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Explore Blog</Link>
          <Link href="/projects/new" className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300">Start Your Project</Link>
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section className="py-12 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-6">From the Blog</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* TODO: Replace with API data */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="h-40 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="font-bold mb-2">Sample Post 1</h3>
              <p className="text-gray-600 text-sm">Short excerpt goes here...</p>
            </div>
          </div>
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="h-40 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="font-bold mb-2">Sample Post 2</h3>
              <p className="text-gray-600 text-sm">Short excerpt goes here...</p>
            </div>
          </div>
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="h-40 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="font-bold mb-2">Sample Post 3</h3>
              <p className="text-gray-600 text-sm">Short excerpt goes here...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contributor Strip */}
      <section className="bg-blue-50 py-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">Knowledge Builds Credibility</h2>
        <p className="text-gray-600 mb-6">Our top contributors share insights, guides, and solutions every week.</p>
        <div className="flex justify-center space-x-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Jane Doe</h3>
            <p className="text-sm text-gray-600">Licensed Contractor • 12 posts • 220 upvotes</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">John Smith</h3>
            <p className="text-sm text-gray-600">Architect • 8 posts • 145 upvotes</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-6">Explore by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          {['Construction','Licensing','Legal','Design','DIY'].map(cat => (
            <Link key={cat} href={'/blog?category='+cat} className="bg-gray-100 p-6 rounded-lg hover:bg-gray-200">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Inspiration */}
      <section className="bg-gray-50 py-12 text-center">
        <h2 className="text-2xl font-semibold mb-4">See What Others Are Building</h2>
        <p className="text-gray-600 mb-6">Real projects, real inspiration.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 max-w-6xl mx-auto">
          <div className="bg-white shadow rounded h-40"></div>
          <div className="bg-white shadow rounded h-40"></div>
          <div className="bg-white shadow rounded h-40"></div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-6 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <h3 className="font-bold mb-2">1. Learn</h3>
            <p className="text-gray-600">Read guides and case studies in the blog.</p>
          </div>
          <div className="p-4">
            <h3 className="font-bold mb-2">2. Plan</h3>
            <p className="text-gray-600">Define your project and explore solutions.</p>
          </div>
          <div className="p-4">
            <h3 className="font-bold mb-2">3. Connect</h3>
            <p className="text-gray-600">Find and work with trusted providers.</p>
          </div>
        </div>
      </section>

      {/* Recent Blog Feed */}
      <section className="py-12 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-6">Latest Articles</h2>
        <ul>
          {/* TODO: Replace with API data */}
          <li className="mb-4">
            <Link href="/blog/test-post" className="text-blue-600 hover:underline text-lg">Test Blog Post</Link>
            <p className="text-gray-600 text-sm">Excerpt goes here...</p>
          </li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <p>© GotReferences 2025</p>
        <div className="mt-2 space-x-4">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </footer>
    </main>
  )
}
