import { ArrowRight } from "lucide-react";
import { faqs, helpSections } from "../content";
import { FaqList } from "./Faq";

const topics = [...new Set(faqs.map((faq) => faq.topic))];

function jump(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HelpPage() {
  return (
    <main className="page help-page">
      <header className="help-masthead" data-reveal-group>
        <div className="help-masthead-top" data-reveal>
          <p className="eyebrow">Help</p>
          <p className="help-masthead-meta">Little Else — Care</p>
        </div>
        <div className="help-masthead-grid">
          <h1 data-reveal>Lunch bag care, plainly.</h1>
          <div className="help-masthead-aside" data-reveal>
            <p>
              Cleaning, food safety, shipping and returns — the answers without
              the policy maze.
            </p>
            <a className="inline-link" href="mailto:hello@littleelse.com">
              hello@littleelse.com
            </a>
          </div>
        </div>
      </header>

      <nav className="help-index" aria-label="Help sections" data-reveal-group>
        {helpSections.map((section, index) => (
          <button key={section.id} data-reveal onClick={() => jump(section.id)}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{section.title}</strong>
            <ArrowRight size={18} />
          </button>
        ))}
        <button data-reveal onClick={() => jump("faq")}>
          <span>{String(helpSections.length + 1).padStart(2, "0")}</span>
          <strong>Questions</strong>
          <ArrowRight size={18} />
        </button>
      </nav>

      <div className="container help-layout">
        <aside className="help-side" data-reveal>
          <p className="eyebrow">On this page</p>
          <nav aria-label="Help sections">
            {helpSections.map((section) => (
              <button key={section.id} onClick={() => jump(section.id)}>
                {section.title}
              </button>
            ))}
            <button onClick={() => jump("faq")}>Questions</button>
            <button onClick={() => jump("contact")}>Contact</button>
          </nav>
          <p className="help-side-note">
            Can’t find it?{" "}
            <a href="mailto:hello@littleelse.com">hello@littleelse.com</a>
          </p>
        </aside>

        <div className="help-content">
          {helpSections.map((section) => (
            <section key={section.id} id={section.id} className="help-block" data-reveal>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <section id="faq" className="help-block" data-reveal>
            <h2>Questions</h2>
            {topics.map((topic) => (
              <div className="help-topic" key={topic}>
                <h3>{topic}</h3>
                <FaqList items={faqs.filter((faq) => faq.topic === topic)} />
              </div>
            ))}
          </section>

          <section id="contact" className="help-block" data-reveal>
            <h2>Contact</h2>
            <p>
              Write to{" "}
              <a className="inline-link" href="mailto:hello@littleelse.com">
                hello@littleelse.com
              </a>
              . We reply within two working days.
            </p>
            <p>For order changes, include your order number.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
