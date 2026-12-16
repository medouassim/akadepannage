"use client";
import { useState } from "react";

// Drag (or use the arrow keys on) the invisible range input to reveal the "before" image.
export default function BeforeAfter({ before, after, labelBefore, labelAfter, alt }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="ba" style={{ "--pos": `${pos}%` }}>
      <img src={after} alt={alt} />
      <img className="ba-top" src={before} alt="" />
      <span className="ba-tag">{labelBefore}</span>
      <span className="ba-tag r">{labelAfter}</span>
      <div className="ba-line" />
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${labelBefore} / ${labelAfter}`}
      />
    </div>
  );
}
