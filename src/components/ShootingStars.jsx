import React, { useMemo } from "react";

function ShootingStars() {
  const trails = useMemo(() =>
    [...Array(3)].map((_, i) => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: i * 2,
      duration: 2 + Math.random() * 2,
    })), []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      {trails.map((t, i) => (
        <div
          key={i}
          className="shooting-star"
          style={{
            top: t.top + "vh",
            left: t.left + "vw",
            animationDelay: t.delay + "s",
            animationDuration: t.duration + "s",
          }}
        />
      ))}
    </div>
  );
}

export default ShootingStars;
