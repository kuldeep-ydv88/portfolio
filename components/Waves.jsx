"use client";
import { useEffect, useRef } from "react";

export default function Waves({ running }) {
  const ref = useRef(null);
  const clock = useRef(0);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const stars = Array.from({ length: 145 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    let width,
      height,
      frame,
      last = 0;
    function draw() {
      const t = clock.current;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#abffed";
      for (const [x, y, z] of stars) {
        ctx.globalAlpha = 0.36 + 0.3 * Math.sin(6 * z + t);
        ctx.beginPath();
        ctx.arc(
          width * x,
          (height * y + 9 * t * (z + 0.2)) % height,
          0.4 + z * 1.1,
          0,
          2 * Math.PI,
        );
        ctx.fill();
      }
      // Sample two ribbons along their length. Vary phase across the strands to create folds.
      for (let band = 0; band < 2; band++) {
        ctx.strokeStyle = band ? "#51f9c3" : "#519fff";
        const strands = width < 700 ? 20 : 36;
        for (let j = 0; j < strands; j++) {
          const f = j / strands;
          ctx.beginPath();
          for (let x = 0; x <= width + 8; x += 8) {
            const u = x / width;
            const y =
              0.58 +
              0.21 *
                Math.sin(6.4 * u - 1.1 + t * 0.48 + band * 0.65 + f * 0.85) +
              0.095 * Math.cos(10 * u + t * 0.67 + f * 1.5) +
              0.13 * (f - 0.5);
            ctx.lineTo(x, height * y);
          }
          ctx.lineWidth = 1;
          ctx.globalAlpha = 0.42;
          ctx.stroke();
          if (j % 4 === 0) {
            ctx.lineWidth = 22;
            ctx.globalAlpha = 0.035;
            ctx.stroke();
          }
        }
      }
    }
    function tick(now) {
      if (now - last >= 32) {
        clock.current += Math.min(now - last, 64) / 1000;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    });
    observer.observe(canvas);
    if (running) frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [running]);
  return <canvas ref={ref} aria-hidden="true" className="waves" />;
}
