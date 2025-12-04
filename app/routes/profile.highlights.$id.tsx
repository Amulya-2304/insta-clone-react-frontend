import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { z } from "zod";

// Zod schema for a highlight story
const storySchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  backgroundImage: z.string().url(),
});

type Story = z.infer<typeof storySchema>;

export default function HighlightDetailRoute() {
  const { id } = useParams();
  const [story, setStory] = useState<Story | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const res = await fetch(`http://localhost:3000/highlights/${id}`);
        const data = await res.json();
        const parsed = storySchema.parse(data);
        setStory(parsed);
      } catch (err: any) {
        setError("Error fetching story.");
        console.error(err);
      }
    };

    if (id) {
      fetchStory();
    }
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!story) return <p className="text-gray-500">Loading...</p>;

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${story.backgroundImage})` }}
    >
      <div className="bg-black bg-opacity-60 p-8 rounded-lg max-w-lg text-center">
        <h1 className="text-3xl font-bold mb-4">{story.title}</h1>
        <p className="text-lg">{story.content}</p>
      </div>
    </div>
  );
}