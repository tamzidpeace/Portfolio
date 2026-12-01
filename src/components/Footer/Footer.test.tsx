import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "@/components/Footer.tsx";

describe("Interactive CS Evolution Footer", () => {
  test("renders all 7 CS evolution eras and switches narrative on tab click", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/Mechanical Engines & the First Algorithm/i),
    ).toBeInTheDocument();

    const aiTab = screen.getByRole("tab", { name: /2017–NOW/i });
    fireEvent.click(aiTab);

    expect(
      screen.getByText(/Transformers, Reasoning & Agentic Systems/i),
    ).toBeInTheDocument();
  });

  test("supports Pause, Play, and Replay playback controls", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    const pauseBtn = screen.getByRole("button", {
      name: /Pause timeline animation/i,
    });
    fireEvent.click(pauseBtn);
    expect(
      screen.getByRole("button", { name: /Play timeline animation/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /1969/i }));
    expect(
      screen.getByText(/Operating Systems, C & Packet Networks/i),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Replay evolution from 1843/i }),
    );
    expect(
      screen.getByText(/Mechanical Engines & the First Algorithm/i),
    ).toBeInTheDocument();
  });

  test("terminal era command syncs the evolution timeline", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    const input = screen.getByLabelText(/Type a footer command/i);
    fireEvent.change(input, { target: { value: "era 1936" } });
    fireEvent.submit(input.closest("form")!);

    expect(
      screen.getByRole("heading", {
        name: /Computability & Universal Machines/i,
      }),
    ).toBeInTheDocument();
  });
});
