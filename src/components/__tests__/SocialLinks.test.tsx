import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import SocialLinks from "../SocialLinks";
import Nav from "../Nav";

// next/font only works inside the Next.js compiler
vi.mock("@/fonts", () => ({ teko: { className: "teko" } }));

afterEach(cleanup);

const ICONS = [
  "Spotify icon",
  "Instagram icon",
  "Facebook icon",
  "Youtube icon",
  "Email icon",
];

describe("SocialLinks", () => {
  it("is visible at every breakpoint", () => {
    const { container } = render(<SocialLinks width={40} height={40} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).not.toMatch(/sr-only/);
  });

  it("lets the caller control layout and visibility", () => {
    const { container } = render(
      <SocialLinks width={40} height={40} className="hidden xl:flex" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList).toContain("hidden");
    expect(root.classList).toContain("xl:flex");
  });

  it("gives every icon a hit area of at least 44x44px", () => {
    render(<SocialLinks width={24} height={24} />);
    for (const alt of ICONS) {
      const link = screen.getByAltText(alt).closest("a") as HTMLElement;
      expect(link.classList).toContain("inline-flex");
      expect(link.classList).toContain("min-h-11");
      expect(link.classList).toContain("min-w-11");
    }
  });
});

describe("Nav social links", () => {
  const items = [{ title: "Home", href: "/" }];

  it("shows social links in the desktop nav only at xl and up", () => {
    const { container } = render(<Nav items={items} />);
    const desktopNav = container.querySelectorAll("nav")[0];
    const wrapper = desktopNav
      .querySelector('img[alt="Spotify icon"]')
      ?.closest(".xl\\:flex") as HTMLElement | null;
    expect(wrapper).not.toBeNull();
    expect(wrapper?.classList).toContain("hidden");
  });

  it("shows social links in the mobile menu when it is open", () => {
    const { container } = render(<Nav items={items} />);
    const mobileNav = container.querySelectorAll("nav")[1];
    expect(mobileNav.querySelector('img[alt="Spotify icon"]')).toBeNull();

    fireEvent.click(screen.getByAltText("Hamburger icon"));

    for (const alt of ICONS) {
      expect(mobileNav.querySelector(`img[alt="${alt}"]`)).not.toBeNull();
    }
  });
});
