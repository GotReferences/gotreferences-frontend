import Link from "next/link";
import { Provider } from "@/lib/types";

async function fetchProviders(): Promise<Provider[]> {
  try {
    const res = await fetch("https://gotreferences.org/api/providers", {
      cache: "no-store",
    });
    return res.json();
  } catch {
    return [];
  }
}

export default async function ProvidersIndex() {
  const providers = await fetchProviders();

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Service Providers</h1>
      <p className="mb-6 text-gray-600">
        Browse verified providers across industries. Click a provider to see full profile, specialties, and reviews.
      </p>
      {providers.length > 0 ? (
        <ul className="space-y-6">
          {providers.map((p) => (
            <li key={p.id} className="p-4 border rounded-md">
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-gray-600 mb-2">{p.bio}</p>
              {p.specialties && (
                <p className="text-sm text-gray-500 mb-2">
                  Specialties: {p.specialties.join(", ")}
                </p>
              )}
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
        <p className="text-gray-600">No providers available yet.</p>
      )}
    </main>
  );
}