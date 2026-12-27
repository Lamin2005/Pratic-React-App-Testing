import { describe, expect, it } from "vitest";
import { sum, minus, multiply, divide } from "./sum";

describe("sum,minus,divide,multiply", () => {
  it("check sum", () => {
    const result = sum(1, 2);
    expect(result).toEqual(3);
  });
  it("check minus", () => {
    const result = minus(2, 2);
    expect(result).toEqual(0);
  });
  it("check multiply", () => {
    const result = multiply(3, 2);
    expect(result).toEqual(6);
  });
  it("check divide", () => {
    const result = divide(12, 6);
    expect(result).toEqual(0);
  });
});
