// Builds per-page title/description + Open Graph / Twitter Card tags.
// Next.js replaces a parent's `openGraph` object wholesale when a page sets
// its own, so every public page goes through this helper to get the full set
// (including the fallback share image) rather than relying on the layout.
import type { Metadata } from "next";
import { cache } from "react";
import { connectDB } from "@/lib/mongodb";
import { SiteSetting } from "@/lib/models";

export const SITE_NAME = "Palm Springs";
export const DEFAULT_DESCRIPTION = "Palm Springs — เลือกปาล์มสปริงส์ เพื่อชีวิตที่ดีกว่า";

/** First desktop hero image from site_settings — the site-wide share image. */
const getDefaultShareImage = cache(async (): Promise<string | undefined> => {
  try {
    await connectDB();
    const doc = await SiteSetting.findOne({ key: "hero_images" }).lean();
    const images = doc?.value;
    return Array.isArray(images) && typeof images[0] === "string" ? images[0] : undefined;
  } catch {
    return undefined;
  }
});

interface PageMetadataInput {
  /** Page title without the " | Palm Springs" suffix; omit for the homepage. */
  title?: string;
  description?: string | null;
  /** Route path, e.g. "/projects/palm-ville" — resolved against metadataBase. */
  path: string;
  /** Page-specific share image; falls back to the site hero image. */
  image?: string | null;
  type?: "website" | "article";
  /** Emit <link rel="canonical">. The root layout turns this off so pages
   *  that don't call this helper don't inherit a canonical pointing at "/". */
  canonical?: boolean;
}

export async function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  canonical = true,
}: PageMetadataInput): Promise<Metadata> {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const desc = (description ?? "").replace(/\s+/g, " ").trim() || DEFAULT_DESCRIPTION;
  const shareImage = image || (await getDefaultShareImage());
  const images = shareImage ? [{ url: shareImage, alt: title ?? SITE_NAME }] : undefined;

  return {
    title: fullTitle,
    description: desc,
    ...(canonical ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "th_TH",
      title: fullTitle,
      description: desc,
      images,
    },
    twitter: {
      card: shareImage ? "summary_large_image" : "summary",
      title: fullTitle,
      description: desc,
      images: shareImage ? [shareImage] : undefined,
    },
  };
}
