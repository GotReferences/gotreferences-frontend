export interface Project {
  id: string;
  title: string;
  description: string;
  summary?: string;
  budget_min?: number;
  budget_max?: number;
  status: "Draft" | "Open" | "In Progress" | "Completed" | "Cancelled";
  seeker_id: string;   // Service seeker (user)
  provider_id?: string; // Assigned provider (if any)
  created_at: string;
  updated_at: string;
  // Optional media uploads (for progress updates)
  media?: { url: string; type: "image" | "video"; uploaded_at: string }[];
}
export interface Review {
  id: string;
  author_id: string;
  author_name?: string;
  content: string;
  rating: number; // 1-5
  created_at: string;
}

export interface Provider {
  id: string;
  name: string;
  bio: string;
  specialties: string[];
  overall_rating?: number;
  reviews?: Review[];
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  provider_id: string;
  name: string;
  description: string;
  category: string;
  tags?: string[];
  price_min?: number;
  price_max?: number;
  created_at: string;
  updated_at: string;
}
