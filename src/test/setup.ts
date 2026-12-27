import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import "@testing-library/user-event";
import "@testing-library/react";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
