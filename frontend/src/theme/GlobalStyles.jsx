import React from "react";
import { theme } from "./theme";

export default function GlobalStyles() {
  return (
    <style>{`
  @keyframes floatCard {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
    100% { transform: translateY(0px); }
  }

  @keyframes glowBorder {
    0% { border-color: rgba(99,102,241,0.4); }
    50% { border-color: rgba(236,72,153,0.6); }
    100% { border-color: rgba(99,102,241,0.4); }
  }

  input:focus {
    border-color: #818cf8;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.35);
    transform: scale(1.01);
  }

  button:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 30px rgba(236,72,153,0.6);
  }

  .card {
    animation: glowBorder 6s infinite alternate;
  }
`}</style>

  );
}
