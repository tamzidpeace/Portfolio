import { profile } from "@/data/profile.ts";

function Ticker(): React.ReactElement {
  const items = [...profile.ticker, ...profile.ticker]; // duplicated for seamless loop

  return (
    <div className="border-y border-line py-4 marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-mono text-xs uppercase tracking-[0.22em] text-faint inline-flex items-center gap-3"
          >
            {tech}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Ticker;
