// Merch-produkter från Sanity (merchProduct-dokument), mappade till en enkel form för sidan.
// Till skillnad från texter-sidan finns ingen fallback-data: är CMS:et tomt visas en tom sida.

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
    console.warn("Sanity fetch failed for merch — showing empty page.");
  }
  return [];
}
