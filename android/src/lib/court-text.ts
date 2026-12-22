/**
 * Court text for bills, messages and exports, using the venue settings cached
 * on this device. The rules themselves live in courts.ts.
 */
import { bookingCourtText, type CourtVenue } from "./courts";
import { readCache } from "./data";

const venue = () => readCache<CourtVenue>("slot_durations", {});

export const savedCourtText = (
  b: Parameters<typeof bookingCourtText>[0],
): string => bookingCourtText(b, venue());

/** `{ Courts: … }` for a spreadsheet row; nothing on a one-court venue. */
export const courtColumns = (
  b: Parameters<typeof bookingCourtText>[0],
): { Courts?: string } =>
  (venue().total_courts ?? 1) > 1 ? { Courts: savedCourtText(b) } : {};
