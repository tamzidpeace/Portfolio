import React from "react";
import Typewriter from "typewriter-effect";

interface TypewriterOptions {
  strings: string[];
  autoStart: boolean;
  loop: boolean;
  deleteSpeed: number;
}

const Type: React.FC = () => {
  return (
    <Typewriter
      options={{
        strings: [
          "ai-first software engineer",
          "php · laravel · node.js · nestjs · next.js",
          "open-source builder & problem solver",
          "building beneficial software since 2020",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 40,
      } as TypewriterOptions}
    />
  );
};

export default Type;
