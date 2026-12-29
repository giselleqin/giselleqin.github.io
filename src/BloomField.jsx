import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion-preference";
import "./bloom-field.css";

const glyphPaths = [
  "M .9 0 A .9 .9 0 1 0 -.9 0 A .9 .9 0 1 0 .9 0 Z",
  "M -.78 -.78 H .78 V .78 H -.78 Z",
  "M 0 -.98 L .98 0 L 0 .98 L -.98 0 Z",
  "M -.27 -.94 H .27 V -.27 H .94 V .27 H .27 V .94 H -.27 V .27 H -.94 V -.27 H -.27 Z",
  "M .94 0 A .94 .94 0 1 0 -.94 0 A .94 .94 0 1 0 .94 0 Z M .48 0 A .48 .48 0 1 0 -.48 0 A .48 .48 0 1 0 .48 0 Z",
  "M -.74 -.79 H -.42 V .79 H -.74 Z M -.16 -.79 H .16 V .79 H -.16 Z M .42 -.79 H .74 V .79 H .42 Z",
  "M 0 -1 L .9 .68 H -.9 Z",
  "M 0 -1 L .25 -.25 L 1 0 L .25 .25 L 0 1 L -.25 .25 L -1 0 L -.25 -.25 Z",
];

const centerSpin = Math.PI / 7.5; // 24 degrees per second at the pointer.

const textSelector = [
  "h1", "h2", "p", "figcaption", "a",
  ".desk-folder-title", ".desk-folder-subtitle", ".footer-identity > *",
].join(", ");

function flowerGlyph(punchedCenter) {
  const path = new Path2D();
  const petalAngle = Math.PI / 3;
  const point = (angle, radius) => [Math.cos(angle) * radius, Math.sin(angle) * radius];

  path.moveTo(...point(-petalAngle / 2, .69));
  for (let petal = 0; petal < 6; petal++) {
    const angle = petal * petalAngle;
    path.bezierCurveTo(
      ...point(angle - petalAngle * .36, 1.17),
      ...point(angle + petalAngle * .36, 1.17),
      ...point(angle + petalAngle / 2, .69),
    );
  }
  path.closePath();

  if (punchedCenter) {
    path.moveTo(.21, 0);
    path.arc(0, 0, .21, 0, 2 * Math.PI);
  }

  return path;
}

function smoothstep(value) {
  return value * value * (3 - 2 * value);
}

function textFade(x, y, textLines) {
  const feather = 44;
  let distance = feather;

  for (const line of textLines) {
    const dx = Math.max(line.left - x, x - line.right, 0);
    const dy = Math.max(line.top - y, y - line.bottom, 0);
    if (dx >= distance || dy >= distance) continue;
    distance = Math.min(distance, Math.hypot(dx, dy));
  }

  return .14 + .86 * smoothstep(distance / feather);
}

