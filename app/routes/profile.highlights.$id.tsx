import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { api } from "~/services/api";

type Highlight = {
  id: string;
  title: string;
  content: string;
};

export async function loader({ params }: LoaderFunctionArgs) {
  const highlightId = params.id;

  try {
    const response = await api.get(`/highlights/${highlightId}`);
    // Optional validation: return highlightSchema.parse(response.data);
    return response.data as Highlight;
  } catch (error) {
    console.error(error);
    throw new Response("Highlight not found", { status: 404 });
  }
}

export default function HighlightDetail() {
  const highlight = useLoaderData() as Highlight;

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-2">{highlight.title}</h1>
      <p>{highlight.content}</p>

      {/* In future, replace <p> with <HighlightStory highlight={highlight} /> */}
    </div>
  );
}