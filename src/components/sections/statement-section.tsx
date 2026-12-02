/**
 * The page's one scroll moment: a statement made only of confirmed facts,
 * which inks in word by word as the section crosses the screen (pure CSS,
 * scrubbed to the scrollbar, see `statement-word` in globals.css). It reads
 * in full at rest, without support and under reduced motion.
 */
const statement =
  "Coconut palms, open lawns and forested hills on the horizon. Campfires and movie nights after dark, games on the grass by day. Bring your people. The tent, air mattress and air pillow are included.";

export function StatementSection() {
  const words = statement.split(" ");
  // Spread the words across 30% of the section's pass through the screen.
  const step = `${(30 / words.length).toFixed(3)}%`;

  return (
    <section
      aria-label="About Aluna"
      className="bg-cream-50 py-24 [view-timeline-name:--statement] md:py-32 xl:py-40"
    >
      <div className="container-page">
        <p
          className="max-w-[22em] font-serif text-statement text-charcoal-900"
          style={{ "--step": step } as React.CSSProperties}
        >
          {words.map((word, i) => (
            <span key={i} className="statement-word" style={{ "--i": i } as React.CSSProperties}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
