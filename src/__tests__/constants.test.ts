import { describe, it, expect } from "vitest";
import { NAV_ITEMS } from "@/constants";

describe("NAV_ITEMS", () => {
  it("links to the booking page right beside Contact", () => {
    const titles = NAV_ITEMS.map((item) => item.title);
    const bookUs = NAV_ITEMS.find((item) => item.title === "Book Us");
    expect(bookUs?.href).toBe("/booking");
    expect(titles.indexOf("Book Us")).toBe(titles.indexOf("Contact") + 1);
  });
});
