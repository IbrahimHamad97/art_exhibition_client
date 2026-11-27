import { AboutSnippet } from "@/components/home/AboutSnippet";
import { FeaturedGallery } from "@/components/home/FeaturedGallery";
import { Hero } from "@/components/home/Hero";

/**
 * Homepage composition: hero mood, featured preview, and a short about strip.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedGallery />
      <AboutSnippet />
    </>
  );
}
