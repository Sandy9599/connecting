import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import App from "../../src/App";
import { companies } from "../../src/lib/companies";

function renderAt(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("routing and rendering", () => {
  it("home renders the headline and all ten company cards", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { name: "Discover business in Cyprus." })).toBeInTheDocument();
    for (const c of companies) {
      expect(screen.getByRole("link", { name: `View profile of ${c.display_name}` })).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { name: "Ten featured companies in Cyprus" })).toBeInTheDocument();
    expect(screen.getByText("10 — curated, not ranked")).toBeInTheDocument();
  });

  it("each profile renders its own company name and sources", () => {
    for (const c of companies) {
      const { unmount } = renderAt(`/companies/${c.slug}`);
      expect(screen.getByRole("heading", { level: 1, name: c.display_name })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Sources" })).toBeInTheDocument();
      expect(screen.getByText(/Last checked:/)).toBeInTheDocument();
      unmount();
    }
  });

  it("unknown slug shows a useful not-found page with a way back", () => {
    renderAt("/companies/does-not-exist");
    expect(screen.getByRole("heading", { name: "Company not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to the company list/ })).toBeInTheDocument();
  });

  it("about renders the transparency sections", () => {
    renderAt("/about");
    expect(screen.getByRole("heading", { level: 1, name: "About Connecting" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Where the information came from" })).toBeInTheDocument();
  });

  it("has a skip link and no search box (out of scope)", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "Skip to content" })).toBeInTheDocument();
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
  });
});
