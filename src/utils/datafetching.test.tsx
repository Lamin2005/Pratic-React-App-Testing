import { describe, vi, expect, it } from "vitest";
import * as api from "../utils/datafetching";
import { render, waitFor } from "@testing-library/react";
import User from "../components/datafetching";
import { screen } from "@testing-library/react";

describe("Data Fetching", () => {
  it("Show message", async () => {
    const fetchSpy = vi
      .spyOn(api, "fetchData")
      .mockResolvedValue({
        message : "Hello this is moke data"
      });

    render(<User />);

    await waitFor(() =>
      expect(screen.getByTestId("message")).toHaveTextContent(
        "Hello this is moke data",
      ),
    );

    expect(fetchSpy).toHaveBeenCalledOnce();

    fetchSpy.mockRestore();
  });
});
