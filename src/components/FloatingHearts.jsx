import { useEffect, useRef } from "react";

const HEARTS = ["❤️", "🌹", "✨", "💕", "🌸", "💫"];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

export default function FloatingHearts() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const spawnHeart = () => {
      const el = document.createElement("span");
      el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];

      const size = randomBetween(14, 28);
      const startX = randomBetween(0, 100);
      const duration = randomBetween(7, 14);
      const delay = randomBetween(0, 2);
      const drift = randomBetween(-60, 60);

      Object.assign(el.style, {
        position: "absolute",
        left: `${startX}vw`,
        bottom: "-40px",
        fontSize: `${size}px`,
        opacity: "0",
        pointerEvents: "none",
        animation: `floatUp ${duration}s ${delay}s ease-in forwards`,
        "--drift": `${drift}px`,
        filter: "drop-shadow(0 0 4px rgba(244,167,185,0.5))",
      });

      container.appendChild(el);
      setTimeout(() => el.remove(), (duration + delay) * 1000 + 100);
    };

    // Initial burst
    for (let i = 0; i < 8; i++) spawnHeart();

    const interval = setInterval(spawnHeart, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          10%  { opacity: 0.7; }
          90%  { opacity: 0.4; }
          100% { transform: translateY(-100vh) translateX(var(--drift)); opacity: 0; }
        }
      `}</style>
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />
    </>
  );
}
