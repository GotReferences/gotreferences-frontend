"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch("http://3.231.150.221:3000/api/health")
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus("Unavailable"));
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>GotReferences</h1>
      <p>Connecting professionals, contractors, and resources.</p>
      <p>Backend status: {status}</p>
      <nav>
        <ul>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/reviews">Reviews</Link></li>
        </ul>
      </nav>
    </main>
  );
}
