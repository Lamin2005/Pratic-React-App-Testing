import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { vi } from "vitest";
import useFetch from "./useFetch";

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

describe("Testing useFetch Hook using mock", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Successfully useFetch hook test", async () => {
    const mockData = [
      { name: "laminhein", email: "laminhein@gmail.com" },
      { name: "naychi", email: "naychi@gmail.com" },
    ];

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => mockData,
    });

    const { result } = renderHook(() => useFetch("api/users"));

    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBeNull();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
  });

  it("Unsuccessfully useFetch hook test", async () => {
    mockFetch.mockRejectedValueOnce(new Error("failed to fetch!"));
    const { result } = renderHook(() => useFetch("api/users"));

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(null);
    expect(result.current.error).toBe("failed to fetch!");
  });
});
