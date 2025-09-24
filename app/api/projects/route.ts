import { NextResponse } from "next/server";

interface Project {
  id: string;
  description: string;
  category: string;
  location: string;
  budget: { min: string; max: string };
  timeline: string;
  created_at: string;
  updated_at: string;
}

// In-memory store (replace with DB later)
let projects: Project[] = [];

export async function GET() {
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newProject: Project = {
      id: crypto.randomUUID(),
      description: body.description || "",
      category: body.category || "",
      location: body.location || "",
      budget: body.budget || { min: "", max: "" },
      timeline: body.timeline || "",
      created_at: body.created_at || new Date().toISOString(),
      updated_at: body.updated_at || new Date().toISOString(),
    };
    projects.push(newProject);
    return NextResponse.json(newProject, { status: 201 });
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}