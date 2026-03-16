"use client";

import { useCallback, useEffect, useRef } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import Overlay from "./Overlay";
import { clampProgress } from "@/lib/scrolly";

type Viewport = {
  width: number;
  height: number;
  dpr: number;
};

function easeInOutCubic(value: number) {
  const x = clampProgress(value);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function drawPortraitSilhouette(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number
) {
  const p = easeInOutCubic(progress);
  const travel = p * 2 - 1;
  const orbit = travel * 0.22;
  const depthShift = Math.sin(p * Math.PI) * 0.1;

  ctx.clearRect(0, 0, width, height);

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#040814");
  bg.addColorStop(0.38, "#0b1020");
  bg.addColorStop(0.68, "#110d19");
  bg.addColorStop(1, "#040506");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const horizonGlow = ctx.createLinearGradient(0, height * 0.52, 0, height);
  horizonGlow.addColorStop(0, "rgba(22, 33, 78, 0)");
  horizonGlow.addColorStop(0.45, "rgba(18, 27, 67, 0.15)");
  horizonGlow.addColorStop(1, "rgba(3, 5, 10, 0.36)");
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, 0, width, height);

  const ambient = ctx.createRadialGradient(
    width * (0.34 + travel * 0.08),
    height * (0.52 - depthShift * 30),
    width * 0.05,
    width * (0.34 + travel * 0.04),
    height * 0.52,
    width * 0.58
  );
  ambient.addColorStop(0, "rgba(255,133,80,0.4)");
  ambient.addColorStop(0.4, "rgba(122,42,78,0.2)");
  ambient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, width, height);

  const coolRim = ctx.createRadialGradient(
    width * (0.68 - travel * 0.1),
    height * (0.35 + depthShift * 20),
    width * 0.02,
    width * (0.68 - travel * 0.05),
    height * 0.35,
    width * 0.44
  );
  coolRim.addColorStop(0, "rgba(110,220,255,0.42)");
  coolRim.addColorStop(0.5, "rgba(61,98,230,0.2)");
  coolRim.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = coolRim;
  ctx.fillRect(0, 0, width, height);

  const futuristicVeil = ctx.createRadialGradient(
    width * (0.52 - travel * 0.06),
    height * 0.24,
    width * 0.04,
    width * 0.52,
    height * 0.24,
    width * 0.5
  );
  futuristicVeil.addColorStop(0, "rgba(104, 255, 235, 0.06)");
  futuristicVeil.addColorStop(0.45, "rgba(71, 122, 255, 0.06)");
  futuristicVeil.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = futuristicVeil;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  const cameraScale = 1.03 + p * 0.12;
  const cameraX = width * 0.08 + travel * width * 0.038;
  const cameraY = height * 0.034 - p * height * 0.014;
  const pivotX = width * 0.58;
  const pivotY = height * 0.56;
  const perspectiveX = 1 - Math.abs(orbit) * 0.14;
  const shoulderLean = orbit * 0.1;
  ctx.translate(cameraX, cameraY);
  ctx.translate(pivotX, pivotY);
  ctx.rotate(shoulderLean * 0.4);
  ctx.transform(perspectiveX, shoulderLean * 0.2, 0, 1, 0, 0);
  ctx.scale(cameraScale, cameraScale);
  ctx.translate(-pivotX, -pivotY);

  const bustGradient = ctx.createLinearGradient(width * 0.15, height * 0.2, width * 0.72, height * 0.9);
  bustGradient.addColorStop(0, "#241c24");
  bustGradient.addColorStop(0.4, "#111119");
  bustGradient.addColorStop(1, "#040507");

  ctx.beginPath();
  ctx.moveTo(width * 0.24, height * 0.94);
  ctx.bezierCurveTo(width * 0.18, height * 0.84, width * (0.19 + orbit * 0.04), height * 0.66, width * 0.3, height * 0.57);
  ctx.bezierCurveTo(width * 0.37, height * 0.52, width * 0.4, height * 0.45, width * (0.41 - orbit * 0.02), height * 0.36);
  ctx.bezierCurveTo(width * (0.41 - orbit * 0.02), height * 0.26, width * (0.48 - orbit * 0.08), height * 0.19, width * 0.57, height * 0.2);
  ctx.bezierCurveTo(width * (0.63 + orbit * 0.02), height * 0.21, width * (0.69 + orbit * 0.06), height * 0.24, width * 0.72, height * 0.3);
  ctx.bezierCurveTo(width * 0.76, height * 0.37, width * 0.75, height * 0.49, width * (0.7 + orbit * 0.03), height * 0.55);
  ctx.bezierCurveTo(width * 0.84, height * 0.59, width * 0.9, height * 0.78, width * 0.84, height * 0.94);
  ctx.closePath();
  ctx.fillStyle = bustGradient;
  ctx.fill();

  const shirtGradient = ctx.createLinearGradient(width * 0.32, height * 0.55, width * 0.82, height * 0.96);
  shirtGradient.addColorStop(0, "rgba(255,163,109,0.76)");
  shirtGradient.addColorStop(0.38, "rgba(121,68,118,0.68)");
  shirtGradient.addColorStop(0.7, "rgba(67,98,194,0.74)");
  shirtGradient.addColorStop(1, "rgba(13,25,64,0.95)");

  ctx.beginPath();
  ctx.moveTo(width * 0.29, height * 0.95);
  ctx.bezierCurveTo(width * 0.3, height * 0.81, width * 0.34, height * 0.62, width * (0.48 - orbit * 0.06), height * 0.54);
  ctx.bezierCurveTo(width * 0.56, height * 0.5, width * (0.66 + orbit * 0.08), height * 0.5, width * 0.75, height * 0.58);
  ctx.bezierCurveTo(width * 0.82, height * 0.64, width * 0.87, height * 0.8, width * 0.87, height * 0.95);
  ctx.closePath();
  ctx.fillStyle = shirtGradient;
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = "rgba(255,243,235,0.4)";
  ctx.lineWidth = Math.max(1, width * 0.002);
  for (let i = 0; i < 9; i++) {
    const startX = width * (0.35 + i * 0.05 + orbit * 0.02);
    ctx.beginPath();
    ctx.moveTo(startX, height * 0.58);
    ctx.quadraticCurveTo(startX - width * (0.025 + orbit * 0.01), height * 0.72, startX + width * 0.015, height * 0.94);
    ctx.stroke();
  }
  ctx.restore();

  const faceGradient = ctx.createLinearGradient(width * 0.41, height * 0.18, width * 0.69, height * 0.53);
  faceGradient.addColorStop(0, "#ff9455");
  faceGradient.addColorStop(0.35, "#e66352");
  faceGradient.addColorStop(0.68, "#65539f");
  faceGradient.addColorStop(1, "#4b7ef5");

  const faceCenterX = 0.58 + orbit * 0.08;
  const jawX = 0.69 + orbit * 0.09;
  ctx.beginPath();
  ctx.moveTo(width * (0.47 + orbit * 0.02), height * 0.25);
  ctx.bezierCurveTo(width * (0.41 + orbit * 0.01), height * 0.31, width * (0.41 + orbit * 0.02), height * 0.46, width * (0.49 + orbit * 0.03), height * 0.56);
  ctx.bezierCurveTo(width * (0.54 + orbit * 0.04), height * 0.62, width * (0.64 + orbit * 0.05), height * 0.62, width * jawX, height * 0.55);
  ctx.bezierCurveTo(width * (0.75 + orbit * 0.05), height * 0.47, width * (0.78 + orbit * 0.04), height * 0.34, width * (0.73 + orbit * 0.02), height * 0.25);
  ctx.bezierCurveTo(width * (0.69 + orbit * 0.02), height * 0.18, width * faceCenterX, height * 0.18, width * (0.47 + orbit * 0.02), height * 0.25);
  ctx.closePath();
  ctx.fillStyle = faceGradient;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(width * (0.48 + orbit * 0.02), height * 0.21);
  ctx.bezierCurveTo(width * (0.45 + orbit * 0.01), height * 0.14, width * (0.56 + orbit * 0.04), height * 0.11, width * (0.67 + orbit * 0.06), height * 0.15);
  ctx.bezierCurveTo(width * (0.73 + orbit * 0.04), height * 0.17, width * (0.77 + orbit * 0.03), height * 0.24, width * (0.75 + orbit * 0.02), height * 0.31);
  ctx.bezierCurveTo(width * (0.69 + orbit * 0.03), height * 0.26, width * (0.59 + orbit * 0.04), height * 0.22, width * (0.48 + orbit * 0.02), height * 0.21);
  ctx.closePath();
  ctx.fillStyle = "#18131d";
  ctx.globalAlpha = 0.92;
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.moveTo(width * (0.52 + orbit * 0.03), height * 0.47);
  ctx.bezierCurveTo(width * (0.54 + orbit * 0.04), height * 0.58, width * (0.63 + orbit * 0.05), height * 0.66, width * (0.72 + orbit * 0.06), height * 0.63);
  ctx.bezierCurveTo(width * (0.67 + orbit * 0.04), height * 0.56, width * (0.64 + orbit * 0.03), height * 0.48, width * (0.63 + orbit * 0.02), height * 0.4);
  ctx.bezierCurveTo(width * (0.61 + orbit * 0.02), height * 0.35, width * (0.55 + orbit * 0.02), height * 0.39, width * (0.52 + orbit * 0.03), height * 0.47);
  ctx.closePath();
  ctx.fillStyle = "rgba(14,11,17,0.88)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(width * (0.57 + orbit * 0.05), height * 0.29, width * 0.016, height * 0.012, -0.2 + orbit * 0.15, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(245,249,255,0.82)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(width * (0.67 + orbit * 0.04), height * 0.31, width * (0.013 - Math.abs(orbit) * 0.003), height * 0.01, -0.1 + orbit * 0.15, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(245,249,255,${0.65 - Math.abs(orbit) * 0.28})`;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(width * (0.59 + orbit * 0.03), height * 0.39);
  ctx.quadraticCurveTo(width * (0.67 + orbit * 0.04), height * 0.405, width * (0.7 + orbit * 0.05), height * 0.44);
  ctx.strokeStyle = "rgba(255,221,202,0.48)";
  ctx.lineWidth = Math.max(1.5, width * 0.002);
  ctx.stroke();

  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const warmEdge = ctx.createRadialGradient(
    width * (0.22 + p * 0.12),
    height * (0.64 - p * 0.08),
    width * 0.02,
    width * (0.24 + p * 0.08),
    height * 0.62,
    width * 0.26
  );
  warmEdge.addColorStop(0, "rgba(255,141,83,0.66)");
  warmEdge.addColorStop(0.3, "rgba(255,95,64,0.34)");
  warmEdge.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = warmEdge;
  ctx.fillRect(0, 0, width, height);

  const blueEdge = ctx.createRadialGradient(
    width * (0.84 - p * 0.16),
    height * (0.39 + p * 0.06),
    width * 0.01,
    width * (0.8 - p * 0.1),
    height * 0.43,
    width * 0.22
  );
  blueEdge.addColorStop(0, "rgba(126,226,255,0.64)");
  blueEdge.addColorStop(0.28, "rgba(84,132,255,0.3)");
  blueEdge.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = blueEdge;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = "rgba(255,255,255,0.016)";
  for (let i = 0; i < 6; i++) {
    const arcY = height * (0.15 + i * 0.11);
    ctx.beginPath();
    ctx.ellipse(
      width * (0.5 - orbit * 0.12),
      arcY,
      width * (0.34 + i * 0.07),
      height * (0.08 + i * 0.015),
      orbit * 0.85,
      0,
      Math.PI * 2
    );
    ctx.strokeStyle = `rgba(110, 202, 255, ${0.035 - i * 0.0045})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 3; i++) {
    const lineY = height * (0.24 + i * 0.18);
    ctx.beginPath();
    ctx.moveTo(width * 0.08, lineY + orbit * height * 0.05 * (i + 1));
    ctx.quadraticCurveTo(
      width * 0.48,
      lineY - orbit * height * 0.08,
      width * 0.92,
      lineY + orbit * height * 0.04 * (i + 1)
    );
    ctx.strokeStyle = `rgba(109, 255, 232, ${0.04 - i * 0.01})`;
    ctx.lineWidth = Math.max(1, width * 0.0012);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = "rgba(255,255,255,0.02)";
  for (let y = 0; y < height; y += 5) {
    ctx.fillRect(0, y, width, 1);
  }

  const vignette = ctx.createRadialGradient(width * 0.5, height * 0.5, height * 0.18, width * 0.5, height * 0.5, height * 0.9);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(0.72, "rgba(0,0,0,0.12)");
  vignette.addColorStop(1, "rgba(0,0,0,0.58)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewportRef = useRef<Viewport>({ width: 0, height: 0, dpr: 1 });
  const animationFrameRef = useRef<number | null>(null);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const drawScene = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height, dpr } = viewportRef.current;
      if (!width || !height) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      drawPortraitSilhouette(ctx, width, height, progress);
    },
    []
  );

  function animateTowardTarget() {
    const next = currentProgressRef.current + (targetProgressRef.current - currentProgressRef.current) * 0.08;
    currentProgressRef.current = next;
    drawScene(next);

    if (Math.abs(targetProgressRef.current - next) > 0.0008) {
      animationFrameRef.current = window.requestAnimationFrame(animateTowardTarget);
    } else {
      currentProgressRef.current = targetProgressRef.current;
      drawScene(currentProgressRef.current);
      animationFrameRef.current = null;
    }
  }

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      viewportRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      currentProgressRef.current = scrollYProgress.get();
      targetProgressRef.current = scrollYProgress.get();
      drawScene(currentProgressRef.current);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [drawScene, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetProgressRef.current = latest;
    if (animationFrameRef.current === null) {
      animationFrameRef.current = window.requestAnimationFrame(animateTowardTarget);
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="block h-full w-full" />
        <div className="transition-opacity duration-1000 opacity-100">
          <Overlay scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </div>
  );
}
