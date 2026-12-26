import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AppsIndex from "./AppsIndex.tsx";
import { apps, getApp, getHomeJourneyChapters } from "@/data/apps.ts";

describe("Portfolio v4 Catalog & AppJourney", () => {
  test("CV-first hierarchy places enterprise builds before descending personal apps", () => {
    const firstProfessionalIdx = apps.findIndex(
      (a) => a.kind === "professional",
    );
    const firstPersonalIdx = apps.findIndex((a) => a.kind === "personal");

    expect(firstProfessionalIdx).toBe(0);
    expect(firstPersonalIdx).toBeGreaterThan(firstProfessionalIdx);

    // Top enterprise highlights from CV lead the catalog
    expect(apps[0].slug).toBe("hishabi");
    expect(apps.slice(0, 6).map((a) => a.slug)).toEqual([
      "hishabi",
      "softzino-platform",
      "jibon-sheba",
      "limadi",
      "virtualq",
      "maway",
    ]);

    // Personal apps are ordered in descending value/impact
    const personalSlugs = apps
      .filter((a) => a.kind === "personal")
      .map((a) => a.slug);
    expect(personalSlugs).toEqual([
      "mumin-mate",
      "tohobil",
      "chirkut",
      "agy-lens",
      "tadhkirah",
      "traceoff",
      "hawa-aqi",
      "clipo",
      "lekhok",
      "llm-watch",
      "potrika",
      "touch-block",
    ]);

    // Legacy `hisheb` slug resolves to `tohobil`
    expect(getApp("hisheb")?.slug).toBe("tohobil");
  });

  test("personal apps without public websites use coming-soon placeholder", () => {
    const plannedSlugs = [
      "agy-lens",
      "clipo",
      "lekhok",
      "llm-watch",
      "potrika",
      "touch-block",
    ];
    for (const slug of plannedSlugs) {
      const app = getApp(slug);
      expect(app?.needsPublicSite).toBe(true);
      expect(app?.thumbnail).toBe("/thumbs/coming-soon.svg");
      expect(app?.links.site).toBeUndefined();
    }

    const livePersonalSlugs = [
      "mumin-mate",
      "tohobil",
      "chirkut",
      "tadhkirah",
      "traceoff",
      "hawa-aqi",
    ];
    for (const slug of livePersonalSlugs) {
      const app = getApp(slug);
      expect(app?.needsPublicSite).toBeFalsy();
      expect(app?.thumbnail).toBe(`/thumbs/${slug}.png`);
      expect(app?.links.site).toBeTruthy();
    }
  });

  test("Home Journey exposes Enterprise and Personal chapters", () => {
    const chapters = getHomeJourneyChapters();
    expect(chapters).toHaveLength(2);
    expect(chapters[0].id).toBe("enterprise");
    expect(chapters[0].items).toHaveLength(5);
    expect(chapters[1].id).toBe("personal");
    expect(chapters[1].items).toHaveLength(5);
  });

  test("AppsIndex shows Professional/Personal tabs at top, defaults to Professional Journey, switches cleanly, and exposes floating bottom switcher", () => {
    render(
      <MemoryRouter>
        <AppsIndex />
      </MemoryRouter>,
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(2);
    expect(tabs[0]).toHaveTextContent(/Professional/i);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveTextContent(/Personal/i);
    expect(tabs[1]).toHaveAttribute("aria-selected", "false");

    // Professional projects visible by default in Journey view
    expect(screen.getByTestId("app-journey-track")).toBeInTheDocument();
    expect(screen.getByTestId("journey-stop-hishabi")).toBeInTheDocument();
    expect(
      screen.queryByTestId("journey-stop-mumin-mate"),
    ).not.toBeInTheDocument();

    // Switch to Personal via top tab
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByTestId("journey-stop-mumin-mate")).toBeInTheDocument();
    expect(
      screen.queryByTestId("journey-stop-hishabi"),
    ).not.toBeInTheDocument();

    // Switch back to Professional via floating bottom switcher
    const floating = screen.getByTestId("floating-kind-switcher");
    const floatingProBtn = floating.querySelectorAll("button")[0];
    fireEvent.click(floatingProBtn);
    expect(screen.getByTestId("journey-stop-hishabi")).toBeInTheDocument();

    // Toggle to Grid view
    fireEvent.click(screen.getByRole("button", { name: /Grid/i }));
    expect(screen.queryByTestId("app-journey-track")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Hishabi — Multi-tenant/i }),
    ).toBeInTheDocument();
  });
});
