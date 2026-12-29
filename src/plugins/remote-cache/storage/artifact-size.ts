/**
 * Parses the size reported by a storage backend into a byte count.
 *
 * Google Cloud Storage returns sizes as strings, so both numbers and strings
 * of decimal digits are accepted. Anything else (missing, negative,
 * fractional, or beyond the safe-integer range) is a backend bug, not a
 * cache miss, so it throws a plain Error instead of reporting size 0.
 */
export function parseArtifactSize(
  value: unknown,
  artifactPath: string,
): number {
  if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) {
    return value
  }
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const size = Number(value)
    if (Number.isSafeInteger(size)) {
      return size
    }
  }
  throw new Error(`Storage returned an invalid size for ${artifactPath}`)
}
