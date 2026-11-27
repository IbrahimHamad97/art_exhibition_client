/**
 * External social profiles opened from the footer.
 * Swap these URLs when the artist's real accounts are ready.
 */
export const SOCIAL_LINKS = [
  {
    id: "twitter",
    label: "Twitter / X",
    href: "https://twitter.com/",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/",
  },
] as const;

export type SocialLinkId = (typeof SOCIAL_LINKS)[number]["id"];
