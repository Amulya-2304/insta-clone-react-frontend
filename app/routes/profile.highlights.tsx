import { useLoaderData } from "react-router";
import { api } from "~/services/api";
import { HighlightBubble } from "~/components/HighlightBubble";

type Highlight = {
  id: string;
  title: string;
  coverImage: string;
};

export async function loader() {
  try {
    const response = await api.get("/highlights");
    return response.data as Highlight[];
  } catch (error) {
    console.error("Failed to load highlights", error);
    return [];
  }
}

export default function HighlightsList() {
  const highlights = useLoaderData() as Highlight[];

  return (
    <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {highlights.map((highlight) => (
        <HighlightBubble
          key={highlight.id}
          id={highlight.id}
          title={highlight.title}
          coverImage={highlight.coverImage}
        />
      ))}
    </div>
  );
}