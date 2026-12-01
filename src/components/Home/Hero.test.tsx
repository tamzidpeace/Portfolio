import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Hero from "./Hero.tsx";

function renderHero() {
  return render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>,
  );
}

describe("Hero (Minimal Interactive 3D Stage)", () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    jest.restoreAllMocks();
  });

  test("renders minimal editorial header, CTAs, and centered 3D stage without stats or random app cards", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: undefined,
    });

    renderHero();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /I build useful software for people\./i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Dhaka, BD · Open to collaborations/i),
    ).toBeInTheDocument();

    // Ensure stat clutter and project-focused telemetry cards were removed
    expect(screen.queryByText("60+")).not.toBeInTheDocument();
    expect(screen.queryByText(/in catalog/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Open case study/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Explore 3D CS timeline/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Hishabi")).not.toBeInTheDocument();
    expect(screen.queryByText("Clipo")).not.toBeInTheDocument();
    expect(screen.queryByText("Agy Lens")).not.toBeInTheDocument();
    expect(screen.queryByText("TraceOff")).not.toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Explore apps/i }),
    ).toHaveAttribute("href", "/apps");
    expect(
      screen.getByRole("link", { name: /Download CV/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Drag to orbit 3D rig/i)).toBeInTheDocument();
    expect(
      screen.getByText(/01 · isometric\.grid\.prism/i),
    ).toBeInTheDocument();
  });

  test("switches 3D stage topologies via click and ArrowRight/ArrowLeft keys", () => {
    renderHero();

    const tablist = screen.getByRole("tablist", {
      name: /Engineering domains/i,
    });
    const webTab = screen.getByRole("tab", { name: /Web & SaaS/i });
    const nativeTab = screen.getByRole("tab", { name: /Native & Systems/i });
    const aiTab = screen.getByRole("tab", { name: /Agentic AI/i });
    const infraTab = screen.getByRole("tab", { name: /Cloud & Edge/i });

    expect(webTab).toHaveAttribute("aria-selected", "true");
    expect(nativeTab).toHaveAttribute("aria-selected", "false");

    fireEvent.click(infraTab);
    expect(infraTab).toHaveAttribute("aria-selected", "true");
    expect(webTab).toHaveAttribute("aria-selected", "false");
    expect(
      screen.getByText(/04 · modular\.cube\.lattice/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(tablist, { key: "ArrowLeft" });
    expect(aiTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/03 · geodesic\.neural\.icosahedron/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(infraTab).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(webTab).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(nativeTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/02 · nested\.double\.octahedron/i),
    ).toBeInTheDocument();
  });

  test("toggles Play/Pause control without aria-pressed and respects prefers-reduced-motion", () => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      addListener: jest.fn(),
      removeListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    renderHero();

    const pauseButton = screen.getByRole("button", { name: /Pause 3D stage/i });
    expect(pauseButton).toHaveTextContent("Pause");
    expect(pauseButton).not.toHaveAttribute("aria-pressed");

    fireEvent.click(pauseButton);

    const playButton = screen.getByRole("button", { name: /Play 3D stage/i });
    expect(playButton).toHaveTextContent("Play");
    expect(playButton).not.toHaveAttribute("aria-pressed");
  });
});
