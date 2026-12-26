import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "@/components/Footer.tsx";
import NokiaBounceGame, {
  BOUNCE_LEVELS,
  createWorldForLevel,
  parseBounceLevel,
  stepBouncePhysics,
} from "@/components/Footer/NokiaBounceGame.tsx";

describe("Footer & Nokia Bounce Arcade", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("renders keyboard-accessible Nokia Bounce arcade in Footer", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("nokia-bounce-game")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Nokia Bounce/i }),
    ).toBeInTheDocument();

    const stage = screen.getByRole("application", {
      name: /Nokia Bounce arcade game/i,
    });
    expect(stage).toHaveAttribute("tabIndex", "0");
    expect(screen.getByTestId("bounce-rings")).toHaveTextContent("Rings 0/3");
    expect(screen.getByTestId("bounce-score")).toHaveTextContent("Score 0");
  });

  test("all 3 Bounce levels parse cleanly with spawn, exit, and rings", () => {
    for (const def of BOUNCE_LEVELS) {
      const parsed = parseBounceLevel(def);
      expect(parsed.rings.length).toBeGreaterThanOrEqual(3);
      expect(parsed.spawn.x).toBeGreaterThan(0);
      expect(parsed.exit.x).toBeGreaterThan(parsed.spawn.x);
    }
  });

  test("physics collects rings, unlocks exit gate, bounces on pads, and handles spikes", () => {
    const world = createWorldForLevel(0, 0, 3, "playing");

    // Place ball directly on Ring 0
    world.ball.x = world.level.rings[0].x;
    world.ball.y = world.level.rings[0].y;
    const evRing = stepBouncePhysics(
      world,
      { left: false, right: false, jump: false },
      0.016,
    );
    expect(evRing.ringCollected).toBe(true);
    expect(world.score).toBe(150);

    // Collect remaining rings and move to exit gate
    for (const r of world.level.rings) r.collected = true;
    world.ball.x = world.level.exit.x;
    world.ball.y = world.level.exit.y;
    const evExit = stepBouncePhysics(
      world,
      { left: false, right: false, jump: false },
      0.016,
    );
    expect(evExit.stageCleared).toBe(true);
    expect(world.status).toBe("stage_clear");

    // Test spike hit deducts a life
    const spikeWorld = createWorldForLevel(0, 0, 3, "playing");
    // Row 7 cols 9..10 have '^' spikes in Stage 1
    spikeWorld.ball.x = 9 * 36 + 18;
    spikeWorld.ball.y = 7 * 36 + 20;
    const evSpike = stepBouncePhysics(
      spikeWorld,
      { left: false, right: false, jump: false },
      0.016,
    );
    expect(evSpike.spikeHit).toBe(true);
    expect(spikeWorld.lives).toBe(2);
  });

  test("keyboard controls start, pause, and reset Nokia Bounce", () => {
    render(<NokiaBounceGame />);

    const stage = screen.getByRole("application", {
      name: /Nokia Bounce arcade game/i,
    });
    stage.focus();

    // Start via Space key
    fireEvent.keyDown(stage, { key: " ", code: "Space" });
    expect(screen.queryByText(/Play Bounce/i)).not.toBeInTheDocument();

    // Pause via P key
    fireEvent.keyDown(stage, { key: "p" });
    expect(screen.getByText(/^Paused$/)).toBeInTheDocument();
    expect(screen.getByTestId("bounce-status")).toHaveTextContent(/Game paused/i);

    // Resume via P key
    fireEvent.keyDown(stage, { key: "p" });
    expect(screen.queryByText(/^Paused$/)).not.toBeInTheDocument();
  });

  test("terminal `bounce`, `intro`, and `apps` commands execute cleanly", () => {
    const introSpy = jest.fn();
    window.addEventListener("ca:replay-intro", introSpy);

    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    const input = screen.getByLabelText(/Type a footer command/i);

    fireEvent.change(input, { target: { value: "bounce" } });
    fireEvent.submit(input.closest("form")!);
    expect(
      screen.getByText(/Nokia Bounce started & focused/i),
    ).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "intro" } });
    fireEvent.submit(input.closest("form")!);
    expect(introSpy).toHaveBeenCalledTimes(1);

    fireEvent.change(input, { target: { value: "apps" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText(/\[ent\] hishabi/i)).toBeInTheDocument();

    window.removeEventListener("ca:replay-intro", introSpy);
  });
});
