/**
 * Keeps clicks and keys on a blocking screen away from the app behind it.
 * React listens on `document`, so a stopPropagation in JSX runs too late for
 * pop-ups and shortcuts that also listen there.
 */
export function isolate(el: Element, onKey: (e: KeyboardEvent) => void) {
  const hold = (e: Event) => e.stopPropagation();
  el.addEventListener("pointerdown", hold);
  window.addEventListener("keydown", onKey, true);
  return () => {
    el.removeEventListener("pointerdown", hold);
    window.removeEventListener("keydown", onKey, true);
  };
}

/** While locked, no Escape or shortcut may reach the app. Typing still works. */
export function holdLockedKeys(e: KeyboardEvent) {
  const shortcut =
    e.key === "Escape" ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    ((e.key === "?" || e.key === "/") &&
      !(e.target instanceof HTMLInputElement));
  if (!shortcut) return;
  e.stopImmediatePropagation();
  if (e.key === "Escape") e.preventDefault();
}
