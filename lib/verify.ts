// Accepts "NXL-0001", "nxl-1", "0001" or "1" and returns "NXL-0001".
// Returns null if the input is not a valid ID shape.
export function normalizeId(input: string): string | null {
  const clean = input.trim().toUpperCase();
  if (clean.length === 0 || clean.length > 20) return null;

  let digits: string;
  if (/^\d{1,6}$/.test(clean)) {
    digits = clean;
  } else {
    const match = clean.match(/^NXL-?(\d{1,6})$/);
    if (!match) return null;
    digits = match[1];
  }
  return "NXL-" + digits.padStart(4, "0");
}