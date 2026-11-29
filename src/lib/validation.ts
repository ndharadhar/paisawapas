export function validatePAN(
  pan: string
): boolean {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/i.test(
    pan
  );
}