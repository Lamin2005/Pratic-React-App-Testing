import { renderHook, act } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useCounter from "./useCounter";

describe("Testing useCounter logic", () => {
  it("Render Initial value", () => {
    const { result } = renderHook(() => useCounter());

    expect(result.current.counter).toBe(0);
  });

  it("Render Giving value", () => {
    const { result } = renderHook(() => useCounter({ initialValue: 3 }));

    expect(result.current.counter).toBe(3);
  });

  it("Increase Value", () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increase();
    });

    expect(result.current.counter).toBe(1);
  });

  it("Decrease Value", () => {
    const { result } = renderHook(() => useCounter({ initialValue: 3 }));

    act(() => {
      result.current.decrease();
    });

    expect(result.current.counter).toBe(2);
  });

  it("Increase and decrease Value", () => {
    const { result } = renderHook(() => useCounter({ initialValue: 5 }));

    act(() => {
      result.current.increase();
      result.current.increase();
      result.current.decrease();
    });

    expect(result.current.counter).toBe(6);
  });
});
