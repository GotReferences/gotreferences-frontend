"use client";
import Link from "next/link";

export default function AuthButtons() {
  return (
    <div className="space-x-4">
      <Link href="/login" className="px-4 py-2 bg-gray-200 rounded-md">
        Login
      </Link>
      <Link href="/signup" className="px-4 py-2 bg-blue-600 text-white rounded-md">
        Sign Up
      </Link>
    </div>
  );
}