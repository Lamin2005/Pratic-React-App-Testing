import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";
import userEvent from "@testing-library/user-event";

describe("Counter UI Testing", () => {
  it("Should render Counter UI", () => {
    render(<Counter />);

    expect(screen.getByText("Counter App")).toBeInTheDocument();

    expect(screen.getByText("Count: 0")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Increase",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Decrease",
      }),
    ).toBeInTheDocument();
  });

  it("Should increase count when clicking Increase button", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const increaseButton = screen.getByRole("button", {
      name: "Increase",
    });

    await user.click(increaseButton);

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  it("Should decrease count when clicking Decrease button", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const decreaseButton = screen.getByRole("button", {
      name: "Decrease",
    });

    await user.click(decreaseButton);

    expect(screen.getByText("Count: -1")).toBeInTheDocument();
  });

  it("Should increase count when clicking Increase button", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const increaseButton = screen.getByRole("button", {
      name: "Increase",
    });

    await user.click(increaseButton);

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  it("Increase value and then decrease", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const increaseButton = screen.getByRole("button", {
      name: "Increase",
    });
    const decreaseButton = screen.getByRole("button", {
      name: "Decrease",
    });

    await user.click(increaseButton);
    await user.click(decreaseButton);

    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });
});
