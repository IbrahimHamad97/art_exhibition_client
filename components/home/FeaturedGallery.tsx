import Link from "next/link";

type PlaceholderPiece = {
  id: string;
  title: string;
  vibe: string;
  wash: string;
  tilt: string;
};

const placeholders: PlaceholderPiece[] = [
  {
    id: "1",
    title: "Morning Matcha",
    vibe: "Soft OC · cozy cafe",
    wash: "from-lilac to-mist",
    tilt: "-rotate-2",
  },
  {
    id: "2",
    title: "Ribbon Daydream",
    vibe: "Pastel portrait",
    wash: "from-primary/80 to-berry/70",
    tilt: "rotate-1 sm:translate-y-4",
  },
  {
    id: "3",
    title: "Starlight Buddy",
    vibe: "Cute character study",
    wash: "from-butter/90 to-coral/70",
    tilt: "-rotate-1 sm:-translate-y-2",
  },
];

/**
 * Sketchbook-style featured strip — tilted tiles washed with the brand palette
 * (amethyst, berry, coral, butter) instead of a clean business grid.
 */
export function FeaturedGallery() {
  return (
    <section id="featured" className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl font-semibold text-ink-soft sm:text-4xl">
              Fresh from the sketchbook
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              A little taste of what lives in the gallery. Peek the full
              collection anytime.
            </p>
          </div>
          <Link
            href="/gallery"
            className="shrink-0 text-sm font-semibold text-primary underline-offset-2 hover:underline"
          >
            See all pieces →
          </Link>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {placeholders.map((piece) => (
            <li key={piece.id} className={piece.tilt}>
              <FeaturedTile piece={piece} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type FeaturedTileProps = {
  piece: PlaceholderPiece;
};

/**
 * One chill artwork preview tile with a soft wash and hand-placed sticker chip.
 */
function FeaturedTile({ piece }: FeaturedTileProps) {
  return (
    <article className="group">
      <div
        className={`aspect-[4/5] overflow-hidden rounded-[1.9rem] bg-gradient-to-br ${piece.wash} shadow-[3px_4px_0_#e8d4f5] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-0`}
      >
        <div className="flex h-full items-end p-4">
          <span className="sticker-chip bg-white/75 px-3 py-1 text-xs font-medium text-plum">
            Preview
          </span>
        </div>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-ink-soft">
        {piece.title}
      </h3>
      <p className="text-sm text-muted">{piece.vibe}</p>
    </article>
  );
}
