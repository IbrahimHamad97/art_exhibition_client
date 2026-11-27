import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Chill first viewport: brand-forward hero with amethyst / coral / butter washes,
 * blob art placeholder, and sticker-style CTAs.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-glow)" }}
      />

      <div
        aria-hidden
        className="animate-soft-float pointer-events-none absolute -left-20 top-16 h-64 w-64 rounded-full bg-lilac/80 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-soft-float-delayed pointer-events-none absolute -right-16 bottom-6 h-72 w-72 rounded-full bg-butter/35 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-1/4 h-40 w-40 rounded-full bg-coral/20 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-5xl flex-col items-center justify-center gap-12 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:gap-16 lg:py-16">
        <div className="max-w-lg text-center lg:text-left">
          <p className="animate-fade-up font-display text-5xl font-semibold text-primary sm:text-6xl">
            Brho's store
          </p>
          <h1 className="animate-fade-up-delay mt-4 text-2xl font-semibold leading-snug text-ink-soft sm:text-3xl">
            Cute characters, soft colors, a little gallery made with love.
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Browse cozy OC illustrations and pastel daydreams — a friendly
            place to meet the art, not a stuffy museum wall.
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <ButtonLink href="/gallery">Peek the gallery</ButtonLink>
            <ButtonLink href="/#about" variant="secondary">
              Meet the artist
            </ButtonLink>
          </div>
        </div>

        <HeroArtPreview />
      </div>
    </section>
  );
}

/**
 * Organic blob preview that stands in for real artwork — primary purple wash
 * with berry / coral / butter doodle accents.
 */
function HeroArtPreview() {
  return (
    <div className="animate-fade-up-delay animate-wiggle-soft relative mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-md">
      <div className="blob-frame absolute inset-0 bg-gradient-to-br from-primary via-berry to-plum opacity-95 shadow-[0_28px_50px_-24px_#8e44ad99]" />
      <div className="blob-frame-inner absolute inset-4 bg-white/35 backdrop-blur-[1px]" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-10 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-butter font-display text-2xl text-plum shadow-[2px_3px_0_#ff6248]">
          ✿
        </span>
        <p className="font-display text-2xl font-semibold text-white">
          Artwork landing soon
        </p>
        <p className="max-w-[14rem] text-sm leading-relaxed text-white/85">
          This spot will hold a featured piece — soft OC energy and purple
          daydream vibes.
        </p>
      </div>

      <div
        aria-hidden
        className="absolute -bottom-2 left-4 h-14 w-14 rounded-full bg-butter"
      />
      <div
        aria-hidden
        className="absolute -right-1 top-10 h-10 w-10 rounded-full bg-coral"
      />
      <div
        aria-hidden
        className="absolute left-8 top-4 h-3 w-3 rounded-full bg-butter/90"
      />
    </div>
  );
}
