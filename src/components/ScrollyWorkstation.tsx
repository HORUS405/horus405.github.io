import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { PROJECTS } from '../content/projects';
import { ARTICLES } from '../content/articles';
import { sortArticlesByDate } from '../utils/articles';

interface SectionMeta {
  num: string;
  label: string;
  amber?: boolean;
}

const SECTIONS: SectionMeta[] = [
  { num: '01', label: '01 // COLD OPEN' },
  { num: '02', label: '02 // EXHIBIT 01 · UAV & FC PCB STACK' },
  { num: '03', label: '03 // SECURITY RESEARCH' },
  { num: '04', label: '04 // EMBEDDED & HARDWARE' },
  { num: '05', label: '05 // AUTONOMOUS FLIGHT', amber: true },
  { num: '06', label: '06 // RAW BYTES · 0x401245' },
  { num: '07', label: '07 // EXPLOIT & TELEMETRY GRAPH' },
  { num: '08', label: '08 // VERIFIED ARTIFACTS' },
  { num: '09', label: '09 // OPEN A CHANNEL' },
];

export const ScrollyWorkstation: React.FC = () => {
  const sceneCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const inkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const scrollToSection = (index: number) => {
    if (!stageRef.current) return;
    const secs = stageRef.current.querySelectorAll<HTMLElement>('.scrolly-section');
    if (secs[index]) {
      secs[index].scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sceneCanvas = sceneCanvasRef.current;
    const ink = inkCanvasRef.current;
    const loupe = loupeCanvasRef.current;
    const grain = grainRef.current;
    const stage = stageRef.current;
    if (!sceneCanvas || !ink || !loupe || !stage) return;

    const ctx = ink.getContext('2d');
    const lctx = loupe.getContext('2d');
    if (!ctx || !lctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = window.innerWidth;
    let H = window.innerHeight;
    let mobile = W <= 720;

    const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smooth = (a: number, b: number, x: number) => {
      const t = clamp((x - a) / (b - a), 0, 1);
      return t * t * (3 - 2 * t);
    };
    const smoother = (a: number, b: number, x: number) => {
      const t = clamp((x - a) / (b - a), 0, 1);
      return t * t * t * (t * (t * 6 - 15) + 10);
    };
    const hash = (n: number) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    // Generate procedural film grain texture once
    if (grain) {
      const gc = document.createElement('canvas');
      gc.width = 160;
      gc.height = 160;
      const gctx = gc.getContext('2d');
      if (gctx) {
        const im = gctx.createImageData(160, 160);
        for (let i = 0; i < im.data.length; i += 4) {
          const v = Math.random();
          im.data[i] = 184;
          im.data[i + 1] = 255;
          im.data[i + 2] = 200;
          im.data[i + 3] = v > 0.83 ? (v - 0.83) * 1350 : 0;
        }
        gctx.putImageData(im, 0, 0);
        grain.style.backgroundImage = `url(${gc.toDataURL()})`;
      }
    }

    // Scroll & pointer tracking
    const secs = Array.from(stage.querySelectorAll<HTMLElement>('.scrolly-section'));
    let sTarget = 0;
    let sView = 0;
    let lastActiveIdx = 0;

    const measure = () => {
      const y = window.scrollY;
      const c = y + H * 0.5;
      for (let i = 0; i < secs.length; i++) {
        const r = secs[i].getBoundingClientRect();
        const top = r.top + y;
        const h = r.height;
        if (c < top + h || i === secs.length - 1) {
          sTarget = clamp(i + (y - top) / Math.max(1, h), 0, secs.length - 1);
          break;
        }
      }
    };

    const mx = { x: W * 0.66, y: H * 0.45, tx: W * 0.66, ty: H * 0.45, inside: false, overUI: false };

    const onPointerMove = (e: PointerEvent) => {
      mx.tx = e.clientX;
      mx.ty = e.clientY;
      mx.inside = true;
      const target = e.target as Element | null;
      mx.overUI = !!(target && target.closest('a, button, input, textarea, select, .scrolly-panel, nav, header'));
    };
    const onPointerLeave = () => {
      mx.inside = false;
    };

    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    measure();
    sView = sTarget;

    // 2D Ink Procedural Drawing Helpers
    let boilSeed = 0;
    const stroke = (
      pts: number[][],
      opts: {
        w?: number;
        a?: number;
        wob?: number;
        closed?: boolean;
        fill?: string;
        seed?: number;
        color?: string;
      } = {}
    ) => {
      if (pts.length < 2) return;
      const w = opts.w || 1.4;
      const a = opts.a ?? 1;
      const wob = opts.wob ?? 1.2;
      const closed = opts.closed || false;
      const fill = opts.fill;
      const seed = (opts.seed || 0) + boilSeed;
      const rgb = opts.color || '233,236,231';

      ctx.save();
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        const n = pts.length;
        for (let i = 0; i < n; i++) {
          const p = pts[i];
          const jx = (hash(i * 3.1 + pass * 17 + seed) - 0.5) * wob * (pass ? 1.5 : 0.8);
          const jy = (hash(i * 5.7 + pass * 31 + seed) - 0.5) * wob * (pass ? 1.5 : 0.8);
          if (i === 0) ctx.moveTo(p[0] + jx, p[1] + jy);
          else ctx.lineTo(p[0] + jx, p[1] + jy);
        }
        if (closed) ctx.closePath();
        if (fill && pass === 0) {
          ctx.fillStyle = fill;
          ctx.fill();
        }
        ctx.strokeStyle = `rgba(${rgb},${a * (pass === 0 ? 0.9 : 0.34)})`;
        ctx.lineWidth = w * (pass === 0 ? 1 : 0.6);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
      ctx.restore();
    };

    const text = (
      str: string,
      x: number,
      y: number,
      size = 11,
      a = 0.75,
      align: CanvasTextAlign = 'left',
      color = '233,236,231'
    ) => {
      ctx.save();
      ctx.font = `${size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = `rgba(${color},${a})`;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.fillText(str, x, y);
      ctx.restore();
    };

    // =========================================================================
    // STAGE 01: COLD OPEN — THE EGYPTIAN FALCON-GOD HORUS & LAB WORKSTATION
    // =========================================================================
    const drawNoir = (t: number) => {
      const p = clamp(sView, 0, 1.18);
      const fade = 1 - smooth(0.68, 1.04, p);
      if (fade <= 0.005) return;

      const z = 1 + Math.pow(clamp(p, 0, 1), 2.18) * 3.8;
      const fx = W * (mobile ? 0.5 : 0.65);
      const fy = H * (mobile ? 0.64 : 0.45);

      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(fx, fy);
      ctx.scale(z, z);
      ctx.translate(-fx, -fy);

      const S = Math.min(W, H) * (mobile ? 0.42 : 0.46);
      const breath = Math.sin(t * 1.35) * S * 0.015;

      // 1. Volumetric Solar & Phosphor Halo Behind the God Horus
      const headY = fy - S * 0.34 + breath * 0.4;
      const solarY = headY - S * 0.28;
      const g = ctx.createRadialGradient(fx, headY, 8, fx, fy, S * 1.45);
      g.addColorStop(0, 'rgba(229,166,75,0.22)');
      g.addColorStop(0.35, 'rgba(184,255,92,0.12)');
      g.addColorStop(0.7, 'rgba(229,166,75,0.04)');
      g.addColorStop(1, 'rgba(11,13,12,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fx, fy - S * 0.05, S * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // 2. THE SOLAR DISK OF HORUS / RA & SACRED ASTROLABE CROWN (#E5A64B Gold)
      const sunR = S * 0.16;
      const sunPts: number[][] = [];
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        sunPts.push([fx + Math.cos(a) * sunR, solarY + Math.sin(a) * sunR]);
      }
      stroke(sunPts, {
        w: 2.0,
        a: 0.92,
        closed: true,
        fill: 'rgba(18,15,10,0.88)',
        color: '229,166,75',
        seed: 1,
      });
      // Outer rotating astrolabe ring & solar rays around the Crown
      const astroR = sunR * 1.38;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + t * 0.18;
        const r0 = sunR * 1.08;
        const r1 = i % 2 === 0 ? astroR * 1.18 : astroR * 0.96;
        stroke(
          [
            [fx + Math.cos(a) * r0, solarY + Math.sin(a) * r0],
            [fx + Math.cos(a) * r1, solarY + Math.sin(a) * r1],
          ],
          {
            w: i % 2 === 0 ? 1.4 : 0.9,
            a: i % 2 === 0 ? 0.78 : 0.42,
            wob: 0.4,
            color: i % 4 === 0 ? '184,255,92' : '229,166,75',
            seed: 2 + i,
          }
        );
      }
      // Sacred Uraeus Royal Cobra & Double Crown Horns embracing the Solar Disk
      stroke(
        [
          [fx - sunR * 1.45, solarY - sunR * 0.2],
          [fx - sunR * 1.05, solarY + sunR * 0.85],
          [fx, solarY + sunR * 1.08],
          [fx + sunR * 1.05, solarY + sunR * 0.85],
          [fx + sunR * 1.45, solarY - sunR * 0.2],
        ],
        { w: 1.9, a: 0.9, color: '229,166,75', seed: 19 }
      );
      // Coiled Uraeus Cobra at center of Solar Disk
      stroke(
        [
          [fx, solarY + sunR * 0.85],
          [fx - sunR * 0.22, solarY + sunR * 0.25],
          [fx + sunR * 0.22, solarY - sunR * 0.05],
          [fx, solarY - sunR * 0.48],
        ],
        { w: 1.8, a: 0.95, color: '184,255,92', seed: 20 }
      );

      // 3. MONUMENTAL OUTSTRETCHED WINGS OF THE SKY GOD HORUS (Left & Right)
      [-1, 1].forEach((dir) => {
        const shoulderX = fx + dir * S * 0.26;
        const shoulderY = fy - S * 0.14 + breath;
        const wingTipX = fx + dir * S * 1.28;
        const wingTipY = fy - S * 0.48 + breath * 1.8;
        const midX = fx + dir * S * 0.74;
        const midY = fy - S * 0.38 + breath * 1.2;

        // Upper golden wing leading-edge spar
        stroke(
          [
            [shoulderX, shoulderY],
            [midX, midY],
            [wingTipX, wingTipY],
          ],
          { w: 2.2, a: 0.92, color: '229,166,75', seed: dir > 0 ? 30 : 31 }
        );
        // Inner secondary PCB-trace wing spar
        stroke(
          [
            [shoulderX, shoulderY + S * 0.07],
            [midX * 0.96 + fx * 0.04, midY + S * 0.09],
            [wingTipX - dir * S * 0.12, wingTipY + S * 0.12],
          ],
          { w: 1.4, a: 0.75, color: '184,255,92', seed: dir > 0 ? 32 : 33 }
        );

        // 10 Articulated Primary & Secondary Flight Feathers per Wing
        const FEATHERS = 10;
        for (let f = 0; f < FEATHERS; f++) {
          const u = f / (FEATHERS - 1);
          const rootX = lerp(shoulderX, wingTipX, u);
          const rootY =
            lerp(shoulderY, wingTipY, u) - Math.sin(u * Math.PI) * S * 0.06;
          const featherLen = S * lerp(0.34, 0.52, Math.sin(u * Math.PI * 0.85));
          const sway = Math.sin(t * 1.6 + f * 0.35) * S * 0.012;
          const tipX = rootX + dir * (u * S * 0.16) + sway * dir;
          const tipY = rootY + featherLen;
          const bladeW = S * 0.038;

          const isHighlight = f % 3 === 0;
          const col = isHighlight
            ? '184,255,92'
            : f % 2 === 0
            ? '229,166,75'
            : '233,236,231';

          stroke(
            [
              [rootX, rootY],
              [tipX + dir * bladeW, lerp(rootY, tipY, 0.65)],
              [tipX, tipY],
              [tipX - dir * bladeW * 0.5, lerp(rootY, tipY, 0.7)],
            ],
            {
              w: isHighlight ? 1.5 : 1.15,
              a: isHighlight ? 0.85 : 0.52,
              closed: true,
              fill: 'rgba(11,13,12,0.72)',
              color: col,
              seed: 40 + f + (dir > 0 ? 20 : 0),
            }
          );
        }
      });

      // 4. PHARAONIC NEMES HEADDRESS & USEKH CYBER-COLLAR
      // Striped Nemes Headdress Lappets framing the Falcon Head
      [-1, 1].forEach((dir) => {
        stroke(
          [
            [fx + dir * S * 0.16, headY - S * 0.14],
            [fx + dir * S * 0.34, headY + S * 0.04],
            [fx + dir * S * 0.38, fy + S * 0.08],
            [fx + dir * S * 0.2, fy + S * 0.12],
            [fx + dir * S * 0.15, headY + S * 0.08],
          ],
          {
            w: 1.8,
            a: 0.9,
            closed: true,
            fill: '#0B0D0C',
            color: '229,166,75',
            seed: dir > 0 ? 70 : 71,
          }
        );
        // Horizontal gold & phosphor Nemes stripes
        for (let s = 0; s < 5; s++) {
          const sy = headY - S * 0.04 + s * S * 0.048;
          stroke(
            [
              [fx + dir * S * 0.17, sy],
              [fx + dir * S * 0.35, sy + S * 0.01],
            ],
            {
              w: 1.2,
              a: 0.75,
              color: s % 2 === 0 ? '229,166,75' : '184,255,92',
              seed: 72 + s + (dir > 0 ? 10 : 0),
            }
          );
        }
      });

      // Broad Pharaonic Usekh Collar across Horus's Chest
      for (let tier = 0; tier < 3; tier++) {
        const rCollar = S * (0.24 + tier * 0.055);
        const cPts: number[][] = [];
        for (let i = 0; i <= 20; i++) {
          const a = Math.PI * 0.12 + (i / 20) * Math.PI * 0.76;
          cPts.push([
            fx + Math.cos(a) * rCollar * 1.15,
            headY + S * 0.12 + Math.sin(a) * rCollar * 0.72,
          ]);
        }
        stroke(cPts, {
          w: tier === 1 ? 1.7 : 1.3,
          a: 0.85,
          color: tier === 1 ? '184,255,92' : '229,166,75',
          seed: 90 + tier,
        });
      }

      // 5. SCULPTED FALCON HEAD OF THE EGYPTIAN GOD HORUS (Center Focal Point)
      const fhW = S * 0.22;
      const fhH = S * 0.24;
      // Cranium & fierce armored falcon cheeks
      stroke(
        [
          [fx - fhW * 0.78, headY - fhH * 0.65],
          [fx, headY - fhH * 0.82],
          [fx + fhW * 0.78, headY - fhH * 0.65],
          [fx + fhW * 1.02, headY - fhH * 0.08],
          [fx + fhW * 0.72, headY + fhH * 0.58],
          [fx, headY + fhH * 0.78],
          [fx - fhW * 0.72, headY + fhH * 0.58],
          [fx - fhW * 1.02, headY - fhH * 0.08],
        ],
        {
          w: 2.2,
          a: 0.98,
          closed: true,
          fill: '#0D110F',
          color: '233,236,231',
          seed: 100,
        }
      );

      // Fierce Geometric Falcon Brow Ridge (V-shaped raptor scowl)
      stroke(
        [
          [fx - fhW * 0.92, headY - fhH * 0.22],
          [fx - fhW * 0.35, headY - fhH * 0.34],
          [fx, headY - fhH * 0.12],
          [fx + fhW * 0.35, headY - fhH * 0.34],
          [fx + fhW * 0.92, headY - fhH * 0.22],
        ],
        { w: 2.1, a: 0.95, color: '229,166,75', seed: 101 }
      );

      // Hooked Raptor Beak of Horus (Center diamond & sharp downward hook)
      stroke(
        [
          [fx, headY - fhH * 0.12],
          [fx - fhW * 0.28, headY + fhH * 0.18],
          [fx, headY + fhH * 0.68],
          [fx + fhW * 0.28, headY + fhH * 0.18],
        ],
        {
          w: 2.0,
          a: 0.98,
          closed: true,
          fill: '#141915',
          color: '229,166,75',
          seed: 102,
        }
      );
      // Central beak ridge line
      stroke(
        [
          [fx, headY - fhH * 0.12],
          [fx, headY + fhH * 0.68],
        ],
        { w: 1.5, a: 0.9, color: '233,236,231', seed: 103 }
      );

      // TWIN BLAZING WEDJAT EYES OF HORUS (Phosphor Green #B8FF5C + Cheek Markings)
      [-1, 1].forEach((dir) => {
        const ex = fx + dir * fhW * 0.54;
        const ey = headY - fhH * 0.08;
        const ew = fhW * 0.34;
        const eh = fhH * 0.13;
        // Eye contour
        stroke(
          [
            [ex - dir * ew * 0.85, ey + eh * 0.2],
            [ex - dir * ew * 0.2, ey - eh],
            [ex + dir * ew * 0.95, ey - eh * 0.3],
            [ex + dir * ew * 0.3, ey + eh],
          ],
          {
            w: 1.9,
            a: 1,
            closed: true,
            fill: 'rgba(184,255,92,0.22)',
            color: '184,255,92',
            seed: 104 + (dir > 0 ? 1 : 0),
          }
        );
        // Glowing Pupil Reticle
        stroke(
          [
            [ex - 2, ey],
            [ex + 2, ey],
          ],
          { w: 3.2, a: 1, color: '184,255,92', seed: 106 }
        );
        // Iconic Wedjat Falcon Cheek Vertical Teardrop & Spiral Curl
        stroke(
          [
            [ex, ey + eh],
            [ex - dir * ew * 0.15, ey + eh * 3.4],
          ],
          { w: 1.7, a: 0.9, color: '229,166,75', seed: 108 }
        );
        stroke(
          [
            [ex + dir * ew * 0.2, ey + eh * 0.9],
            [ex + dir * ew * 1.15, ey + eh * 2.4],
            [ex + dir * ew * 0.85, ey + eh * 3.1],
          ],
          { w: 1.6, a: 0.88, color: '184,255,92', seed: 109 }
        );
      });

      // 6. FOREFRONT: LABORATORY DESK, GDB MONITOR, OSCILLOSCOPE & DRONE TESTBENCH
      const dy = fy + S * 0.36;
      stroke(
        [
          [fx - S * 1.35, dy],
          [fx + S * 1.35, dy],
        ],
        { w: 2.1, a: 0.88, seed: 8 }
      );
      stroke(
        [
          [fx - S * 1.15, dy + 6],
          [fx + S * 1.15, dy + 6],
        ],
        { w: 0.9, a: 0.35, seed: 9 }
      );

      // Center Reverse-Engineering / ELF Disassembly Monitor
      const mw = S * 0.42;
      const mh = S * 0.26;
      const my = dy - mh - S * 0.05;
      stroke(
        [
          [fx - mw / 2, my],
          [fx + mw / 2, my],
          [fx + mw / 2, my + mh],
          [fx - mw / 2, my + mh],
        ],
        { w: 2, a: 0.95, closed: true, fill: '#0D120F', seed: 10 }
      );
      stroke(
        [
          [fx - 12, my + mh],
          [fx - 18, dy],
          [fx + 18, dy],
          [fx + 12, my + mh],
        ],
        { w: 1.5, a: 0.8, closed: true, fill: '#0B0D0C', seed: 11 }
      );

      for (let i = 0; i < 5; i++) {
        const ly2 = my + 12 + i * ((mh - 22) / 4);
        const lw = (0.38 + hash(i * 9) * 0.5) * (mw - 24);
        const isTarget = i === 2;
        stroke(
          [
            [fx - mw / 2 + 12, ly2],
            [fx - mw / 2 + 12 + lw, ly2],
          ],
          {
            w: isTarget ? 1.8 : 1.1,
            a: isTarget ? 0.95 : 0.55,
            wob: 0.4,
            color: isTarget ? '184,255,92' : '233,236,231',
            seed: 20 + i,
          }
        );
      }

      // Left Hardware Oscilloscope / Embedded Test Unit on Desk
      const ox = fx - S * 0.56;
      const ow = S * 0.26;
      const oh = S * 0.16;
      const oy = dy - oh;
      stroke(
        [
          [ox - ow / 2, oy],
          [ox + ow / 2, oy],
          [ox + ow / 2, dy],
          [ox - ow / 2, dy],
        ],
        { w: 1.6, a: 0.85, closed: true, fill: '#0B0D0C', seed: 30 }
      );
      const wavePts: number[][] = [];
      for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const wx = ox - ow * 0.38 + u * ow * 0.76;
        const wy = oy + oh * 0.5 + Math.sin(u * Math.PI * 4 + t * 4) * (oh * 0.24);
        wavePts.push([wx, wy]);
      }
      stroke(wavePts, { w: 1.3, a: 0.9, wob: 0.3, color: '184,255,92', seed: 31 });

      // Right Testbed Quadrotor Airframe Silhouette on Desk
      const qx = fx + S * 0.56;
      const qy = dy - S * 0.06;
      stroke(
        [
          [qx - S * 0.2, qy],
          [qx + S * 0.2, qy],
        ],
        { w: 1.8, a: 0.85, color: '229,166,75', seed: 40 }
      );
      stroke(
        [
          [qx - S * 0.08, qy - 10],
          [qx + S * 0.08, qy - 10],
          [qx + S * 0.1, qy],
          [qx - S * 0.1, qy],
        ],
        { w: 1.5, a: 0.85, closed: true, fill: '#0B0D0C', color: '229,166,75', seed: 41 }
      );
      [-S * 0.18, S * 0.18].forEach((rx, idx) => {
        const rw = S * 0.09 * (0.4 + 0.6 * Math.abs(Math.cos(t * 7 + idx)));
        stroke(
          [
            [qx + rx - rw, qy - 8],
            [qx + rx + rw, qy - 8],
          ],
          { w: 1.4, a: 0.9, color: '229,166,75', seed: 42 + idx }
        );
      });

      text(
        '𓅃 HERU · FALCON GOD OF THE SKY // 0x7F454C46 · WEDJAT 6-BIT REGISTER',
        fx,
        dy + 26,
        10,
        0.72,
        'center',
        '229,166,75'
      );
      text(
        'ALEXANDRIA · SECURITY RESEARCH · EMBEDDED SILICON · AUTONOMOUS FLIGHT',
        fx,
        dy + 42,
        9,
        0.5,
        'center',
        '184,255,92'
      );

      ctx.restore();
    };

    // =========================================================================
    // STAGES 02–05: THREE.JS 3D EXPLODED HARDWARE & AUTONOMOUS FLIGHT STACK
    // =========================================================================
    const OFF = 1;
    let threeScene: {
      resize: () => void;
      frame: (t: number, dt: number) => void;
      dispose: () => void;
      tag: [number, number] | null;
    } | null = null;

    const buildHardwareStack = () => {
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: sceneCanvas,
          alpha: true,
          antialias: true,
        });
      } catch {
        return null;
      }
      renderer.setPixelRatio(DPR);
      renderer.setSize(W, H, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, W / H, 0.1, 100);
      const stack = new THREE.Group();
      stack.rotation.set(0.1, -0.32, 0.04);
      scene.add(stack);

      const uTime = { value: 0 };
      const fill = new THREE.MeshBasicMaterial({
        color: 0x0b0d0c,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      });

      const inkMat = (
        op: { value: number },
        amp: number,
        seed: number,
        rgb: [number, number, number] = [0.914, 0.925, 0.906]
      ) =>
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: {
            uTime,
            uOp: op,
            uAmp: { value: amp },
            uSeed: { value: seed },
            uCol: { value: new THREE.Vector3(rgb[0], rgb[1], rgb[2]) },
          },
          vertexShader: `
            uniform float uTime, uAmp, uSeed;
            varying float vN;
            float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))+uSeed)*43758.5453); }
            void main(){
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              float n = h( floor(position*6.0) + uTime ) - 0.5;
              float n2 = h( floor(position.yzx*9.0) - uTime ) - 0.5;
              mv.xy += vec2(n, n2) * uAmp * (-mv.z * 0.12);
              vN = n;
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            uniform float uOp;
            uniform vec3 uCol;
            varying float vN;
            void main(){
              gl_FragColor = vec4(uCol, clamp(uOp * (0.84 + vN*0.24), 0.0, 1.0));
            }
          `,
        });

      const inkify = (pos: ArrayLike<number>, step = 0.12, bow = 0.035) => {
        const out: number[] = [];
        const a = new THREE.Vector3();
        const b = new THREE.Vector3();
        const p = new THREE.Vector3();
        const perp = new THREE.Vector3();
        for (let i = 0; i < pos.length; i += 6) {
          a.set(pos[i], pos[i + 1], pos[i + 2]);
          b.set(pos[i + 3], pos[i + 4], pos[i + 5]);
          const len = a.distanceTo(b);
          const n = Math.max(1, Math.ceil(len / step));
          perp.subVectors(b, a);
          perp.set(-perp.z, perp.y * 0.3, perp.x);
          if (perp.lengthSq() > 1e-6) perp.normalize();
          const s = Math.sin(i * 1.7 + a.x * 13 + a.z * 7) * bow * Math.min(1, len * 0.4);
          for (let j = 0; j < n; j++) {
            const t0 = j / n;
            const t1 = (j + 1) / n;
            p.lerpVectors(a, b, t0).addScaledVector(perp, Math.sin(t0 * Math.PI) * s);
            out.push(p.x, p.y, p.z);
            p.lerpVectors(a, b, t1).addScaledVector(perp, Math.sin(t1 * Math.PI) * s);
            out.push(p.x, p.y, p.z);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
        return g;
      };

      const parts: THREE.Group[] = [];
      const spinners: THREE.Group[] = [];
      const downwashRings: { mesh: THREE.LineSegments; baseY: number; phase: number; mat: THREE.ShaderMaterial }[] = [];
      const strobeLeds: { mat: THREE.MeshBasicMaterial; phase: number; doubleFlash?: boolean; baseColor: number }[] = [];
      const rfWaveRings: { mesh: THREE.LineSegments; mat: THREE.ShaderMaterial; phase: number; origin: THREE.Vector3 }[] = [];
      let gimbalYawPivot: THREE.Group | null = null;
      let gimbalPitchPivot: THREE.Group | null = null;
      let lidarConeMat: THREE.MeshBasicMaterial | null = null;
      let rotorDiscMats: THREE.MeshBasicMaterial[] = [];

      // Smooth pointer-reactive banking state
      let bankPitch = 0;
      let bankRoll = 0;
      let bankYaw = 0;

      interface PartOpts {
        explode: [number, number, number];
        k: [number, number];
        lit: number;
        top?: boolean;
        color?: [number, number, number];
      }

      const makePart = (opts: PartOpts) => {
        const g = new THREE.Group();
        const op = { value: 1 };
        const rgb = opts.color || [0.914, 0.925, 0.906];
        g.userData = {
          ...opts,
          op,
          explode: new THREE.Vector3(...opts.explode),
          mats: [inkMat(op, 0.015, 0, rgb), inkMat(op, 0.015, 7.3, rgb)],
          rmats: [inkMat(op, 0.004, 0, rgb), inkMat(op, 0.004, 3.1, rgb)],
        };
        stack.add(g);
        parts.push(g);
        return g;
      };

      const ud = (o: THREE.Object3D): any =>
        o.userData && o.userData.mats ? o.userData : o.parent?.userData;

      const solid = (
        geo: THREE.BufferGeometry,
        parent: THREE.Object3D,
        x: number,
        y: number,
        z: number
      ) => {
        const o = new THREE.Group();
        const u = ud(parent);
        o.add(new THREE.Mesh(geo, fill));
        const edges = new THREE.EdgesGeometry(geo, 20);
        const lg = inkify(edges.attributes.position.array as ArrayLike<number>, 0.12, 0.036);
        u.mats.forEach((m: THREE.Material) => o.add(new THREE.LineSegments(lg, m)));
        o.position.set(x, y, z);
        parent.add(o);
        return o;
      };

      const ring = (r: number, parent: THREE.Object3D, x: number, y: number, z: number) => {
        const a: number[] = [];
        const u = ud(parent);
        const n = 100;
        for (let i = 0; i < n; i++) {
          const t0 = (i / n) * Math.PI * 2;
          const t1 = ((i + 1) / n) * Math.PI * 2;
          a.push(
            Math.cos(t0) * r,
            0,
            Math.sin(t0) * r,
            Math.cos(t1) * r,
            0,
            Math.sin(t1) * r
          );
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
        u.rmats.forEach((m: THREE.Material) => {
          const l = new THREE.LineSegments(g, m);
          l.position.set(x, y, z);
          parent.add(l);
        });
      };

      const trace3D = (pts: [number, number, number][], parent: THREE.Object3D) => {
        const a: number[] = [];
        const u = ud(parent);
        for (let i = 0; i < pts.length - 1; i++) {
          a.push(
            pts[i][0],
            pts[i][1],
            pts[i][2],
            pts[i + 1][0],
            pts[i + 1][1],
            pts[i + 1][2]
          );
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
        u.rmats.forEach((m: THREE.Material) => {
          parent.add(new THREE.LineSegments(g, m));
        });
      };

      // =======================================================================
      // 1. CARBON-FIBER QUADROTOR X-FRAME, TRUSS BOOMS & SKI LANDING GEAR
      // =======================================================================
      const airframe = makePart({
        explode: [0, 0, 0],
        k: [99, 99],
        lit: 0,
        color: [0.914, 0.925, 0.906],
      });
      // Central chamfered twin-deck carbon-fiber fuselage plates
      solid(new THREE.BoxGeometry(2.35, 0.09, 3.25), airframe, 0, 0.03, 0);
      solid(new THREE.BoxGeometry(2.12, 0.07, 2.95), airframe, 0, -0.08, 0);
      // Carbon deck structural cross-ribs
      trace3D([[-1.05, 0.08, -1.4], [1.05, 0.08, 1.4]], airframe);
      trace3D([[1.05, 0.08, -1.4], [-1.05, 0.08, 1.4]], airframe);
      // Protruding 24-pin USB-C receptacle (Molex 217179-0001) at front-left edge for hanging lab tag
      solid(new THREE.BoxGeometry(0.65, 0.18, 0.28), airframe, -0.68, 0.02, 1.72);
      // 4 Knurled Aluminum hex standoffs at corners of central bay
      [
        [-0.95, -1.25],
        [0.95, -1.25],
        [-0.95, 1.25],
        [0.95, 1.25],
      ].forEach(([sx, sz]) => {
        solid(new THREE.CylinderGeometry(0.085, 0.085, 0.58, 6), airframe, sx, 0.32, sz);
      });

      // 4 Diagonal Carbon-Fiber Quadrotor Booms, Reinforced Motor Pods & Navigation Strobes
      const MOTOR_COORDS: [number, number][] = [
        [-2.55, -2.42], // Front-Left (M1 CW — Port Red Strobe)
        [2.55, -2.42],  // Front-Right (M2 CCW — Starboard Green Strobe)
        [-2.55, 2.42],  // Rear-Left (M3 CCW — Rear White Beacon)
        [2.55, 2.42],   // Rear-Right (M4 CW — Rear White Beacon)
      ];
      MOTOR_COORDS.forEach(([mx2, mz2], idx) => {
        const sx = Math.sign(mx2);
        const sz = Math.sign(mz2);
        // Reinforced dual-spar carbon-fiber arm boom with diagonal truss bracing
        const armGroup = new THREE.Group();
        armGroup.userData = airframe.userData;
        armGroup.position.set(sx * 1.68, 0, sz * 1.66);
        armGroup.rotation.y = Math.atan2(sx, sz);
        airframe.add(armGroup);
        solid(new THREE.BoxGeometry(0.34, 0.12, 2.5), armGroup, 0, 0, 0);
        // Upper & lower carbon reinforcement flange ribs along boom
        trace3D([[-0.14, 0.07, -1.15], [0.14, 0.07, -0.4], [-0.14, 0.07, 0.4], [0.14, 0.07, 1.15]], armGroup);
        // Braided 3-phase ESC motor wire harness along boom underside
        trace3D([[-0.08, -0.07, -1.2], [-0.08, -0.07, 1.15]], armGroup);
        trace3D([[0.08, -0.07, -1.2], [0.08, -0.07, 1.15]], armGroup);

        // Stepped CNC Aluminum motor mount pod at arm tip
        solid(new THREE.CylinderGeometry(0.56, 0.5, 0.15, 24), airframe, mx2, 0.02, mz2);
        ring(0.6, airframe, mx2, 0.1, mz2);
        // Outer protective carbon prop-guard arc (quarter-ring facing outward)
        const guardPts: [number, number, number][] = [];
        const baseAng = Math.atan2(mz2, mx2);
        for (let gStep = -6; gStep <= 6; gStep++) {
          const ga = baseAng + (gStep / 6) * 1.05;
          guardPts.push([mx2 + Math.cos(ga) * 1.56, 0.28, mz2 + Math.sin(ga) * 1.56]);
        }
        trace3D(guardPts, airframe);

        // Aviation Navigation LED Pod mounted under each motor arm tip
        const isFront = mz2 < 0;
        const isLeft = mx2 < 0;
        const ledColor = isFront ? (isLeft ? 0xff4d4d : 0xa6e858) : 0xeaece8;
        const ledMat = new THREE.MeshBasicMaterial({
          color: ledColor,
          transparent: true,
          opacity: 0.9,
        });
        const ledMesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), ledMat);
        ledMesh.position.set(mx2 * 1.05, -0.09, mz2 * 1.05);
        airframe.add(ledMesh);
        strobeLeds.push({
          mat: ledMat,
          phase: idx * 0.45,
          doubleFlash: !isFront,
          baseColor: ledColor,
        });
      });

      // Angled Aerospace Carbon Ski-Rail Landing Gear (Left & Right Skids with Struts)
      [-1.45, 1.45].forEach((lx) => {
        const s = Math.sign(lx);
        // Horizontal carbon skid rail
        solid(new THREE.CylinderGeometry(0.055, 0.055, 3.6, 10), airframe, lx, -1.02, 0);
        const rail = airframe.children[airframe.children.length - 1];
        rail.rotation.x = Math.PI / 2;
        // Front & rear angled support struts connecting fuselage to skid rail
        [-1.08, 1.08].forEach((lz) => {
          const strut = new THREE.Group();
          strut.userData = airframe.userData;
          strut.position.set(lx - s * 0.24, -0.52, lz);
          strut.rotation.z = s * 0.42;
          airframe.add(strut);
          solid(new THREE.BoxGeometry(0.09, 1.08, 0.11), strut, 0, 0, 0);
        });
      });

      // =======================================================================
      // 2. 4 BRUSHLESS 2207 OUTRUNNER MOTORS, SCULPTED TRI-BLADE PROPS & ROTOR WASH
      // =======================================================================
      const propulsion = makePart({
        explode: [0, 2.35, 0],
        k: [0.12, 1.15],
        lit: 1,
        color: [0.898, 0.651, 0.294], // #E5A64B aviation amber
      });
      MOTOR_COORDS.forEach(([mx2, mz2], idx) => {
        const cw = idx === 0 || idx === 3;
        // 2207 Brushless Stator Base, Copper Winding Band & Ventilated Rotor Bell
        solid(new THREE.CylinderGeometry(0.45, 0.47, 0.14, 24), propulsion, mx2, 0.16, mz2);
        solid(new THREE.CylinderGeometry(0.42, 0.43, 0.26, 24), propulsion, mx2, 0.36, mz2);
        solid(new THREE.CylinderGeometry(0.32, 0.42, 0.08, 18), propulsion, mx2, 0.52, mz2);
        solid(new THREE.CylinderGeometry(0.075, 0.075, 0.62, 12), propulsion, mx2, 0.48, mz2);
        ring(0.46, propulsion, mx2, 0.26, mz2);
        ring(0.44, propulsion, mx2, 0.48, mz2);

        // Spinning Sculpted Tri-Blade Airfoil Propeller
        const propSpinner = new THREE.Group();
        propSpinner.position.set(mx2, 0.58, mz2);
        propSpinner.rotation.y = idx * 0.9;
        propSpinner.userData = propulsion.userData;
        propulsion.add(propSpinner);
        spinners.push(propSpinner);

        // Aero spinner cone & flange locknut
        solid(new THREE.CylinderGeometry(0.06, 0.17, 0.2, 16), propSpinner, 0, 0.09, 0);

        // 3 Pitched Tapered Airfoil Blades (120 degrees apart)
        for (let b = 0; b < 3; b++) {
          const bladePivot = new THREE.Group();
          bladePivot.userData = propulsion.userData;
          bladePivot.rotation.y = (b * Math.PI * 2) / 3;
          propSpinner.add(bladePivot);

          const bladePitch = cw ? 0.24 : -0.24;
          // Root section
          const root = solid(new THREE.BoxGeometry(0.52, 0.032, 0.22), bladePivot, 0.36, 0.02, 0);
          root.rotation.x = bladePitch * 1.15;
          // Mid aerodynamic airfoil section
          const mid = solid(new THREE.BoxGeometry(0.62, 0.026, 0.26), bladePivot, 0.86, 0.024, 0.02 * (cw ? 1 : -1));
          mid.rotation.x = bladePitch * 0.85;
          // Swept winglet tip
          const tip = solid(new THREE.BoxGeometry(0.34, 0.02, 0.17), bladePivot, 1.28, 0.035, 0.06 * (cw ? 1 : -1));
          tip.rotation.x = bladePitch * 0.55;
        }

        // Translucent high-RPM motion-blur rotor sweep disc
        const discGeo = new THREE.RingGeometry(0.28, 1.44, 48);
        discGeo.rotateX(-Math.PI / 2);
        const discMat = new THREE.MeshBasicMaterial({
          color: cw ? 0xe5a64b : 0xb8ff5c,
          transparent: true,
          opacity: 0.08,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const discMesh = new THREE.Mesh(discGeo, discMat);
        discMesh.position.set(0, 0.02, 0);
        propSpinner.add(discMesh);
        rotorDiscMats.push(discMat);

        // Concentric rotor sweep & tip-vortex boundary rings
        ring(1.45, propSpinner, 0, 0.02, 0);
        ring(1.02, propSpinner, 0, 0.02, 0);

        // Animated Downwash Airflow Vortex Rings below each rotor
        for (let w = 0; w < 2; w++) {
          const wPts: number[] = [];
          const wr = 0.85 + w * 0.22;
          const segs = 36;
          for (let s = 0; s < segs; s += 2) {
            const a0 = (s / segs) * Math.PI * 2;
            const a1 = ((s + 1) / segs) * Math.PI * 2;
            wPts.push(
              Math.cos(a0) * wr, 0, Math.sin(a0) * wr,
              Math.cos(a1) * wr, 0, Math.sin(a1) * wr
            );
          }
          const wg = new THREE.BufferGeometry();
          wg.setAttribute('position', new THREE.Float32BufferAttribute(wPts, 3));
          const wOp = { value: 0.3 };
          const wMat = inkMat(wOp, 0.006, idx * 4.1 + w * 2.3, cw ? [0.898, 0.651, 0.294] : [0.65, 0.91, 0.35]);
          const wLine = new THREE.LineSegments(wg, wMat);
          wLine.position.set(mx2, 0.2 - w * 0.45, mz2);
          propulsion.add(wLine);
          downwashRings.push({
            mesh: wLine,
            baseY: 0.35,
            phase: idx * 0.25 + w * 0.5,
            mat: wMat,
          });
        }
      });

      // =======================================================================
      // 3. UPPER AVIONICS CANOPY, 2-AXIS STABILIZED GIMBAL, GPS MAST & RF ANTENNAS
      // =======================================================================
      const canopy = makePart({
        explode: [0, 3.75, 0],
        k: [0.22, 1.35],
        lit: 3,
        color: [0.898, 0.651, 0.294], // #E5A64B aviation amber
      });
      // Sculpted stepped avionics fairing shell & dorsal spine
      solid(new THREE.BoxGeometry(2.05, 0.09, 2.75), canopy, 0, 0.72, 0);
      solid(new THREE.BoxGeometry(1.18, 0.18, 2.05), canopy, 0, 0.84, -0.05);
      solid(new THREE.BoxGeometry(0.66, 0.11, 1.35), canopy, 0, 0.96, 0.05);

      // 2-Axis Stabilized Optical / Thermal Gimbal Yoke at Nose
      gimbalYawPivot = new THREE.Group();
      gimbalYawPivot.userData = canopy.userData;
      gimbalYawPivot.position.set(0, 0.52, -1.52);
      canopy.add(gimbalYawPivot);
      // Vibration-damping gimbal mount bracket
      solid(new THREE.BoxGeometry(0.84, 0.08, 0.32), gimbalYawPivot, 0, 0.24, 0.06);
      solid(new THREE.BoxGeometry(0.08, 0.42, 0.24), gimbalYawPivot, -0.38, 0.02, 0.02);
      solid(new THREE.BoxGeometry(0.08, 0.42, 0.24), gimbalYawPivot, 0.38, 0.02, 0.02);

      gimbalPitchPivot = new THREE.Group();
      gimbalPitchPivot.userData = canopy.userData;
      gimbalYawPivot.add(gimbalPitchPivot);
      // Dual-sensor camera body + recessed optical barrel
      solid(new THREE.BoxGeometry(0.62, 0.4, 0.46), gimbalPitchPivot, 0, 0, -0.04);
      const camLens = new THREE.CylinderGeometry(0.19, 0.21, 0.28, 24);
      camLens.rotateX(Math.PI / 2);
      solid(camLens, gimbalPitchPivot, -0.08, 0, -0.34);
      // Secondary thermal micro-lens
      const thermLens = new THREE.CylinderGeometry(0.085, 0.095, 0.18, 16);
      thermLens.rotateX(Math.PI / 2);
      solid(thermLens, gimbalPitchPivot, 0.18, 0.06, -0.3);

      // Subtle volumetric forward optical / LiDAR scan frustum
      const coneGeo = new THREE.ConeGeometry(0.95, 2.2, 16, 1, true);
      coneGeo.rotateX(Math.PI / 2);
      lidarConeMat = new THREE.MeshBasicMaterial({
        color: 0xa6e858,
        transparent: true,
        opacity: 0.055,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const lidarCone = new THREE.Mesh(coneGeo, lidarConeMat);
      lidarCone.position.set(0, -0.06, -1.55);
      gimbalPitchPivot.add(lidarCone);

      // Vertical Folding GPS / Compass Mast & Ceramic Patch Puck
      solid(new THREE.CylinderGeometry(0.055, 0.07, 0.72, 12), canopy, 0, 1.2, -0.55);
      solid(new THREE.CylinderGeometry(0.54, 0.5, 0.13, 32), canopy, 0, 1.58, -0.55);
      ring(0.4, canopy, 0, 1.65, -0.55);
      ring(0.2, canopy, 0, 1.65, -0.55);

      // Dual 915MHz / 2.4GHz V-Dipole Telemetry Antennas at Rear + Animated RF Wave Pulses
      [-0.54, 0.54].forEach((ax, aIdx) => {
        const ant = new THREE.Group();
        ant.userData = canopy.userData;
        ant.position.set(ax, 0.98, 1.32);
        ant.rotation.z = ax < 0 ? 0.4 : -0.4;
        ant.rotation.x = 0.26;
        canopy.add(ant);
        solid(new THREE.CylinderGeometry(0.038, 0.052, 0.98, 10), ant, 0, 0.44, 0);
        ring(0.22, ant, 0, 0.92, 0);

        // Expanding RF telemetry pulse ring at antenna tip
        const rfPts: number[] = [];
        const segs = 32;
        for (let s = 0; s < segs; s++) {
          const t0 = (s / segs) * Math.PI * 2;
          const t1 = ((s + 1) / segs) * Math.PI * 2;
          rfPts.push(Math.cos(t0) * 0.25, 0, Math.sin(t0) * 0.25, Math.cos(t1) * 0.25, 0, Math.sin(t1) * 0.25);
        }
        const rfGeo = new THREE.BufferGeometry();
        rfGeo.setAttribute('position', new THREE.Float32BufferAttribute(rfPts, 3));
        const rfMat = inkMat({ value: 0.4 }, 0.004, 11.2 + aIdx * 3.7, [0.898, 0.651, 0.294]);
        const rfLine = new THREE.LineSegments(rfGeo, rfMat);
        rfLine.position.set(0, 0.92, 0);
        ant.add(rfLine);
        rfWaveRings.push({
          mesh: rfLine,
          mat: rfMat,
          phase: aIdx * 0.5,
          origin: new THREE.Vector3(0, 0.92, 0),
        });
      });

      // =======================================================================
      // 4. CUSTOM AE27-HW (ESP32-S3) & STM32F103 FLIGHT CONTROLLER / SECURITY PCB
      //    (Top target layer: camera dives directly into the MCU die on this board!)
      // =======================================================================
      const fcPcb = makePart({
        explode: [0, 1.15, 0],
        k: [0.85, 1.85],
        lit: 2,
        top: true,
        color: [0.722, 1.0, 0.361], // #B8FF5C phosphor green
      });
      // 4-Layer Flight Controller & Embedded Security PCB Substrate
      solid(new THREE.BoxGeometry(2.18, 0.07, 2.65), fcPcb, 0, 0.26, 0);
      // 4 Corner M3 Vibration-Isolated Mounting Holes
      [
        [-0.92, -1.15],
        [0.92, -1.15],
        [-0.92, 1.15],
        [0.92, 1.15],
      ].forEach(([hx, hz]) => ring(0.11, fcPcb, hx, 0.3, hz));

      // Primary MCU Die: STM32F103C8T6 (LQFP-48) at [0.42, 0.33, -0.32] (DIVE TARGET!)
      solid(new THREE.BoxGeometry(0.72, 0.08, 0.72), fcPcb, 0.42, 0.33, -0.32);
      ring(0.26, fcPcb, 0.42, 0.38, -0.32);
      ring(0.14, fcPcb, 0.42, 0.38, -0.32);
      // Pin-1 fiducial marker on STM32 LQFP-48
      ring(0.05, fcPcb, 0.16, 0.38, -0.58);
      // 48 QFP Gull-Wing Pin Leads around the STM32 package
      for (let i = -0.28; i <= 0.28; i += 0.08) {
        trace3D(
          [
            [0.42 + i, 0.31, -0.68],
            [0.42 + i, 0.31, -0.82],
          ],
          fcPcb
        );
        trace3D(
          [
            [0.42 + i, 0.31, 0.04],
            [0.42 + i, 0.31, 0.18],
          ],
          fcPcb
        );
        trace3D(
          [
            [0.06, 0.31, -0.32 + i],
            [-0.08, 0.31, -0.32 + i],
          ],
          fcPcb
        );
        trace3D(
          [
            [0.78, 0.31, -0.32 + i],
            [0.92, 0.31, -0.32 + i],
          ],
          fcPcb
        );
      }

      // Secondary Wireless Security Co-Processor: ESP32-S3-MINI-1-N8 RF Shield Module
      solid(new THREE.BoxGeometry(0.74, 0.1, 0.92), fcPcb, -0.52, 0.34, -0.38);
      // PCB Meander Antenna on ESP32-S3-MINI-1
      trace3D(
        [
          [-0.78, 0.31, -0.86],
          [-0.78, 0.31, -1.12],
          [-0.64, 0.31, -1.12],
          [-0.64, 0.31, -0.92],
          [-0.5, 0.31, -0.92],
          [-0.5, 0.31, -1.12],
          [-0.36, 0.31, -1.12],
          [-0.36, 0.31, -0.86],
        ],
        fcPcb
      );

      // FT231XQ-R (20-QFN USB-UART Bridge), TL1963A-33DCYR (SOT-223 3.3V LDO), AQ3045 TVS & IMU
      solid(new THREE.BoxGeometry(0.38, 0.07, 0.38), fcPcb, -0.58, 0.32, 0.68); // FT231XQ-R
      solid(new THREE.BoxGeometry(0.48, 0.09, 0.36), fcPcb, 0.52, 0.33, 0.68);  // TL1963A LDO
      solid(new THREE.BoxGeometry(0.28, 0.06, 0.28), fcPcb, 0.0, 0.32, 0.18);   // ICM-42688 IMU
      solid(new THREE.BoxGeometry(0.24, 0.06, 0.22), fcPcb, -0.58, 0.32, 1.12); // AQ3045 TVS ESD

      // 45-Degree Routed PCB Copper Traces on the Flight Controller Board
      [
        [
          [-0.58, 0.305, 0.48],
          [-0.58, 0.305, 0.15],
          [-0.25, 0.305, -0.18],
          [0.06, 0.305, -0.18],
        ],
        [
          [0.52, 0.305, 0.48],
          [0.52, 0.305, 0.18],
          [0.42, 0.305, 0.08],
        ],
        [
          [-0.14, 0.305, -0.38],
          [0.04, 0.305, -0.38],
        ],
        [
          [-0.58, 0.305, 0.88],
          [-0.58, 0.305, 1.24],
        ],
      ].forEach((pts) => trace3D(pts as [number, number, number][], fcPcb));

      // =======================================================================
      // 5. LOWER 4-IN-1 ESC POWER DISTRIBUTION BOARD & 4S LIPO BATTERY PACK
      // =======================================================================
      const powerStage = makePart({
        explode: [0, -1.95, 0],
        k: [1.05, 2.05],
        lit: 2,
        color: [0.914, 0.925, 0.906],
      });
      // 4-in-1 Brushless ESC PCB
      solid(new THREE.BoxGeometry(2.05, 0.07, 2.4), powerStage, 0, -0.28, 0);
      // 12 High-Current MOSFETs on ESC board
      for (let z = -0.85; z <= 0.85; z += 0.55) {
        solid(new THREE.BoxGeometry(0.24, 0.05, 0.22), powerStage, -0.72, -0.23, z);
        solid(new THREE.BoxGeometry(0.24, 0.05, 0.22), powerStage, 0.72, -0.23, z);
      }
      // Low-ESR Electrolytic Bulk Capacitors + XT60 Connector at Rear
      solid(new THREE.CylinderGeometry(0.16, 0.16, 0.42, 16), powerStage, -0.38, -0.28, 1.38);
      solid(new THREE.CylinderGeometry(0.16, 0.16, 0.42, 16), powerStage, 0.38, -0.28, 1.38);
      // Underslung 4S LiPo Flight Battery Pack
      solid(new THREE.BoxGeometry(1.38, 0.54, 2.35), powerStage, 0, -0.68, 0);

      const orbitPos = new THREE.Vector3();
      const orbitTgt = new THREE.Vector3();
      const tagPt = new THREE.Vector3();
      // Camera dive target: directly into the STM32F103 / ESP32-S3 silicon die on fcPcb!
      // When exploded (fcPcb explode.y = 1.15), the MCU die at [0.42, 0.33, -0.32] sits at y = 1.48
      const diveTgt = new THREE.Vector3(0.42, 1.48, -0.32);
      const divePos = new THREE.Vector3(0.42, 1.82, 0.08);

      return {
        tag: null as [number, number] | null,
        resize() {
          renderer.setSize(W, H, false);
          camera.aspect = W / H;
          camera.updateProjectionMatrix();
        },
        frame(t: number, dt: number) {
          const sv = sView - OFF;
          uTime.value = reduced ? 0 : t * 0.8;
          const active = Math.round(sv);
          const dive = smoother(2.8, 3.9, sv);
          const fadeK = reduced ? 1 : 1 - Math.exp(-dt * 6);

          parts.forEach((p) => {
            const u = p.userData;
            p.position.copy(u.explode).multiplyScalar(smoother(u.k[0], u.k[1], sv));
            let o =
              active <= 0 ||
              u.lit === active ||
              active === 2 ||
              active === 3 ||
              (active >= 3 && u.top)
                ? 1
                : 0.28;
            if (!u.top) o *= 1 - dive;
            u.op.value += (o - u.op.value) * fadeK;
          });

          const explodeAmt = smoother(0.12, 1.15, sv);
          const hoverWeight = (1 - dive) * (1 - explodeAmt * 0.72);

          if (!reduced) {
            // High-RPM counter-rotating CW/CCW tri-blade rotors (throttle down smoothly during exploded view)
            const rpmSpeed = lerp(16.5, 2.8, explodeAmt);
            spinners.forEach((sp, i) => {
              const dir = i === 0 || i === 3 ? 1 : -1;
              sp.rotation.y += dt * rpmSpeed * dir;
            });

            // Motion-blur rotor disc visibility scales with RPM & fades during dive
            const discOp = lerp(0.11, 0.015, explodeAmt) * (1 - dive);
            rotorDiscMats.forEach((m) => {
              m.opacity = discOp;
            });

            // Pointer-reactive flight banking (smoothly damped toward cursor when hovering)
            const ptrX = mx.inside && !mobile ? (mx.x / Math.max(1, W) - 0.5) * 2 : 0;
            const ptrY = mx.inside && !mobile ? (mx.y / Math.max(1, H) - 0.5) * 2 : 0;
            const targetPitch = ptrY * 0.09 * hoverWeight;
            const targetRoll = -ptrX * 0.12 * hoverWeight;
            const targetYaw = ptrX * 0.08 * hoverWeight;
            const bankK = 1 - Math.exp(-dt * 4.5);
            bankPitch += (targetPitch - bankPitch) * bankK;
            bankRoll += (targetRoll - bankRoll) * bankK;
            bankYaw += (targetYaw - bankYaw) * bankK;

            // Realistic 6-DOF multi-harmonic hover micro-turbulence + pointer banking
            const heave = (Math.sin(t * 1.7) * 0.09 + Math.sin(t * 3.1 + 0.8) * 0.025) * (1 - dive);
            const microPitch = (Math.sin(t * 1.3 + 0.4) * 0.022 + Math.cos(t * 2.7) * 0.008) * hoverWeight;
            const microRoll = (Math.sin(t * 1.1) * 0.028 + Math.sin(t * 2.3 + 1.2) * 0.01) * hoverWeight;
            stack.position.y = heave;
            stack.rotation.x = 0.1 + microPitch + bankPitch;
            stack.rotation.y = -0.32 + bankYaw;
            stack.rotation.z = 0.04 + microRoll + bankRoll;

            // 2-Axis Stabilized Gimbal counter-stabilizes against airframe pitch/roll + subtly tracks pointer
            if (gimbalYawPivot && gimbalPitchPivot) {
              gimbalYawPivot.rotation.y = clamp(-bankYaw * 0.65 + ptrX * 0.22 * hoverWeight, -0.42, 0.42);
              gimbalPitchPivot.rotation.x = clamp(-microPitch - bankPitch * 0.8 + ptrY * 0.16 * hoverWeight, -0.35, 0.35);
            }

            // Volumetric optical/LiDAR scan cone subtle pulse when assembled
            if (lidarConeMat) {
              lidarConeMat.opacity = (0.045 + Math.sin(t * 2.8) * 0.018) * hoverWeight;
            }

            // Downwash vortex rings descend & expand beneath each spinning rotor
            downwashRings.forEach((dr) => {
              const p = (t * 0.85 + dr.phase) % 1;
              dr.mesh.position.y = dr.baseY - p * 1.45;
              const sc = 0.85 + p * 0.48;
              dr.mesh.scale.set(sc, 1, sc);
              dr.mesh.rotation.y = t * 2.2;
              dr.mat.uniforms.uOp.value = Math.sin(p * Math.PI) * 0.38 * hoverWeight;
            });

            // Expanding RF telemetry pulse waves from dual V-dipole antennas
            rfWaveRings.forEach((rf) => {
              const p = (t * 0.65 + rf.phase) % 1;
              const sc = 1 + p * 3.2;
              rf.mesh.scale.set(sc, 1, sc);
              rf.mat.uniforms.uOp.value = (1 - p) * 0.55 * (1 - dive);
            });

            // Authentic aviation navigation strobes (Port Red / Starboard Green / Rear double-flash White)
            strobeLeds.forEach((led) => {
              const cycle = (t + led.phase) % 1.6;
              let intensity = 0.35;
              if (led.doubleFlash) {
                intensity = (cycle < 0.07 || (cycle > 0.16 && cycle < 0.23)) ? 1.0 : 0.15;
              } else {
                intensity = cycle < 0.1 ? 1.0 : 0.55;
              }
              led.mat.opacity = intensity * (1 - dive);
            });
          } else {
            // Reduced-motion: keep upgraded drone cleanly visible and level
            rotorDiscMats.forEach((m) => (m.opacity = 0.05 * (1 - dive)));
            downwashRings.forEach((dr) => (dr.mat.uniforms.uOp.value = 0));
            rfWaveRings.forEach((rf) => (rf.mat.uniforms.uOp.value = 0));
            if (lidarConeMat) lidarConeMat.opacity = 0.04 * (1 - dive);
          }

          const r = mobile ? 31 : 19.2;
          const th = 0.78 - sv * 0.28;
          const el = 0.58 - sv * 0.04;
          orbitTgt.set(mobile ? 0.5 : -3.3, mobile ? -3.2 : 0.75, 0);
          orbitPos.set(
            orbitTgt.x + r * Math.cos(el) * Math.sin(th),
            orbitTgt.y + r * Math.sin(el) + 0.8,
            r * Math.cos(el) * Math.cos(th)
          );
          camera.position.lerpVectors(orbitPos, divePos, dive);
          camera.lookAt(orbitTgt.clone().lerp(diveTgt, dive));
          camera.updateMatrixWorld();

          // Project the 3D USB-C port location on the front of the airframe for the swinging lab tag
          if (mobile) tagPt.set(-0.68, 0.02, 1.85);
          else tagPt.set(-0.68, 0.02, 1.85);
          tagPt.project(camera);
          this.tag =
            tagPt.z < 1 ? [((tagPt.x + 1) / 2) * W, ((1 - tagPt.y) / 2) * H] : null;

          const fade = smooth(0.68, 0.98, sView) * (1 - smooth(3.95, 4.65, sv));
          sceneCanvas.style.opacity = String(fade);
          if (fade > 0.001) {
            renderer.render(scene, camera);
          }
        },
        dispose() {
          renderer.dispose();
        },
      };
    };

    threeScene = buildHardwareStack();

    // =========================================================================
    // STAGE 06: RAW HEX DUMP & BINARY EXPLOITATION (`0x401245` + `7F 45 4C 46`)
    // =========================================================================
    const COLS = 8;
    const ROWS = 13;
    const hexGrid: string[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const row: string[] = [];
      for (let c = 0; c < COLS; c++) {
        const v = Math.floor(hash(r * 31 + c * 17 + 5) * 256);
        row.push(v.toString(16).toUpperCase().padStart(2, '0'));
      }
      hexGrid.push(row);
    }
    // Row 3: ELF64 Header Magic + Entry
    ['7F', '45', '4C', '46', '02', '01', '01', '00'].forEach((b, i) => (hexGrid[3][i] = b));
    // Row 6: ICMTC 2025 `struct backups` overwrite -> 0x00401245 (little-endian 45 12 40 00)
    ['41', '41', '41', '41', '45', '12', '40', '00'].forEach((b, i) => (hexGrid[6][i] = b));
    // Row 9: "HORUS405" ASCII signature
    ['48', '4F', '52', '55', '53', '34', '30', '35'].forEach((b, i) => (hexGrid[9][i] = b));

    const drawHex = (sv: number) => {
      const enter = smooth(3.35, 4.15, sv);
      const exit = smooth(4.85, 5.65, sv);
      const a = enter * (1 - exit);
      if (a <= 0.005) return;

      const cx = W * (mobile ? 0.5 : 0.65);
      const cy = H * (mobile ? 0.68 : 0.5);
      const cw = Math.min(48, (W * (mobile ? 0.86 : 0.48)) / COLS);
      const ch = 26;
      const ox = cx - ((COLS - 1) * cw) / 2;
      const oy = cy - ((ROWS - 1) * ch) / 2;
      const z = lerp(0.76, 1, enter) * lerp(1, 0.86, exit);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(z, z);
      ctx.translate(-cx, -cy);

      const rev = smooth(4.0, 4.6, sv);

      for (let r = 0; r < ROWS; r++) {
        const y = oy + r * ch;
        if (!mobile) {
          text(
            '0x' + (0x4011e0 + r * 8).toString(16).toUpperCase(),
            ox - cw * 1.05,
            y,
            10,
            a * 0.35 * (1 - rev * 0.5),
            'right',
            '150,157,150'
          );
        }
        for (let c = 0; c < COLS; c++) {
          const x = ox + c * cw;
          const isElf = r === 3 && c < 4;
          const isPwn = r === 6 && c >= 4;
          const isHorus = r === 9;
          const hi = isElf || isPwn || isHorus;
          const ba = a * (hi ? lerp(0.75, 1, rev) : lerp(0.5, 0.14, rev));
          const col = isPwn
            ? '184,255,92'
            : isElf
            ? '229,166,75'
            : isHorus
            ? '233,236,231'
            : '233,236,231';
          text(hexGrid[r][c], x, y, hi ? 13 : 12, ba, 'center', col);
        }
      }

      if (rev > 0.02) {
        // Box 1: ELF64 Magic Header
        const bx1 = ox - cw * 0.45;
        const by1 = oy + 3 * ch - 13;
        const bw1 = cw * 3.9;
        stroke(
          [
            [bx1, by1],
            [bx1 + bw1, by1],
            [bx1 + bw1, by1 + 26],
            [bx1, by1 + 26],
          ],
          { w: 1.5, a: a * rev, closed: true, color: '229,166,75', seed: 91 }
        );
        text(
          '7F 45 4C 46 // ELF64 MAGIC HEADER',
          bx1,
          by1 - 11,
          9.5,
          a * rev * 0.9,
          'left',
          '229,166,75'
        );

        // Box 2: ICMTC 2025 `0x401245` Function Pointer Hijack
        const bx2 = ox + 4 * cw - cw * 0.45;
        const by2 = oy + 6 * ch - 13;
        const bw2 = cw * 3.9;
        stroke(
          [
            [bx2, by2],
            [bx2 + bw2, by2],
            [bx2 + bw2, by2 + 26],
            [bx2, by2 + 26],
          ],
          { w: 1.7, a: a * rev, closed: true, color: '184,255,92', seed: 92 }
        );
        text(
          '0x401245 // ADMIN_BACKUP_HANDLER OVERWRITE',
          bx2 + bw2,
          by2 - 11,
          9.5,
          a * rev * 0.95,
          'right',
          '184,255,92'
        );

        // Box 3: HORUS405 Signature
        const bx3 = ox - cw * 0.45;
        const by3 = oy + 9 * ch - 13;
        const bw3 = cw * 7.9;
        stroke(
          [
            [bx3, by3],
            [bx3 + bw3, by3],
            [bx3 + bw3, by3 + 26],
            [bx3, by3 + 26],
          ],
          { w: 1.5, a: a * rev * 0.85, closed: true, color: '233,236,231', seed: 93 }
        );

        const ascii = 'HORUS405';
        for (let i = 0; i < 8; i++) {
          text(
            ascii[i],
            ox + i * cw,
            by3 + 42,
            13,
            a * smooth(0.3, 1, rev),
            'center',
            '184,255,92'
          );
        }
      }

      ctx.restore();
    };

    // =========================================================================
    // STAGES 07–09: EXPLOITATION, HARDWARE & TELEMETRY INVESTIGATION GRAPH
    // =========================================================================
    const nodes = [
      { u: -0.68, v: -0.58, t: '0x401090 // ELF _START', s: 'e_entry -> __libc_start_main', c: '184,255,92' },
      { u: 0.58, v: -0.62, t: 'LD_PRELOAD // STRCMP()', s: 'dlsym(RTLD_NEXT) hook', c: '184,255,92' },
      { u: -0.78, v: 0.14, t: 'AE27-HW // ESP32-S3 PCB', s: 'FT231X + TL1963A + USB-C', c: '233,236,231' },
      { u: 0.16, v: 0.04, t: 'OFFSET 0x84 // 0x401245', s: 'struct backups hijack', c: '184,255,92' },
      { u: 0.78, v: 0.24, t: 'ANDROID IPC // INTENT', s: 'Exported Activity bypass', c: '229,166,75' },
      { u: -0.1, v: 0.68, t: 'UAV TELEMETRY // 64-BIT', s: 'Sliding anti-replay window', c: '229,166,75' },
    ];
    const edges = [
      [0, 3],
      [3, 1],
      [1, 4],
      [4, 5],
      [5, 2],
      [2, 3],
      [0, 2],
      [3, 5],
    ];
    const pathOrder = [0, 3, 1, 4, 5, 2, 3];

    const drawFalconProbe = (x: number, y: number, ang: number, flap: number, a: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      const wg = Math.sin(flap) * 11;

      // Solar Disk of Horus Halo behind the Falcon Avatar
      const haloPts: number[][] = [];
      for (let i = 0; i < 16; i++) {
        const th = (i / 16) * Math.PI * 2;
        haloPts.push([-2 + Math.cos(th) * 8, Math.sin(th) * 8]);
      }
      stroke(haloPts, { w: 1.2, a: a * 0.75, closed: true, color: '229,166,75', seed: 200 });

      // Horus Falcon Body, Beak & Tail Feathers
      stroke(
        [
          [-16, -3],
          [-12, 0],
          [-16, 3],
        ],
        { w: 1.4, a, wob: 0.4, color: '229,166,75', seed: 201 }
      );
      stroke(
        [
          [-12, 0],
          [14, 0],
          [10, 3],
        ],
        { w: 2.0, a, wob: 0.4, color: '184,255,92', seed: 202 }
      );

      // Articulated Left & Right Feathered Falcon Wings
      stroke(
        [
          [4, 0],
          [-4, -18 - wg],
          [-14, -10 - wg * 0.6],
          [-6, -2],
        ],
        {
          w: 1.6,
          a,
          closed: true,
          fill: 'rgba(184,255,92,0.12)',
          color: '184,255,92',
          seed: 203,
        }
      );
      stroke(
        [
          [4, 0],
          [-4, 18 + wg],
          [-14, 10 + wg * 0.6],
          [-6, 2],
        ],
        {
          w: 1.6,
          a,
          closed: true,
          fill: 'rgba(229,166,75,0.12)',
          color: '229,166,75',
          seed: 204,
        }
      );
      ctx.restore();
    };

    const drawBoard = (sv: number, t: number) => {
      const a = smooth(4.75, 5.4, sv);
      if (a <= 0.005) return;

      const cx = W * (mobile ? 0.5 : 0.65);
      const cy = H * (mobile ? 0.7 : 0.5);
      const rx = Math.min(W * (mobile ? 0.38 : 0.25), 290);
      const ry = Math.min(H * (mobile ? 0.22 : 0.33), 230);
      const pts = nodes.map((n) => [cx + n.u * rx, cy + n.v * ry]);

      const build = clamp((sv - 5.0) / 1.4, 0, 1);
      const done = smooth(6.35, 7.1, sv);

      // Sacred Eye of Horus (Wedjat) Watermark at Center of Investigation Board
      const wR = Math.min(rx, ry) * 0.48;
      stroke(
        [
          [cx - wR * 1.25, cy],
          [cx - wR * 0.45, cy - wR * 0.48],
          [cx + wR * 0.45, cy - wR * 0.48],
          [cx + wR * 1.25, cy],
          [cx + wR * 0.45, cy + wR * 0.45],
          [cx - wR * 0.45, cy + wR * 0.45],
        ],
        { w: 1.3, a: a * 0.22, closed: true, color: '229,166,75', seed: 115 }
      );
      stroke(
        [
          [cx, cy + wR * 0.45],
          [cx - wR * 0.18, cy + wR * 0.95],
        ],
        { w: 1.3, a: a * 0.22, color: '229,166,75', seed: 116 }
      );
      stroke(
        [
          [cx + wR * 0.25, cy + wR * 0.42],
          [cx + wR * 0.85, cy + wR * 0.82],
        ],
        { w: 1.3, a: a * 0.22, color: '184,255,92', seed: 117 }
      );

      // Draw connecting threads
      edges.forEach((e, i) => {
        const ep = clamp(build * edges.length - i * 0.75, 0, 1);
        if (ep <= 0) return;
        const p0 = pts[e[0]];
        const p1 = pts[e[1]];
        const mx2 = lerp(p0[0], p1[0], ep);
        const my2 = lerp(p0[1], p1[1], ep);
        const isAmber = i === 3 || i === 4;
        stroke(
          [
            p0,
            [
              (p0[0] + mx2) / 2,
              (p0[1] + my2) / 2 + (1 - done) * 14 * (i % 2 ? 1 : -1),
            ],
            [mx2, my2],
          ],
          {
            w: 1.25,
            a: a * 0.68,
            wob: 1.1,
            color: isAmber ? '229,166,75' : '184,255,92',
            seed: 120 + i,
          }
        );
      });

      // Draw node cards
      const nw = mobile ? 124 : 158;
      const nh = mobile ? 40 : 46;
      pts.forEach((p, i) => {
        const na = a * smooth(i * 0.08, i * 0.08 + 0.35, build + 0.22);
        if (na <= 0.01) return;
        const x = p[0] - nw / 2;
        const y = p[1] - nh / 2;
        stroke(
          [
            [x, y],
            [x + nw, y],
            [x + nw, y + nh],
            [x, y + nh],
          ],
          {
            w: 1.5,
            a: na,
            closed: true,
            fill: '#0B0D0C',
            color: nodes[i].c,
            seed: 140 + i,
          }
        );
        // Pin node at top center
        stroke(
          [
            [p[0] - 3, y - 3],
            [p[0] + 3, y + 3],
          ],
          { w: 2, a: na, color: nodes[i].c, seed: 150 + i }
        );
        text(nodes[i].t, p[0], p[1] - 6, mobile ? 8.5 : 9.5, na * 0.95, 'center', nodes[i].c);
        text(
          nodes[i].s,
          p[0],
          p[1] + 9,
          mobile ? 7.5 : 8.5,
          na * 0.62,
          'center',
          '233,236,231'
        );
      });

      // Autonomous Horus Falcon Deity Avatar traversing the graph
      const seg = build * (pathOrder.length - 1);
      const si = Math.min(pathOrder.length - 2, Math.floor(seg));
      const sf = seg - si;
      const b0 = pts[pathOrder[si]];
      const b1 = pts[pathOrder[si + 1]];
      const bx = lerp(b0[0], b1[0], sf);
      const by = lerp(b0[1], b1[1], sf) - Math.sin(sf * Math.PI) * 24 * (1 - done);
      const bang = Math.atan2(b1[1] - b0[1], b1[0] - b0[0]) * (1 - done);
      drawFalconProbe(bx, by - done * 20, bang, t * 9 * (1 - done * 0.85), a);

      // Final Royal Egyptian Cartouche Stamp: [ 𓅃 HORUS-405 // SYSTEM UNDERSTOOD 𓂀 ]
      if (done > 0.05) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.06);
        const sw = mobile ? 250 : 320;
        const sh = 52;
        stroke(
          [
            [-sw / 2, -sh / 2],
            [sw / 2, -sh / 2],
            [sw / 2, sh / 2],
            [-sw / 2, sh / 2],
          ],
          {
            w: 2.3,
            a: a * done,
            closed: true,
            fill: 'rgba(11,13,12,0.92)',
            color: '184,255,92',
            seed: 199,
          }
        );
        // Pharaonic Cartouche Vertical End-Bar
        stroke(
          [
            [sw / 2 + 6, -sh / 2 - 4],
            [sw / 2 + 6, sh / 2 + 4],
          ],
          { w: 2.4, a: a * done, color: '229,166,75', seed: 198 }
        );
        text(
          '𓅃 [ HORUS-405 // SYSTEM UNDERSTOOD ] 𓂀',
          0,
          1,
          mobile ? 11 : 13,
          a * done,
          'center',
          '184,255,92'
        );
        ctx.restore();
      }
    };

    // =========================================================================
    // PHYSICS-DRIVEN HANGING HARDWARE EVIDENCE TAG (Attached to 3D USB-C Port)
    // =========================================================================
    let tagAng = 0;
    let tagVel = 0;
    let lastS = 0;
    const drawTag = (dt: number) => {
      if (!threeScene || !threeScene.tag) return;
      const sv = sView - OFF;
      const a = smooth(0.75, 1.08, sView) * (1 - smooth(2.6, 3.3, sv));
      if (a <= 0.01) return;

      const v = (sView - lastS) / Math.max(0.001, dt);
      tagVel += (-v * 0.35 - tagAng * 18 - tagVel * 4) * dt;
      tagAng = clamp(tagAng + tagVel * dt, -0.6, 0.6);

      const [px, py] = threeScene.tag;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(tagAng);
      stroke(
        [
          [0, 0],
          [0, 28],
        ],
        { w: 1.2, a, wob: 0.4, color: '184,255,92', seed: 70 }
      );
      stroke(
        [
          [-56, 28],
          [56, 28],
          [56, 68],
          [-56, 68],
        ],
        { w: 1.5, a, closed: true, fill: '#0B0D0C', color: '184,255,92', seed: 71 }
      );
      text('AE27-HW · ESP32-S3', 0, 42, 9.5, a * 0.92, 'center', '184,255,92');
      text('𓅃 ALEX EAGLES // UAV', 0, 56, 8.5, a * 0.72, 'center', '229,166,75');
      ctx.restore();
    };

    // =========================================================================
    // 2D AEROSPACE, HORUS CODEX & HARDWARE TELEMETRY HUD OVERLAY
    // =========================================================================
    const drawDroneHUD = (sv: number, t: number) => {
      if (mobile) return;
      const a = smooth(0.75, 1.1, sView) * (1 - smooth(3.3, 3.9, sv));
      if (a <= 0.01) return;

      const hx = W - 68;
      const hy = 112;
      const stageLabel =
        sv < 0.7
          ? 'STATE // X-FRAME QUADROTOR ASSEMBLED'
          : sv < 1.6
          ? 'STATE // 4x 2207 MOTORS & MAVLINK CANOPY EXPLODED'
          : sv < 2.6
          ? 'STATE // AE27-HW ESP32-S3 + STM32F103 FC ISOLATED'
          : 'STATE // DIVING INTO STM32/ESP32 SILICON DIE';

      text(
        '𓅃 HORUS-405 // ALEX EAGLES UAV & FC TELEMETRY',
        hx,
        hy,
        9.5,
        a * 0.85,
        'right',
        '229,166,75'
      );
      text(stageLabel, hx, hy + 16, 9.5, a * 0.92, 'right', '184,255,92');
      text(
        `M1..M4: CW/CCW ARMED · PITCH ${(Math.sin(t * 1.6) * 2.4).toFixed(1)}° · ROLL ${(
          Math.cos(t * 1.1) * 1.8
        ).toFixed(1)}°`,
        hx,
        hy + 32,
        9,
        a * 0.58,
        'right',
        '233,236,231'
      );
      text(
        '𓂀 WEDJAT 6-BIT FRACTION REGISTER: 1/2 · 1/4 · 1/8 · 1/16 · 1/32 · 1/64 (63/64)',
        hx,
        hy + 48,
        8.5,
        a * 0.48,
        'right',
        '229,166,75'
      );

      // Subtle Winged Horus Solar Crest & Artificial Horizon framing the 3D Drone
      const cx = W * 0.66;
      const cy = H * 0.48;
      const r = Math.min(W, H) * 0.34;
      // Upper Winged Solar Crest above the 3D Drone
      stroke(
        [
          [cx - 110, cy - r * 0.82 + 8],
          [cx - 32, cy - r * 0.82 - 6],
          [cx + 32, cy - r * 0.82 - 6],
          [cx + 110, cy - r * 0.82 + 8],
        ],
        { w: 1.2, a: a * 0.38, wob: 0.4, color: '229,166,75', seed: 300 }
      );
      stroke(
        [
          [cx - r, cy - r * 0.72],
          [cx - r + 18, cy - r * 0.72],
        ],
        { w: 1.2, a: a * 0.45, wob: 0.3, color: '184,255,92', seed: 301 }
      );
      stroke(
        [
          [cx - r, cy - r * 0.72],
          [cx - r, cy - r * 0.72 + 18],
        ],
        { w: 1.2, a: a * 0.45, wob: 0.3, color: '184,255,92', seed: 302 }
      );
      stroke(
        [
          [cx + r, cy + r * 0.72],
          [cx + r - 18, cy + r * 0.72],
        ],
        { w: 1.2, a: a * 0.45, wob: 0.3, color: '229,166,75', seed: 303 }
      );
      stroke(
        [
          [cx + r, cy + r * 0.72],
          [cx + r, cy + r * 0.72 - 18],
        ],
        { w: 1.2, a: a * 0.45, wob: 0.3, color: '229,166,75', seed: 304 }
      );
    };

    // =========================================================================
    // INTERACTIVE CURSOR HEX-MEMORY MAGNIFIER LOUPE (#loupe)
    // =========================================================================
    let loupeA = 0;
    const HEX_BYTES = [
      '7F', '45', '4C', '46', '48', '4F', '52', '55',
      '53', '34', '30', '35', '45', '12', '40', '00',
      '55', '48', '89', 'E5', 'DE', 'AD', 'BE', 'EF',
      'B8', 'FF', '5C', 'E5', 'A6', '4B', '90', 'C3',
    ];

    const drawLoupe = (t: number, dt: number) => {
      lctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      lctx.clearRect(0, 0, W, H);
      if (mobile) return;

      const want = mx.inside && !mx.overUI ? 1 : 0;
      loupeA += (want - loupeA) * (1 - Math.exp(-dt * 10));
      if (loupeA < 0.02) return;

      const R = 94 * loupeA;
      const x = mx.x;
      const y = mx.y;

      lctx.save();
      lctx.beginPath();
      lctx.arc(x, y, R, 0, Math.PI * 2);
      lctx.clip();

      lctx.fillStyle = '#080B09';
      lctx.fillRect(x - R, y - R, R * 2, R * 2);

      // Subtle magnified ink reflection
      lctx.globalAlpha = 0.2;
      lctx.drawImage(
        ink,
        (x - R * 0.6) * DPR,
        (y - R * 0.6) * DPR,
        R * 1.2 * DPR,
        R * 1.2 * DPR,
        x - R,
        y - R,
        R * 2,
        R * 2
      );
      lctx.globalAlpha = 1;

      // Live scrolling hex dump grid inside the loupe
      lctx.font = '10px "JetBrains Mono", monospace';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      const stepX = 24;
      const stepY = 16;
      const c0 = Math.floor((x - R) / stepX);
      const r0 = Math.floor((y - R) / stepY);
      const tick = Math.floor(t * 2.5);

      for (let r = r0; r * stepY < y + R; r++) {
        for (let c = c0; c * stepX < x + R; c++) {
          const bx = c * stepX;
          const by = r * stepY;
          const d = Math.hypot(bx - x, by - y) / R;
          if (d > 1) continue;
          const idx = Math.abs((r * 13 + c * 7 + tick) % HEX_BYTES.length);
          const hi = (r + c) % 7 === 0;
          lctx.fillStyle = hi
            ? `rgba(184,255,92,${(1 - d * 0.65) * 0.95})`
            : `rgba(233,236,231,${(1 - d * 0.72) * 0.65})`;
          lctx.fillText(HEX_BYTES[idx], bx, by);
        }
      }

      // Crosshair lines inside loupe
      lctx.strokeStyle = 'rgba(184,255,92,0.22)';
      lctx.lineWidth = 1;
      lctx.beginPath();
      lctx.moveTo(x - R, y);
      lctx.lineTo(x + R, y);
      lctx.moveTo(x, y - R);
      lctx.lineTo(x, y + R);
      lctx.stroke();
      lctx.restore();

      // Outer oscilloscope ring & degree ticks
      lctx.strokeStyle = `rgba(184,255,92,${0.75 * loupeA})`;
      lctx.lineWidth = 1.5;
      lctx.beginPath();
      lctx.arc(x, y, R, 0, Math.PI * 2);
      lctx.stroke();

      lctx.strokeStyle = `rgba(229,166,75,${0.32 * loupeA})`;
      lctx.lineWidth = 1;
      lctx.beginPath();
      lctx.arc(x, y, R + 5, 0, Math.PI * 2);
      for (let i = 0; i < 12; i++) {
        const a2 = (i / 12) * Math.PI * 2 + t * 0.12;
        lctx.moveTo(x + Math.cos(a2) * R, y + Math.sin(a2) * R);
        lctx.lineTo(x + Math.cos(a2) * (R + 5), y + Math.sin(a2) * (R + 5));
      }
      lctx.stroke();

      const addr = (0x401000 + ((Math.floor(x) * 16 + Math.floor(y)) & 0xfff))
        .toString(16)
        .toUpperCase();
      lctx.font = '9px "JetBrains Mono", monospace';
      lctx.fillStyle = `rgba(184,255,92,${0.65 * loupeA})`;
      lctx.fillText(`0x${addr} // MEM LOUPE`, x - R, y + R + 16);
    };

    // Resize listener
    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      mobile = W <= 720;
      [ink, loupe].forEach((c) => {
        c.width = W * DPR;
        c.height = H * DPR;
      });
      if (threeScene) threeScene.resize();
      measure();
    };
    window.addEventListener('resize', onResize);
    onResize();

    // Animation loop
    let rafId = 0;
    let lastBoil = -1;
    let prev = performance.now() * 0.001;

    const loop = (now: number) => {
      const t = now * 0.001;
      const dt = Math.min(0.05, t - prev);
      prev = t;

      const b = reduced ? 0 : Math.floor(t * 8);
      if (b !== lastBoil) {
        boilSeed = (b % 6) * 0.13;
        lastBoil = b;
      }

      const k = reduced ? 1 : 1 - Math.exp(-dt * 8);
      sView += (sTarget - sView) * k;
      mx.x += (mx.tx - mx.x) * k;
      mx.y += (mx.ty - mx.y) * k;

      const idx = clamp(Math.round(sView), 0, SECTIONS.length - 1);
      if (idx !== lastActiveIdx) {
        lastActiveIdx = idx;
        setActiveIdx(idx);
      }

      if (threeScene) threeScene.frame(t, dt);

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      drawNoir(t);
      drawTag(dt);
      const sv = sView - OFF;
      drawDroneHUD(sv, t);
      drawHex(sv);
      drawBoard(sv, t);
      drawLoupe(t, dt);

      lastS = sView;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      if (threeScene) threeScene.dispose();
    };
  }, []);

  const currentSection = SECTIONS[activeIdx] || SECTIONS[0];
  const verifiedProjects = PROJECTS.filter((p) => p.status === 'Completed').slice(0, 6);
  const featuredArticles = sortArticlesByDate(ARTICLES).slice(0, 5);

  return (
    <div className="relative min-h-screen bg-[#0B0D0C] text-[#E9ECE7] selection:bg-[#B8FF5C] selection:text-[#0B0D0C]">
      {/* Fixed 3-Canvas Scrollytelling Engine */}
      <canvas ref={sceneCanvasRef} className="scrolly-canvas z-[1]" aria-hidden="true" />
      <canvas ref={inkCanvasRef} className="scrolly-canvas z-[2]" aria-hidden="true" />
      <canvas ref={loupeCanvasRef} className="scrolly-canvas z-[3]" aria-hidden="true" />
      <div className="scrolly-vignette" aria-hidden="true" />
      <div ref={grainRef} className="scrolly-grain" aria-hidden="true" />

      {/* Fixed Bottom-Left Tabular Section Readout */}
      <div className="scrolly-sec-num" aria-live="polite">
        <span className={currentSection.amber ? 'text-[#E5A64B]' : 'text-[#B8FF5C]'}>
          {currentSection.label.split(' // ')[0]}
        </span>
        {' // '}
        {currentSection.label.split(' // ').slice(1).join(' // ')}
      </div>

      {/* Fixed Right-Hand Section Rail */}
      <nav className="scrolly-rail" aria-label="Workstation section progress">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.num}
            type="button"
            onClick={() => scrollToSection(idx)}
            aria-label={sec.label}
            title={sec.label}
            className={
              idx === activeIdx
                ? sec.amber
                  ? 'active-amber'
                  : 'active'
                : ''
            }
          />
        ))}
      </nav>

      {/* Main Narrative Scrollytelling Stage */}
      <main ref={stageRef} className="relative z-[6]">
        {/* =================================================================
            01 // COLD OPEN
            ================================================================= */}
        <section className="scrolly-section" data-label="01 // COLD OPEN">
          <div className="scrolly-panel">
            <div className="scrolly-kicker">𓅃 Ahmed Khaled · Engineering Student · Alexandria, Egypt</div>
            <h1 className="scrolly-h1">
              HORUS 405
              <span className="sub">I build &amp; reverse-engineer low-level systems</span>
            </h1>
            <p className="scrolly-lead">
              <strong>Engineering student &amp; independent technical researcher</strong> focused on{' '}
              <span className="hl-green">binary exploitation, reverse engineering, and systems programming</span>,
              while building <span className="hl-amber">embedded hardware and autonomous-system projects</span>.
            </p>
            <div className="scrolly-meta">
              <div>
                IDENTITY
                <b>HORUS405 · Ahmed Khaled</b>
              </div>
              <div>
                AFFILIATION
                <b>Alexandria Univ. · Alex Eagles</b>
              </div>
              <div>
                PRIMARY FOCUS
                <b>Pwn · Rev · AppSec · Embedded</b>
              </div>
              <div>
                PHILOSOPHY
                <b>Understand. Build. Break. Document.</b>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-[#B8FF5C] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#0B0D0C] transition hover:bg-[#c9ff82]"
              >
                Explore Verified Work →
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 border border-[#E9ECE7]/30 bg-[#0B0D0C]/70 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#E9ECE7] transition hover:border-[#B8FF5C] hover:text-[#B8FF5C]"
              >
                Read the Research
              </Link>
              <Link
                to="/autonomous"
                className="inline-flex items-center gap-2 border border-[#E5A64B]/40 bg-[#E5A64B]/10 px-3.5 py-2.5 font-mono text-xs uppercase tracking-widest text-[#E5A64B] transition hover:border-[#E5A64B]"
              >
                Drone Engineering
              </Link>
            </div>
          </div>
          <div className="scrolly-scroll-cue">
            <i /> Scroll to inspect the system stack
          </div>
        </section>

        {/* =================================================================
            02 // EXHIBIT 01: THE UAV & FLIGHT CONTROLLER HARDWARE STACK
            ================================================================= */}
        <section className="scrolly-section" data-label="02 // EXHIBIT 01 · UAV & FC PCB STACK">
          <div className="scrolly-panel">
            <div className="scrolly-kicker">Exhibit 01 · Exploded UAV &amp; Embedded PCB</div>
            <h2 className="scrolly-h2">
              Airframe. Silicon.
              <br />
              Executable Bytes.
            </h2>
            <p className="scrolly-lead">
              On the right is a 3D exploded schematic of an{' '}
              <span className="hl-amber">Alex Eagles autonomous quadrotor</span> mated to my custom{' '}
              <span className="hl-green">AE27-HW (ESP32-S3) &amp; STM32F103 flight/security PCB</span>.
              As you scroll, the airframe, brushless rotors, GPS mast, and 4-layer PCB separate
              before the camera dives straight into the MCU silicon die.
            </p>
            <div className="scrolly-meta">
              <div>
                PROPULSION &amp; NAV
                <b>4x 2207 CW/CCW Rotors · GPS Mast</b>
              </div>
              <div>
                FLIGHT &amp; SEC PCB
                <b>STM32F103 LQFP-48 · ESP32-S3-MINI-1</b>
              </div>
              <div>
                POWER &amp; BRIDGE
                <b>FT231XQ-R · TL1963A LDO · 4-in-1 ESC</b>
              </div>
              <div>
                INTERACTIVE LENS
                <b>Move cursor on canvas for Hex Loupe</b>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            03 // PILLAR I: SECURITY RESEARCH
            ================================================================= */}
        <section className="scrolly-section" data-label="03 // SECURITY RESEARCH">
          <div className="scrolly-panel">
            <div className="scrolly-kicker">Pillar 01 · Offensive &amp; Defensive Research</div>
            <h2 className="scrolly-h2">
              Breaking
              <br />
              Assumptions.
            </h2>
            <p className="scrolly-lead">
              Investigating software at the boundary between source code and machine execution:
              <strong> binary exploitation, ELF reverse engineering, LD_PRELOAD dynamic linker hooks</strong>,
              web LFI-to-binary chains, and Android IPC/JNI analysis.
            </p>
            <p className="scrolly-lead">
              Every vulnerability or CTF challenge is documented with root-cause disassembly,
              struct layout diagrams, and mitigation guidance.
            </p>
            <div className="scrolly-tags">
              <span className="green">Binary Exploitation</span>
              <span className="green">Reverse Engineering</span>
              <span>ELF / PE Internals</span>
              <span>GDB · pwndbg · pwntools</span>
              <span>Ghidra · IDA</span>
              <span>Web / API &amp; IDOR</span>
              <span>Android JADX / Frida</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/security"
                className="font-mono text-xs uppercase tracking-widest text-[#B8FF5C] underline underline-offset-4 hover:text-white"
              >
                [ Open Security Research Pillar → ]
              </Link>
              <Link
                to="/blog/icmtc-2025-pwn-rev-web-chain-analysis"
                className="font-mono text-xs uppercase tracking-widest text-[#E9ECE7]/70 underline underline-offset-4 hover:text-[#B8FF5C]"
              >
                [ Read ICMTC 2025 Write-Up → ]
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            04 // PILLAR II: EMBEDDED & HARDWARE
            ================================================================= */}
        <section className="scrolly-section" data-label="04 // EMBEDDED & HARDWARE">
          <div className="scrolly-panel">
            <div className="scrolly-kicker">Pillar 02 · Low-Level Systems &amp; PCBs</div>
            <h2 className="scrolly-h2">
              Down to the
              <br />
              Copper Traces.
            </h2>
            <p className="scrolly-lead">
              As the assembly explodes apart, inspect the lower hardware carrier:{' '}
              <strong>custom Altium Designer PCBs</strong> built around the{' '}
              <span className="hl-green">ESP32-S3-MINI-1-N8 (AE27-HW)</span> and{' '}
              <span className="hl-green">STM32F103C8T6 Blue Pill</span>.
            </p>
            <div className="scrolly-meta">
              <div>
                MCU &amp; BRIDGE
                <b>ESP32-S3-MINI-1 + FT231XQ-R</b>
              </div>
              <div>
                POWER &amp; ESD
                <b>TL1963A-33DCYR LDO + AQ3045 TVS</b>
              </div>
              <div>
                SYSTEMS CODE
                <b>C CHIP-8 Emulator · Bank Ledger</b>
              </div>
              <div>
                INTERFACES
                <b>24P USB-C · UART · SPI · I2C · SWD</b>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/embedded"
                className="font-mono text-xs uppercase tracking-widest text-[#B8FF5C] underline underline-offset-4 hover:text-white"
              >
                [ Inspect Embedded &amp; PCB Schematics → ]
              </Link>
              <Link
                to="/projects/ae27-hw-esp32-s3-board"
                className="font-mono text-xs uppercase tracking-widest text-[#E9ECE7]/70 underline underline-offset-4 hover:text-[#B8FF5C]"
              >
                [ View AE27-HW BOM → ]
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            05 // PILLAR III: AUTONOMOUS FLIGHT
            ================================================================= */}
        <section className="scrolly-section" data-label="05 // AUTONOMOUS FLIGHT">
          <div className="scrolly-panel">
            <div className="scrolly-kicker amber">Pillar 03 · Alex Eagles &amp; UAV Engineering</div>
            <h2 className="scrolly-h2">
              Autonomous
              <br />
              Flight &amp; Telemetry.
            </h2>
            <p className="scrolly-lead">
              Through involvement with <span className="hl-amber">Alex Eagles</span> at Alexandria
              University, my systems work extends into drone engineering, flight-controller
              integration, sensor fusion, and{' '}
              <strong>authenticated UAV telemetry security</strong>.
            </p>
            <div className="scrolly-tags">
              <span className="amber">Alex Eagles</span>
              <span className="amber">MAVLink Telemetry</span>
              <span className="amber">64-Packet Anti-Replay Window</span>
              <span>Flight Controllers</span>
              <span>SITL Simulation</span>
              <span>Swarm Coordination</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/autonomous"
                className="font-mono text-xs uppercase tracking-widest text-[#E5A64B] underline underline-offset-4 hover:text-white"
              >
                [ Open Autonomous Systems Lab → ]
              </Link>
              <Link
                to="/blog/uav-telemetry-framing-security"
                className="font-mono text-xs uppercase tracking-widest text-[#E9ECE7]/70 underline underline-offset-4 hover:text-[#E5A64B]"
              >
                [ Read Telemetry Security Paper → ]
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            06 // RAW BYTES: 0x401245 & ELF INTERNALS
            ================================================================= */}
        <section className="scrolly-section" data-label="06 // RAW BYTES · 0x401245">
          <div className="scrolly-panel">
            <div className="scrolly-kicker">Memory Inspection · Offset 0x4011E0</div>
            <h2 className="scrolly-h2">
              Everything Is
              <br />
              Just Bytes.
            </h2>
            <p className="scrolly-lead">
              Zooming past the silicon exposes the raw memory image. At the top: the{' '}
              <span className="hl-amber">7F 45 4C 46</span> ELF64 magic header. Three rows down: a
              1-byte out-of-bounds write in <code className="text-[#B8FF5C]">struct backups</code>{' '}
              overwriting a function pointer with{' '}
              <span className="hl-green">45 12 40 00 (0x401245)</span> — redirecting execution to{' '}
              <code>admin_backup_handler</code>.
            </p>
            <div className="scrolly-meta">
              <div>
                MAGIC HEADER
                <b>0x7F &apos;E&apos; &apos;L&apos; &apos;F&apos; (64-bit LSB)</b>
              </div>
              <div>
                TARGET SYMBOL
                <b>0x00401245 · admin_backup_handler</b>
              </div>
              <div>
                DYNAMIC LINKER
                <b>LD_PRELOAD strcmp() Hook</b>
              </div>
              <div>
                SIGNATURE
                <b>48 4F 52 55 53 34 30 35 (HORUS405)</b>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            07 // EXPLOIT & TELEMETRY GRAPH
            ================================================================= */}
        <section className="scrolly-section" data-label="07 // EXPLOIT & TELEMETRY GRAPH">
          <div className="scrolly-panel">
            <div className="scrolly-kicker">Cross-Domain Synthesis</div>
            <h2 className="scrolly-h2">
              Connecting
              <br />
              The Threads.
            </h2>
            <p className="scrolly-lead">
              Watch how low-level foundations connect across domains: the same discipline that
              traces <span className="hl-green">_start → __libc_start_main</span> in an ELF binary
              informs how we decouple a <span className="hl-green">3.3V LDO on an ESP32-S3 PCB</span>{' '}
              and how we design a{' '}
              <span className="hl-amber">64-bit sliding anti-replay window</span> for drone
              command links.
            </p>
            <div className="scrolly-tags">
              <span className="green">ELF _start → main()</span>
              <span className="green">LFI → /app/backup_tool</span>
              <span className="green">AE27-HW Altium PCB</span>
              <span className="amber">Android IPC Analysis</span>
              <span className="amber">UAV Replay Defense</span>
            </div>
          </div>
        </section>

        {/* =================================================================
            08 // VERIFIED ARTIFACTS (PROJECTS & RESEARCH)
            ================================================================= */}
        <section className="scrolly-section" data-label="08 // VERIFIED ARTIFACTS">
          <div className="scrolly-panel !max-w-[580px]">
            <div className="scrolly-kicker">Demonstrated Engineering &amp; Publications</div>
            <h2 className="scrolly-h2">
              Verified
              <br />
              Artifacts.
            </h2>
            <p className="scrolly-lead">
              Completed repositories, Altium Designer hardware boards, and technical write-ups —
              strictly separated from ongoing learning and planned UAV architecture templates.
            </p>

            {/* Quick Interactive Index of Verified Projects */}
            <div className="scrolly-links">
              {verifiedProjects.map((proj) => (
                <Link key={proj.slug} to={`/projects/${proj.slug}`}>
                  {proj.title}
                  <span>{proj.id} · VERIFIED →</span>
                </Link>
              ))}
            </div>

            {/* Featured Technical Write-Ups */}
            <div className="mt-6 border-t border-[#E9ECE7]/20 pt-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8FF5C]">
                Recent Technical Research //
              </div>
              <div className="grid grid-cols-1 gap-2">
                {featuredArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/blog/${art.slug}`}
                    className="flex items-center justify-between border border-[#E9ECE7]/15 bg-[#0B0D0C]/75 px-3 py-2 font-mono text-xs text-[#E9ECE7] transition hover:border-[#B8FF5C] hover:text-[#B8FF5C]"
                  >
                    <span className="truncate pr-3">{art.title}</span>
                    <span className="shrink-0 text-[10px] text-[#969D96]">{art.readingTime}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-[#B8FF5C] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#0B0D0C]"
              >
                All {PROJECTS.length} Projects &amp; Specs →
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 border border-[#E9ECE7]/30 bg-[#0B0D0C]/80 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#E9ECE7] hover:border-[#B8FF5C] hover:text-[#B8FF5C]"
              >
                All {ARTICLES.length} Research Articles →
              </Link>
              <Link
                to="/journal"
                className="inline-flex items-center gap-2 border border-[#E9ECE7]/20 bg-[#0B0D0C]/80 px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-[#969D96] hover:text-[#E9ECE7]"
              >
                Engineering Journal →
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            09 // OPEN A CHANNEL (VERIFIED LINKS & CONTACT)
            ================================================================= */}
        <section className="scrolly-section" data-label="09 // OPEN A CHANNEL">
          <div className="scrolly-panel !max-w-[540px]">
            <div className="scrolly-kicker">End of Dossier · Direct Transmission</div>
            <h2 className="scrolly-h2">
              Open a
              <br />
              Channel.
            </h2>
            <p className="scrolly-lead">
              Available for cybersecurity internships, embedded systems &amp; firmware roles,
              vulnerability research collaborations, and autonomous systems engineering projects.
            </p>
            <div className="scrolly-links">
              <a href="mailto:ahmedkhaled201690@gmail.com">
                Email <span>ahmedkhaled201690@gmail.com →</span>
              </a>
              <a href="https://github.com/HORUS405" target="_blank" rel="noreferrer">
                GitHub <span>github.com/HORUS405 →</span>
              </a>
              <a href="https://app.hackthebox.com/users/275956" target="_blank" rel="noreferrer">
                Hack The Box <span>users/275956 →</span>
              </a>
              <a href="https://tryhackme.com/p/HORUS05" target="_blank" rel="noreferrer">
                TryHackMe <span>p/HORUS05 →</span>
              </a>
              <a href="https://play.picoctf.org/users/HORUS-405" target="_blank" rel="noreferrer">
                picoCTF <span>users/HORUS-405 →</span>
              </a>
              <a href="https://hackerone.com/horus05/?type=user" target="_blank" rel="noreferrer">
                HackerOne <span>hackerone.com/horus05 →</span>
              </a>
              <a href="https://bugcrowd.com/HORUS-405" target="_blank" rel="noreferrer">
                Bugcrowd <span>bugcrowd.com/HORUS-405 →</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ahmed-khaled-6b018a207/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span>in/ahmed-khaled-6b018a207 →</span>
              </a>
              <a href="https://twitter.com/Horus405" target="_blank" rel="noreferrer">
                X / Twitter <span>@Horus405 →</span>
              </a>
              <Link to="/contact">
                Full Contact &amp; Discord Dossier <span>discord: horus405 →</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
