import React, { useEffect, useRef } from "react";

const CursorTrail = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      }
    };

    const animate = () => {
      // ease ring to the mouse position
      const ease = 0.12;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40">
      <div
        ref={dotRef}
        style={{
          transform: "translate(-100px, -100px)",
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      />
      <div
        ref={ringRef}
        style={{
          transform: "translate(-100px, -100px)",
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20"
      >
        <div className="w-full h-full rounded-full bg-white/5 blur-md" />
      </div>
    </div>
  );
};

export default CursorTrail;


