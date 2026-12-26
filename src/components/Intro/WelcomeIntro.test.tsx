import { act, fireEvent, render, screen } from "@testing-library/react";
import WelcomeIntro, {
  chooseAiMove,
  evaluateBoard,
  INTRO_STORAGE_KEY,
} from "./WelcomeIntro.tsx";

describe("WelcomeIntro (Salam Greeting + Tic-Tac-Toe Gate)", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("shows Assalamu Alaikum & Welcome to Curious Arafat greeting then transitions to Tic-Tac-Toe", () => {
    const onComplete = jest.fn();
    render(<WelcomeIntro open={true} onComplete={onComplete} />);

    expect(screen.getByTestId("intro-greeting")).toBeInTheDocument();
    expect(screen.getByText(/Assalamu Alaikum/i)).toBeInTheDocument();
    expect(screen.getByText(/Curious Arafat/i)).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(2800);
    });

    expect(screen.getByTestId("intro-tictactoe")).toBeInTheDocument();
    expect(screen.getByRole("grid", { name: /Tic-Tac-Toe/i })).toBeInTheDocument();
  });

  test("shows Congratulations message when player wins and allows entering portfolio", () => {
    const onComplete = jest.fn();
    // Deterministic rng = 0.99 makes AI skip blocking so X can cleanly complete top row (0, 1, 2)
    render(
      <WelcomeIntro
        open={true}
        onComplete={onComplete}
        initialStage="game"
        aiDelayMs={0}
        aiRng={() => 0.99}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Row 1 Col 1, empty/i }));
    fireEvent.click(screen.getByRole("button", { name: /Row 1 Col 2, empty/i }));
    fireEvent.click(screen.getByRole("button", { name: /Row 1 Col 3, empty/i }));

    expect(screen.getByTestId("intro-outcome")).toBeInTheDocument();
    expect(screen.getByText(/Congratulations!/i)).toBeInTheDocument();
    expect(screen.getByText(/I have something else for you/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Enter Portfolio/i }));
    act(() => {
      jest.advanceTimersByTime(400);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(window.sessionStorage.getItem(INTRO_STORAGE_KEY)).toBe("1");
  });

  test("shows sympathetic 'You lost, but I have something else for you' message when AI wins", () => {
    const onComplete = jest.fn();
    // Deterministic rng = 0.0 -> AI takes center (4), then corner (0), then winning move (8)
    render(
      <WelcomeIntro
        open={true}
        onComplete={onComplete}
        initialStage="game"
        aiDelayMs={0}
        aiRng={() => 0.0}
      />,
    );

    // X plays edges 1, 3, 5 letting AI build diagonal 4 -> 0 -> 8
    fireEvent.click(screen.getByRole("button", { name: /Row 1 Col 2, empty/i }));
    fireEvent.click(screen.getByRole("button", { name: /Row 2 Col 1, empty/i }));
    fireEvent.click(screen.getByRole("button", { name: /Row 2 Col 3, empty/i }));

    expect(screen.getByTestId("intro-outcome")).toBeInTheDocument();
    expect(screen.getByText(/You lost this round/i)).toBeInTheDocument();
    expect(screen.getByText(/but I have something else for you/i)).toBeInTheDocument();
  });

  test("evaluateBoard & chooseAiMove detect winning lines and pick immediate winning moves", () => {
    expect(
      evaluateBoard(["X", "X", "X", null, "O", null, null, null, null]).winner,
    ).toBe("X");

    // AI has O at 0 and 1 -> must take 2 to win
    expect(
      chooseAiMove(["O", "O", null, "X", "X", null, null, null, null]),
    ).toBe(2);
  });
});
