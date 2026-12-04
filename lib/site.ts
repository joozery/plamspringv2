// Trailing slashes stripped so `${SITE_URL}/path` never yields "//path";
// an empty env value falls back to the live domain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://www.palmsprings.co.th";
