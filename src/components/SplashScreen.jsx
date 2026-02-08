import React, { useEffect, useMemo, useState } from "react";

const SplashScreen = () => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const bubbles = useMemo(
    () =>
      [...Array(16)].map(() => ({
        left: Math.random() * 100,
        size: 8 + Math.random() * 24,
        delay: Math.random() * 2,
        duration: 4 + Math.random() * 6,
        drift: Math.random() * 20 - 10,
      })),
    []
  );

  if (done) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden">
      {/* bubbles background */}
      <div aria-hidden className="absolute inset-0">
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: b.left + "vw",
              width: b.size + "px",
              height: b.size + "px",
              animationDelay: b.delay + "s",
              animationDuration: b.duration + "s",
              // custom property for slight horizontal drift
              ['--drift'.replace('', '')]: b.drift + 'px',
            }}
          />
        ))}
      </div>
      <div className="text-3xl md:text-5xl font-extrabold tracking-wide">
        <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">Anmol Tyagi</span>
      </div>
    </div>
  );
};

export default SplashScreen;


