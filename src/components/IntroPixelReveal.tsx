import { useEffect, useRef } from "react";

const RESOLVE_DURATION_MS = 6800;

function paintBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = "#050817";
  ctx.fillRect(0, 0, width, height);

  const scale = Math.max(width, height);
  const glows = [
    { x: 0.15, y: 0.76, radius: 0.48, color: "rgba(24, 106, 158, 0.56)" },
    { x: 0.87, y: 0.24, radius: 0.54, color: "rgba(79, 54, 165, 0.54)" },
    { x: 0.78, y: 0.86, radius: 0.34, color: "rgba(41, 77, 153, 0.35)" },
  ];

  for (const { x, y, radius, color } of glows) {
    const glow = ctx.createRadialGradient(x * width, y * height, 0, x * width, y * height, radius * scale);
    glow.addColorStop(0, color);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
  }

  for (let index = 0; index < 105; index++) {
    const x = (((index * 127 + 29) % 997) / 997) * width;
    const y = (((index * 211 + 83) % 991) / 991) * height;
    const brightness = 0.12 + (index % 7) * 0.08;
    const size = index % 9 === 0 ? 2 : 1;
    ctx.fillStyle = `rgba(184, 218, 255, ${brightness})`;
    ctx.fillRect(Math.round(x), Math.round(y), size, size);
  }
}

export function IntroPixelReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const backdrop = document.createElement("canvas");
    const backdropCtx = backdrop.getContext("2d");
    if (!backdropCtx) return;

    let frame = 0;
    let previousPaint = -Infinity;
    const startedAt = performance.now();

    const draw = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / RESOLVE_DURATION_MS);
      if (now - previousPaint >= 32 || progress === 1) {
        previousPaint = now;

        const width = Math.max(1, canvas.clientWidth);
        const height = Math.max(1, canvas.clientHeight);
        if (backdrop.width !== width || backdrop.height !== height) {
          backdrop.width = width;
          backdrop.height = height;
          paintBackdrop(backdropCtx, width, height);
        }

        const startingBlock = Math.max(20, Math.min(50, width / 23));
        const block = startingBlock ** (1 - progress);
        const columns = Math.ceil(width / block);
        const rows = Math.ceil(height / block);
        if (canvas.width !== columns || canvas.height !== rows || progress === 0 || progress === 1) {
          canvas.width = columns;
          canvas.height = rows;
          ctx.drawImage(backdrop, 0, 0, columns, rows);
        }
      }

      if (progress < 1) frame = requestAnimationFrame(draw);
    };

    draw(startedAt);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas className="l-pixels" ref={canvasRef} aria-hidden="true" />;
}
