// Fallback-data för merch-sidan, samma struktur som merchProduct-dokumenten i Sanity.
// Används när CMS:et är tomt eller inte svarar (samma mönster som texter-sidan).

import { getMerchProducts, urlFor } from "../lib/sanity";

export type MerchCategory = "apparel" | "accessory" | "record" | "other";
export type MerchStatus = "available" | "coming" | "soldOut";

export interface MerchProduct {
  id: string;
  title: string;
  category: MerchCategory;
  imageUrl: string | null;
  price: number | null;
  description?: string;
  bandcampUrl?: string;
  status: MerchStatus;
}

export const categoryLabels: Record<MerchCategory, string> = {
  apparel: "Kläder",
  accessory: "Accessoarer",
  record: "Skivor",
  other: "Övrigt",
};

export function formatPrice(price: number | null | undefined): string {
  if (price == null) return "";
  return new Intl.NumberFormat("sv-SE", {
    style: "currency",
    currency: "SEK",
    maximumFractionDigits: 0,
  }).format(price);
}

export async function getProducts(): Promise<MerchProduct[]> {
  try {
    const cms = await getMerchProducts();
    if (cms?.length > 0) {
      return cms
        .filter((p: any) => p?.title)
        .map((p: any) => ({
          id: p._id,
          title: p.title,
          category: p.category ?? "other",
          imageUrl: p.image?.asset
            ? urlFor(p.image).width(900).height(900).format("webp").url()
            : null,
          price: p.price ?? null,
          description: p.description ?? undefined,
          bandcampUrl: p.bandcampUrl ?? undefined,
          status: p.status ?? "available",
        }));
    }
  } catch (e) {
    console.warn("Sanity fetch failed for merch — using fallback content.");
  }
  return fallbackProducts;
}

// Exempelprodukter för utkastet. Byts ut mot riktiga produkter i Sanity.
export const fallbackProducts: MerchProduct[] = [
  {
    id: "tshirt-bergslagen",
    title: "T-shirt – Bergslagen",
    category: "apparel",
    imageUrl: "/merch/placeholder-tshirt.svg",
    price: 299,
    description: "Svart t-shirt i ekologisk bomull med tryck på bröstet. Unisex, S–XXL.",
    bandcampUrl: "https://bandcamp.com",
    status: "available",
  },
  {
    id: "keps-logo",
    title: "Keps – Logo",
    category: "accessory",
    imageUrl: "/merch/placeholder-cap.svg",
    price: 249,
    description: "Mörkgrön keps med broderad logga. Justerbar i nacken.",
    bandcampUrl: "https://bandcamp.com",
    status: "available",
  },
  {
    id: "tshirt-66an",
    title: "T-shirt – 66an",
    category: "apparel",
    imageUrl: "/merch/placeholder-tshirt.svg",
    price: 299,
    description: "Benvit t-shirt med texten från 66an på ryggen.",
    bandcampUrl: "https://bandcamp.com",
    status: "soldOut",
  },
  {
    id: "vinyl",
    title: "Vinyl – Kommande skiva",
    category: "record",
    imageUrl: "/merch/placeholder-vinyl.svg",
    price: 349,
    description: "12\" vinyl, 180 g. Släpps senare i år – förbeställning öppnar på Bandcamp.",
    status: "coming",
  },
];
