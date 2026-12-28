import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ThemeTextcheck from "../components/ThemeTextcheck";
import { screen } from "@testing-library/react";

describe("text component", () => {
  it("render Text", () => {
    render(<ThemeTextcheck text="Hello Testing!" />);
    screen.debug();
    // expect(screen.getByTestId("text")).toHaveTextContent("Hello Testing");
    expect(screen.getByText("Hello Testing!")).toBeInTheDocument();
  });
});
