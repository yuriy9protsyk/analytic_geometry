import { useEffect, useRef, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { Visual3DScene } from '../../types/course';

interface Plot3DProps {
  scene: Visual3DScene;
  step?: number;
  height?: number;
  dark?: boolean;
}

type Vec3 = [number, number, number];

interface ProjectedPoint {
  sx: number;
  sy: number;
  depth: number;
}

interface RenderFace {
  pts: ProjectedPoint[];
  depth: number;
  fill: string;
  stroke?: string;
  lineWidth?: number;
}

interface RenderSegment {
  p1: ProjectedPoint;
  p2: ProjectedPoint;
  depth: number;
  stroke: string;
  lineWidth: number;
  dashed?: boolean;
  arrow?: boolean;
}

interface RenderLabel {
  p: ProjectedPoint;
  text: string;
  color: string;
  pill?: boolean;
}

function add(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function scale3(a: Vec3, k: number): Vec3 {
  return [a[0] * k, a[1] * k, a[2] * k];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function norm(a: Vec3): number {
  return Math.hypot(a[0], a[1], a[2]);
}

function normalize(a: Vec3): Vec3 {
  const n = norm(a);
  return n > 1e-6 ? [a[0] / n, a[1] / n, a[2] / n] : [0, 0, 1];
}

function buildPlaneBasis(A: number, B: number, C: number, D: number): { origin: Vec3; u: Vec3; v: Vec3; n: Vec3 } {
  const nLenSq = A * A + B * B + C * C || 1;
  const origin: Vec3 = [(-A * D) / nLenSq, (-B * D) / nLenSq, (-C * D) / nLenSq];
  const n = normalize([A, B, C]);
  const ref: Vec3 = Math.abs(n[2]) < 0.85 ? [0, 0, 1] : [1, 0, 0];
  const u = normalize(cross(n, ref));
  const v = normalize(cross(n, u));
  return { origin, u, v, n };
}

export function Plot3D({ scene, step = 99, height = 310, dark = false }: Plot3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Default azimuth/elevation matching textbook: x down-left, y right, z up
  const [yaw, setYaw] = useState(-0.68);
  const [pitch, setPitch] = useState(0.42);
  const [zoom, setZoom] = useState(1);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 460;
    const h = canvas.clientHeight || height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Clear background
    ctx.clearRect(0, 0, width, h);
    ctx.fillStyle = dark ? '#13162b' : '#f4f6fc';
    ctx.fillRect(0, 0, width, h);

    const cx = width / 2;
    const cy = h / 2 + 12;

    const baseScale = Math.min(width, h) * 0.085 * zoom;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    // Textbook right-handed coordinate projection:
    // +x goes down-left at yaw=-0.68, +y goes right, +z goes up!
    const project = (pt: Vec3): ProjectedPoint => {
      const [x, y, z] = pt;
      // Rotate around Z by yaw so +y points right and +x points forward-left
      const rx = y * cosY - x * sinY;
      const ry = y * sinY + x * cosY;
      // Tilt by pitch
      const sx = cx + rx * baseScale;
      const sy = cy - (z * cosP - ry * sinP) * baseScale;
      const depth = ry * cosP + z * sinP;
      return { sx, sy, depth };
    };

    const faces: RenderFace[] = [];
    const segments: RenderSegment[] = [];
    const labels: RenderLabel[] = [];

    const addSeg = (
      a: Vec3,
      b: Vec3,
      stroke: string,
      lineWidth = 2,
      dashed = false,
      arrow = false
    ) => {
      const p1 = project(a);
      const p2 = project(b);
      segments.push({ p1, p2, depth: (p1.depth + p2.depth) / 2, stroke, lineWidth, dashed, arrow });
    };

    const addFace = (pts3: Vec3[], fill: string, stroke?: string, lineWidth = 1) => {
      const pts = pts3.map(project);
      const depth = pts.reduce((acc, p) => acc + p.depth, 0) / pts.length;
      faces.push({ pts, depth, fill, stroke, lineWidth });
    };

    const addLabel = (pt: Vec3, text: string, color: string, pill = false) => {
      labels.push({ p: project(pt), text, color, pill });
    };

    // Subtle XY ground grid
    const gridStroke = dark ? 'rgba(148,163,184,0.14)' : 'rgba(99,102,241,0.13)';
    for (let g = -4; g <= 4; g += 1) {
      addSeg([g, -4, 0], [g, 4, 0], gridStroke, 1);
      addSeg([-4, g, 0], [4, g, 0], gridStroke, 1);
    }

    // Coordinate axes
    const axisColor = dark ? '#94a3b8' : '#475569';
    const axisLen = 4.6;
    addSeg([-1.6, 0, 0], [axisLen, 0, 0], axisColor, 1.5, false, true);
    addSeg([0, -1.6, 0], [0, axisLen, 0], axisColor, 1.5, false, true);
    addSeg([0, 0, -1.6], [0, 0, axisLen], axisColor, 1.5, false, true);
    addLabel([axisLen + 0.35, 0, 0], 'x', axisColor);
    addLabel([0, axisLen + 0.35, 0], 'y', axisColor);
    addLabel([0, 0, axisLen + 0.35], 'z', axisColor);

    const drawPlanePatch = (
      A: number,
      B: number,
      C: number,
      D: number,
      size: number,
      fillColor: string,
      edgeColor: string,
      centerOverride?: Vec3
    ) => {
      const basis = buildPlaneBasis(A, B, C, D);
      const o = centerOverride ?? basis.origin;
      const c1 = add(o, add(scale3(basis.u, -size), scale3(basis.v, -size)));
      const c2 = add(o, add(scale3(basis.u, size), scale3(basis.v, -size)));
      const c3 = add(o, add(scale3(basis.u, size), scale3(basis.v, size)));
      const c4 = add(o, add(scale3(basis.u, -size), scale3(basis.v, size)));
      addFace([c1, c2, c3, c4], fillColor, edgeColor, 1.4);
      return basis;
    };

    const addParametricSurface = (
      uMin: number,
      uMax: number,
      uSteps: number,
      vMin: number,
      vMax: number,
      vSteps: number,
      fn: (u: number, v: number) => Vec3,
      fillLight: string,
      strokeCol: string
    ) => {
      const grid: Vec3[][] = [];
      for (let i = 0; i <= uSteps; i++) {
        const u = uMin + ((uMax - uMin) * i) / uSteps;
        const row: Vec3[] = [];
        for (let j = 0; j <= vSteps; j++) {
          const v = vMin + ((vMax - vMin) * j) / vSteps;
          row.push(fn(u, v));
        }
        grid.push(row);
      }
      for (let i = 0; i < uSteps; i++) {
        for (let j = 0; j < vSteps; j++) {
          addFace(
            [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]],
            fillLight,
            strokeCol,
            0.75
          );
        }
      }
    };

    // Render specific 3D scene
    if (scene.kind === '3d-parallelepiped') {
      const o: Vec3 = scene.origin ?? [0, 0, 0];
      const maxCoord = Math.max(
        1,
        ...scene.a.map(Math.abs),
        ...scene.b.map(Math.abs),
        ...scene.c.map(Math.abs)
      );
      const sc = maxCoord > 4 ? 3.2 / maxCoord : 1;
      const va = scale3(scene.a, sc);
      const vb = scale3(scene.b, sc);
      const vc = scale3(scene.c, sc);

      const A = add(o, va);
      const B = add(o, vb);
      const C = add(o, vc);
      const AB = add(A, vb);
      const AC = add(A, vc);
      const BC = add(B, vc);
      const ABC = add(AB, vc);

      // Step 0+: draw 3 vectors
      addSeg(o, A, '#2563eb', 2.7, false, true);
      addSeg(o, B, '#059669', 2.7, false, true);
      addSeg(o, C, '#d97706', 2.7, false, true);
      addLabel(A, 'a', '#2563eb', true);
      addLabel(B, 'b', '#059669', true);
      addLabel(C, 'c', '#d97706', true);

      if (step >= 1) {
        if (scene.mode === 'pyramid') {
          const pyrFill = dark ? 'rgba(99, 102, 241, 0.25)' : 'rgba(79, 70, 229, 0.22)';
          const pyrEdge = dark ? '#818cf8' : '#4f46e5';
          addFace([o, A, B], 'rgba(16, 185, 129, 0.24)', '#059669', 1.4);
          addFace([o, A, C], pyrFill, pyrEdge, 1.3);
          addFace([o, B, C], pyrFill, pyrEdge, 1.3);
          addFace([A, B, C], pyrFill, pyrEdge, 1.5);
        } else if (scene.mode === 'coplanar') {
          addFace([o, A, AB, B], 'rgba(245, 158, 11, 0.22)', '#d97706', 1.5);
          addSeg(o, C, '#e11d48', 2.6, false, true);
        } else {
          const boxFill = dark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(79, 70, 229, 0.17)';
          const boxEdge = dark ? 'rgba(129, 140, 248, 0.7)' : 'rgba(79, 70, 229, 0.6)';
          addFace([o, A, AB, B], 'rgba(16, 185, 129, 0.22)', '#059669', 1.3);
          addFace([C, AC, ABC, BC], boxFill, boxEdge, 1.2);
          addFace([o, A, AC, C], boxFill, boxEdge, 1.2);
          addFace([B, AB, ABC, BC], boxFill, boxEdge, 1.2);
          addFace([o, B, BC, C], boxFill, boxEdge, 1.2);
          addFace([A, AB, ABC, AC], boxFill, boxEdge, 1.2);
        }
      }
    } else if (scene.kind === '3d-plane-normal') {
      const planeFill = dark ? 'rgba(99, 102, 241, 0.28)' : 'rgba(99, 102, 241, 0.22)';
      const planeEdge = dark ? '#818cf8' : '#4f46e5';

      const aInt = Math.abs(scene.A) > 1e-6 ? -scene.D / scene.A : null;
      const bInt = Math.abs(scene.B) > 1e-6 ? -scene.D / scene.B : null;
      const cInt = Math.abs(scene.C) > 1e-6 ? -scene.D / scene.C : null;
      let sharedSc = 0.65;
      if (scene.showIntercepts && aInt !== null && bInt !== null && cInt !== null) {
        const maxI = Math.max(Math.abs(aInt), Math.abs(bInt), Math.abs(cInt), 1);
        sharedSc = maxI > 3.6 ? 3.4 / maxI : 1;
      }

      if (step >= 1) {
        drawPlanePatch(
          scene.A,
          scene.B,
          scene.C,
          scene.D * sharedSc,
          3.2,
          planeFill,
          planeEdge,
          scene.point ? scale3(scene.point, sharedSc) : undefined
        );
      }

      if (scene.point) {
        const pt = scale3(scene.point, sharedSc);
        const nVec = scale3(normalize([scene.A, scene.B, scene.C]), 2.2);
        addLabel(pt, scene.pointLabel ?? 'M₀', '#4f46e5', true);
        addSeg(pt, add(pt, nVec), '#d97706', 2.6, false, true);
        addLabel(add(pt, nVec), 'n', '#d97706', true);
      }

      if (scene.threePoints) {
        const scaled = scene.threePoints.map((tp) => ({
          pos: scale3(tp.pos, 0.75) as Vec3,
          label: tp.label,
        }));
        scaled.forEach((tp) => addLabel(tp.pos, tp.label, '#2563eb', true));
        if (step >= 1 && scaled.length === 3) {
          addFace(
            [scaled[0].pos, scaled[1].pos, scaled[2].pos],
            'rgba(16, 185, 129, 0.26)',
            '#059669',
            1.6
          );
        }
      }

      if (scene.showIntercepts && step >= 2) {
        if (aInt !== null && bInt !== null && cInt !== null) {
          const pA: Vec3 = [aInt * sharedSc, 0, 0];
          const pB: Vec3 = [0, bInt * sharedSc, 0];
          const pC: Vec3 = [0, 0, cInt * sharedSc];
          const fmtInt = (v: number) => String(+(v.toFixed(1)));
          addFace([pA, pB, pC], 'rgba(245, 158, 11, 0.26)', '#d97706', 1.8);
          addLabel(pA, `A(${fmtInt(aInt)};0;0)`, '#d97706', true);
          addLabel(pB, `B(0;${fmtInt(bInt)};0)`, '#d97706', true);
          addLabel(pC, `C(0;0;${fmtInt(cInt)})`, '#d97706', true);
        }
      }
    } else if (scene.kind === '3d-two-planes') {
      const [a1, b1, c1, d1] = scene.p1;
      const [a2, b2, c2, d2] = scene.p2;
      drawPlanePatch(a1, b1, c1, d1, 3.0, 'rgba(99, 102, 241, 0.24)', '#4f46e5');
      if (step >= 1) {
        drawPlanePatch(a2, b2, c2, d2, 3.0, 'rgba(14, 165, 233, 0.22)', '#0ea5e9');
      }
      if (scene.showNormals && step >= 1) {
        const n1 = scale3(normalize([a1, b1, c1]), 2.4);
        const n2 = scale3(normalize([a2, b2, c2]), 2.4);
        addSeg([0, 0, 0], n1, '#4f46e5', 2.5, false, true);
        addSeg([0, 0, 0], n2, '#0ea5e9', 2.5, false, true);
        addLabel(n1, 'n₁', '#4f46e5', true);
        addLabel(n2, 'n₂', '#0ea5e9', true);
      }
      if (scene.parallelDistance && step >= 2) {
        const f = scene.parallelDistance.from;
        const t = scene.parallelDistance.to;
        addSeg(f, t, '#e11d48', 2.6, true);
        addLabel(scale3(add(f, t), 0.5), 'd', '#e11d48', true);
      }
    } else if (scene.kind === '3d-point-to-plane') {
      const sc = 0.55;
      drawPlanePatch(
        scene.A,
        scene.B,
        scene.C,
        scene.D * sc,
        3.2,
        'rgba(99, 102, 241, 0.24)',
        '#4f46e5'
      );
      const pt = scale3(scene.point, sc);
      addLabel(pt, scene.pointLabel, '#e11d48', true);
      if (step >= 1) {
        const denom = scene.A * scene.A + scene.B * scene.B + scene.C * scene.C || 1;
        const t = (scene.A * pt[0] + scene.B * pt[1] + scene.C * pt[2] + scene.D * sc) / denom;
        const foot: Vec3 = [pt[0] - scene.A * t, pt[1] - scene.B * t, pt[2] - scene.C * t];
        addSeg(pt, foot, '#e11d48', 2.5, true);
        addLabel(scale3(add(pt, foot), 0.5), 'd', '#e11d48', true);
      }
    } else if (scene.kind === '3d-line') {
      const p0 = scale3(scene.p0, 0.55);
      const sDir = normalize(scene.s);
      if (scene.intersectingPlanes) {
        const [pl1, pl2] = scene.intersectingPlanes;
        drawPlanePatch(pl1[0], pl1[1], pl1[2], pl1[3] * 0.55, 2.8, 'rgba(99, 102, 241, 0.2)', '#4f46e5');
        drawPlanePatch(pl2[0], pl2[1], pl2[2], pl2[3] * 0.55, 2.8, 'rgba(14, 165, 233, 0.2)', '#0ea5e9');
      }
      if (step >= 1) {
        addSeg(sub(p0, scale3(sDir, 3.6)), add(p0, scale3(sDir, 3.6)), '#4f46e5', 2.7);
      }
      addSeg(p0, add(p0, scale3(sDir, 2.1)), '#d97706', 2.8, false, true);
      addLabel(add(p0, scale3(sDir, 2.1)), 's', '#d97706', true);
      addLabel(p0, 'M₀', '#2563eb', true);
      if (scene.p1) {
        addLabel(scale3(scene.p1, 0.55), 'M₂', '#059669', true);
      }
      if (scene.secondLine && step >= 1) {
        const q0 = scale3(scene.secondLine.p0, 0.55);
        const s2 = normalize(scene.secondLine.s);
        addSeg(sub(q0, scale3(s2, 3.4)), add(q0, scale3(s2, 3.4)), '#059669', 2.5);
        addSeg(q0, add(q0, scale3(s2, 2.0)), '#059669', 2.7, false, true);
        addLabel(add(q0, scale3(s2, 2.0)), 's₂', '#059669', true);
      }
    } else if (scene.kind === '3d-line-and-plane') {
      const [A, B, C, D] = scene.plane;
      const sc = 0.5;
      drawPlanePatch(A, B, C, D * sc, 3.2, 'rgba(99, 102, 241, 0.24)', '#4f46e5');
      const p0 = scale3(scene.lineP0, sc);
      const sDir = normalize(scene.lineS);
      addSeg(sub(p0, scale3(sDir, 3.6)), add(p0, scale3(sDir, 3.6)), '#059669', 2.6);
      const nDir = normalize([A, B, C]);
      const anchor = scene.intersectionPoint ? scale3(scene.intersectionPoint, sc) : p0;
      if (step >= 1) {
        addSeg(anchor, add(anchor, scale3(nDir, 2.3)), '#d97706', 2.6, false, true);
        addLabel(add(anchor, scale3(nDir, 2.3)), 'n', '#d97706', true);
        addSeg(anchor, add(anchor, scale3(sDir, 2.3)), '#059669', 2.6, false, true);
        addLabel(add(anchor, scale3(sDir, 2.3)), 's', '#059669', true);
      }
      if (step >= 2 && scene.intersectionPoint) {
        addLabel(anchor, 'M', '#e11d48', true);
      }
    } else if (scene.kind === '3d-surface') {
      const a = scene.a ?? 2.2;
      const b = scene.b ?? 1.8;
      const c = scene.c ?? 1.8;
      const p = scene.p ?? 1.8;
      const q = scene.q ?? 1.8;
      const R = scene.R ?? 2.4;
      const surfFill = dark ? 'rgba(99, 102, 241, 0.24)' : 'rgba(99, 102, 241, 0.21)';
      const surfStroke = dark ? 'rgba(129, 140, 248, 0.58)' : 'rgba(79, 70, 229, 0.5)';

      switch (scene.surfaceType) {
        case 'cyl-circular':
          addParametricSurface(
            0,
            Math.PI * 2,
            24,
            -2.4,
            2.4,
            8,
            (u, z) => [R * Math.cos(u), R * Math.sin(u), z],
            surfFill,
            surfStroke
          );
          break;
        case 'cyl-elliptic':
          addParametricSurface(
            0,
            Math.PI * 2,
            24,
            -2.4,
            2.4,
            8,
            (u, z) => [a * Math.cos(u), b * Math.sin(u), z],
            surfFill,
            surfStroke
          );
          break;
        case 'cyl-hyperbolic':
          addParametricSurface(
            -1.1,
            1.1,
            14,
            -2.2,
            2.2,
            7,
            (t, z) => [a * 0.7 * Math.cosh(t), b * 0.7 * Math.sinh(t), z],
            surfFill,
            surfStroke
          );
          addParametricSurface(
            -1.1,
            1.1,
            14,
            -2.2,
            2.2,
            7,
            (t, z) => [-a * 0.7 * Math.cosh(t), b * 0.7 * Math.sinh(t), z],
            surfFill,
            surfStroke
          );
          break;
        case 'cyl-parabolic':
          addParametricSurface(
            -2.6,
            2.6,
            18,
            -2.2,
            2.2,
            7,
            (y, z) => [(y * y) / (2 * Math.max(p, 0.6)), y, z],
            surfFill,
            surfStroke
          );
          break;
        case 'cone':
          addParametricSurface(
            0,
            Math.PI * 2,
            24,
            -2.5,
            2.5,
            10,
            (u, z) => [(a * z * Math.cos(u)) / c, (b * z * Math.sin(u)) / c, z],
            surfFill,
            surfStroke
          );
          break;
        case 'sphere': {
          const isShifted = Boolean(scene.center && norm(scene.center) > 1e-6);
          const sphSc = isShifted ? 0.45 : 1;
          const ctr = scene.center ? scale3(scene.center, sphSc) : ([0, 0, 0] as Vec3);
          const sr = Math.min(R * sphSc, 3.2);
          addParametricSurface(
            0,
            Math.PI * 2,
            22,
            -Math.PI / 2,
            Math.PI / 2,
            12,
            (u, v) => [
              ctr[0] + sr * Math.cos(v) * Math.cos(u),
              ctr[1] + sr * Math.cos(v) * Math.sin(u),
              ctr[2] + sr * Math.sin(v),
            ],
            surfFill,
            surfStroke
          );
          addLabel(ctr, 'C', '#d97706', true);
          break;
        }
        case 'ellipsoid':
          addParametricSurface(
            0,
            Math.PI * 2,
            22,
            -Math.PI / 2,
            Math.PI / 2,
            12,
            (u, v) => [a * Math.cos(v) * Math.cos(u), b * Math.cos(v) * Math.sin(u), c * Math.sin(v)],
            surfFill,
            surfStroke
          );
          break;
        case 'hyperboloid-1':
          addParametricSurface(
            0,
            Math.PI * 2,
            24,
            -1.15,
            1.15,
            10,
            (u, v) => [a * 0.72 * Math.cosh(v) * Math.cos(u), b * 0.72 * Math.cosh(v) * Math.sin(u), c * 0.9 * Math.sinh(v)],
            surfFill,
            surfStroke
          );
          break;
        case 'hyperboloid-2':
          addParametricSurface(
            0,
            Math.PI * 2,
            22,
            0,
            1.05,
            8,
            (u, v) => [a * 0.65 * Math.sinh(v) * Math.cos(u), b * 0.65 * Math.sinh(v) * Math.sin(u), c * 0.65 * Math.cosh(v)],
            surfFill,
            surfStroke
          );
          addParametricSurface(
            0,
            Math.PI * 2,
            22,
            0,
            1.05,
            8,
            (u, v) => [a * 0.65 * Math.sinh(v) * Math.cos(u), b * 0.65 * Math.sinh(v) * Math.sin(u), -c * 0.65 * Math.cosh(v)],
            surfFill,
            surfStroke
          );
          break;
        case 'paraboloid-elliptic':
          addParametricSurface(
            0,
            Math.PI * 2,
            24,
            0,
            2.35,
            10,
            (u, r) => [
              Math.sqrt(p) * r * Math.cos(u),
              Math.sqrt(q) * r * Math.sin(u),
              (r * r) / 2,
            ],
            surfFill,
            surfStroke
          );
          break;
        case 'paraboloid-hyperbolic': {
          const xLim = Math.max(2.1, Math.min(3.3, Math.sqrt(2 * Math.max(p, 0.6) * 1.4)));
          const yLim = Math.max(2.1, Math.min(3.0, Math.sqrt(2 * Math.max(q, 0.6) * 1.4)));
          addParametricSurface(
            -xLim,
            xLim,
            16,
            -yLim,
            yLim,
            16,
            (x, y) => [x, y, (x * x) / (2 * Math.max(p, 0.6)) - (y * y) / (2 * Math.max(q, 0.6))],
            surfFill,
            surfStroke
          );
          break;
        }
        case 'pair-intersecting-planes': {
          const normAB = Math.hypot(a, b) || 1;
          const ua = (a / normAB) * 2.7;
          const ub = (b / normAB) * 2.7;
          addParametricSurface(
            -1,
            1,
            8,
            -2.3,
            2.3,
            6,
            (t, z) => [t * ua, t * ub, z],
            dark ? 'rgba(99, 102, 241, 0.28)' : 'rgba(99, 102, 241, 0.22)',
            dark ? 'rgba(129, 140, 248, 0.7)' : 'rgba(79, 70, 229, 0.6)'
          );
          addParametricSurface(
            -1,
            1,
            8,
            -2.3,
            2.3,
            6,
            (t, z) => [t * ua, -t * ub, z],
            dark ? 'rgba(14, 165, 233, 0.25)' : 'rgba(14, 165, 233, 0.2)',
            dark ? 'rgba(56, 189, 248, 0.7)' : 'rgba(2, 132, 199, 0.6)'
          );
          addSeg([0, 0, -2.6], [0, 0, 2.6], '#e11d48', 2.6);
          addLabel([0, 0, 2.8], 'лінія перетину (Oz)', '#e11d48', true);
          break;
        }
        case 'pair-parallel-planes': {
          const xa = Math.min(Math.max(a, 0.6), 3.0);
          addParametricSurface(
            -2.3,
            2.3,
            7,
            -2.2,
            2.2,
            6,
            (y, z) => [xa, y, z],
            dark ? 'rgba(99, 102, 241, 0.28)' : 'rgba(99, 102, 241, 0.22)',
            dark ? 'rgba(129, 140, 248, 0.72)' : 'rgba(79, 70, 229, 0.62)'
          );
          addParametricSurface(
            -2.3,
            2.3,
            7,
            -2.2,
            2.2,
            6,
            (y, z) => [-xa, y, z],
            dark ? 'rgba(14, 165, 233, 0.25)' : 'rgba(14, 165, 233, 0.2)',
            dark ? 'rgba(56, 189, 248, 0.72)' : 'rgba(2, 132, 199, 0.62)'
          );
          addLabel([xa, 1.8, 1.9], `x = ${xa.toFixed(1)}`, '#4f46e5', true);
          addLabel([-xa, -1.8, 1.9], `x = −${xa.toFixed(1)}`, '#0284c7', true);
          break;
        }
        case 'single-plane':
          addParametricSurface(
            -2.6,
            2.6,
            8,
            -2.3,
            2.3,
            6,
            (y, z) => [0, y, z],
            dark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.24)',
            dark ? 'rgba(129, 140, 248, 0.75)' : 'rgba(79, 70, 229, 0.65)'
          );
          addLabel([0, 2.2, 2.1], 'x = 0 (площина Oyz)', '#4f46e5', true);
          break;
        case 'line-oz':
          addSeg([0, 0, -3.4], [0, 0, 3.4], '#4f46e5', 3.6);
          addLabel([0, 0, 3.0], 'x = 0, y = 0 (вісь Oz)', '#4f46e5', true);
          break;
        case 'single-point':
          addLabel([0, 0, 0], 'O(0; 0; 0) — єдина точка', '#e11d48', true);
          break;
      }

      if (scene.sliceZ !== undefined && scene.showSlices) {
        const zScale = scene.surfaceType === 'hyperboloid-2' ? 0.65 : scene.surfaceType === 'hyperboloid-1' ? 0.9 : 1;
        const z = scene.sliceZ * zScale;
        addFace(
          [
            [-3.2, -3.2, z],
            [3.2, -3.2, z],
            [3.2, 3.2, z],
            [-3.2, 3.2, z],
          ],
          'rgba(16, 185, 129, 0.16)',
          '#059669',
          1.3
        );
      }
    } else if (scene.kind === '3d-quadric-transform') {
      const [q0, q1, q2] = scene.Q;
      const org = scene.origin;
      const eu: Vec3 = [q0[0], q1[0], q2[0]];
      const ev: Vec3 = [q0[1], q1[1], q2[1]];
      const ew: Vec3 = [q0[2], q1[2], q2[2]];

      const toWorld = (u: number, v: number, w: number): Vec3 => [
        q0[0] * u + q0[1] * v + q0[2] * w + org[0],
        q1[0] * u + q1[1] * v + q1[2] * w + org[1],
        q2[0] * u + q2[1] * v + q2[2] * w + org[2],
      ];

      // Step 1+: rotated axes Ou₂v₂w₂ from O(0,0,0)
      if (scene.showRotatedAxes !== false && step >= 1) {
        const rotCol = dark ? '#60a5fa' : '#2563eb';
        const rLen = 3.2;
        addSeg([0, 0, 0], scale3(eu, rLen), rotCol, 1.8, true, true);
        addSeg([0, 0, 0], scale3(ev, rLen), rotCol, 1.8, true, true);
        addSeg([0, 0, 0], scale3(ew, rLen), rotCol, 1.8, true, true);
        addLabel(scale3(eu, rLen + 0.3), 'u₂', rotCol);
        addLabel(scale3(ev, rLen + 0.3), 'v₂', rotCol);
        addLabel(scale3(ew, rLen + 0.3), 'w₂', rotCol);
      }

      // Step 2+: shifted canonical axes O'uvw from O'
      if (scene.showCanonicalAxes !== false && step >= 2) {
        const canonCol = dark ? '#34d399' : '#059669';
        const cLen = 2.9;
        if (norm(org) > 0.12) {
          addSeg([0, 0, 0], org, '#f59e0b', 2.2, true, true);
        }
        addSeg(org, add(org, scale3(eu, cLen)), canonCol, 2.3, false, true);
        addSeg(org, add(org, scale3(ev, cLen)), canonCol, 2.3, false, true);
        addSeg(org, add(org, scale3(ew, cLen)), canonCol, 2.3, false, true);
        addLabel(add(org, scale3(eu, cLen + 0.32)), 'u', canonCol);
        addLabel(add(org, scale3(ev, cLen + 0.32)), 'v', canonCol);
        addLabel(add(org, scale3(ew, cLen + 0.32)), 'w', canonCol);
        addLabel(org, "O'", '#d97706', true);
      }

      // Step 3+: transformed quadric surface
      if (step >= 3) {
        const a = scene.a ?? 1.8;
        const b = scene.b ?? 1.5;
        const c = scene.c ?? 1.4;
        const p = scene.p ?? 0.5;
        const surfFill = dark ? 'rgba(129, 140, 248, 0.27)' : 'rgba(99, 102, 241, 0.22)';
        const surfStroke = dark ? 'rgba(165, 180, 252, 0.62)' : 'rgba(79, 70, 229, 0.52)';

        switch (scene.surfaceType) {
          case 'cyl-parabolic': {
            const safeP = Math.max(p, 0.2);
            const vMax = Math.min(2.2, Math.sqrt(2 * safeP * 2.8));
            addParametricSurface(
              -vMax,
              vMax,
              18,
              -2.3,
              2.3,
              8,
              (v, w) => toWorld((v * v) / (2 * safeP), v, w),
              surfFill,
              surfStroke
            );
            break;
          }
          case 'ellipsoid':
            addParametricSurface(
              0,
              Math.PI * 2,
              22,
              -Math.PI / 2,
              Math.PI / 2,
              12,
              (al, be) => toWorld(a * Math.cos(be) * Math.cos(al), b * Math.cos(be) * Math.sin(al), c * Math.sin(be)),
              surfFill,
              surfStroke
            );
            break;
          case 'hyperboloid-1':
            addParametricSurface(
              0,
              Math.PI * 2,
              22,
              -1.05,
              1.05,
              9,
              (al, t) =>
                toWorld(
                  a * 0.72 * Math.cosh(t) * Math.cos(al),
                  b * 0.72 * Math.cosh(t) * Math.sin(al),
                  c * 0.85 * Math.sinh(t)
                ),
              surfFill,
              surfStroke
            );
            break;
          case 'cyl-elliptic':
            addParametricSurface(
              0,
              Math.PI * 2,
              22,
              -2.2,
              2.2,
              7,
              (al, w) => toWorld(a * Math.cos(al), b * Math.sin(al), w),
              surfFill,
              surfStroke
            );
            break;
          case 'paraboloid-elliptic': {
            const rMax = Math.min(2.2, 2.8 / Math.max(a, b, 1));
            addParametricSurface(
              0,
              Math.PI * 2,
              22,
              0,
              rMax,
              10,
              (al, r) => toWorld(a * r * Math.cos(al), b * r * Math.sin(al), (r * r) / 2),
              surfFill,
              surfStroke
            );
            break;
          }
          case 'pair-parallel-planes': {
            const ua = Math.min(Math.max(a, 0.5), 2.5);
            addParametricSurface(
              -2.1,
              2.1,
              6,
              -2.1,
              2.1,
              6,
              (v, w) => toWorld(ua, v, w),
              dark ? 'rgba(99, 102, 241, 0.28)' : 'rgba(99, 102, 241, 0.22)',
              dark ? 'rgba(129, 140, 248, 0.72)' : 'rgba(79, 70, 229, 0.62)'
            );
            addParametricSurface(
              -2.1,
              2.1,
              6,
              -2.1,
              2.1,
              6,
              (v, w) => toWorld(-ua, v, w),
              dark ? 'rgba(14, 165, 233, 0.25)' : 'rgba(14, 165, 233, 0.2)',
              dark ? 'rgba(56, 189, 248, 0.72)' : 'rgba(2, 132, 199, 0.62)'
            );
            break;
          }
        }
      }
    } else if (scene.kind === '3d-quadric-sections') {
      const a = Math.max(scene.a, 0.5);
      const b = Math.max(scene.b, 0.5);
      const c = Math.max(scene.c ?? 1, 0.4);
      const surfFill = dark ? 'rgba(99, 102, 241, 0.19)' : 'rgba(99, 102, 241, 0.16)';
      const surfStroke = dark ? 'rgba(148, 163, 184, 0.34)' : 'rgba(79, 70, 229, 0.3)';
      const colOxz = dark ? '#60a5fa' : '#2563eb';
      const colOyz = dark ? '#fb7185' : '#e11d48';
      const colSlice = dark ? '#34d399' : '#059669';
      const colAccent = dark ? '#fbbf24' : '#d97706';
      const colThroat = dark ? '#a5b4fc' : '#4f46e5';

      const addPolyline = (pts: Vec3[], stroke: string, lineWidth = 2.2, dashed = false) => {
        for (let i = 0; i < pts.length - 1; i++) {
          addSeg(pts[i], pts[i + 1], stroke, lineWidth, dashed);
        }
      };

      const addClosedEllipse = (
        rx: number,
        ry: number,
        zVal: number,
        stroke: string,
        lineWidth = 2.2,
        dashed = false
      ) => {
        const pts: Vec3[] = [];
        const n = 44;
        for (let i = 0; i <= n; i++) {
          const t = (Math.PI * 2 * i) / n;
          pts.push([rx * Math.cos(t), ry * Math.sin(t), zVal]);
        }
        addPolyline(pts, stroke, lineWidth, dashed);
      };

      const drawSlicePlaneZ = (zVis: number) => {
        addFace(
          [
            [-3.3, -3.3, zVis],
            [3.3, -3.3, zVis],
            [3.3, 3.3, zVis],
            [-3.3, 3.3, zVis],
          ],
          dark ? 'rgba(16, 185, 129, 0.13)' : 'rgba(16, 185, 129, 0.15)',
          colSlice,
          1.25
        );
      };

      switch (scene.surfaceType) {
        case 'ellipsoid': {
          const sXY = 3.1 / Math.max(a, b, 1);
          const sZ = Math.min(2.35 / c, sXY * 2.25);
          const av = a * sXY;
          const bv = b * sXY;
          const cv = c * sZ;
          addLabel([av, 0, 0], `x=${a}`, colOxz, true);
          addLabel([0, bv, 0], `y=${b}`, colOyz, true);
          addLabel([0, 0, cv], `z=${c}`, colAccent, true);

          if (step >= 1) {
            const oxz: Vec3[] = [];
            const oyz: Vec3[] = [];
            for (let i = 0; i <= 48; i++) {
              const t = (Math.PI * 2 * i) / 48;
              oxz.push([av * Math.cos(t), 0, cv * Math.sin(t)]);
              oyz.push([0, bv * Math.cos(t), cv * Math.sin(t)]);
            }
            addPolyline(oxz, colOxz, 2.4);
            addPolyline(oyz, colOyz, 2.4);
          }
          if (step >= 2) {
            addClosedEllipse(av, bv, 0, colThroat, 2.4);
            if (scene.sliceZ !== undefined) {
              const hz = scene.sliceZ;
              const hzVis = hz * sZ;
              if (scene.showSlicePlane) {
                drawSlicePlaneZ(Math.max(-3.0, Math.min(3.0, hzVis)));
              }
              const k2 = 1 - (hz * hz) / (c * c);
              if (k2 > 1e-4) {
                const k = Math.sqrt(k2);
                addClosedEllipse(av * k, bv * k, hzVis, colSlice, 2.7);
              }
            }
          }
          if (step >= 3) {
            addParametricSurface(
              0,
              Math.PI * 2,
              24,
              -Math.PI / 2,
              Math.PI / 2,
              12,
              (u, v) => [av * Math.cos(v) * Math.cos(u), bv * Math.cos(v) * Math.sin(u), cv * Math.sin(v)],
              surfFill,
              surfStroke
            );
          }
          break;
        }
        case 'hyperboloid-1': {
          const zMax = Math.max(c * 1.45, Math.abs(scene.sliceZ ?? 0) + 0.35);
          const rMax = Math.max(a, b) * Math.sqrt(1 + (zMax / c) ** 2);
          const sXY = 3.15 / Math.max(rMax, 1);
          const sZ = 2.45 / Math.max(zMax, 1);
          const av = a * sXY;
          const bv = b * sXY;
          addLabel([av, 0, 0], `a=${a}`, colOxz, true);
          addLabel([0, bv, 0], `b=${b}`, colOyz, true);

          if (step >= 1) {
            const oxzPos: Vec3[] = [];
            const oxzNeg: Vec3[] = [];
            const oyzPos: Vec3[] = [];
            const oyzNeg: Vec3[] = [];
            for (let i = 0; i <= 32; i++) {
              const z = -zMax + (2 * zMax * i) / 32;
              const mult = Math.sqrt(1 + (z / c) ** 2);
              oxzPos.push([av * mult, 0, z * sZ]);
              oxzNeg.push([-av * mult, 0, z * sZ]);
              oyzPos.push([0, bv * mult, z * sZ]);
              oyzNeg.push([0, -bv * mult, z * sZ]);
            }
            addPolyline(oxzPos, colOxz, 2.4);
            addPolyline(oxzNeg, colOxz, 2.4);
            addPolyline(oyzPos, colOyz, 2.4);
            addPolyline(oyzNeg, colOyz, 2.4);
          }
          if (step >= 2) {
            addClosedEllipse(av, bv, 0, colThroat, 2.7);
            const topMult = Math.sqrt(1 + (zMax / c) ** 2);
            addClosedEllipse(av * topMult, bv * topMult, zMax * sZ, colAccent, 1.8, true);
            addClosedEllipse(av * topMult, bv * topMult, -zMax * sZ, colAccent, 1.8, true);
            if (scene.sliceZ !== undefined) {
              const hz = scene.sliceZ;
              const hzVis = hz * sZ;
              const hMult = Math.sqrt(1 + (hz / c) ** 2);
              if (scene.showSlicePlane) {
                drawSlicePlaneZ(hzVis);
              }
              addClosedEllipse(av * hMult, bv * hMult, hzVis, colSlice, 2.7);
            }
          }
          if (step >= 3) {
            addParametricSurface(
              0,
              Math.PI * 2,
              24,
              -zMax,
              zMax,
              10,
              (u, z) => {
                const mult = Math.sqrt(1 + (z / c) ** 2);
                return [av * mult * Math.cos(u), bv * mult * Math.sin(u), z * sZ];
              },
              surfFill,
              surfStroke
            );
          }
          break;
        }
        case 'hyperboloid-2': {
          const zMax = Math.max(c * 1.9, Math.abs(scene.sliceZ ?? 0) + 0.5);
          const rMax = Math.max(a, b) * Math.sqrt(Math.max(0.25, (zMax / c) ** 2 - 1));
          const sXY = 3.05 / Math.max(rMax, 1);
          const sZ = 2.65 / Math.max(zMax, 1);
          const av = a * sXY;
          const bv = b * sXY;
          const cv = c * sZ;
          addLabel([0, 0, cv], `z=${c}`, colAccent, true);
          addLabel([0, 0, -cv], `z=−${c}`, colAccent, true);

          if (step >= 1) {
            const oxzTop: Vec3[] = [];
            const oxzBot: Vec3[] = [];
            const oyzTop: Vec3[] = [];
            const oyzBot: Vec3[] = [];
            const tMax = Math.acosh(Math.max(1.01, zMax / c));
            for (let i = 0; i <= 32; i++) {
              const t = -tMax + (2 * tMax * i) / 32;
              oxzTop.push([av * Math.sinh(t), 0, c * Math.cosh(t) * sZ]);
              oxzBot.push([av * Math.sinh(t), 0, -c * Math.cosh(t) * sZ]);
              oyzTop.push([0, bv * Math.sinh(t), c * Math.cosh(t) * sZ]);
              oyzBot.push([0, bv * Math.sinh(t), -c * Math.cosh(t) * sZ]);
            }
            addPolyline(oxzTop, colOxz, 2.4);
            addPolyline(oxzBot, colOxz, 2.4);
            addPolyline(oyzTop, colOyz, 2.4);
            addPolyline(oyzBot, colOyz, 2.4);
          }
          if (step >= 2) {
            const topMult = Math.sqrt(Math.max(0, (zMax / c) ** 2 - 1));
            addClosedEllipse(av * topMult, bv * topMult, zMax * sZ, colThroat, 1.9);
            addClosedEllipse(av * topMult, bv * topMult, -zMax * sZ, colThroat, 1.9);
            if (scene.sliceZ !== undefined) {
              const hz = scene.sliceZ;
              const hzVis = hz * sZ;
              if (scene.showSlicePlane) {
                drawSlicePlaneZ(hzVis);
              }
              const k2 = (hz / c) ** 2 - 1;
              if (k2 > 1e-4) {
                const k = Math.sqrt(k2);
                addClosedEllipse(av * k, bv * k, hzVis, colSlice, 2.7);
              }
            }
          }
          if (step >= 3) {
            const tMax = Math.acosh(Math.max(1.01, zMax / c));
            addParametricSurface(
              0,
              Math.PI * 2,
              22,
              0,
              tMax,
              8,
              (u, t) => [av * Math.sinh(t) * Math.cos(u), bv * Math.sinh(t) * Math.sin(u), c * Math.cosh(t) * sZ],
              surfFill,
              surfStroke
            );
            addParametricSurface(
              0,
              Math.PI * 2,
              22,
              0,
              tMax,
              8,
              (u, t) => [av * Math.sinh(t) * Math.cos(u), bv * Math.sinh(t) * Math.sin(u), -c * Math.cosh(t) * sZ],
              surfFill,
              surfStroke
            );
          }
          break;
        }
        case 'cone': {
          const zMax = Math.max(2.2 * c, Math.abs(scene.sliceZ ?? 0) + 0.3);
          const rMax = Math.max(a, b) * (zMax / c);
          const sXY = 3.15 / Math.max(rMax, 1);
          const sZ = 2.55 / Math.max(zMax, 1);
          const av = a * sXY;
          const bv = b * sXY;
          addLabel([0, 0, 0], 'O(0;0;0)', colAccent, true);

          if (step >= 1) {
            const rxMax = av * (zMax / c);
            const ryMax = bv * (zMax / c);
            const zV = zMax * sZ;
            addSeg([-rxMax, 0, -zV], [rxMax, 0, zV], colOxz, 2.4);
            addSeg([rxMax, 0, -zV], [-rxMax, 0, zV], colOxz, 2.4);
            addSeg([0, -ryMax, -zV], [0, ryMax, zV], colOyz, 2.4);
            addSeg([0, ryMax, -zV], [0, -ryMax, zV], colOyz, 2.4);
          }
          if (step >= 2) {
            const topMult = zMax / c;
            addClosedEllipse(av * topMult, bv * topMult, zMax * sZ, colThroat, 1.9);
            addClosedEllipse(av * topMult, bv * topMult, -zMax * sZ, colThroat, 1.9);
            if (scene.sliceZ !== undefined) {
              const hz = scene.sliceZ;
              const hzVis = hz * sZ;
              if (scene.showSlicePlane) {
                drawSlicePlaneZ(hzVis);
              }
              if (Math.abs(hz) > 1e-3) {
                const hMult = Math.abs(hz) / c;
                addClosedEllipse(av * hMult, bv * hMult, hzVis, colSlice, 2.7);
              }
            }
          }
          if (step >= 3) {
            addParametricSurface(
              0,
              Math.PI * 2,
              24,
              -zMax,
              zMax,
              10,
              (u, z) => [(av * z * Math.cos(u)) / c, (bv * z * Math.sin(u)) / c, z * sZ],
              surfFill,
              surfStroke
            );
          }
          break;
        }
        case 'paraboloid-elliptic': {
          const zMax = Math.max(3.2, Math.abs(scene.sliceZ ?? 0) + 0.35);
          const rMax = Math.max(a, b) * Math.sqrt(2 * zMax);
          const sXY = 3.15 / Math.max(rMax, 1);
          const sZ = 3.05 / Math.max(zMax, 1);
          const av = a * sXY;
          const bv = b * sXY;
          addLabel([0, 0, 0], 'O(0;0;0)', colAccent, true);

          if (step >= 1) {
            const oxz: Vec3[] = [];
            const oyz: Vec3[] = [];
            const rLim = Math.sqrt(2 * zMax);
            for (let i = 0; i <= 36; i++) {
              const t = -rLim + (2 * rLim * i) / 36;
              const z = (t * t) / 2;
              oxz.push([av * t, 0, z * sZ]);
              oyz.push([0, bv * t, z * sZ]);
            }
            addPolyline(oxz, colOxz, 2.4);
            addPolyline(oyz, colOyz, 2.4);
          }
          if (step >= 2) {
            for (const lvl of [1, 2, 3]) {
              if (lvl <= zMax + 0.01) {
                const k = Math.sqrt(2 * lvl);
                addClosedEllipse(av * k, bv * k, lvl * sZ, colThroat, 1.7, lvl !== 2);
              }
            }
            if (scene.sliceZ !== undefined) {
              const hz = scene.sliceZ;
              const hzVis = hz * sZ;
              if (scene.showSlicePlane) {
                drawSlicePlaneZ(Math.max(-2.2, Math.min(3.3, hzVis)));
              }
              if (hz > 1e-3) {
                const k = Math.sqrt(2 * hz);
                addClosedEllipse(av * k, bv * k, hzVis, colSlice, 2.7);
              }
            }
          }
          if (step >= 3) {
            const rLim = Math.sqrt(2 * zMax);
            addParametricSurface(
              0,
              Math.PI * 2,
              24,
              0,
              rLim,
              10,
              (u, r) => [av * r * Math.cos(u), bv * r * Math.sin(u), ((r * r) / 2) * sZ],
              surfFill,
              surfStroke
            );
          }
          break;
        }
        case 'paraboloid-hyperbolic': {
          const uLim = Math.max(2.6, Math.sqrt(2 * Math.abs(scene.sliceZ ?? 0) + 1.8));
          const sXY = 3.05 / (uLim * Math.max(a, b, 1));
          const sZ = Math.min(1.15, 2.55 / ((uLim * uLim) / 2));
          const av = a * sXY;
          const bv = b * sXY;
          addLabel([0, 0, 0], 'O(0;0;0) — сідло', colAccent, true);

          if (step >= 1) {
            const oxz: Vec3[] = [];
            const oyz: Vec3[] = [];
            for (let i = 0; i <= 32; i++) {
              const t = -uLim + (2 * uLim * i) / 32;
              oxz.push([av * t, 0, ((t * t) / 2) * sZ]);
              oyz.push([0, bv * t, (-(t * t) / 2) * sZ]);
            }
            addPolyline(oxz, colOxz, 2.5);
            addPolyline(oyz, colOyz, 2.5);
          }
          if (step >= 2) {
            // z = 0 intersecting straight lines: u = ±v
            addSeg([-av * uLim, -bv * uLim, 0], [av * uLim, bv * uLim, 0], colAccent, 2.3);
            addSeg([-av * uLim, bv * uLim, 0], [av * uLim, -bv * uLim, 0], colAccent, 2.3);

            if (scene.sliceZ !== undefined) {
              const hz = scene.sliceZ;
              const hzVis = hz * sZ;
              if (scene.showSlicePlane) {
                drawSlicePlaneZ(Math.max(-2.6, Math.min(2.6, hzVis)));
              }
              if (Math.abs(hz) > 0.04) {
                const rad2 = Math.abs(2 * hz);
                const rad = Math.sqrt(rad2);
                if (rad < uLim) {
                  const tMax = Math.acosh(uLim / rad);
                  const br1: Vec3[] = [];
                  const br2: Vec3[] = [];
                  for (let i = 0; i <= 26; i++) {
                    const t = -tMax + (2 * tMax * i) / 26;
                    const ch = rad * Math.cosh(t);
                    const sh = rad * Math.sinh(t);
                    if (Math.abs(sh) <= uLim + 0.01) {
                      if (hz > 0) {
                        br1.push([av * ch, bv * sh, hzVis]);
                        br2.push([-av * ch, bv * sh, hzVis]);
                      } else {
                        br1.push([av * sh, bv * ch, hzVis]);
                        br2.push([av * sh, -bv * ch, hzVis]);
                      }
                    }
                  }
                  addPolyline(br1, colSlice, 2.7);
                  addPolyline(br2, colSlice, 2.7);
                }
              }
            }
          }
          if (step >= 3) {
            addParametricSurface(
              -uLim,
              uLim,
              16,
              -uLim,
              uLim,
              16,
              (u, v) => [av * u, bv * v, ((u * u - v * v) / 2) * sZ],
              surfFill,
              surfStroke
            );
          }
          break;
        }
      }
    }

    // Painter's algorithm: sort faces back-to-front
    faces.sort((f1, f2) => f1.depth - f2.depth);
    for (const face of faces) {
      ctx.beginPath();
      ctx.moveTo(face.pts[0].sx, face.pts[0].sy);
      for (let i = 1; i < face.pts.length; i++) {
        ctx.lineTo(face.pts[i].sx, face.pts[i].sy);
      }
      ctx.closePath();
      ctx.fillStyle = face.fill;
      ctx.fill();
      if (face.stroke) {
        ctx.strokeStyle = face.stroke;
        ctx.lineWidth = face.lineWidth ?? 1;
        ctx.stroke();
      }
    }

    // Draw segments
    segments.sort((s1, s2) => s1.depth - s2.depth);
    for (const seg of segments) {
      ctx.save();
      ctx.beginPath();
      if (seg.dashed) ctx.setLineDash([6, 4]);
      ctx.moveTo(seg.p1.sx, seg.p1.sy);
      ctx.lineTo(seg.p2.sx, seg.p2.sy);
      ctx.strokeStyle = seg.stroke;
      ctx.lineWidth = seg.lineWidth;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      if (seg.arrow) {
        const angle = Math.atan2(seg.p2.sy - seg.p1.sy, seg.p2.sx - seg.p1.sx);
        const len = 8.5;
        ctx.beginPath();
        ctx.moveTo(seg.p2.sx, seg.p2.sy);
        ctx.lineTo(seg.p2.sx - len * Math.cos(angle - 0.38), seg.p2.sy - len * Math.sin(angle - 0.38));
        ctx.lineTo(seg.p2.sx - len * Math.cos(angle + 0.38), seg.p2.sy - len * Math.sin(angle + 0.38));
        ctx.closePath();
        ctx.fillStyle = seg.stroke;
        ctx.fill();
      }
    }

    // Draw labels
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    for (const lbl of labels) {
      const x = lbl.p.sx;
      const y = lbl.p.sy;
      if (lbl.pill) {
        const textW = ctx.measureText(lbl.text).width;
        const padX = 7;
        const boxW = textW + padX * 2;
        const boxH = 21;
        const bx = Math.max(6, Math.min(width - boxW - 6, x + 7));
        const by = Math.max(6, Math.min(h - boxH - 6, y - 16));
        ctx.fillStyle = dark ? 'rgba(21, 24, 45, 0.92)' : 'rgba(255, 255, 255, 0.94)';
        ctx.strokeStyle = lbl.color;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = lbl.color;
        ctx.fillText(lbl.text, bx + padX, by + 14.5);

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = lbl.color;
        ctx.fill();
      } else {
        ctx.fillStyle = lbl.color;
        ctx.fillText(lbl.text, x - 3, y + 4);
      }
    }
  }, [scene, step, yaw, pitch, zoom, height, dark]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    setYaw((prev) => prev + dx * 0.01);
    setPitch((prev) => Math.max(-1.2, Math.min(1.25, prev + dy * 0.009)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.active = false;
  };

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-surface-muted/60">
      <canvas
        ref={canvasRef}
        style={{ height, width: '100%' }}
        className="block cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
      <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface/85 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
        <span>3D · Потягніть мишею для обертання</span>
      </div>
      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))}
          title="Збільшити"
          aria-label="Збільшити 3D-масштаб"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface/90 text-foreground hover:bg-surface-muted transition-colors"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
          title="Зменшити"
          aria-label="Зменшити 3D-масштаб"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface/90 text-foreground hover:bg-surface-muted transition-colors"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setYaw(-0.68);
            setPitch(0.42);
            setZoom(1);
          }}
          title="Скинути ракурс"
          aria-label="Скинути 3D-ракурс"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface/90 text-foreground hover:bg-surface-muted transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
