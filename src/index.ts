import { type AustralianState, POSTCODE_STATES } from "./postcode-states";

export type { AustralianState } from "./postcode-states";
export type PostcodeLookupResult = AustralianState | "Unknown Postcode";

const POSTCODE_PATTERN = /^\d{4}$/;

function normalizePostcode(postcode: string): string | null {
  const normalized = postcode.trim();
  return POSTCODE_PATTERN.test(normalized) ? normalized : null;
}

function getStateByRange(code: number): AustralianState | null {
  // ACT: 0200-0299, 2600-2618, 2900-2920
  if (
    (code >= 200 && code <= 299) ||
    (code >= 2600 && code <= 2618) ||
    (code >= 2900 && code <= 2920)
  ) {
    return "ACT";
  }

  // NSW: 1000-1999, 2000-2599, 2619-2899, 2921-2999
  if (
    (code >= 1000 && code <= 1999) ||
    (code >= 2000 && code <= 2599) ||
    (code >= 2619 && code <= 2899) ||
    (code >= 2921 && code <= 2999)
  ) {
    return "NSW";
  }

  // NT: 0800-0999
  if (code >= 800 && code <= 999) {
    return "NT";
  }

  // VIC: 3000-3999, 8000-8999
  if ((code >= 3000 && code <= 3999) || (code >= 8000 && code <= 8999)) {
    return "VIC";
  }

  // QLD: 4000-4999, 9000-9999
  if ((code >= 4000 && code <= 4999) || (code >= 9000 && code <= 9999)) {
    return "QLD";
  }

  // SA: 5000-5999
  if (code >= 5000 && code <= 5999) {
    return "SA";
  }

  // WA: 6000-6999
  if (code >= 6000 && code <= 6999) {
    return "WA";
  }

  // TAS: 7000-7999
  if (code >= 7000 && code <= 7999) {
    return "TAS";
  }

  return null;
}

/**
 * Returns all Australian states/territories that match a 4-digit postcode.
 *
 * Uses a bundled postcode dataset (see src/postcode-states.ts) for known
 * postcodes, including border postcodes that span multiple states/territories.
 * Falls back to standard postcode ranges for postcodes not present in the dataset.
 *
 * Returns an empty array for invalid or unknown postcodes.
 */
export function getStatesByPostcode(postcode: string): AustralianState[] {
  const normalized = normalizePostcode(postcode);
  if (!normalized) return [];

  const entry = POSTCODE_STATES[normalized];
  if (entry) {
    return typeof entry === "string" ? [entry] : [...entry];
  }

  const fallback = getStateByRange(Number(normalized));
  return fallback ? [fallback] : [];
}

/**
 * Returns the Australian state/territory for a 4-digit postcode.
 *
 * Returns `"Unknown Postcode"` for invalid, unknown, or ambiguous (multi-state)
 * postcodes. Use `getStatesByPostcode()` when you need to handle border postcodes.
 */
export function getStateByPostcode(postcode: string): PostcodeLookupResult {
  const states = getStatesByPostcode(postcode);
  return states.length === 1 ? states[0] : "Unknown Postcode";
}
