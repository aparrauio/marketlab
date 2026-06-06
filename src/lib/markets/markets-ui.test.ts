import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

describe("market pages", () => {
  it("does not render hero or template images on market routes", () => {
    const marketsPage = readFileSync(
      path.join(root, "app/markets/page.tsx"),
      "utf8",
    );
    const marketDetailPage = readFileSync(
      path.join(root, "app/markets/[id]/page.tsx"),
      "utf8",
    );

    expect(marketsPage).not.toContain("hero2-bg.webp");
    expect(marketsPage).not.toContain("quito.png");
    expect(marketDetailPage).not.toContain("hero2-bg.webp");
    expect(marketDetailPage).not.toContain("quito.png");
  });

  it("redirects the home page to the markets list", () => {
    const homePage = readFileSync(path.join(root, "app/page.tsx"), "utf8");

    expect(homePage).toContain('redirect("/markets")');
  });

  it("includes theme toggle in the header", () => {
    const header = readFileSync(
      path.join(root, "components/marketlab/header.tsx"),
      "utf8",
    );

    expect(header).toContain("ThemeToggle");
    expect(header).toContain('href="/markets"');
  });

  it("renders probability chart on the market detail page", () => {
    const marketDetailPage = readFileSync(
      path.join(root, "app/markets/[id]/page.tsx"),
      "utf8",
    );

    expect(marketDetailPage).toContain("ProbabilityChart");
    expect(marketDetailPage).toContain("notFound");
  });
});
