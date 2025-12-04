import { useLoaderData } from "react-router-dom";
import { HighlightBubble } from "~/components/HighlightBubble";
import { z } from "zod";

// Zod schema for highlight validation
const highlightSchema = z.object({
  id: z.string(),
  title: z.string(),
  coverImage: z.string().url(),
});

const highlightsSchema = z.array(highlightSchema);

// ✅ React Router v7-compatible loader (no `LoaderFunctionArgs`, no `json()`)
export async function loader() {
  const res = await fetch("http://localhost:3000/highlights");

  if (!res.ok) {
    throw new Error("Failed to fetch highlights");
  }

  const data = await res.json();
  const highlights = highlightsSchema.parse(data);

  return { highlights };
}

export default function HighlightsRoute() {
  const { highlights } = useLoaderData() as Awaited<ReturnType<typeof loader>>;

  return (
    <div className="flex space-x-4 overflow-x-auto p-4">
      {highlights.map((highlight) => (
        <HighlightBubble
          key={highlight.id}
          id={highlight.id}
          coverImage={highlight.coverImage}
          title={highlight.title}
        />
      ))}
    </div>
  );
}