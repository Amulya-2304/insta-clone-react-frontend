import { Link } from "react-router-dom";

interface HighlightBubbleProps {
  id: string;
  coverImage: string;
  title: string;
}

export function HighlightBubble({ id, coverImage, title }: HighlightBubbleProps) {
  return (
    <Link to={`/profile/highlights/${id}`} className="flex flex-col items-center p-2">
      <img
        src={coverImage}
        alt={title}
        className="w-20 h-20 rounded-full object-cover border-2 border-pink-500"
      />
      <span className="mt-2 text-sm text-center">{title}</span>
    </Link>
  );
}