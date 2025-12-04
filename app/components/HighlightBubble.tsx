import { Link } from "react-router-dom";

type HighlightBubbleProps = {
  id: string;
  title: string;
  coverImage: string;
};

export function HighlightBubble({ id, title, coverImage }: HighlightBubbleProps) {
  return (
    <Link to={`/profile/highlights/${id}`} className="flex flex-col items-center gap-2">
      <img
        src={coverImage}
        alt={title}
        className="w-20 h-20 rounded-full object-cover border-2 border-pink-500"
      />
      <span className="text-sm text-center">{title}</span>
    </Link>
  );
}