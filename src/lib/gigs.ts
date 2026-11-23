// Delad datumlogik för spelningslistan — används både vid bygget och i webbläsaren,
// eftersom sajten är statisk och en spelning kan hinna passera mellan två byggen.

const pad = (n: number) => String(n).padStart(2, "0");

/** Lokalt datum som YYYY-MM-DD. Jämförs som sträng — robust mot tidszoner. */
export function dayString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Datumdelen (YYYY-MM-DD) av en spelnings datum, oavsett om det är date eller datetime. */
export function gigDay(date: string): string {
  return (date ?? "").slice(0, 10);
}

/** Så många redan genomförda spelningar visas (överstrukna) efter de kommande. */
export const MAX_PAST_GIGS = 10;

/**
 * Får spelningen visas som genomförd när den passerat? Inställda och uppskjutna
 * spelningar blev aldrig av, och en plats som aldrig fylldes i (TBA) säger ingenting.
 */
export function showWhenPast(gig: { status?: string; venue?: string }): boolean {
  if (gig.status === "Cancelled" || gig.status === "Postponed") return false;
  return Boolean(gig.venue) && gig.venue !== "TBA";
}
