/**
 * A small set of decorative accent hues used for one-off moments (project
 * swatches, etc). Deliberately separate from the semantic --primary/--accent
 * theme tokens, which stay stable across the rest of the UI.
 */
export const SWATCHES = {
  terracotta: 'oklch(66% 0.14 48)',
  sage: 'oklch(58% 0.09 145)',
  teal: 'oklch(62% 0.08 195)',
  rust: 'oklch(54% 0.13 30)',
} as const;
