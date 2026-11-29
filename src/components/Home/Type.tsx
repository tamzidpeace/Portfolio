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
          "software engineer",
          "open-source builder",
          "full-stack: laravel · react · flutter",
          "shipping software since 2020",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 40,
      } as TypewriterOptions}
    />
  );
};

export default Type;
