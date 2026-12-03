import { ArrowRight } from "lucide-react";
import type { JournalPost } from "../journal";

export function JournalCard({
  post,
  onOpen,
}: {
  post: JournalPost;
  onOpen: (post: JournalPost) => void;
}) {
  return (
    <article className="journal-card" data-reveal>
      <button className="journal-card-image" onClick={() => onOpen(post)} aria-label={`Read ${post.title}`}>
        <img src={post.image} alt={post.imageAlt} loading="lazy" />
      </button>
      <div className="journal-card-meta">
        <span>Field note {post.number}</span>
        <span>{post.category}</span>
      </div>
      <h2>
        <button onClick={() => onOpen(post)}>{post.title}</button>
      </h2>
      <p>{post.excerpt}</p>
      <button className="text-link" onClick={() => onOpen(post)}>
        Read note <ArrowRight size={14} />
      </button>
    </article>
  );
}
