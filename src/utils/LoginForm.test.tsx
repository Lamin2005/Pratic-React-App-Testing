import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoginForm from "../components/LoginForm";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("Testing Login Form", () => {
  it("render inputs and button", () => {
    render(<LoginForm />);
    expect(screen.getByTestId("email")).toBeInTheDocument();
    expect(screen.getByTestId("password")).toBeInTheDocument();
    expect(screen.getByTestId("submit-button")).toBeInTheDocument();
  });

  it("tesing after submit", async () => {
    render(<LoginForm />);

    const email = screen.getByLabelText("Email");
    const password = screen.getByLabelText("Password");
    const button = screen.getByRole("button", { name: "Login" });

    await userEvent.type(email, "testing@gmail.com");
    await userEvent.type(password, "1234qwer");

    await userEvent.click(button);

    expect(screen.getByText("Login Result")).toBeInTheDocument();
    expect(screen.getByText("Email: testing@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("Password: 1234qwer")).toBeInTheDocument();
  });

  it("Error Show Testing", async () => {
    render(<LoginForm />);

    const button = screen.getByRole("button", { name: "Login" });

    await userEvent.click(button);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Email and Password are required",
    );
  });

  it("should not show error initially", () => {
    render(<LoginForm />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
