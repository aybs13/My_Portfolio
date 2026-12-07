import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Full-Stack Developer | Next.js · React",
          "Cyber Security | Penetration Testing",
          "Web3 Explorer | Solidity · Solana",
        ],
        autoStart: true,
        loop: true,
        delay: 45,
        deleteSpeed: 25,
      }}
    />
  );
}

export default Type;
