const ITEMS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "JavaScript",
  "REST APIs",
  "Git & GitHub",
];

const Star = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#FE4300" aria-hidden className="shrink-0 animate-spin-slow">
    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
  </svg>
);

const Row = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="flex items-center gap-8 md:gap-12 pr-8 md:pr-12 shrink-0" aria-hidden={hidden}>
    {ITEMS.map((item, i) => (
      <li key={item} className="flex items-center gap-8 md:gap-12">
        <span className={`text-2xl md:text-4xl font-semibold whitespace-nowrap ${i % 2 ? "text-outline" : "text-white"}`}>
          {item}
        </span>
        <Star />
      </li>
    ))}
  </ul>
);

/** Endless strip of the tech stack. Pauses while hovered. */
const TechMarquee = () => (
  <section className="no-print bg-ink py-6 md:py-9 overflow-hidden" aria-label="Tech stack">
    <div className="marquee-mask group">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  </section>
);

export default TechMarquee;
