import React from "react";

interface PreProps {
  load?: boolean;
}

function Pre({ load = false }: PreProps): React.ReactElement {
  return (
    <div className={`${load ? "preloader" : "preloader-none preloader"}`}>
      <p className="font-mono text-sm text-mute flex items-center gap-2">
        <span className="text-accent">~/arafat-kamal</span>
        <span className="text-faint">$</span>
        <span>boot portfolio --v3</span>
        <span className="cursor-blink inline-block w-2 h-4 bg-accent ml-1" />
      </p>
    </div>
  );
}

export default Pre;
