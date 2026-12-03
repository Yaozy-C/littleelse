import { ArrowRight } from "lucide-react";
import { journalPosts, type JournalPost } from "../journal";
import { JournalCard } from "./JournalCard";

export function JournalPage({
  onOpen,
}: {
  onOpen: (post: JournalPost) => void;
}) {
  const lead = journalPosts[0];
  const rest = journalPosts.slice(1);

  return (
    <main className="page journal-page">
      <header className="journal-masthead" data-reveal-group>
        <div className="journal-masthead-top" data-reveal>
          <p className="eyebrow">Journal</p>
          <p className="journal-masthead-meta">{journalPosts.length} notes</p>
        </div>
        <div className="journal-masthead-grid">
          <h1 data-reveal>
            Field
            <br />
            notes.
          </h1>
          <div className="journal-masthead-aside" data-reveal>
            <p className="journal-masthead-lede">
              Notes from the studio on lunch, the objects we keep, and what we
              leave out.
            </p>
            <p className="journal-masthead-issue">Issue 01 — 2026</p>
          </div>
        </div>
      </header>

      <section className="journal-lead" aria-labelledby="journal-lead-title" data-reveal-group>
        <button
          className="journal-lead-image"
          data-reveal="media"
          onClick={() => onOpen(lead)}
          aria-label={`Read ${lead.title}`}
        >
          <img src={lead.image} alt={lead.imageAlt} loading="eager" />
        </button>
        <div className="journal-lead-copy" data-reveal>
          <p className="eyebrow">
            Field note {lead.number} — {lead.category}
          </p>
          <h2 id="journal-lead-title">
            <button onClick={() => onOpen(lead)}>{lead.title}</button>
          </h2>
          <p>{lead.excerpt}</p>
          <button className="text-link" onClick={() => onOpen(lead)}>
            Read note <ArrowRight size={14} />
          </button>
        </div>
      </section>

      <section className="journal-list" aria-label="More field notes">
        <div className="journal-more-head" data-reveal>
          <p className="eyebrow">More notes</p>
          <p>{String(rest.length).padStart(2, "0")} stories</p>
        </div>
        <div className="journal-grid" data-reveal-group>
          {rest.map((post) => (
            <JournalCard key={post.slug} post={post} onOpen={onOpen} />
          ))}
        </div>
      </section>
    </main>
  );
}
