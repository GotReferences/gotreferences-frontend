import Link from "next/link";

async function fetchProjects() {
  const res = await fetch("http://localhost:3000/api/projects", {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function ProjectsIndex() {
  const projects = await fetchProjects();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>
      {projects.length === 0 ? (
        <p className="text-gray-500">No projects yet. Submit one to get started!</p>
      ) : (
        <ul className="space-y-4">
          {projects.map((p: any) => (
            <li key={p.id} className="p-4 border rounded-md">
              <h2 className="text-xl font-semibold mb-1">{p.category || "Uncategorized"}</h2>
              <p className="text-gray-700 mb-2">{p.description}</p>
              <p className="text-gray-500 text-sm mb-2">
                Location: {p.location} | Budget: {p.budget?.min} - {p.budget?.max} | Timeline:{" "}
                {p.timeline}
              </p>
              <Link
                href={`/projects/${p.id}`}
                className="text-blue-600 hover:underline"
              >
                View Details →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}