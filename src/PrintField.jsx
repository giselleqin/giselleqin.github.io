import React, { useRef } from "react";
import { useInView } from "motion/react";
import { prefersReducedMotion } from "./motion-preference";
import "./print-field.css";

const silhouettes = {
  band: { rows: 8, heights: [2, 3, 5, 5, 6, 5, 4, 5, 3, 4, 5, 3, 2, 3, 2, 3, 2, 3, 2, 4, 3, 4, 3, 5, 4, 5, 5, 6, 5, 4, 5, 3, 4, 3] },
  cluster: { rows: 5, heights: [1, 2, 1, 3, 2, 4, 4, 3, 2] },
  edge: { rows: 3, heights: [1, 1, 2, 1, 2, 2, 3, 2, 3, 3, 2, 3] },
  banner: {
    rows: 4,
    heights: [
      3, 2, 2, 1, 1, 2, 2, 3, 2, 1, 2, 1, 0, 1, 2, 3, 2, 2, 1, 1,
      0, 1, 0, 0, 1, 2, 3, 3, 2, 1, 2, 3, 2, 1, 1, 1, 2, 2, 3, 4,
      4, 3, 2, 1, 1, 2, 2, 3, 3, 3, 2, 1, 2, 3, 2, 2, 2, 3, 4, 4,
    ],
  },
  footer: {
    rows: 7,
    heights: [
      5, 4, 3, 2, 2, 2, 3, 2, 2, 1, 1, 2, 1, 0, 0, 1, 1, 0, 0, 1,
      2, 2, 1, 2, 2, 1, 2, 3, 3, 3, 4, 4, 4, 3, 2, 2, 1, 0, 1, 2,
      3, 4, 4, 3, 3, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 6, 7, 5, 3,
      2, 2, 2, 3, 2, 2, 1, 0, 0, 1, 2, 2, 3, 3, 4, 6,
    ],
  },
};
const shapes = ["circle", "square", "ring", "circle", "plus", "stripes", "circle", "square", "plus", "dot"];
const palettes = {
  dark: ["baby-blue", "paper", "cool-gray", "baby-blue", "paper", "coral", "cool-gray", "baby-blue", "coral"],
  light: ["cobalt", "baby-blue", "cobalt", "coral", "cobalt", "baby-blue", "cobalt", "baby-blue", "coral"],
};

function buildMarks({ heights, rows }) {
  return heights.flatMap((height, column) => {
    const extra = height > 0 && height + 2 <= rows && (column % 5 === 2 || column % 7 === 4);
    return Array.from({ length: height + Number(extra) }, (_, row) => {
      const pattern = (column * 17 + row * 23 + column * row * 7) % 97;
      return {
        column,
        row: row === height ? row + 1 : row,
        shape: row === height ? (pattern % 3 === 0 ? "plus" : "dot") : shapes[pattern % shapes.length],
        colorIndex: pattern + row + column * 3,
        drift: (pattern % 9) - 4,
        size: 70 + pattern % 35,
      };
    });
  });
}

const marksByVariant = Object.fromEntries(
  Object.entries(silhouettes).map(([variant, silhouette]) => [variant, buildMarks(silhouette)]),
);

export function PrintField({ variant = "band", tone = "dark", className = "" }) {
  const field = useRef(null);
  const visible = useInView(field, { once: true, amount: .25 });
  const { rows, heights } = silhouettes[variant];
  const colors = palettes[tone];

  function pulseMark(event) {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const glyph = event.target.closest(".print-field-glyph");
    if (!glyph || glyph.getAnimations().length) return;
    glyph.animate(
      [{ transform: "none" }, { transform: "translateY(-8px) scale(1.18)", offset: .38 }, { transform: "none" }],
      { duration: 490, easing: "cubic-bezier(.2,.7,.2,1)" },
    );
  }

  return (
    <div
      className={`print-field print-field--${variant} ${variant === "band" ? "shell" : ""} ${className}`}
      ref={field}
      data-visible={visible}
      style={{ "--field-columns": heights.length, "--field-rows": rows }}
      onPointerOver={pulseMark}
      aria-hidden="true"
    >
      <div className="print-field-grid">
        {marksByVariant[variant].map(({ column, row, shape, colorIndex, drift, size }) => (
          <span
            className="print-field-mark"
            key={`${column}-${row}`}
            style={{
              "--column": column + 1,
              "--row": rows - row,
              "--ink-color": `var(--${colors[colorIndex % colors.length]})`,
              "--drift": `${drift}px`,
              "--size": `${size}%`,
              "--delay": `${row * 37 + column * 7}ms`,
            }}
          >
            <span className={`print-field-glyph print-field-${shape}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
