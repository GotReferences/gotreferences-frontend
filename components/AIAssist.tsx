"use client";
interface Props {
  text: string;
  type?: "rewrite" | "summarize" | "tone";
}

export default function AIAssist({ text, type = "rewrite" }: Props) {
  // Placeholder logic until AI backend is wired in
  return (
    <div className="p-4 border rounded-md bg-gray-50">
      <h2 className="text-xl font-semibold mb-2">AI Assistant</h2>
      <p className="text-gray-600">Mode: {type}</p>
      <p className="mt-2">{text}</p>
      <p className="mt-2 italic text-gray-500">
        [AI Placeholder Response will appear here]
      </p>
    </div>
  );
}