export function BloomField({ placement, dark }) {
  const field = useRef(null);

  useEffect(() => {
    const canvas = field.current;
    const surface = canvas.parentElement;
    const context = canvas.getContext("2d");
    if (!context) return;

    const glyphs = [
      ...glyphPaths.map((path) => new Path2D(path)),
      flowerGlyph(true),
      flowerGlyph(false),
    ];
    const textRange = document.createRange();
    const labels = Array.from(surface.querySelectorAll(textSelector));
    let textLines = [];
    let measureText = true;
    const styles = getComputedStyle(canvas);
    const palette = [
      dark ? "--cool-gray" : "--cobalt",
      "--coral",
      "--baby-blue",
      dark ? "--paper" : "--cobalt",
    ].map((name) => styles.getPropertyValue(name).trim());

    const cells = new Map();
    let columns = 0;
    let rows = 0;
    let spacing = 0;
    let radius = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let lastTime = 0;
    let pointer = null;

    function stamp({ x, y }) {
      const firstColumn = Math.max(0, Math.floor((x - radius) / spacing));
      const lastColumn = Math.min(columns - 1, Math.floor((x + radius) / spacing));
      const firstRow = Math.max(0, Math.floor((y - radius) / spacing));
      const lastRow = Math.min(rows - 1, Math.floor((y + radius) / spacing));

      for (let row = firstRow; row <= lastRow; row++) {
        for (let column = firstColumn; column <= lastColumn; column++) {
          const centerX = (column + .5) * spacing;
          const centerY = (row + .5) * spacing;
          const distance = Math.hypot(x - centerX, y - centerY);
          if (distance >= radius) continue;

          const proximity = 1 - distance / radius;
          const intensity = smoothstep(proximity);
          const key = row * columns + column;
          const cell = cells.get(key);
          if (cell) {
            cell.target = Math.max(cell.target, intensity);
          } else {
            const seed = Math.imul(column + 1, 73856093) ^ Math.imul(row + 1, 19349663);
            const variation = (seed ^ (seed >>> 13)) >>> 0;
            cells.set(key, {
              x: centerX,
              y: centerY,
              target: intensity,
              bloom: 0,
              angle: (variation % 8 - 4) * .15,
              variation,
            });
          }
        }
      }
    }

    function draw(time) {
      frame = 0;
      const elapsed = lastTime ? Math.min(time - lastTime, 48) : 16;
      lastTime = time;
      const reducedMotion = prefersReducedMotion({ allowProductionPreview: true });
      if (reducedMotion) cells.clear();
      if (pointer) stamp(pointer);

      if (measureText && cells.size) {
        const bounds = canvas.getBoundingClientRect();
        textLines = labels.flatMap((label) => {
          textRange.selectNodeContents(label);
          return Array.from(textRange.getClientRects())
            .filter((rect) => rect.width && rect.height)
            .map((rect) => ({
              left: rect.left - bounds.left,
              right: rect.right - bounds.left,
              top: rect.top - bounds.top,
              bottom: rect.bottom - bounds.top,
            }));
        });
        measureText = false;
      }

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      for (const [key, cell] of cells) {
        if (reducedMotion) {
          cell.bloom = cell.target;
        } else {
          cell.bloom += (cell.target - cell.bloom) * (1 - Math.exp(-elapsed / 88));
          cell.target *= Math.exp(-elapsed / 205);
          if (pointer) {
            const distance = Math.hypot(cell.x - pointer.x, cell.y - pointer.y);
            const proximity = Math.max(0, 1 - distance / radius);
            cell.angle = (cell.angle + centerSpin * smoothstep(proximity) * elapsed / 1000) % (2 * Math.PI);
          }
        }
        if (Math.max(cell.bloom, cell.target) < .018) {
          cells.delete(key);
          continue;
        }

        const { bloom, variation } = cell;
        const size = spacing * (.035 + .51 * bloom) * (.9 + (variation % 9) / 45);
        context.setTransform(ratio, 0, 0, ratio, cell.x * ratio, cell.y * ratio);
        context.rotate(cell.angle);
        context.scale(size, size);
        context.globalAlpha = Math.min(1, bloom * 1.45) * textFade(cell.x, cell.y, textLines);
        context.fillStyle = palette[(variation >>> 8) % palette.length];
        context.fill(glyphs[variation % glyphs.length], "evenodd");
      }

      if (cells.size && !reducedMotion) {
        frame = requestAnimationFrame(draw);
      } else {
        lastTime = 0;
      }
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      spacing = parseFloat(getComputedStyle(canvas).getPropertyValue("--bloom-spacing"));
      radius = Math.min(78, spacing * 4.7);
      columns = Math.floor(width / spacing);
      rows = Math.floor(height / spacing);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      cells.clear();
      pointer = null;
      measureText = true;
    }

    function move(event) {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const bounds = canvas.getBoundingClientRect();
      const next = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (pointer && !prefersReducedMotion({ allowProductionPreview: true })) {
        const dx = next.x - pointer.x;
        const dy = next.y - pointer.y;
        const steps = Math.ceil(Math.hypot(dx, dy) / spacing);
        for (let step = 1; step < steps; step++) {
          stamp({ x: pointer.x + dx * step / steps, y: pointer.y + dy * step / steps });
        }
      }
      stamp(next);
      pointer = next;
      measureText = true;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function leave() {
      pointer = null;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    surface.addEventListener("pointermove", move, { passive: true });
    surface.addEventListener("pointerleave", leave);
    surface.addEventListener("pointercancel", leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", leave);
      surface.removeEventListener("pointercancel", leave);
    };
  }, [dark]);

  return (
    <canvas
      className={`bloom-field bloom-field--${placement}`}
      data-dark={dark ? "" : undefined}
      ref={field}
      aria-hidden="true"
    />
  );
}
