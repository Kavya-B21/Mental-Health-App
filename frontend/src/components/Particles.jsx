import React from "react";

export default function Particles() {
  const particles = Array.from({ length: 40 });

  return (
    <div className="particle-wrapper">
      {particles.map((_, i) => (
        <div key={i} className="particle"></div>
      ))}

      <style>{`
        .particle-wrapper {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(99, 102, 241, 0.7);
          box-shadow: 0 0 8px rgba(236,72,153,0.6);
          animation: floatParticle 12s linear infinite;
        }

        ${particlesCSS()}

        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0) scale(0.8);
            opacity: 0.2;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100vh) translateX(30px) scale(1.2);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

function particlesCSS() {
  let styles = "";

  for (let i = 0; i < 40; i++) {
    const left = Math.random() * 100;
    const delay = Math.random() * 10;
    const duration = 10 + Math.random() * 10;
    const size = 2 + Math.random() * 4;

    styles += `
      .particle:nth-child(${i + 1}) {
        left: ${left}%;
        top: 100%;
        width: ${size}px;
        height: ${size}px;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
      }
    `;
  }

  return styles;
}
