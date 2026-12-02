/** Format a ringgit amount the Malaysian way: 69 → "RM69", 12.5 → "RM12.50". */
export function formatRM(amount: number) {
  return `RM${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}
