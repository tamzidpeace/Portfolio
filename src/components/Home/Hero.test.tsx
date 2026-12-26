import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Hero from "./Hero.tsx";

function renderHero() {
  return render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>,
  );
}

describe("Hero", () => {
  test("renders editorial header, CTAs, signal metrics strip, and has no game or replay button inside Hero", () => {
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

    expect(
      screen.getByRole("link", { name: /Explore apps/i }),
    ).toHaveAttribute("href", "/apps");
    expect(
      screen.getByRole("link", { name: /Download CV/i }),
    ).toBeInTheDocument();

    expect(screen.getByText(/Enterprise Systems/i)).toBeInTheDocument();
    expect(screen.getByText(/Personal Products/i)).toBeInTheDocument();

    // No Replay intro button, Bit Flip game, or 3D stage in Hero
    expect(screen.queryByRole("button", { name: /Replay intro/i })).not.toBeInTheDocument();
    expect(screen.queryByTestId("bit-flip-puzzle")).not.toBeInTheDocument();
    expect(screen.queryByText(/Drag to orbit 3D rig/i)).not.toBeInTheDocument();
  });
});
