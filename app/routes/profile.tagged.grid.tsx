import { useLoaderData } from "react-router";
import { api } from "~/services/api";
import { PostCard } from "~/components/PostCard";
import type { TaggedPost } from "~/schemas/tagged.schema";

export async function loader() {
  const response = await api.get("/tagged/grid");
  return response.data as TaggedPost[];
}

export default function TaggedPostsGrid() {
  const taggedPosts = useLoaderData() as TaggedPost[];

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {taggedPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}