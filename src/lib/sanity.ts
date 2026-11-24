import { createClient, type SanityClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || "production";

// Only create a real client if a project ID is configured
const isConfigured = projectId && projectId !== "YOUR_PROJECT_ID";

export const client: SanityClient | null = isConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: true,
    })
  : null;

const builder = client ? imageUrlBuilder(client) : null;

export function urlFor(source: any) {
  if (!builder) return { width: () => ({ height: () => ({ format: () => ({ url: () => "" }) }) }) } as any;
  return builder.image(source);
}

// ── GROQ Queries ──

// Hämtar alla spelningar, både kommande och passerade — sidan avgör själv vilka som visas.
export async function getTourDates() {
  if (!client) return [];
  return client.fetch(`
    *[_type == "tourDate"] | order(date asc) {
      _id,
      date,
      venue,
      city,
      ticketUrl,
      isSoldOut,
      status
    }
  `);
}

export async function getDiscography() {
  if (!client) return [];
  return client.fetch(`
    *[_type == "discography"] | order(releaseDate desc) {
      _id,
      title,
      releaseDate,
      coverArt,
      spotifyUrl,
      appleMusicUrl,
      youtubeUrl
    }
  `);
}

export async function getLyricsReleases() {
  if (!client) return [];
  return client.fetch(`
    *[_type == "lyricsRelease"] | order(sortOrder asc) {
      title,
      "songs": songs[]{
        title,
        "slug": slug.current,
        lyrics
      }
    }
  `);
}

export async function getSiteSettings() {
  if (!client) return null;
  return client.fetch(`
    *[_type == "siteSettings"][0] {
      biography,
      heroImage,
      contactEmail,
      contactPhone,
      pressImages,
      documentaryVideo,
      youtubeVideos,
      bandcampUrl
    }
  `);
}

export async function getMerchProducts() {
  if (!client) return [];
  return client.fetch(`
    *[_type == "merchProduct"] | order(coalesce(sortOrder, 999) asc, title asc) {
      _id,
      title,
      category,
      image,
      price,
      description,
      bandcampUrl,
      status
    }
  `);
}
