import { fireEvent, render, screen } from "@testing-library/react";
import DevCursor, { resolveCursorZone } from "./DevCursor.tsx";

function mockMedia({
  fine = true,
  reducedMotion = false,
}: {
  fine?: boolean;
  reducedMotion?: boolean;
}) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches:
      query === "(hover: hover) and (pointer: fine)"
        ? fine
        : query === "(prefers-reduced-motion: reduce)"
          ? reducedMotion
          : false,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
}

describe("DevCursor", () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    jest.restoreAllMocks();
  });

  test("resolves area-aware modes and precedence accurately", () => {
    document.body.innerHTML = `
      <div id="bg"></div>
      <button id="btn">CTA</button>
      <div data-cursor="orbit">
        <canvas id="canvas"></canvas>
        <button id="stage-ctrl">Pause</button>
      </div>
      <div data-cursor="terminal">
        <div id="term-body"></div>
        <input id="term-input" />
      </div>
      <a data-cursor="inspect" data-cursor-label="VIEW ↗" id="card">
        <span id="card-title">App</span>
      </a>
      <article data-cursor="prose">
        <p id="para">Article paragraph</p>
      </article>
    `;

    expect(resolveCursorZone(document.getElementById("bg"))).toEqual({
      mode: "idle",
      label: "",
    });
    expect(resolveCursorZone(document.getElementById("btn"))).toEqual({
      mode: "action",
      label: "",
    });
    expect(resolveCursorZone(document.getElementById("canvas"))).toEqual({
      mode: "orbit",
      label: "ORBIT",
    });
    expect(resolveCursorZone(document.getElementById("stage-ctrl"))).toEqual({
      mode: "action",
      label: "",
    });
    expect(resolveCursorZone(document.getElementById("term-body"))).toEqual({
      mode: "terminal",
      label: ">_ SH",
    });
    expect(resolveCursorZone(document.getElementById("term-input"))).toEqual({
      mode: "hidden",
      label: "",
    });
    expect(resolveCursorZone(document.getElementById("card-title"))).toEqual({
      mode: "inspect",
      label: "VIEW ↗",
    });
    expect(resolveCursorZone(document.getElementById("para"))).toEqual({
      mode: "hidden",
      label: "",
    });
  });

  test("does not render on coarse/touch pointers or when prefers-reduced-motion is enabled", () => {
    mockMedia({ fine: false, reducedMotion: false });
    const { unmount } = render(<DevCursor />);
    expect(screen.queryByTestId("dev-cursor")).not.toBeInTheDocument();
    unmount();

    mockMedia({ fine: true, reducedMotion: true });
    render(<DevCursor />);
    expect(screen.queryByTestId("dev-cursor")).not.toBeInTheDocument();
  });

  test("updates visible state, area mode, and DRAG badge on fine pointer interaction", () => {
    mockMedia({ fine: true, reducedMotion: false });

    render(
      <div>
        <DevCursor />
        <div data-cursor="orbit" data-testid="orbit-stage">
          Stage
        </div>
        <div data-cursor="terminal" data-testid="terminal-box">
          Shell
        </div>
        <div data-cursor="prose" data-testid="prose-box">
          Article
        </div>
      </div>,
    );

    const reticle = screen.getByTestId("dev-cursor");
    expect(reticle).toHaveAttribute("aria-hidden", "true");
    expect(reticle).not.toHaveClass("dev-cursor-visible");

    const dispatchPointerMove = (
      target: Element,
      clientX: number,
      clientY: number,
    ) => {
      const evt = new MouseEvent("pointermove", {
        bubbles: true,
        clientX,
        clientY,
      });
      Object.defineProperty(evt, "pointerType", { value: "mouse" });
      fireEvent(target, evt);
    };

    const orbitStage = screen.getByTestId("orbit-stage");
    dispatchPointerMove(orbitStage, 120, 200);
    expect(reticle).toHaveClass("dev-cursor-visible");
    expect(reticle).toHaveAttribute("data-mode", "orbit");
    expect(reticle).toHaveTextContent("ORBIT");
    expect(reticle.style.transform).toBe("translate3d(120.00px, 200.00px, 0)");

    fireEvent.pointerDown(orbitStage, { pointerType: "mouse" });
    expect(reticle).toHaveAttribute("data-pressed", "true");
    expect(reticle).toHaveTextContent("DRAG");

    fireEvent.pointerUp(window);
    expect(reticle).toHaveAttribute("data-pressed", "false");
    expect(reticle).toHaveTextContent("ORBIT");

    dispatchPointerMove(screen.getByTestId("terminal-box"), 140, 240);
    expect(reticle).toHaveAttribute("data-mode", "terminal");
    expect(reticle).toHaveTextContent(">_ SH");

    dispatchPointerMove(screen.getByTestId("prose-box"), 150, 260);
    expect(reticle).toHaveAttribute("data-mode", "hidden");
    expect(reticle).not.toHaveClass("dev-cursor-visible");
  });
});
