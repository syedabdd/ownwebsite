"use client";

import VelocityMarquee from "../../ui/velocity-marquee";

const ROW_ONE = ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB"];
const ROW_TWO = ["Tailwind CSS", "JavaScript", "REST APIs", "Git & GitHub", "Responsive UI", "Performance"];

const Star = ({ fill }: { fill: string }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill={fill} aria-hidden className="shrink-0 animate-spin-slow">
    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
  </svg>
);

const Items = ({ items, variant }: { items: string[]; variant: "orange" | "dark" }) => (
  <ul className="flex items-center gap-8 md:gap-12 pr-8 md:pr-12">
    {items.map((item, i) => (
      <li key={item} className="flex items-center gap-8 md:gap-12">
        <span
          className={`text-3xl md:text-6xl font-semibold uppercase tracking-tight whitespace-nowrap ${
            variant === "orange"
              ? i % 2
                ? "text-outline-ink"
                : "text-ink"
              : i % 2
                ? "text-outline"
                : "text-text"
          }`}
        >
          {item}
        </span>
        <Star fill={variant === "orange" ? "#09090B" : "#FE4300"} />
      </li>
    ))}
  </ul>
);

/** Two crossing bands of the tech stack; scrolling speeds them up, flips direction and slants them. */
const TechMarquee = () => (
  <section className="no-print relative py-16 md:py-28 overflow-x-clip" aria-label="Tech stack">
    <div className="-rotate-3 -mx-6 bg-primary py-4 md:py-6 shadow-[0_30px_80px_-20px_rgba(254,67,0,0.6)] relative z-10">
      <VelocityMarquee baseVelocity={-2.2}>
        <Items items={ROW_ONE} variant="orange" />
      </VelocityMarquee>
    </div>
    <div className="rotate-2 -mx-6 -mt-4 md:-mt-6 bg-surface2 border-y border-white/10 py-4 md:py-6">
      <VelocityMarquee baseVelocity={2.2}>
        <Items items={ROW_TWO} variant="dark" />
      </VelocityMarquee>
    </div>
  </section>
);

export default TechMarquee;
