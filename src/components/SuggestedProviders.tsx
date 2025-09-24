import React from "react";

export default function SuggestedProviders() {
  // TODO: Replace with real API data
  const mockProviders = [
    { id: 1, name: "Fix-It Plumbing Co.", rating: 4.8, services: ["Plumbing", "Leak Repair"] },
    { id: 2, name: "BrightHome Electric", rating: 4.6, services: ["Electrical", "Wiring"] },
    { id: 3, name: "Perfect Paint Pros", rating: 4.9, services: ["Painting", "Interior/Exterior"] },
  ];

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-4">Suggested Providers</h2>
      <ul className="space-y-3">
        {mockProviders.map((p) => (
          <li key={p.id} className="p-4 border rounded-lg shadow-sm hover:shadow-md">
            <div className="font-bold">{p.name}</div>
            <div className="text-sm text-gray-600">⭐ {p.rating} rating</div>
            <div className="text-sm text-gray-500">
              Services: {p.services.join(", ")}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
