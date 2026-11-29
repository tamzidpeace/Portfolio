import React from "react";
import GitHubCalendar from "react-github-calendar";
import { useUIStore } from "@/stores";
import Reveal from "@/components/ui/Reveal.tsx";

function Github(): React.ReactElement {
  const { theme } = useUIStore();

  const colourTheme = {
    light: ["#e3efe8", "#bcdcc9", "#8cc6a8", "#4fae7d", "#0b9e56"],
    dark: ["#161d1a", "#20342b", "#2a4e3d", "#356c50", "#46e08c"],
  };

  return (
    <section>
      <Reveal className="flex flex-col items-center">
        <span className="kicker mb-6">// commit log</span>
        <h2 className="h-display text-3xl sm:text-5xl text-ink text-center">
          Days I code<span className="text-accent">.</span>
        </h2>
        <div className="mt-10 w-full card p-5 sm:p-8 overflow-x-auto flex justify-center">
          <GitHubCalendar
            username="tamzidpeace"
            blockSize={14}
            blockMargin={5}
            theme={colourTheme}
            colorScheme={theme}
            fontSize={14}
          />
        </div>
      </Reveal>
    </section>
  );
}

export default Github;
