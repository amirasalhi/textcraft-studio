import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  FileText,
  Fingerprint,
  Gauge,
  LockKeyhole,
  Search,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { tools } from "@/lib/tools";
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-inner">
          <div className="eyebrow">
            <span className="eyebrow-line" /> THE TOOLKIT FOR BETTER TEXT{" "}
            <span className="eyebrow-badge">12 FREE TOOLS</span>
          </div>
          <h1>
            Free Online Text
            <br />
            <em>Tools for Better Writing.</em>
          </h1>
          <p className="hero-copy">
            Count words and characters, clean messy text, compare documents and
            transform your writing with free online text tools. Fast, simple and
            private. No account required.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="#tools">
              Explore all tools <ArrowRight size={17} />
            </Link>
            <span className="hero-trust">
              <LockKeyhole size={14} /> Your text never leaves your device
            </span>
          </div>
          <div className="hero-stats">
            <div>
              <b>12</b>
              <span>Focused tools</span>
            </div>
            <i />
            <div>
              <b>0</b>
              <span>Sign-ups needed</span>
            </div>
            <i />
            <div>
              <b>100%</b>
              <span>Browser-based</span>
            </div>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card card-back">
            <div className="fake-top">
              <span />
              <span />
              <span />
            </div>
            <div className="fake-lines">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="art-card card-front">
            <div className="card-kicker">
              LIVE TEXT ANALYSIS <span className="live-dot" />
            </div>
            <div className="sample-text">
              Ideas become
              <br />
              <mark>impactful</mark> words.
            </div>
            <div className="sample-rule" />
            <div className="mini-metrics">
              <div>
                <b>5</b>
                <span>WORDS</span>
              </div>
              <div>
                <b>31</b>
                <span>CHARS</span>
              </div>
              <div>
                <b>1</b>
                <span>READ MIN</span>
              </div>
            </div>
            <div className="art-chip">
              <Sparkles size={14} /> Writing, refined.
            </div>
          </div>
          <div className="floating-note">
            <span className="note-icon">
              <Check size={15} />
            </span>{" "}
            Clean. Clear. Ready.
          </div>
        </div>
        <div className="hero-bottom">
          <span>BUILT FOR WRITERS, CREATORS & CURIOUS MINDS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>
      <section className="tool-section" id="tools">
        <div className="section-heading">
          <div>
            <div className="eyebrow dark-eyebrow">
              <span className="eyebrow-line" /> THE TEXTCRAFT TOOLKIT
            </div>
            <h2>
              Everything you need.
              <br />
              <em>Nothing you don&#39;t.</em>
            </h2>
          </div>
          <p>
            From a quick word count to a cleaner final draft, find the right
            tool and get straight to work.
          </p>
        </div>
        <div className="tool-toolbar">
          <div className="tool-count">
            <span className="count-dot" /> ALL TOOLS <b>12</b>
          </div>
          <span>FREE FOREVER · NO ACCOUNT REQUIRED</span>
        </div>
        <div className="tool-grid">
          {tools.map((tool, i) => (
            <Link
              href={`/tools/${tool.slug}`}
              className="tool-card"
              key={tool.slug}
            >
              <div className="tool-card-top">
                <span className="tool-icon">{tool.icon}</span>
                <span className="tool-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="tool-category">{tool.category}</div>
              <h3>{tool.name}</h3>
              <p>{tool.short}</p>
              <div className="tool-card-link">
                Open tool <ArrowUpRight size={16} />
              </div>
            </Link>
          ))}
        </div>
        <div className="section-endnote">
          <span>MORE CLARITY, LESS BUSYWORK.</span>
          <span>12 TOOLS. ONE SIMPLE WORKSPACE.</span>
        </div>
      </section>
      <section className="manifesto" id="why">
        <div className="manifesto-left">
          <div className="eyebrow">
            <span className="eyebrow-line" /> A BETTER WAY TO WORK WITH WORDS
          </div>
          <h2>
            Useful by design.
            <br />
            <em>Private by default.</em>
          </h2>
          <p>
            Great tools shouldn&#39;t ask for your email, slow you down, or make
            simple tasks complicated. TextCraft keeps the experience focused on
            what matters: your work.
          </p>
          <Link href="#tools" className="text-link">
            Find your tool <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="principles">
          <article>
            <span className="principle-icon">
              <Gauge />
            </span>
            <div>
              <h3>Instant, not complicated</h3>
              <p>
                Tools open quickly and give you useful results as you type. No
                unnecessary steps.
              </p>
            </div>
          </article>
          <article>
            <span className="principle-icon">
              <Fingerprint />
            </span>
            <div>
              <h3>Private by default</h3>
              <p>
                Your text is processed locally in your browser. It isn&#39;t
                sent to a server or saved by us.
              </p>
            </div>
          </article>
          <article>
            <span className="principle-icon">
              <WandSparkles />
            </span>
            <div>
              <h3>Thoughtfully crafted</h3>
              <p>
                Clear controls, sensible defaults and results you can copy and
                use immediately.
              </p>
            </div>
          </article>
        </div>
      </section>
      <section className="faq-section" id="faq">
        <div className="faq-intro">
          <div className="eyebrow dark-eyebrow">
            <span className="eyebrow-line" /> GOOD TO KNOW
          </div>
          <h2>
            Questions,
            <br />
            <em>answered.</em>
          </h2>
          <p>A few things people often ask about using TextCraft.</p>
        </div>
        <div className="faq-list">
          <details open>
            <summary>
              Is TextCraft really free? <span>+</span>
            </summary>
            <p>
              Yes. Every tool in this collection is free to use, with no account
              or subscription required.
            </p>
          </details>
          <details>
            <summary>
              Is my text private? <span>+</span>
            </summary>
            <p>
              Text processing happens locally in your browser. The tools in this
              first release do not upload your text to a server or store it in
              an account.
            </p>
          </details>
          <details>
            <summary>
              Can I use TextCraft on my phone? <span>+</span>
            </summary>
            <p>
              Yes. The interface is responsive and designed to work on desktop,
              tablet and mobile screens.
            </p>
          </details>
          <details>
            <summary>
              Can I use the results commercially? <span>+</span>
            </summary>
            <p>
              Yes. You can use the output of these general-purpose text
              utilities in your personal or professional work. You remain
              responsible for the content you enter and publish.
            </p>
          </details>
        </div>
      </section>
      <section className="closing-cta">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> YOUR NEXT GOOD IDEA STARTS HERE
          </div>
          <h2>
            Ready when
            <br />
            <em>you are.</em>
          </h2>
        </div>
        <Link href="#tools" className="button-light">
          Choose a tool <ArrowUpRight size={17} />
        </Link>
        <div className="closing-orb" />
      </section>
    </main>
  );
}
