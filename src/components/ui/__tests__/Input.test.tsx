import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Input from "../Input";

afterEach(cleanup);

describe("Input", () => {
  it("uses the theme tokens", () => {
    render(<Input placeholder="name" />);
    const input = screen.getByPlaceholderText("name");
    for (const name of [
      "rounded-control",
      "bg-purple-dark",
      "focus:ring-lavender/40",
    ]) {
      expect(input.classList).toContain(name);
    }
  });

  it("passes through attributes and extra classes", () => {
    render(<Input type="email" required className="mt-2" placeholder="e" />);
    const input = screen.getByPlaceholderText<HTMLInputElement>("e");
    expect(input.type).toBe("email");
    expect(input.required).toBe(true);
    expect(input.classList).toContain("mt-2");
  });
});
