// oxlint-disable vitest/no-hooks, vitest/require-top-level-describe -- These hooks initialize the shared JSDOM environment.

import "@testing-library/jest-dom/vitest";
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { afterEach, beforeEach, vi } from "vite-plus/test";

// JSDOM has no layout observers; individual tests can override these mocks.
class LayoutObserverMock {
  observe = vi.fn<(target: Element) => void>();
  unobserve = vi.fn<(target: Element) => void>();
  disconnect = vi.fn<() => void>();
}

if (!("getAnimations" in Element.prototype)) {
  Object.defineProperty(Element.prototype, "getAnimations", {
    configurable: true,
    value: (): Animation[] => [],
  });
}

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", LayoutObserverMock);
  vi.stubGlobal("IntersectionObserver", LayoutObserverMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});
