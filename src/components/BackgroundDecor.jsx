import React from "react";

const BackgroundDecor = () => {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-vignette">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl" style={{
        background: "radial-gradient(circle at 30% 30%, rgba(168,85,247,0.25), transparent 60%)"
      }} />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl" style={{
        background: "radial-gradient(circle at 70% 70%, rgba(59,130,246,0.25), transparent 60%)"
      }} />
    </div>
  );
};

export default BackgroundDecor;


