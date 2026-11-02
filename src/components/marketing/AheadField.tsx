"use client";

import { useEffect, useRef } from "react";

/**
 * Hero visual: a field of small information nodes. Near the pointer they
 * align into short forward strokes and drift ahead — scattered possibilities
 * organising into a direction. Canvas 2D, no WebGL, pauses when the tab is
 * hidden, renders a calm static field under reduced motion.
 */
export function AheadField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Node = { ax: number; ay: number; x: number; y: number; angle: number; len: number; alpha: number };
    let nodes: Node[] = [];
    let w = 0;
    let h = 0;
    const pointer = { x: -9999, y: -9999, active: 0 };
    let frame = 0;
    let raf = 0;
    let running = true;

    const colors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        dot: styles.getPropertyValue("--fg").trim() || "#0b0d0f",
        accent: styles.getPropertyValue("--accent").trim() || "#0066ff",
        info: styles.getPropertyValue("--info").trim() || "#5977ff",
      };
    };
    let palette = colors();
    const themeObserver = new MutationObserver(() => {
      palette = colors();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    function build() {
      const rect = canvas!.parentElement!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = w < 640 ? 26 : 30;
      const cols = Math.ceil(w / step) + 1;
      const rows = Math.ceil(h / step) + 1;
      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1;
          const jitterY = (Math.cos(r * 39.3468 + c * 11.135) * 24634.6345) % 1;
          const ax = c * step + jitterX * 6;
          const ay = r * step + jitterY * 6;
          nodes.push({ ax, ay, x: ax, y: ay, angle: Math.random() * Math.PI * 2, len: 0, alpha: 0.35 + Math.abs(jitterX) * 0.3 });
        }
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      const t = frame * 0.012;
      const radius = Math.min(w, h) * 0.42;
      const radiusSq = radius * radius;

      for (const n of nodes) {
        const dx = pointer.x - n.ax;
        const dy = pointer.y - n.ay;
        const distSq = dx * dx + dy * dy;
        const near = distSq < radiusSq ? 1 - Math.sqrt(distSq) / radius : 0;
        const influence = near * pointer.active;

        // Slow ambient drift so the field never looks dead.
        const driftX = Math.sin(n.ay * 0.015 + t) * 1.6;
        const driftY = Math.cos(n.ax * 0.012 + t * 0.8) * 1.2;

        // Near the pointer: align forward (slightly up and to the right) and stretch.
        const targetAngle = -0.25;
        n.angle += (targetAngle - n.angle) * (0.04 + influence * 0.18);
        const targetLen = influence * 11;
        n.len += (targetLen - n.len) * 0.12;

        // Drift ahead of the anchor, proportional to influence.
        const targetX = n.ax + influence * 10 + driftX;
        const targetY = n.ay - influence * 4 + driftY;
        n.x += (targetX - n.x) * 0.1;
        n.y += (targetY - n.y) * 0.1;

        const alpha = n.alpha * (0.5 + influence * 0.5);
        if (n.len > 0.8) {
          ctx!.strokeStyle = influence > 0.55 ? palette.accent : palette.info;
          ctx!.globalAlpha = Math.min(1, alpha + influence * 0.4);
          ctx!.lineWidth = 1.6;
          ctx!.lineCap = "round";
          ctx!.beginPath();
          ctx!.moveTo(n.x - Math.cos(n.angle) * n.len * 0.5, n.y - Math.sin(n.angle) * n.len * 0.5);
          ctx!.lineTo(n.x + Math.cos(n.angle) * n.len * 0.5, n.y + Math.sin(n.angle) * n.len * 0.5);
          ctx!.stroke();
        } else {
          ctx!.fillStyle = palette.dot;
          ctx!.globalAlpha = alpha * 0.55;
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, 1.4, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      ctx!.globalAlpha = 1;
    }

    function tick() {
      if (!running) return;
      frame++;
      pointer.active += ((pointer.x > -9000 ? 1 : 0) - pointer.active) * 0.06;
      draw();
      raf = requestAnimationFrame(tick);
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }
    function onLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
    }
    function onVisibility() {
      if (document.visibilityState === "hidden") {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        if (reduced) draw();
      }, 120);
    };

    build();
    if (reduced) {
      // Static: one calm frame with a gentle forward pull in the centre.
      pointer.x = w * 0.55;
      pointer.y = h * 0.45;
      pointer.active = 0.6;
      draw();
    } else {
      raf = requestAnimationFrame(tick);
      window.addEventListener("pointermove", onMove, { passive: true });
      canvas.parentElement?.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
    }
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={className} aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
