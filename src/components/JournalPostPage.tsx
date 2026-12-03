import { ArrowLeft, ArrowRight } from "lucide-react";
import { journalPosts, type JournalPost } from "../journal";

export function JournalPostPage({
  post,
  onBack,
  onOpen,
}: {
  post: JournalPost;
  onBack: () => void;
  onOpen: (post: JournalPost) => void;
}) {
  const index = journalPosts.findIndex((item) => item.slug === post.slug);
  const next = journalPosts[(index + 1) % journalPosts.length];

  return (
    <main className="page journal-post-page">
      <article className="journal-post">
        <header className="journal-post-head" data-reveal-group>
          <button className="text-link back-link" data-reveal onClick={onBack}>
            <ArrowLeft size={14} /> Field notes
          </button>
          <div className="journal-card-meta" data-reveal>
            <span>Field note {post.number}</span>
            <span>{post.category}</span>
          </div>
          <h1 data-reveal>{post.title}</h1>
          <p className="journal-post-lede" data-reveal>{post.lede}</p>
        </header>
        <figure className="journal-post-image" data-reveal="media">
          <img src={post.image} alt={post.imageAlt} loading="eager" />
        </figure>
        <div className="journal-post-body" data-reveal>
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {post.quote ? <blockquote>“{post.quote}”</blockquote> : null}
        </div>
        <footer className="journal-next" data-reveal-group>
          <p className="eyebrow" data-reveal>Next note</p>
          <button className="journal-next-link" data-reveal onClick={() => onOpen(next)}>
            <span>{next.title}</span>
            <ArrowRight size={16} />
          </button>
        </footer>
      </article>
    </main>
  );
}
