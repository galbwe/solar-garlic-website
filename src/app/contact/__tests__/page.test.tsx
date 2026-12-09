import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Contact from "../page";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

afterEach(cleanup);

describe("Contact email field", () => {
  it("is styled to match the sign up button", () => {
    render(<Contact />);
    const input = screen.getByPlaceholderText("jammer@funkytimes.com");
    expect(input.classList).toContain("rounded-control");
    expect(input.classList).toContain("bg-purple-dark");
    expect(input.classList).not.toContain("bg-white");
  });
});

describe("Mailing list signup", () => {
  it("has a mailing-list anchor that other pages can link to", () => {
    const { container } = render(<Contact />);
    const section = container.querySelector("#mailing-list");
    expect(section).not.toBeNull();
    expect(section?.textContent).toContain("Join Our Mailing List");
  });
});
