import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Button from "../Button";

afterEach(cleanup);

describe("Button", () => {
  it("is a non-submitting button by default", () => {
    render(<Button>Go</Button>);
    const button = screen.getByRole("button", { name: "Go" });
    expect(button.getAttribute("type")).toBe("button");
  });

  it("passes through type, onClick and disabled", () => {
    const onClick = vi.fn();
    render(
      <>
        <Button type="submit" onClick={onClick}>
          Send
        </Button>
        <Button disabled>Off</Button>
      </>,
    );
    const send = screen.getByRole("button", { name: "Send" });
    fireEvent.click(send);
    expect(send.getAttribute("type")).toBe("submit");
    expect(onClick).toHaveBeenCalledOnce();
    expect(
      screen.getByRole<HTMLButtonElement>("button", { name: "Off" }).disabled,
    ).toBe(true);
  });

  it("renders only a link when given an internal href", () => {
    render(<Button href="/music">Listen</Button>);
    const link = screen.getByRole("link", { name: "Listen" });
    expect(link.getAttribute("href")).toBe("/music");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("passes target and rel to an external link", () => {
    render(
      <Button
        href="https://example.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Tickets
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Tickets" });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("styles primary and secondary variants", () => {
    render(
      <>
        <Button>One</Button>
        <Button variant="secondary">Two</Button>
      </>,
    );
    expect(screen.getByText("One").classList).toContain("bg-lavender");
    expect(screen.getByText("Two").classList).toContain("border-yellow");
    expect(screen.getByText("Two").classList).not.toContain("bg-lavender");
  });

  it("has gently rounded corners", () => {
    render(<Button>Go</Button>);
    expect(screen.getByText("Go").classList).toContain("rounded-control");
  });

  it("has the same focus ring colour as text fields", () => {
    render(<Button>Ring</Button>);
    expect(screen.getByText("Ring").classList).toContain("ring-lavender/40");
  });
});
