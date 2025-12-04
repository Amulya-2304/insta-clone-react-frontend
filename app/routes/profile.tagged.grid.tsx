import { useLoaderData } from "react-router-dom";
import { PostCard } from "~/components/PostCard";
import { taggedPostSchema } from "~/schemas/post.schema";
import { z } from "zod";

export async function loader() {
  const res = await fetch("http://localhost:3000/tagged/grid");
  const data = await res.json();

  const schema = z.array(taggedPostSchema);
  const posts = schema.parse(data);

  return { posts };
}

export default function TaggedGridRoute() {
  const { posts } = useLoaderData() as { posts: z.infer<typeof taggedPostSchema>[] };

  return (
    <div className="grid grid-cols-3 gap-2 p-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}