import { notFound } from "next/navigation";

async function fetchProject(id: string) {
  const res = await fetch(`http://localhost:3000/api/projects`, { cache: "no-store" });
  if (!res.ok) return null;
  const projects = await res.json();
  return projects.find((p: any) => p.id === id) || null;
}

export default async function ProjectDetail({ params }: { params: { id: string } }) {
  const project = await fetchProject(params.id);

  if (!project) return notFound();

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Project Details</h1>
      <div className="p-4 border rounded-md space-y-3">
        <h2 className="text-xl font-semibold">{project.category || "Uncategorized"}</h2>
        <p className="text-gray-700">{project.description}</p>
        <p className="text-gray-600">
          <strong>Location:</strong> {project.location}
        </p>
        <p className="text-gray-600">
          <strong>Budget:</strong> {project.budget?.min} - {project.budget?.max}
        </p>
        <p className="text-gray-600">
          <strong>Timeline:</strong> {project.timeline}
        </p>
        <p className="text-gray-500 text-sm">
          Submitted: {new Date(project.created_at).toLocaleString()}
        </p>
      </div>
    </main>
  );
}