/**
 * Soft about blob on the homepage — amethyst / butter wash with doodle accents,
 * kept casual so it feels like a sketchbook note rather than a company block.
 */
export function AboutSnippet() {
  return (
    <section id="about" className="scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-20">
      <div className="mx-auto w-full max-w-5xl">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-gradient-to-br from-lilac/80 via-mist to-butter/40 px-6 py-10 shadow-[3px_5px_0_#e8d4f5] sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary/25 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-8 left-10 h-24 w-24 rounded-full bg-coral/40"
          />
          <p className="relative font-display text-base font-semibold text-primary">
            Hello there ✿
          </p>
          <h2 className="relative mt-2 max-w-lg font-display text-3xl font-semibold text-ink-soft sm:text-4xl">
            Drawn with soft lines and a whole lot of heart.
          </h2>
          <p className="relative mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Brho's store is a front-end gallery for cute anime-inspired OC art —
            warm, casual, and made to feel like flipping through a favorite
            sketchbook. Prints and commissions may bloom here later; for now,
            settle in and enjoy the drawings.
          </p>
        </div>
      </div>
    </section>
  );
}
