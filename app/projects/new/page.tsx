"use client";

import { useState } from "react";

export default function ProjectIntake() {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [remote, setRemote] = useState(false);
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [timeline, setTimeline] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const project = {
      description,
      category,
      location: remote ? "Remote" : location,
      budget: { min: budgetMin, max: budgetMax },
      timeline,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });

      if (!res.ok) throw new Error("Failed to save project");

      const data = await res.json();
      alert("✅ Project submitted: " + data.id);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to submit project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Describe Your Project</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Project description */}
        <div>
          <label className="block mb-2 font-semibold">Project Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-md p-2"
            rows={4}
            placeholder="Tell us about your project..."
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-2 font-semibold">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-md p-2"
            placeholder="e.g. Plumbing, Web Development"
          />
        </div>

        {/* Location / Remote */}
        <div>
          <label className="block mb-2 font-semibold">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border rounded-md p-2 mb-2"
            placeholder="Zip code or city"
            disabled={remote}
          />
          <label className="inline-flex items-center space-x-2">
            <input
              type="checkbox"
              checked={remote}
              onChange={() => setRemote(!remote)}
            />
            <span>Remote project</span>
          </label>
        </div>

        {/* Budget */}
        <div>
          <label className="block mb-2 font-semibold">Budget Range</label>
          <div className="flex space-x-2">
            <input
              type="number"
              value={budgetMin}
              onChange={(e) => setBudgetMin(e.target.value)}
              className="w-1/2 border rounded-md p-2"
              placeholder="Min ($)"
            />
            <input
              type="number"
              value={budgetMax}
              onChange={(e) => setBudgetMax(e.target.value)}
              className="w-1/2 border rounded-md p-2"
              placeholder="Max ($)"
            />
          </div>
        </div>

        {/* Timeline */}
        <div>
          <label className="block mb-2 font-semibold">Timeline / Urgency</label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full border rounded-md p-2"
          >
            <option value="">Select...</option>
            <option value="urgent">Urgent (ASAP)</option>
            <option value="weeks">Within weeks</option>
            <option value="months">Within months</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Project →"}
        </button>
      </form>
    </main>
  );
}