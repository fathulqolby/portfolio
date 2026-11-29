import WordReveal from "./WordReveal";
import { about, education, experience, type TimelineItem } from "@/lib/content";

function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div className="tl" data-reveal>
      <h3>{title}</h3>
      <ol>
        {items.map((it) => (
          <li key={it.title}>
            <div className="card">
              <span className="when">{it.when}</span>
              <h4>{it.title}</h4>
              <p>{it.detail}</p>
              {it.todo && <span className="todo">{it.todo}</span>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="wrap">
      <div className="about-grid">
        <div>
          <span className="eyebrow">About me</span>
        </div>
        <div>
          <WordReveal text={about.statement} highlight={about.highlight} />
          <div className="about-meta" data-reveal>
            {about.facts.map((f) => (
              <div className="meta-card" key={f.label}>
                <small>{f.label}</small>
                <b>{f.value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="journey">
        <Timeline title="Pendidikan" items={education} />
        <Timeline title="Pengalaman & program" items={experience} />
      </div>
    </section>
  );
}
