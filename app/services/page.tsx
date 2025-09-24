import Link from "next/link";

interface ServiceCategory {
  id: string;
  name: string;
  subcategories?: string[];
}

const categories: ServiceCategory[] = [
  {
    id: "home",
    name: "Home Services",
    subcategories: [
      "Remodeling & Renovation",
      "Plumbing",
      "Electrical",
      "Roofing & Gutters",
      "HVAC",
      "Painting & Drywall",
      "Flooring & Carpentry",
      "Landscaping & Gardening",
      "Pest Control",
      "Cleaning",
      "Handyman"
    ]
  },
  {
    id: "auto",
    name: "Auto Services",
    subcategories: [
      "Mechanics",
      "Auto Body & Paint",
      "Tires & Wheels",
      "Detailing",
      "Mobile Repair"
    ]
  },
  {
    id: "professional",
    name: "Professional Services",
    subcategories: [
      "Accounting & Bookkeeping",
      "Legal Services",
      "Consulting",
      "Marketing & Advertising",
      "Real Estate Services",
      "Insurance"
    ]
  },
  {
    id: "creative",
    name: "Creative & Digital",
    subcategories: [
      "Graphic Design",
      "Photography & Videography",
      "Writing & Editing",
      "Music & Performance",
      "Web & App Development",
      "Software Engineering",
      "UX/UI Design"
    ]
  },
  {
    id: "health",
    name: "Health & Wellness",
    subcategories: [
      "Personal Training",
      "Nutritionists",
      "Therapists & Counselors",
      "Alternative Medicine",
      "Childcare & Eldercare"
    ]
  },
  {
    id: "education",
    name: "Education & Coaching",
    subcategories: [
      "Tutoring",
      "Test Prep",
      "Career Coaching",
      "Skills Workshops"
    ]
  },
  {
    id: "remote",
    name: "Remote & Global Services",
    subcategories: [
      "Virtual Assistants",
      "Online Consulting",
      "Commissioned Creative Work"
    ]
  }
];

export default function ServicesIndex() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <p className="mb-6 text-gray-600">
        Browse categories to discover providers, projects, and encyclopedia entries.
      </p>
      <ul className="space-y-8">
        {categories.map((cat) => (
          <li key={cat.id}>
            <h2 className="text-2xl font-semibold mb-2">{cat.name}</h2>
            {cat.subcategories && (
              <ul className="ml-6 list-disc text-gray-700 space-y-1">
                {cat.subcategories.map((sub) => (
                  <li key={sub}>
                    <Link
                      href={`/services/${cat.id}?sub=${encodeURIComponent(sub)}`}
                      className="text-blue-600 hover:underline"
                    >
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}