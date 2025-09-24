import { notFound } from "next/navigation";
import { Provider } from "@/lib/types";

async function fetchProvider(id: string): Promise<Provider | null> {
  try {
    const res = await fetch(`https://gotreferences.org/api/providers/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function ProviderDetail({ params }: { params: { id: string } }) {
  const provider = await fetchProvider(params.id);
  if (!provider) return notFound();

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
      <p className="text-gray-600 mb-4">{provider.bio}</p>
      {provider.specialties && (
        <p className="text-sm mb-2">Specialties: {provider.specialties.join(", ")}</p>
      )}
      {provider.reviews && provider.reviews.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Reviews</h2>
          <ul className="space-y-2">
            {provider.reviews.map((r) => (
              <li key={r.id} className="p-2 border rounded-md">
                <p className="font-semibold">{r.author_name || "Anonymous"}</p>
                <p className="text-gray-600">{r.content}</p>
                <p className="text-sm text-gray-500">Rating: {r.rating}/5</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}