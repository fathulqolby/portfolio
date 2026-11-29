import { skills } from "@/lib/content";

export default function Marquee() {
  const items = [...skills, ...skills]; // doubled so the loop is seamless
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  );
}
