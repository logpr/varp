"use client";

import { useEffect, useRef } from "react";

import { SHAPES, type Shape } from "./shapes";
import { slice, type Slice } from "./slices";

/*
  A solid cut into level slices and drawn from the floor up, each slice
  filled with the ground colour so it hides what is under it. It turns as it
  crosses the screen and leans towards the pointer; when neither moves,
  nothing is drawn.
*/

const LEVELS = 58;
/** How far the reader looks down on it, in radians. */
const PITCH = 0.5;
const REST = -0.55;

const cache = new Map<Shape, Slice[]>();

function slicesOf(shape: Shape): Slice[] {
  let slices = cache.get(shape);
  if (!slices) {
    slices = slice(SHAPES[shape], LEVELS);
    cache.set(shape, slices);
  }
  return slices;
}

function draw(
  context: CanvasRenderingContext2D,
  slices: Slice[],
  width: number,
  height: number,
  turn: number,
  ground: string,
  ink: string
) {
  const scale = Math.min(height / 2.95, width / 2.45);
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  const rise = Math.cos(PITCH) * scale;
  const depth = Math.sin(PITCH) * scale;

  context.clearRect(0, 0, width, height);
  context.fillStyle = ground;
  context.strokeStyle = ink;
  context.lineWidth = Math.max(1, scale / 118);
  context.lineJoin = "round";

  for (const { y, outlines } of slices) {
    context.beginPath();
    for (const outline of outlines) {
      for (let index = 0; index < outline.length; index += 2) {
        const x = outline[index];
        const z = outline[index + 1];
        const px = width / 2 + (x * cos - z * sin) * scale;
        const py = height / 2 - y * rise + (x * sin + z * cos) * depth;
        if (index === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
    }
    context.fill("evenodd");
    context.stroke();
  }
}

export function Sculpture({ shape, ground, ink }: { shape: Shape; ground: string; ink: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const panel = canvas?.closest<HTMLElement>("[data-panel]") ?? canvas;
    if (!canvas || !context || !panel) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let slices: Slice[] | null = null;
    let near = false;
    let frame = 0;
    let lean = 0;
    let turn: number | null = null;

    function target(): number {
      if (still.matches) return REST;
      const box = canvas!.getBoundingClientRect();
      const passed = (box.top + box.height / 2) / window.innerHeight - 0.5;
      return REST + passed * 1.1 + lean;
    }

    function tick() {
      frame = 0;
      if (!near || !context || !canvas) return;
      slices ??= slicesOf(shape);
      const goal = target();
      turn = turn === null ? goal : turn + (goal - turn) * 0.14;
      const settled = Math.abs(goal - turn) < 0.0015;
      if (settled) turn = goal;
      draw(context, slices, canvas.clientWidth, canvas.clientHeight, turn, ground, ink);
      if (!settled) wake();
    }

    function wake() {
      if (!frame && near) frame = requestAnimationFrame(tick);
    }

    function fit() {
      if (!canvas || !context) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      wake();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const box = panel!.getBoundingClientRect();
      lean = ((event.clientX - box.left) / box.width - 0.5) * 2.2;
      wake();
    }

    function leave() {
      lean = 0;
      wake();
    }

    const size = new ResizeObserver(fit);
    const sight = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        wake();
      },
      { rootMargin: "300px" }
    );
    size.observe(canvas);
    sight.observe(canvas);
    window.addEventListener("scroll", wake, { passive: true });
    panel.addEventListener("pointermove", move);
    panel.addEventListener("pointerleave", leave);
    return () => {
      size.disconnect();
      sight.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      panel.removeEventListener("pointermove", move);
      panel.removeEventListener("pointerleave", leave);
    };
  }, [shape, ground, ink]);

  return <canvas ref={ref} className="sculpture" aria-hidden="true" />;
}
