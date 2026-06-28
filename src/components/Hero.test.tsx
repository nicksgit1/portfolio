import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the name as the section heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      site.name,
    );
  });

  it("renders the tagline", () => {
    render(<Hero />);
    // The tagline is split across nodes to link the company name, so match
    // the paragraph element and assert on its full text content.
    expect(
      screen.getByText((_content, element) => element?.tagName === "P"),
    ).toHaveTextContent(site.tagline);
  });

  it("links the company name in the tagline", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: site.company });
    expect(link).toHaveAttribute("href", site.companyUrl);
  });

  it("gives the portrait meaningful alt text", () => {
    render(<Hero />);
    expect(
      screen.getByRole("img", { name: new RegExp(site.name, "i") }),
    ).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Hero />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
