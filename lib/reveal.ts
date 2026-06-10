/**
 * Coordinates the preloader curtain with intro animations: components that
 * animate on mount wait for `siteRevealed()` so they play exactly as the
 * curtain lifts instead of finishing unseen behind it.
 */
let resolveReveal: (() => void) | null = null;

const revealPromise: Promise<void> =
  typeof window === "undefined"
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        resolveReveal = resolve;
        // Safety net — never leave the page hidden if the preloader fails
        setTimeout(resolve, 4000);
      });

export function siteRevealed() {
  return revealPromise;
}

export function markRevealed() {
  resolveReveal?.();
}
