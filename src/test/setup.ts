import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement window.matchMedia; themeSlice relies on it
// for the system-preference fallback, so provide a standard mock.
if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList;
}
