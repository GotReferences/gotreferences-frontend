import { notFound } from "next/navigation";
import Link from "next/link";

async function fetchProviders(category: string, sub?: string) {
  const res = await fetch("https://gotreferences.org/api/providers", { cache: "no-store" });
  if (!res.ok) return [];
  const all = await res.json();
  return all.filter((p: any) =>
    p.specialties?.some((s: string) =>
      s.toLowerCase().includes(category.toLowerCase()) ||
      (sub && s.toLowerCase().includes(sub.toLowerCase()))
    )
  );
}

async function fetchEncyclopedia(category: string) {
  const res = await fetch("https://gotreferences.org/api/encyclopedia", { cache: "no-store" });
  if (!res.ok) return [];
  const all = await res.json();
  return all.filter((e: any) =>
    e.category.toLowerCase().includes(category.toLowerCase())
  );
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { category: string };
  searchParams: { sub?: string };
}) {
  const { category } = params;
  const sub = searchParams?.sub;
  const providers = await fetchProviders(category, sub);
  const entries = await fetchEncyclopedia(category);

  if (!category) return notFound();

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">
        {sub ? `${sub} Providers` : `${category} Services`}
      </h1>

      {/* AI Intake Shortcut */}
      <div className="mb-6 p-4 border border-blue-300 rounded-md bg-blue-50">
        <h2 className="text-xl font-semibold mb-2">Not sure what you need?</h2>
        <p className="text-gray-700 mb-2">
          Describe your project and let GotReferences AI match you with the right providers.
        </p>
        <Link
          href="/projects/new"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Describe Your Project →
        </Link>
      </div>

      {/* Providers Section */}
      {providers.length > 0 ? (
        <ul className="space-y-4 mb-8">
          {providers.map((p: any) => (
            <li key={p.id} className="p-4 border rounded-md">
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-gray-600 mb-2">{p.bio}</p>
              <Link
                href={`/providers/${p.id}`}
                className="text-blue-600 hover:underline"
              >
                View Profile →
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 mb-8">No providers yet for this category.</p>
      )}

      {/* Encyclopedia Section */}
      {entries.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">Learn More</h2>
          <ul className="space-y-2">
            {entries.map((e: any) => (
              <li key={e.id} className="p-2 border rounded-md">
                <h3 className="text-lg font-semibold">{e.title}</h3>
                <p className="text-gray-600 mb-1">{e.summary}</p>
                <Link
                  href={`/encyclopedia/${e.id}`}
                  className="text-blue-600 hover:underline"
                >
                  Read More →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}