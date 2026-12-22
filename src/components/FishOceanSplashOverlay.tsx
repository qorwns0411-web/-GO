import { useEffect, useRef } from 'react';

interface FishOceanSplashOverlayProps {
  onComplete: () => void;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  spawnAt: number;
  spawned: boolean;
}

interface FoamBubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
}

const TOTAL_DURATION = 1.95;

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * 물고기가 바다를 가르며 대각선으로 도약하고, 물기둥과 물보라가 솟구친 뒤
 * 파도가 갈라지며 첫 페이지가 드러나는 실시간 60fps 캔버스 전환 오버레이
 */
export function FishOceanSplashOverlay({ onComplete }: FishOceanSplashOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = window.setTimeout(() => onCompleteRef.current(), 220);
      return () => window.clearTimeout(id);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    const width = parent ? parent.clientWidth : 430;
    const height = parent ? parent.clientHeight : 844;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pre-generate realistic splash droplets & foam bubbles
    const palette = ['#FFFFFF', '#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9'];
    const droplets: Droplet[] = [];

    // Main central breach splash crown burst
    for (let i = 0; i < 68; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      const speed = 260 + Math.random() * 520;
      droplets.push({
        x: width * (0.34 + Math.random() * 0.28),
        y: height * (0.52 + Math.random() * 0.08),
        vx: Math.cos(angle) * speed * 0.85,
        vy: Math.sin(angle) * speed,
        radius: 3 + Math.random() * 7.5,
        alpha: 0.95,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.7,
        color: palette[Math.floor(Math.random() * palette.length)],
        spawnAt: 0.34 + Math.random() * 0.28,
        spawned: false,
      });
    }

    // Secondary trailing fish wake droplets
    for (let i = 0; i < 42; i++) {
      const p = i / 42;
      droplets.push({
        x: width * (-0.05 + p * 1.15),
        y: height * (0.72 - Math.sin(p * Math.PI) * 0.42),
        vx: (Math.random() - 0.3) * 180,
        vy: -140 - Math.random() * 240,
        radius: 2 + Math.random() * 5,
        alpha: 0.9,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45,
        color: i % 2 === 0 ? '#FFFFFF' : '#BAE6FD',
        spawnAt: 0.14 + p * 0.95,
        spawned: false,
      });
    }

    const bubbles: FoamBubble[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: height * (0.45 + Math.random() * 0.55),
      r: 3 + Math.random() * 9,
      speed: 45 + Math.random() * 80,
      drift: (Math.random() - 0.5) * 40,
    }));

    // Fish parabolic path helper: bottom-left -> high center breach -> upper-right exit
    const getFishPose = (progress: number) => {
      const p = clamp(progress, 0, 1);
      // Quadratic Bezier
      const p0x = -width * 0.24;
      const p0y = height * 0.76;
      const p1x = width * 0.48;
      const p1y = height * 0.08;
      const p2x = width * 1.24;
      const p2y = height * 0.58;

      const omt = 1 - p;
      const x = omt * omt * p0x + 2 * omt * p * p1x + p * p * p2x;
      const y = omt * omt * p0y + 2 * omt * p * p1y + p * p * p2y;

      const dx = 2 * omt * (p1x - p0x) + 2 * p * (p2x - p1x);
      const dy = 2 * omt * (p1y - p0y) + 2 * p * (p2y - p1y);
      const angle = Math.atan2(dy, dx);

      return { x, y, angle };
    };

    const drawWaveLayer = (
      baseY: number,
      amp: number,
      freq: number,
      phase: number,
      fillStyle: string | CanvasGradient,
      crestWhite = false,
      surgeAmount = 0
    ) => {
      ctx.beginPath();
      ctx.moveTo(0, height + 40);
      const steps = 42;
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * width;
        const norm = i / steps;
        // Central upward splash swell when the fish breaches!
        const distFromCenter = Math.abs(norm - 0.48);
        const surge = Math.exp(-distFromCenter * distFromCenter * 18) * surgeAmount;
        const y =
          baseY -
          surge +
          Math.sin(norm * Math.PI * freq + phase) * amp +
          Math.cos(norm * Math.PI * (freq * 1.7) - phase * 1.2) * (amp * 0.35);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height + 40);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      if (crestWhite) {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * width;
          const norm = i / steps;
          const distFromCenter = Math.abs(norm - 0.48);
          const surge = Math.exp(-distFromCenter * distFromCenter * 18) * surgeAmount;
          const y =
            baseY -
            surge +
            Math.sin(norm * Math.PI * freq + phase) * amp +
            Math.cos(norm * Math.PI * (freq * 1.7) - phase * 1.2) * (amp * 0.35);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    };

    const drawWaterCrown = (surgeProgress: number) => {
      if (surgeProgress <= 0 || surgeProgress >= 1) return;
      const intensity = Math.sin(surgeProgress * Math.PI); // 0 -> 1 -> 0
      const cx = width * 0.47;
      const base = height * 0.56;
      const hMax = height * 0.44 * Math.pow(intensity, 0.72);

      ctx.save();
      ctx.globalAlpha = clamp(intensity * 1.15);

      // Center tall geyser plume
      const grad = ctx.createLinearGradient(cx, base - hMax, cx, base + 40);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.32, 'rgba(186, 230, 253, 0.92)');
      grad.addColorStop(0.7, 'rgba(14, 165, 233, 0.85)');
      grad.addColorStop(1, 'rgba(30, 64, 175, 0.0)');

      const plumes = [
        { dx: -112, spread: -74, h: hMax * 0.58, w: 30 },
        { dx: -56, spread: -42, h: hMax * 0.85, w: 38 },
        { dx: 0, spread: 4, h: hMax * 1.05, w: 46 },
        { dx: 58, spread: 48, h: hMax * 0.82, w: 38 },
        { dx: 118, spread: 80, h: hMax * 0.54, w: 28 },
      ];

      for (const pl of plumes) {
        ctx.beginPath();
        ctx.moveTo(cx + pl.dx - pl.w * 0.6, base + 30);
        ctx.quadraticCurveTo(
          cx + pl.dx + pl.spread * 0.35,
          base - pl.h * 0.65,
          cx + pl.dx + pl.spread,
          base - pl.h
        );
        ctx.quadraticCurveTo(
          cx + pl.dx + pl.spread * 0.55 + pl.w * 0.5,
          base - pl.h * 0.45,
          cx + pl.dx + pl.w * 0.85,
          base + 30
        );
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.restore();
    };

    const drawLeapingMackerel = (x: number, y: number, angle: number, t: number) => {
      const wag = Math.sin(t * 24) * 0.14;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(1.06, 1.06);

      // Soft bright water halo under fish
      ctx.shadowColor = 'rgba(186, 230, 253, 0.8)';
      ctx.shadowBlur = 18;

      // Tail fin (animated wag)
      ctx.save();
      ctx.translate(-54, 0);
      ctx.rotate(wag);
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(-34, -26);
      ctx.quadraticCurveTo(-24, 0, -34, 26);
      ctx.closePath();
      ctx.fillStyle = '#38BDF8';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();

      // Dorsal fin
      ctx.beginPath();
      ctx.moveTo(-18, -22);
      ctx.quadraticCurveTo(-4, -42, 14, -22);
      ctx.closePath();
      ctx.fillStyle = '#60A5FA';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Main fish body
      ctx.beginPath();
      ctx.moveTo(64, 0);
      ctx.bezierCurveTo(42, -32, -26, -34, -56, 0);
      ctx.bezierCurveTo(-26, 34, 42, 32, 64, 0);
      ctx.closePath();
      const bodyGrad = ctx.createLinearGradient(0, -30, 0, 30);
      bodyGrad.addColorStop(0, '#1E40AF');
      bodyGrad.addColorStop(0.42, '#2563EB');
      bodyGrad.addColorStop(0.56, '#E0F2FE');
      bodyGrad.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.shadowBlur = 0;

      // Mackerel stripes along dorsal back
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      for (const sx of [-28, -14, 0, 14, 26]) {
        ctx.beginPath();
        ctx.moveTo(sx, -22);
        ctx.quadraticCurveTo(sx - 4, -12, sx + 2, -4);
        ctx.stroke();
      }

      // Gill curve
      ctx.beginPath();
      ctx.arc(24, 2, 16, Math.PI * 0.72, Math.PI * 1.28);
      ctx.strokeStyle = '#1E40AF';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Side fin
      ctx.beginPath();
      ctx.moveTo(12, 8);
      ctx.quadraticCurveTo(-8, 16, -6, 28);
      ctx.quadraticCurveTo(8, 22, 12, 8);
      ctx.fillStyle = '#3B82F6';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Bright friendly eye
      ctx.beginPath();
      ctx.arc(38, -6, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(40, -8, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      // Smile
      ctx.beginPath();
      ctx.arc(52, 5, 7, Math.PI * 0.35, Math.PI * 0.92);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.restore();
    };

    // Squid path: erupts upward from left-center wave plume toward top-left
    const getSquidPose = (progress: number) => {
      const p = clamp(progress, 0, 1);
      const p0x = width * 0.18;
      const p0y = height * 0.78;
      const p1x = width * 0.08;
      const p1y = height * 0.28;
      const p2x = width * 0.34;
      const p2y = -height * 0.14;
      const omt = 1 - p;
      const x = omt * omt * p0x + 2 * omt * p * p1x + p * p * p2x;
      const y = omt * omt * p0y + 2 * omt * p * p1y + p * p * p2y;
      const dx = 2 * omt * (p1x - p0x) + 2 * p * (p2x - p1x);
      const dy = 2 * omt * (p1y - p0y) + 2 * p * (p2y - p1y);
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      return { x, y, angle };
    };

    // Shrimp path: springs from right-center wave crest in a jaunty arc to the right
    const getShrimpPose = (progress: number) => {
      const p = clamp(progress, 0, 1);
      const p0x = width * 1.12;
      const p0y = height * 0.72;
      const p1x = width * 0.62;
      const p1y = height * 0.22;
      const p2x = width * 0.16;
      const p2y = height * 0.86;
      const omt = 1 - p;
      const x = omt * omt * p0x + 2 * omt * p * p1x + p * p * p2x;
      const y = omt * omt * p0y + 2 * omt * p * p1y + p * p * p2y;
      const dx = 2 * omt * (p1x - p0x) + 2 * p * (p2x - p1x);
      const dy = 2 * omt * (p1y - p0y) + 2 * p * (p2y - p1y);
      const angle = Math.atan2(dy, dx) - Math.PI;
      return { x, y, angle };
    };

    const drawLeapingSquid = (x: number, y: number, angle: number, t: number) => {
      const sway = Math.sin(t * 20) * 6;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(0.95, 0.95);

      ctx.shadowColor = 'rgba(255, 255, 255, 0.75)';
      ctx.shadowBlur = 12;

      // Flowing tentacles
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (const tx of [-13, -5, 5, 13]) {
        ctx.beginPath();
        ctx.moveTo(tx, 18);
        ctx.quadraticCurveTo(tx + sway * (tx < 0 ? 0.8 : -0.5), 34, tx - sway * 0.6, 50);
        ctx.stroke();
      }

      // Mantle fins
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(-22, -12);
      ctx.lineTo(0, -16);
      ctx.lineTo(22, -12);
      ctx.closePath();
      ctx.fillStyle = '#FB7185';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Body
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.bezierCurveTo(-20, -28, -22, 4, -17, 19);
      ctx.lineTo(17, 19);
      ctx.bezierCurveTo(22, 4, 20, -28, 0, -32);
      ctx.closePath();
      ctx.fillStyle = '#FFE4E6';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.shadowBlur = 0;

      // Cute top blush stripe
      ctx.beginPath();
      ctx.moveTo(-9, -18);
      ctx.quadraticCurveTo(0, -24, 9, -18);
      ctx.quadraticCurveTo(5, -4, 0, -2);
      ctx.quadraticCurveTo(-5, -4, -9, -18);
      ctx.fillStyle = 'rgba(251, 113, 133, 0.72)';
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(-8, 4, 3.8, 0, Math.PI * 2);
      ctx.arc(8, 4, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-9.2, 2.8, 1.3, 0, Math.PI * 2);
      ctx.arc(6.8, 2.8, 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Happy smile
      ctx.beginPath();
      ctx.arc(0, 10, 4.5, 0.2, Math.PI - 0.2);
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    };

    const drawLeapingShrimp = (x: number, y: number, angle: number, t: number) => {
      const curl = Math.sin(t * 22) * 0.1;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * 0.45 + curl);
      ctx.scale(0.95, 0.95);

      ctx.shadowColor = 'rgba(255, 255, 255, 0.75)';
      ctx.shadowBlur = 12;

      // Long antennae trailing forward
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-26, -2);
      ctx.quadraticCurveTo(-48, -22, -38, -36);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-24, 3);
      ctx.quadraticCurveTo(-48, -4, -46, -18);
      ctx.stroke();

      // Tail fan
      ctx.beginPath();
      ctx.moveTo(28, 8);
      ctx.lineTo(46, -4);
      ctx.quadraticCurveTo(43, 9, 48, 18);
      ctx.lineTo(30, 16);
      ctx.closePath();
      ctx.fillStyle = '#FB923C';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Curved segmented body
      ctx.beginPath();
      ctx.moveTo(-26, 2);
      ctx.bezierCurveTo(-22, -22, 12, -26, 30, 4);
      ctx.bezierCurveTo(34, 12, 27, 20, 18, 16);
      ctx.bezierCurveTo(5, 10, -4, 10, -16, 14);
      ctx.bezierCurveTo(-25, 17, -28, 10, -26, 2);
      ctx.closePath();
      ctx.fillStyle = '#FDBA74';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.strokeStyle = '#C2410C';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.shadowBlur = 0;

      // Shell segments
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 2.2;
      for (const sx of [-6, 7, 19]) {
        ctx.beginPath();
        ctx.moveTo(sx, -14);
        ctx.quadraticCurveTo(sx - 3, 0, sx + 1, 13);
        ctx.stroke();
      }

      // Legs
      for (const lx of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.moveTo(lx, 12);
        ctx.lineTo(lx - 4, 24);
        ctx.stroke();
      }

      // Cute eye
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(-16, -2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-17, -3.2, 1.2, 0, Math.PI * 2);
      ctx.fill();

      // Smile
      ctx.beginPath();
      ctx.arc(-22, 5, 3.5, 0.3, Math.PI - 0.3);
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    };

    const drawWakeTrail = (
      progress: number,
      getPose: (p: number) => { x: number; y: number },
      widthPx: number,
      trailLen: number,
      innerColor: string,
      outerColor: string
    ) => {
      if (progress <= 0.02 || progress >= 1) return;
      ctx.save();
      ctx.beginPath();
      const start = Math.max(0, progress - trailLen);
      for (let i = 0; i <= 22; i++) {
        const tp = start + (i / 22) * (progress - start);
        const pos = getPose(tp);
        if (i === 0) ctx.moveTo(pos.x, pos.y);
        else ctx.lineTo(pos.x, pos.y);
      }
      ctx.lineCap = 'round';
      ctx.strokeStyle = outerColor;
      ctx.lineWidth = widthPx * 1.65;
      ctx.stroke();
      ctx.strokeStyle = innerColor;
      ctx.lineWidth = widthPx;
      ctx.stroke();
      ctx.restore();
    };

    let rafId = 0;
    const startTime = performance.now();
    let prevTime = startTime;

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      ctx.clearRect(0, 0, width, height);

      // Phase timings:
      // 0.00 - 0.55: ocean fills & churns upward slightly
      // 0.55 - 1.15: massive splash crown bursts while fish, squid & shrimp breach
      // 0.85 - 1.95: ocean recedes rapidly downward, clearly revealing HomeScreen!
      const recedeProgress = easeInOutCubic(clamp((t - 0.85) / 1.0));
      const initialCurtainFade = 1 - easeOutCubic(clamp((t - 0.72) / 0.55));
      const surgeProgress = clamp((t - 0.3) / 0.92);
      const surgePeak = Math.sin(surgeProgress * Math.PI) * 145;

      // Soft upper sea mist that fades cleanly to reveal the bright home screen
      if (initialCurtainFade > 0.01) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
        skyGrad.addColorStop(0, `rgba(255, 255, 255, ${initialCurtainFade * 0.96})`);
        skyGrad.addColorStop(0.45, `rgba(224, 242, 254, ${initialCurtainFade * 0.95})`);
        skyGrad.addColorStop(1, `rgba(186, 230, 253, ${initialCurtainFade * 0.98})`);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Base height of each wave layer (recedes swiftly downward after splash!)
      const backBaseY = height * (0.42 + recedeProgress * 0.76);
      const midBaseY = height * (0.52 + recedeProgress * 0.72);
      const frontBaseY = height * (0.62 + recedeProgress * 0.68);

      // Layer 1: Deep East Sea Cobalt
      const backGrad = ctx.createLinearGradient(0, backBaseY - 120, 0, height);
      backGrad.addColorStop(0, '#0284C7');
      backGrad.addColorStop(0.5, '#1D4ED8');
      backGrad.addColorStop(1, '#1E3A8A');
      drawWaveLayer(backBaseY, 16, 2.2, t * 4.2, backGrad, false, surgePeak * 0.85);

      // Water fountain crown surges RIGHT BEHIND the leaping seafood trio
      drawWaterCrown(surgeProgress);

      // Companion progress timings
      const squidProgress = clamp((t - 0.22) / 1.15);
      const shrimpProgress = clamp((t - 0.28) / 1.18);
      const fishProgress = clamp((t - 0.08) / 1.18);

      // Curved white-aqua splash wakes
      drawWakeTrail(
        squidProgress,
        getSquidPose,
        8 * (1 - squidProgress * 0.35),
        0.3,
        `rgba(255, 255, 255, ${0.8 * (1 - squidProgress * 0.4)})`,
        `rgba(254, 205, 211, ${0.55 * (1 - squidProgress * 0.4)})`
      );
      drawWakeTrail(
        shrimpProgress,
        getShrimpPose,
        8 * (1 - shrimpProgress * 0.35),
        0.3,
        `rgba(255, 255, 255, ${0.82 * (1 - shrimpProgress * 0.4)})`,
        `rgba(254, 215, 170, ${0.6 * (1 - shrimpProgress * 0.4)})`
      );
      drawWakeTrail(
        fishProgress,
        getFishPose,
        14 * (1 - fishProgress * 0.3),
        0.36,
        `rgba(255, 255, 255, ${0.88 * (1 - fishProgress * 0.45)})`,
        `rgba(125, 211, 252, ${0.72 * (1 - fishProgress * 0.45)})`
      );

      // Layer 2: Bright Cerulean Mid Wave
      const midGrad = ctx.createLinearGradient(0, midBaseY - 90, 0, height);
      midGrad.addColorStop(0, '#38BDF8');
      midGrad.addColorStop(0.45, '#0284C7');
      midGrad.addColorStop(1, '#1E40AF');
      drawWaveLayer(midBaseY, 20, 2.6, -t * 5.0 + 1.1, midGrad, true, surgePeak * 0.72);

      // Draw leaping squid (left plume) and shrimp (right arc) alongside the mackerel!
      if (squidProgress > 0 && squidProgress < 1) {
        const sp = getSquidPose(squidProgress);
        drawLeapingSquid(sp.x, sp.y, sp.angle, t);
      }

      if (shrimpProgress > 0 && shrimpProgress < 1) {
        const hp = getShrimpPose(shrimpProgress);
        drawLeapingShrimp(hp.x, hp.y, hp.angle, t);
      }

      // Draw the hero leaping mackerel bursting front-and-center across the waves!
      if (fishProgress > 0 && fishProgress < 1) {
        const pose = getFishPose(fishProgress);
        drawLeapingMackerel(pose.x, pose.y, pose.angle, t);
      }

      // Layer 3: Foreground Foamy Aqua Wave
      const frontGrad = ctx.createLinearGradient(0, frontBaseY - 60, 0, height);
      frontGrad.addColorStop(0, 'rgba(125, 211, 252, 0.94)');
      frontGrad.addColorStop(0.35, 'rgba(14, 165, 233, 0.94)');
      frontGrad.addColorStop(1, 'rgba(30, 64, 175, 0.98)');
      drawWaveLayer(frontBaseY, 18, 3.0, t * 5.6 + 2.4, frontGrad, true, surgePeak * 0.48);

      // Rising white foam bubbles in foreground water
      if (recedeProgress < 0.92) {
        ctx.save();
        ctx.globalAlpha = clamp(1 - recedeProgress * 1.1);
        for (const b of bubbles) {
          b.y -= b.speed * dt;
          b.x += b.drift * dt;
          if (b.y > frontBaseY - 12 && b.y < height) {
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Flying water droplets with gravity
      for (const d of droplets) {
        if (!d.spawned && t >= d.spawnAt) {
          d.spawned = true;
        }
        if (!d.spawned) continue;

        d.life += dt;
        if (d.life >= d.maxLife) continue;

        d.vy += 880 * dt; // Gravity
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        const lifeRatio = 1 - d.life / d.maxLife;
        ctx.save();
        ctx.globalAlpha = clamp(lifeRatio * 1.2) * d.alpha;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius * (0.45 + 0.55 * lifeRatio), 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();

        // Crisp white droplet highlight
        if (d.radius > 4.2) {
          ctx.beginPath();
          ctx.arc(d.x - d.radius * 0.25, d.y - d.radius * 0.25, d.radius * 0.26, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
        ctx.restore();
      }

      if (t < TOTAL_DURATION) {
        rafId = window.requestAnimationFrame(render);
      } else {
        onCompleteRef.current();
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto h-[100dvh] w-full max-w-[430px] overflow-hidden sm:top-6 sm:h-[min(844px,calc(100dvh-48px))] sm:rounded-[32px]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
