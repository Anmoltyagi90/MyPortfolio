import React, { useMemo } from "react";

function StarsBackground() {
  const stars = useMemo(() =>
    [...Array(100)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() > 0.8 ? 3 : 2,
      delay: Math.random() * 2,
    })), []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      {stars.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: s.top + "vh",
            left: s.left + "vw",
            width: s.size + "px",
            height: s.size + "px",
            animationDelay: s.delay + "s",
          }}
        />
      ))}
    </div>
  );
}

export default StarsBackground;
