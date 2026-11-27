import { useMemo } from 'react';
import type { Visual2DScene } from '../../types/course';

interface Plot2DProps {
  scene: Visual2DScene;
  step?: number;
  height?: number;
}

const W = 460;
const H = 320;
const PAD = 32;

function computeBounds(scene: Visual2DScene): { xmin: number; xmax: number; ymin: number; ymax: number } {
  switch (scene.kind) {
    case '2d-line-normal':
      return { xmin: -5, xmax: 7, ymin: -6, ymax: 5 };
    case '2d-line-two-points':
      return { xmin: -6, xmax: 6, ymin: -3, ymax: 6 };
    case '2d-two-lines':
      return { xmin: -4, xmax: 6, ymin: -4, ymax: 6 };
    case '2d-point-to-line':
      return { xmin: -3, xmax: 7, ymin: -3, ymax: 6.5 };
    case '2d-circle': {
      const span = Math.max(scene.R + 2.5, 6);
      return {
        xmin: scene.a - span * 1.35,
        xmax: scene.a + span * 1.35,
        ymin: scene.b - span,
        ymax: scene.b + span,
      };
    }
    case '2d-ellipse': {
      const m = Math.max(scene.a, scene.b) + 2.5;
      return { xmin: -m * 1.35, xmax: m * 1.35, ymin: -m * 0.95, ymax: m * 0.95 };
    }
    case '2d-hyperbola': {
      const m = Math.max(scene.a, scene.b) * 1.9 + 2;
      return { xmin: -m * 1.35, xmax: m * 1.35, ymin: -m * 0.95, ymax: m * 0.95 };
    }
    case '2d-parabola': {
      const span = Math.max(scene.p * 2.2, 6);
      return { xmin: -span * 0.7, xmax: span * 1.6, ymin: -span * 0.82, ymax: span * 0.82 };
    }
    case '2d-linear-basis': {
      const tx = scene.c1 * scene.e1[0] + scene.c2 * scene.e2[0];
      const ty = scene.c1 * scene.e1[1] + scene.c2 * scene.e2[1];
      const m = Math.max(
        5,
        Math.abs(tx) + 1.5,
        Math.abs(ty) + 1.5,
        Math.abs(scene.e1[0]) + 2,
        Math.abs(scene.e2[1]) + 2
      );
      return { xmin: -m * 0.9, xmax: m * 1.35, ymin: -m * 0.75, ymax: m * 1.15 };
    }
    case '2d-coord-transform': {
      const rad = (scene.phiDeg * Math.PI) / 180;
      const mx = scene.shiftA + Math.cos(rad) * scene.pointPrime[0] - Math.sin(rad) * scene.pointPrime[1];
      const my = scene.shiftB + Math.sin(rad) * scene.pointPrime[0] + Math.cos(rad) * scene.pointPrime[1];
      const m = Math.max(4.8, Math.abs(mx) + 1.8, Math.abs(my) + 1.8, Math.abs(scene.shiftA) + 2.5, Math.abs(scene.shiftB) + 2.5);
      return { xmin: -m * 1.1, xmax: m * 1.25, ymin: -m * 0.85, ymax: m * 1.1 };
    }
    case '2d-euclidean-vectors': {
      const sx = scene.x[0] + scene.y[0];
      const sy = scene.x[1] + scene.y[1];
      const m = Math.max(4.5, Math.abs(scene.x[0]) + 1.5, Math.abs(scene.x[1]) + 1.5, Math.abs(scene.y[0]) + 1.5, Math.abs(scene.y[1]) + 1.5, Math.abs(sx) + 1.2, Math.abs(sy) + 1.2);
      return { xmin: -m * 1.15, xmax: m * 1.25, ymin: -m * 0.9, ymax: m * 0.95 };
    }
    case '2d-linear-transform': {
      const [[a11, a12], [a21, a22]] = scene.matrix;
      const [tx, ty] = scene.testVec;
      const ax = a11 * tx + a12 * ty;
      const ay = a21 * tx + a22 * ty;
      const maxImg = Math.max(
        Math.hypot(a11, a21),
        Math.hypot(a12, a22),
        Math.abs(ax),
        Math.abs(ay),
        Math.abs(tx),
        Math.abs(ty)
      );
      const m = Math.max(4.2, Math.min(11, maxImg + 1.4));
      return { xmin: -m * 1.25, xmax: m * 1.25, ymin: -m * 0.92, ymax: m * 0.92 };
    }
    case '2d-conic-transform': {
      const rad = (scene.phiDeg * Math.PI) / 180;
      const cosP = Math.cos(rad);
      const sinP = Math.sin(rad);
      const [u0, v0] = scene.originInPrime;
      const ox = u0 * cosP - v0 * sinP;
      const oy = u0 * sinP + v0 * cosP;
      const a = scene.a ?? 3;
      const b = scene.b ?? 2;
      const p = scene.p ?? 1;
      const reach =
        scene.curveType === 'hyperbola'
          ? Math.hypot(a, b) * 1.25 + 1.8
          : scene.curveType === 'ellipse'
          ? Math.max(a, b) + 1.8
          : scene.curveType === 'parabola'
          ? Math.max(5, p * 4.5)
          : Math.max(a, b, 3.5) + 2;

      let xmin = Math.min(-2, ox - reach);
      let xmax = Math.max(2, ox + reach);
      let ymin = Math.min(-2, oy - reach * 0.85);
      let ymax = Math.max(2, oy + reach * 0.85);

      // Ensure origin O(0,0) and key features are comfortably framed
      xmin = Math.min(xmin, -1.5);
      xmax = Math.max(xmax, 1.5);
      ymin = Math.min(ymin, -1.5);
      ymax = Math.max(ymax, 1.5);

      const cxBox = (xmin + xmax) / 2;
      const cyBox = (ymin + ymax) / 2;
      const halfSpan = Math.max((xmax - xmin) / 2, (ymax - ymin) / 2);
      return {
        xmin: cxBox - halfSpan * 1.2,
        xmax: cxBox + halfSpan * 1.2,
        ymin: cyBox - halfSpan * 0.88,
        ymax: cyBox + halfSpan * 0.88,
      };
    }
  }
}

function makeLineClip(
  A: number,
  B: number,
  C: number,
  bounds: { xmin: number; xmax: number; ymin: number; ymax: number }
): [[number, number], [number, number]] | null {
  const pts: [number, number][] = [];
  const { xmin, xmax, ymin, ymax } = bounds;
  if (Math.abs(B) > 1e-6) {
    const yAtMin = (-A * xmin - C) / B;
    if (yAtMin >= ymin - 0.1 && yAtMin <= ymax + 0.1) pts.push([xmin, yAtMin]);
    const yAtMax = (-A * xmax - C) / B;
    if (yAtMax >= ymin - 0.1 && yAtMax <= ymax + 0.1) pts.push([xmax, yAtMax]);
  }
  if (Math.abs(A) > 1e-6) {
    const xAtMin = (-B * ymin - C) / A;
    if (xAtMin >= xmin - 0.1 && xAtMin <= xmax + 0.1) pts.push([xAtMin, ymin]);
    const xAtMax = (-B * ymax - C) / A;
    if (xAtMax >= xmin - 0.1 && xAtMax <= xmax + 0.1) pts.push([xAtMax, ymax]);
  }
  if (pts.length < 2) return null;
  let bestPair: [[number, number], [number, number]] = [pts[0], pts[1]];
  let maxDist = -1;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d > maxDist) {
        maxDist = d;
        bestPair = [pts[i], pts[j]];
      }
    }
  }
  return bestPair;
}

export function Plot2D({ scene, step = 99, height = 310 }: Plot2DProps) {
  const bounds = useMemo(() => computeBounds(scene), [scene]);

  // Equal aspect ratio scaling
  const scale = useMemo(() => {
    const sx = (W - PAD * 2) / (bounds.xmax - bounds.xmin);
    const sy = (H - PAD * 2) / (bounds.ymax - bounds.ymin);
    return Math.min(sx, sy);
  }, [bounds]);

  const cx = (bounds.xmin + bounds.xmax) / 2;
  const cy = (bounds.ymin + bounds.ymax) / 2;

  const toX = (x: number) => W / 2 + (x - cx) * scale;
  const toY = (y: number) => H / 2 - (y - cy) * scale;

  const gridLines = useMemo(() => {
    const range = Math.max(bounds.xmax - bounds.xmin, bounds.ymax - bounds.ymin);
    const tick = range > 18 ? 2 : range > 10 ? 1 : 1;
    const xs: number[] = [];
    const ys: number[] = [];
    const minX = Math.floor(cx - W / (2 * scale));
    const maxX = Math.ceil(cx + W / (2 * scale));
    const minY = Math.floor(cy - H / (2 * scale));
    const maxY = Math.ceil(cy + H / (2 * scale));
    for (let x = Math.ceil(minX / tick) * tick; x <= maxX; x += tick) xs.push(x);
    for (let y = Math.ceil(minY / tick) * tick; y <= maxY; y += tick) ys.push(y);
    return { xs, ys };
  }, [bounds, cx, cy, scale]);

  const drawArrow = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: string,
    label?: string,
    idKey = 'arrow'
  ) => {
    const sx1 = toX(x1);
    const sy1 = toY(y1);
    const sx2 = toX(x2);
    const sy2 = toY(y2);
    const angle = Math.atan2(sy2 - sy1, sx2 - sx1);
    const headLen = 9;
    const h1x = sx2 - headLen * Math.cos(angle - 0.36);
    const h1y = sy2 - headLen * Math.sin(angle - 0.36);
    const h2x = sx2 - headLen * Math.cos(angle + 0.36);
    const h2y = sy2 - headLen * Math.sin(angle + 0.36);
    return (
      <g key={idKey}>
        <line x1={sx1} y1={sy1} x2={sx2} y2={sy2} stroke={color} strokeWidth={2.5} strokeLinecap="round" />
        <polygon points={`${sx2},${sy2} ${h1x},${h1y} ${h2x},${h2y}`} fill={color} />
        {label && (
          <text
            x={sx2 + 8}
            y={sy2 - 6}
            fill={color}
            stroke="var(--surface)"
            strokeWidth={3.5}
            strokeLinejoin="round"
            paintOrder="stroke"
            fontSize={12}
            fontWeight={700}
            className="select-none"
          >
            {label}
          </text>
        )}
      </g>
    );
  };

  const drawPillLabel = (
    sx: number,
    sy: number,
    text: string,
    color: string,
    keyId: string
  ) => {
    const estW = Math.max(30, text.length * 6.8 + 12);
    const boxH = 20;
    const clampedX = Math.max(6, Math.min(W - estW - 6, sx));
    const clampedY = Math.max(6, Math.min(H - boxH - 6, sy));
    return (
      <g key={keyId}>
        <rect
          x={clampedX}
          y={clampedY}
          width={estW}
          height={boxH}
          rx={6}
          fill="var(--surface)"
          fillOpacity={0.94}
          stroke={color}
          strokeWidth={1.25}
        />
        <text
          x={clampedX + estW / 2}
          y={clampedY + 13.8}
          textAnchor="middle"
          fill={color}
          fontSize={11}
          fontWeight={700}
          className="select-none"
        >
          {text}
        </text>
      </g>
    );
  };

  const drawPoint = (x: number, y: number, label: string, color = '#4f46e5', dx = 9, dy = -9, keyId = label) => {
    const px = toX(x);
    const py = toY(y);
    return (
      <g key={keyId}>
        <circle cx={px} cy={py} r={5} fill={color} stroke="var(--surface)" strokeWidth={2} />
        <text
          x={px + dx}
          y={py + dy}
          fill="var(--foreground)"
          stroke="var(--surface)"
          strokeWidth={3.5}
          strokeLinejoin="round"
          paintOrder="stroke"
          fontSize={12}
          fontWeight={600}
          className="select-none"
        >
          {label}
        </text>
      </g>
    );
  };

  const renderScene = () => {
    if (scene.kind === '2d-line-normal') {
      const seg = makeLineClip(scene.A, scene.B, scene.C, {
        xmin: cx - W / (2 * scale),
        xmax: cx + W / (2 * scale),
        ymin: cy - H / (2 * scale),
        ymax: cy + H / (2 * scale),
      });
      const nLen = Math.hypot(scene.A, scene.B) || 1;
      const nx = (scene.A / nLen) * 2.2;
      const ny = (scene.B / nLen) * 2.2;
      return (
        <g>
          {step >= (scene.showLineAtStep ?? 1) && seg && (
            <line
              x1={toX(seg[0][0])}
              y1={toY(seg[0][1])}
              x2={toX(seg[1][0])}
              y2={toY(seg[1][1])}
              stroke="#4f46e5"
              strokeWidth={2.6}
            />
          )}
          {step >= (scene.showNormalAtStep ?? 0) &&
            drawArrow(scene.x0, scene.y0, scene.x0 + nx, scene.y0 + ny, '#d97706', 'n', 'norm-vec')}
          {drawPoint(scene.x0, scene.y0, `M₀(${scene.x0}; ${scene.y0})`, '#2563eb', 10, 16, 'm0')}
        </g>
      );
    }

    if (scene.kind === '2d-line-two-points') {
      const A = scene.y2 - scene.y1;
      const B = -(scene.x2 - scene.x1);
      const C = -(A * scene.x1 + B * scene.y1);
      const seg = makeLineClip(A, B, C, {
        xmin: cx - W / (2 * scale),
        xmax: cx + W / (2 * scale),
        ymin: cy - H / (2 * scale),
        ymax: cy + H / (2 * scale),
      });
      return (
        <g>
          {step >= 1 && seg && (
            <line
              x1={toX(seg[0][0])}
              y1={toY(seg[0][1])}
              x2={toX(seg[1][0])}
              y2={toY(seg[1][1])}
              stroke="#4f46e5"
              strokeWidth={2.6}
            />
          )}
          {step >= 2 && (
            <g>
              <line
                x1={toX(0)}
                y1={toY(0)}
                x2={toX(scene.aIntercept)}
                y2={toY(0)}
                stroke="#059669"
                strokeWidth={3.5}
              />
              <line
                x1={toX(0)}
                y1={toY(0)}
                x2={toX(0)}
                y2={toY(scene.bIntercept)}
                stroke="#d97706"
                strokeWidth={3.5}
              />
              {drawPoint(scene.aIntercept, 0, `A(${scene.aIntercept}; 0)`, '#059669', -22, 18, 'int-a')}
              {drawPoint(0, scene.bIntercept, `B(0; ${scene.bIntercept})`, '#d97706', 8, -8, 'int-b')}
            </g>
          )}
          {drawPoint(scene.x1, scene.y1, `M₁(${scene.x1}; ${scene.y1})`, '#2563eb', -24, -10, 'p1')}
          {drawPoint(scene.x2, scene.y2, `M₂(${scene.x2}; ${scene.y2})`, '#e11d48', 8, -10, 'p2')}
        </g>
      );
    }

    if (scene.kind === '2d-two-lines') {
      const viewBounds = {
        xmin: cx - W / (2 * scale),
        xmax: cx + W / (2 * scale),
        ymin: cy - H / (2 * scale),
        ymax: cy + H / (2 * scale),
      };
      const seg1 = makeLineClip(scene.k1, -1, scene.b1, viewBounds);
      const seg2 = makeLineClip(scene.k2, -1, scene.b2, viewBounds);
      const det = scene.k1 - scene.k2;
      const ix = Math.abs(det) > 1e-6 ? (scene.b2 - scene.b1) / det : null;
      const iy = ix !== null ? scene.k1 * ix + scene.b1 : null;
      return (
        <g>
          {seg1 && (
            <line
              x1={toX(seg1[0][0])}
              y1={toY(seg1[0][1])}
              x2={toX(seg1[1][0])}
              y2={toY(seg1[1][1])}
              stroke="#4f46e5"
              strokeWidth={2.5}
            />
          )}
          {step >= 1 && seg2 && (
            <line
              x1={toX(seg2[0][0])}
              y1={toY(seg2[0][1])}
              x2={toX(seg2[1][0])}
              y2={toY(seg2[1][1])}
              stroke="#059669"
              strokeWidth={2.5}
            />
          )}
          {step >= 2 && ix !== null && iy !== null && (
            <g>
              <circle cx={toX(ix)} cy={toY(iy)} r={4.5} fill="#d97706" />
              {scene.angleLabel && (
                <text
                  x={toX(ix) + 12}
                  y={toY(iy) - 8}
                  fill="#d97706"
                  fontSize={12.5}
                  fontWeight={700}
                >
                  {scene.angleLabel}
                </text>
              )}
              {scene.showPerp && (
                <text x={toX(ix) + 10} y={toY(iy) - 10} fill="#d97706" fontSize={12} fontWeight={700}>
                  90°
                </text>
              )}
            </g>
          )}
          {scene.highlightPoint &&
            drawPoint(
              scene.highlightPoint[0],
              scene.highlightPoint[1],
              `M₀(${scene.highlightPoint[0]}; ${scene.highlightPoint[1]})`,
              '#e11d48',
              8,
              15,
              'hl-pt'
            )}
          <text x={14} y={24} fill="#4f46e5" fontSize={12} fontWeight={700}>
            {scene.label1}
          </text>
          {step >= 1 && (
            <text x={14} y={42} fill="#059669" fontSize={12} fontWeight={700}>
              {scene.label2}
            </text>
          )}
        </g>
      );
    }

    if (scene.kind === '2d-point-to-line') {
      const viewBounds = {
        xmin: cx - W / (2 * scale),
        xmax: cx + W / (2 * scale),
        ymin: cy - H / (2 * scale),
        ymax: cy + H / (2 * scale),
      };
      const seg = makeLineClip(scene.A, scene.B, scene.C, viewBounds);
      const denom = scene.A * scene.A + scene.B * scene.B || 1;
      const t = (scene.A * scene.x0 + scene.B * scene.y0 + scene.C) / denom;
      const fx = scene.x0 - scene.A * t;
      const fy = scene.y0 - scene.B * t;
      const dVal = Math.abs(scene.A * scene.x0 + scene.B * scene.y0 + scene.C) / Math.sqrt(denom);

      return (
        <g>
          {scene.showTriangle && scene.extraPoints && scene.extraPoints.length >= 2 && (
            <polygon
              points={`${toX(scene.extraPoints[0].x)},${toY(scene.extraPoints[0].y)} ${toX(
                scene.extraPoints[1].x
              )},${toY(scene.extraPoints[1].y)} ${toX(scene.x0)},${toY(scene.y0)}`}
              fill="rgba(79, 70, 229, 0.1)"
              stroke="rgba(79, 70, 229, 0.45)"
              strokeWidth={1.6}
            />
          )}
          {step >= 1 && seg && (
            <line
              x1={toX(seg[0][0])}
              y1={toY(seg[0][1])}
              x2={toX(seg[1][0])}
              y2={toY(seg[1][1])}
              stroke="#4f46e5"
              strokeWidth={2.6}
            />
          )}
          {step >= 2 && (
            <g>
              <line
                x1={toX(scene.x0)}
                y1={toY(scene.y0)}
                x2={toX(fx)}
                y2={toY(fy)}
                stroke="#e11d48"
                strokeWidth={2.4}
                strokeDasharray="6 4"
              />
              <circle cx={toX(fx)} cy={toY(fy)} r={3.8} fill="#e11d48" />
              <text
                x={(toX(scene.x0) + toX(fx)) / 2 + 8}
                y={(toY(scene.y0) + toY(fy)) / 2}
                fill="#e11d48"
                fontSize={12.5}
                fontWeight={700}
              >
                d = {Number.isInteger(dVal) ? dVal : dVal.toFixed(2)}
              </text>
            </g>
          )}
          {scene.extraPoints?.map((pt) =>
            drawPoint(pt.x, pt.y, pt.label, '#059669', 8, -8, `ep-${pt.label}`)
          )}
          {drawPoint(scene.x0, scene.y0, scene.pointLabel, '#e11d48', 8, -10, 'main-pt')}
        </g>
      );
    }

    if (scene.kind === '2d-circle') {
      return (
        <g>
          {step >= 1 && (
            <circle
              cx={toX(scene.a)}
              cy={toY(scene.b)}
              r={scene.R * scale}
              fill="rgba(79, 70, 229, 0.1)"
              stroke="#4f46e5"
              strokeWidth={2.6}
            />
          )}
          {step >= 1 && (
            <g>
              <line
                x1={toX(scene.a)}
                y1={toY(scene.b)}
                x2={toX(scene.a + scene.R * 0.707)}
                y2={toY(scene.b + scene.R * 0.707)}
                stroke="#d97706"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
              <text
                x={toX(scene.a + scene.R * 0.38)}
                y={toY(scene.b + scene.R * 0.45)}
                fill="#d97706"
                fontSize={12}
                fontWeight={700}
              >
                R = {scene.R}
              </text>
            </g>
          )}
          {drawPoint(scene.a, scene.b, `C(${scene.a}; ${scene.b})`, '#2563eb', 8, 16, 'center')}
          {step >= 2 &&
            scene.testPoint &&
            drawPoint(scene.testPoint.x, scene.testPoint.y, scene.testPoint.label, '#059669', 8, -8, 'test-pt')}
        </g>
      );
    }

    if (scene.kind === '2d-ellipse') {
      const a = scene.a;
      const b = scene.b;
      const c = Math.sqrt(Math.max(0, Math.abs(a * a - b * b)));
      const horizontal = a >= b;
      const eps = horizontal ? c / a : c / b;
      const dirX = eps > 0.01 ? (horizontal ? a / eps : b / eps) : 0;

      return (
        <g>
          {/* Step 1: bounding rectangle 2a x 2b */}
          {step >= 1 && (
            <rect
              x={toX(-a)}
              y={toY(b)}
              width={2 * a * scale}
              height={2 * b * scale}
              fill="none"
              stroke="#64748b"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
          )}
          {/* Step 1+: Ellipse curve */}
          {step >= 1 && (
            <ellipse
              cx={toX(0)}
              cy={toY(0)}
              rx={a * scale}
              ry={b * scale}
              fill="rgba(79, 70, 229, 0.1)"
              stroke="#4f46e5"
              strokeWidth={2.6}
            />
          )}
          {/* Vertices */}
          {step >= 1 && (
            <g>
              {drawPoint(-a, 0, `A₁(-${a}; 0)`, '#4f46e5', -44, 16, 'a1')}
              {drawPoint(a, 0, `A₂(${a}; 0)`, '#4f46e5', 6, 16, 'a2')}
              {drawPoint(0, b, `B₂(0; ${b})`, '#059669', 8, -6, 'b2')}
              {drawPoint(0, -b, `B₁(0; -${b})`, '#059669', 8, 14, 'b1')}
            </g>
          )}
          {/* Step 2+: Foci */}
          {step >= 2 && c > 0.05 && (
            <g>
              {horizontal
                ? [
                    drawPoint(-c, 0, `F₁(-${Number.isInteger(c) ? c : c.toFixed(1)}; 0)`, '#e11d48', -36, -10, 'f1'),
                    drawPoint(c, 0, `F₂(${Number.isInteger(c) ? c : c.toFixed(1)}; 0)`, '#e11d48', -10, -10, 'f2'),
                  ]
                : [
                    drawPoint(0, -c, `F₁`, '#e11d48', 8, 4, 'f1'),
                    drawPoint(0, c, `F₂`, '#e11d48', 8, 4, 'f2'),
                  ]}
            </g>
          )}
          {/* Step 3+: Directrices */}
          {step >= 3 && scene.showDirectrices && horizontal && dirX > a && dirX < bounds.xmax + 4 && (
            <g>
              <line
                x1={toX(-dirX)}
                y1={14}
                x2={toX(-dirX)}
                y2={H - 14}
                stroke="#d97706"
                strokeWidth={1.7}
                strokeDasharray="6 4"
              />
              <line
                x1={toX(dirX)}
                y1={14}
                x2={toX(dirX)}
                y2={H - 14}
                stroke="#d97706"
                strokeWidth={1.7}
                strokeDasharray="6 4"
              />
              <text x={toX(dirX) + 4} y={26} fill="#d97706" fontSize={11} fontWeight={700}>
                x = a/ε
              </text>
            </g>
          )}
          {step >= 3 && scene.showDirectrices && !horizontal && dirX > b && dirX < bounds.ymax + 4 && (
            <g>
              <line
                x1={14}
                y1={toY(dirX)}
                x2={W - 14}
                y2={toY(dirX)}
                stroke="#d97706"
                strokeWidth={1.7}
                strokeDasharray="6 4"
              />
              <line
                x1={14}
                y1={toY(-dirX)}
                x2={W - 14}
                y2={toY(-dirX)}
                stroke="#d97706"
                strokeWidth={1.7}
                strokeDasharray="6 4"
              />
              <text x={W - 72} y={toY(dirX) - 5} fill="#d97706" fontSize={11} fontWeight={700}>
                y = b/ε
              </text>
            </g>
          )}
        </g>
      );
    }

    if (scene.kind === '2d-hyperbola') {
      const a = scene.a;
      const b = scene.b;
      const c = Math.hypot(a, b);
      const maxX = Math.max(Math.abs(bounds.xmin), Math.abs(bounds.xmax)) + 2;
      const maxY = Math.max(Math.abs(bounds.ymin), Math.abs(bounds.ymax)) + 2;

      const buildBranch = (sign: 1 | -1) => {
        const pts: string[] = [];
        const samples = 60;
        const tMax = Math.acosh(Math.max(1.2, maxX / a));
        for (let i = -samples; i <= samples; i++) {
          const t = (i / samples) * tMax;
          const x = sign * a * Math.cosh(t);
          const y = b * Math.sinh(t);
          if (Math.abs(y) <= maxY * 1.3) {
            pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
          }
        }
        return pts.join(' ');
      };

      const buildConjugate = (sign: 1 | -1) => {
        const pts: string[] = [];
        const samples = 60;
        const tMax = Math.acosh(Math.max(1.2, maxY / b));
        for (let i = -samples; i <= samples; i++) {
          const t = (i / samples) * tMax;
          const y = sign * b * Math.cosh(t);
          const x = a * Math.sinh(t);
          if (Math.abs(x) <= maxX * 1.3) {
            pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
          }
        }
        return pts.join(' ');
      };

      const eps = c / a;
      const dirX = a / eps;

      return (
        <g>
          {/* Step 1: Main rectangle 2a x 2b */}
          {step >= 1 && (
            <rect
              x={toX(-a)}
              y={toY(b)}
              width={2 * a * scale}
              height={2 * b * scale}
              fill="rgba(79, 70, 229, 0.06)"
              stroke="#64748b"
              strokeWidth={1.6}
              strokeDasharray="5 4"
            />
          )}
          {/* Step 2: Diagonal asymptotes */}
          {step >= 2 && (
            <g>
              <line
                x1={toX(-maxX)}
                y1={toY((-b / a) * maxX)}
                x2={toX(maxX)}
                y2={toY((b / a) * maxX)}
                stroke="#d97706"
                strokeWidth={1.7}
                strokeDasharray="6 4"
              />
              <line
                x1={toX(-maxX)}
                y1={toY((b / a) * maxX)}
                x2={toX(maxX)}
                y2={toY((-b / a) * maxX)}
                stroke="#d97706"
                strokeWidth={1.7}
                strokeDasharray="6 4"
              />
            </g>
          )}
          {/* Step 3: Hyperbola branches & vertices */}
          {step >= 3 && (
            <g>
              <polyline points={buildBranch(1)} fill="none" stroke="#4f46e5" strokeWidth={2.7} />
              <polyline points={buildBranch(-1)} fill="none" stroke="#4f46e5" strokeWidth={2.7} />
              {drawPoint(-a, 0, `A₁(-${a};0)`, '#4f46e5', -46, 16, 'ha1')}
              {drawPoint(a, 0, `A₂(${a};0)`, '#4f46e5', 6, 16, 'ha2')}
            </g>
          )}
          {/* Optional conjugate hyperbola */}
          {step >= 3 && scene.showConjugate && (
            <g>
              <polyline
                points={buildConjugate(1)}
                fill="none"
                stroke="#059669"
                strokeWidth={2.1}
                strokeDasharray="7 4"
              />
              <polyline
                points={buildConjugate(-1)}
                fill="none"
                stroke="#059669"
                strokeWidth={2.1}
                strokeDasharray="7 4"
              />
              {drawPoint(0, b, `B₂(0;${b})`, '#059669', 8, -8, 'hb2')}
              {drawPoint(0, -b, `B₁(0;-${b})`, '#059669', 8, 14, 'hb1')}
            </g>
          )}
          {/* Step 4: Foci & Directrices */}
          {step >= 4 && (
            <g>
              {drawPoint(-c, 0, `F₁`, '#e11d48', -16, -10, 'hf1')}
              {drawPoint(c, 0, `F₂`, '#e11d48', 4, -10, 'hf2')}
              {scene.showDirectrices && (
                <g>
                  <line
                    x1={toX(-dirX)}
                    y1={16}
                    x2={toX(-dirX)}
                    y2={H - 16}
                    stroke="#0d9488"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                  />
                  <line
                    x1={toX(dirX)}
                    y1={16}
                    x2={toX(dirX)}
                    y2={H - 16}
                    stroke="#0d9488"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                  />
                </g>
              )}
            </g>
          )}
        </g>
      );
    }

    if (scene.kind === '2d-parabola') {
      const p = scene.p;
      const halfP = p / 2;
      const maxX = Math.max(bounds.xmax + 2, 10);
      const pts: string[] = [];
      const samples = 60;
      const maxY = Math.sqrt(2 * p * maxX);
      for (let i = -samples; i <= samples; i++) {
        const y = (i / samples) * maxY;
        const x = (y * y) / (2 * p);
        if (x <= maxX) {
          pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
        }
      }
      return (
        <g>
          {/* Step 1: Parabola curve */}
          {step >= 1 && <polyline points={pts.join(' ')} fill="none" stroke="#4f46e5" strokeWidth={2.7} />}
          {/* Step 2: Focus & Directrix */}
          {step >= 2 && (
            <g>
              <line
                x1={toX(-halfP)}
                y1={14}
                x2={toX(-halfP)}
                y2={H - 14}
                stroke="#d97706"
                strokeWidth={2}
                strokeDasharray="6 4"
              />
              <text x={toX(-halfP) + 6} y={28} fill="#d97706" fontSize={11.5} fontWeight={700}>
                x = -{Number.isInteger(halfP) ? halfP : halfP.toFixed(1)}
              </text>
              {drawPoint(
                halfP,
                0,
                `F(${Number.isInteger(halfP) ? halfP : halfP.toFixed(1)}; 0)`,
                '#e11d48',
                6,
                16,
                'p-focus'
              )}
            </g>
          )}
          {/* Step 3: Highlight point M & equal segments MF = MB */}
          {step >= 3 && scene.highlightPoint && (
            <g>
              <line
                x1={toX(scene.highlightPoint.x)}
                y1={toY(scene.highlightPoint.y)}
                x2={toX(-halfP)}
                y2={toY(scene.highlightPoint.y)}
                stroke="#059669"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
              <line
                x1={toX(scene.highlightPoint.x)}
                y1={toY(scene.highlightPoint.y)}
                x2={toX(halfP)}
                y2={toY(0)}
                stroke="#059669"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
              {drawPoint(
                scene.highlightPoint.x,
                scene.highlightPoint.y,
                scene.highlightPoint.label,
                '#059669',
                8,
                -8,
                'p-hl'
              )}
            </g>
          )}
        </g>
      );
    }

    if (scene.kind === '2d-linear-basis') {
      const [e1x, e1y] = scene.e1;
      const [e2x, e2y] = scene.e2;
      const p1x = scene.c1 * e1x;
      const p1y = scene.c1 * e1y;
      const p2x = scene.c2 * e2x;
      const p2y = scene.c2 * e2y;
      const tx = p1x + p2x;
      const ty = p1y + p2y;

      return (
        <g>
          {scene.highlightFirstQuadrant && (
            <rect
              x={toX(0)}
              y={0}
              width={W - toX(0)}
              height={toY(0)}
              fill="rgba(16, 185, 129, 0.1)"
              stroke="rgba(16, 185, 129, 0.35)"
              strokeWidth={1}
            />
          )}
          {/* Basis vectors */}
          {drawArrow(0, 0, e1x, e1y, '#2563eb', 'e₁', 'basis-e1')}
          {drawArrow(0, 0, e2x, e2y, '#059669', 'e₂', 'basis-e2')}

          {/* Scaled components & parallelogram */}
          {step >= 1 && scene.showParallelogram && (
            <g>
              <polygon
                points={`${toX(0)},${toY(0)} ${toX(p1x)},${toY(p1y)} ${toX(tx)},${toY(ty)} ${toX(p2x)},${toY(p2y)}`}
                fill="rgba(79, 70, 229, 0.1)"
                stroke="rgba(79, 70, 229, 0.45)"
                strokeWidth={1.3}
                strokeDasharray="5 3"
              />
              <line
                x1={toX(0)}
                y1={toY(0)}
                x2={toX(p1x)}
                y2={toY(p1y)}
                stroke="#2563eb"
                strokeWidth={1.8}
                strokeDasharray="4 3"
              />
              <line
                x1={toX(0)}
                y1={toY(0)}
                x2={toX(p2x)}
                y2={toY(p2y)}
                stroke="#059669"
                strokeWidth={1.8}
                strokeDasharray="4 3"
              />
            </g>
          )}

          {/* Resulting linear combination vector x */}
          {step >= 1 &&
            drawArrow(0, 0, tx, ty, '#e11d48', scene.targetLabel ?? `x(${tx.toFixed(1)}; ${ty.toFixed(1)})`, 'basis-x')}
        </g>
      );
    }

    if (scene.kind === '2d-coord-transform') {
      const rad = (scene.phiDeg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const oa = scene.shiftA;
      const ob = scene.shiftB;
      const [xp, yp] = scene.pointPrime;
      const mx = oa + cos * xp - sin * yp;
      const my = ob + sin * xp + cos * yp;
      const axisLen = 4.2;

      const xPrimeEnd: [number, number] = [oa + cos * axisLen, ob + sin * axisLen];
      const yPrimeEnd: [number, number] = [oa - sin * axisLen, ob + cos * axisLen];
      const xPrimeStart: [number, number] = [oa - cos * 1.4, ob - sin * 1.4];
      const yPrimeStart: [number, number] = [oa + sin * 1.4, ob - cos * 1.4];

      // Screen-space unit perpendiculars for collision-free midpoint labels
      const perpOffset = (ax: number, ay: number, bx: number, by: number, distPx: number): [number, number] => {
        const dx = toX(bx) - toX(ax);
        const dy = toY(by) - toY(ay);
        const len = Math.hypot(dx, dy) || 1;
        return [(-dy / len) * distPx, (dx / len) * distPx];
      };

      const hasShift = Math.abs(oa) > 0.05 || Math.abs(ob) > 0.05;
      const ooMidX = (toX(0) + toX(oa)) / 2;
      const ooMidY = (toY(0) + toY(ob)) / 2;
      const [ooNx, ooNy] = perpOffset(0, 0, oa, ob, 14);
      // Push OO' label downward/right if needed so it stays clear of OM
      const ooSign = ooNy >= 0 ? 1 : -1;

      const omLen = Math.hypot(toX(mx) - toX(0), toY(my) - toY(0)) || 1;
      const mOutX = ((toX(mx) - toX(0)) / omLen) * 10;
      const mOutY = ((toY(my) - toY(0)) / omLen) * 10;

      const omPrimeMidX = (toX(oa) + toX(mx)) / 2;
      const omPrimeMidY = (toY(ob) + toY(my)) / 2;
      const [ompNx, ompNy] = perpOffset(oa, ob, mx, my, 14);
      // Place O'M label on the side away from the origin O
      const dotToOrigin = ompNx * (toX(0) - omPrimeMidX) + ompNy * (toY(0) - omPrimeMidY);
      const ompSign = dotToOrigin > 0 ? -1 : 1;

      const iPrimeTipX = toX(oa + cos * 1.55);
      const iPrimeTipY = toY(ob + sin * 1.55);
      const jPrimeTipX = toX(oa - sin * 1.55);
      const jPrimeTipY = toY(ob + cos * 1.55);

      return (
        <g>
          {/* Original unit basis i, j in blue — positioned outside quadrant 1 */}
          {drawArrow(0, 0, 1.35, 0, '#2563eb', undefined, 'orig-i')}
          <text
            x={toX(1.35) + 2}
            y={toY(0) + 16}
            fill="#2563eb"
            stroke="var(--surface)"
            strokeWidth={3.5}
            strokeLinejoin="round"
            paintOrder="stroke"
            fontSize={12}
            fontWeight={700}
            className="select-none"
          >
            i
          </text>

          {drawArrow(0, 0, 0, 1.35, '#2563eb', undefined, 'orig-j')}
          <text
            x={toX(0) - 16}
            y={toY(1.35) + 4}
            fill="#2563eb"
            stroke="var(--surface)"
            strokeWidth={3.5}
            strokeLinejoin="round"
            paintOrder="stroke"
            fontSize={12}
            fontWeight={700}
            className="select-none"
          >
            j
          </text>

          {/* Rotated/shifted green axes O'x'y' */}
          {step >= 1 && (
            <g>
              <line
                x1={toX(xPrimeStart[0])}
                y1={toY(xPrimeStart[1])}
                x2={toX(xPrimeEnd[0])}
                y2={toY(xPrimeEnd[1])}
                stroke="#059669"
                strokeWidth={1.7}
                strokeDasharray="6 3"
              />
              <line
                x1={toX(yPrimeStart[0])}
                y1={toY(yPrimeStart[1])}
                x2={toX(yPrimeEnd[0])}
                y2={toY(yPrimeEnd[1])}
                stroke="#059669"
                strokeWidth={1.7}
                strokeDasharray="6 3"
              />
              {drawArrow(oa, ob, oa + cos * 1.55, ob + sin * 1.55, '#059669', undefined, 'rot-i')}
              <text
                x={iPrimeTipX + sin * 12 + 4}
                y={iPrimeTipY + cos * 14 + 3}
                fill="#059669"
                stroke="var(--surface)"
                strokeWidth={3.5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={12}
                fontWeight={700}
                className="select-none"
              >
                i&apos;
              </text>

              {drawArrow(oa, ob, oa - sin * 1.55, ob + cos * 1.55, '#059669', undefined, 'rot-j')}
              <text
                x={jPrimeTipX - cos * 14 - 4}
                y={jPrimeTipY + sin * 12 - 2}
                fill="#059669"
                stroke="var(--surface)"
                strokeWidth={3.5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={12}
                fontWeight={700}
                className="select-none"
              >
                j&apos;
              </text>

              <text
                x={Math.min(W - 18, Math.max(10, toX(xPrimeEnd[0]) + 6))}
                y={Math.min(H - 10, Math.max(16, toY(xPrimeEnd[1]) - 4))}
                fill="#059669"
                stroke="var(--surface)"
                strokeWidth={3.5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={12}
                fontWeight={700}
                className="select-none"
              >
                x&apos;
              </text>
              <text
                x={Math.min(W - 18, Math.max(10, toX(yPrimeEnd[0]) + 6))}
                y={Math.min(H - 10, Math.max(16, toY(yPrimeEnd[1]) - 4))}
                fill="#059669"
                stroke="var(--surface)"
                strokeWidth={3.5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={12}
                fontWeight={700}
                className="select-none"
              >
                y&apos;
              </text>
            </g>
          )}

          {/* Vector triangle OO' + O'M = OM */}
          {step >= 2 && scene.showTriangle && hasShift && (
            <g>
              <polygon
                points={`${toX(0)},${toY(0)} ${toX(oa)},${toY(ob)} ${toX(mx)},${toY(my)}`}
                fill="rgba(124, 58, 237, 0.14)"
                stroke="rgba(124, 58, 237, 0.4)"
                strokeWidth={1.2}
              />
              {drawArrow(0, 0, oa, ob, '#d97706', undefined, 'vec-oo')}
              <text
                x={ooMidX + ooNx * ooSign}
                y={ooMidY + ooNy * ooSign}
                textAnchor="middle"
                fill="#d97706"
                stroke="var(--surface)"
                strokeWidth={3.5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={11.5}
                fontWeight={700}
                className="select-none"
              >
                OO&apos;
              </text>

              {drawArrow(oa, ob, mx, my, '#059669', undefined, 'vec-om-prime')}
              <text
                x={omPrimeMidX + ompNx * ompSign}
                y={omPrimeMidY + ompNy * ompSign}
                textAnchor="middle"
                fill="#059669"
                stroke="var(--surface)"
                strokeWidth={3.5}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={11.5}
                fontWeight={700}
                className="select-none"
              >
                O&apos;M
              </text>
            </g>
          )}

          {/* Resultant OM vector + crisp M pill badge */}
          {step >= 2 && (
            <g>
              {drawArrow(0, 0, mx, my, '#4f46e5', undefined, 'vec-om')}
              <circle cx={toX(mx)} cy={toY(my)} r={4.5} fill="#4f46e5" stroke="var(--surface)" strokeWidth={1.8} />
              {drawPillLabel(
                toX(mx) + mOutX + 4,
                toY(my) + mOutY - 22,
                `M(${mx.toFixed(1)}; ${my.toFixed(1)})`,
                '#4f46e5',
                'pill-m'
              )}
            </g>
          )}

          {/* Origin dot (no duplicate O text; axis already renders O) */}
          <circle cx={toX(0)} cy={toY(0)} r={5} fill="#e11d48" stroke="var(--surface)" strokeWidth={2} />

          {/* Shifted origin O' dot + crisp pill badge */}
          {hasShift && (
            <g>
              <circle cx={toX(oa)} cy={toY(ob)} r={5} fill="#d97706" stroke="var(--surface)" strokeWidth={2} />
              {drawPillLabel(
                toX(oa) + 8,
                toY(ob) + 12,
                `O'(${oa}; ${ob})`,
                '#d97706',
                'pill-op'
              )}
            </g>
          )}
        </g>
      );
    }

    if (scene.kind === '2d-euclidean-vectors') {
      const [x1, x2] = scene.x;
      const [y1, y2] = scene.y;
      const sx = x1 + y1;
      const sy = x2 + y2;
      const dot = x1 * y1 + x2 * y2;
      const isOrth = Math.abs(dot) < 1e-4 && (x1 !== 0 || x2 !== 0) && (y1 !== 0 || y2 !== 0);

      return (
        <g>
          {/* Unit ball comparison: L2 circle vs Linf square */}
          {scene.normType === 'l2' && (
            <circle
              cx={toX(0)}
              cy={toY(0)}
              r={scale}
              fill="rgba(79, 70, 229, 0.08)"
              stroke="#4f46e5"
              strokeWidth={1.4}
              strokeDasharray="4 3"
            />
          )}
          {scene.normType === 'linf' && (
            <rect
              x={toX(-1)}
              y={toY(1)}
              width={2 * scale}
              height={2 * scale}
              fill="rgba(217, 119, 6, 0.09)"
              stroke="#d97706"
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />
          )}

          {step >= 1 && scene.showSum && (
            <g>
              <line
                x1={toX(x1)}
                y1={toY(x2)}
                x2={toX(sx)}
                y2={toY(sy)}
                stroke="#059669"
                strokeWidth={1.8}
                strokeDasharray="5 3"
              />
              {drawArrow(0, 0, sx, sy, '#7c3aed', 'x + y', 'euc-sum')}
            </g>
          )}

          {drawArrow(0, 0, x1, x2, '#2563eb', 'x', 'euc-x')}
          {drawArrow(0, 0, y1, y2, '#059669', 'y', 'euc-y')}

          {isOrth && (
            <text x={toX(0) + 12} y={toY(0) - 12} fill="#e11d48" fontSize={12} fontWeight={700}>
              90° (x ⊥ y)
            </text>
          )}
        </g>
      );
    }

    if (scene.kind === '2d-linear-transform') {
      const [[a11, a12], [a21, a22]] = scene.matrix;
      const [tx, ty] = scene.testVec;
      const ax = a11 * tx + a12 * ty;
      const ay = a21 * tx + a22 * ty;

      // Unit circle and its image A(S¹)
      const imgPts: string[] = [];
      if (scene.showUnitCircleImage) {
        const samples = 72;
        for (let i = 0; i <= samples; i++) {
          const ang = (i / samples) * Math.PI * 2;
          const ux = Math.cos(ang);
          const uy = Math.sin(ang);
          const ix = a11 * ux + a12 * uy;
          const iy = a21 * ux + a22 * uy;
          imgPts.push(`${toX(ix).toFixed(1)},${toY(iy).toFixed(1)}`);
        }
      }

      // Check collinearity of testVec and A·testVec (is it an eigenvector?)
      const cross2d = Math.abs(tx * ay - ty * ax);
      const isEigen = cross2d < 0.08 * Math.max(1, Math.hypot(tx, ty) * Math.hypot(ax, ay));

      return (
        <g>
          {/* Unit circle S¹ */}
          {scene.showUnitCircleImage && (
            <g>
              <circle
                cx={toX(0)}
                cy={toY(0)}
                r={scale}
                fill="none"
                stroke="#64748b"
                strokeWidth={1.3}
                strokeDasharray="4 3"
              />
              <polygon
                points={imgPts.join(' ')}
                fill="rgba(79, 70, 229, 0.1)"
                stroke="#4f46e5"
                strokeWidth={1.8}
              />
            </g>
          )}

          {/* Eigenlines & eigenvectors */}
          {step >= 1 &&
            scene.eigenVectors?.map((ev, idx) => {
              const [ex, ey] = ev.vec;
              const len = Math.hypot(ex, ey) || 1;
              const ux = ex / len;
              const uy = ey / len;
              const lineSpan = 12;
              const col = idx === 0 ? '#059669' : '#d97706';
              return (
                <g key={`ev-${ev.label}`}>
                  <line
                    x1={toX(-ux * lineSpan)}
                    y1={toY(-uy * lineSpan)}
                    x2={toX(ux * lineSpan)}
                    y2={toY(uy * lineSpan)}
                    stroke={col}
                    strokeWidth={1.25}
                    strokeDasharray="5 4"
                    opacity={0.75}
                  />
                  {drawArrow(0, 0, ex, ey, col, undefined, `ev-arr-${ev.label}`)}
                  {drawPillLabel(
                    toX(ex) + (ex >= 0 ? 6 : -68),
                    toY(ey) + (ey >= 0 ? -24 : 8),
                    `${ev.label} (λ=${ev.lambda})`,
                    col,
                    `ev-pill-${ev.label}`
                  )}
                </g>
              );
            })}

          {/* Transformed vector Ax */}
          {step >= 1 && (
            <g>
              {drawArrow(0, 0, ax, ay, isEigen ? '#e11d48' : '#7c3aed', undefined, 'lt-ax')}
              {drawPillLabel(
                toX(ax) + (ax >= 0 ? 8 : -78),
                toY(ay) + (ay >= 0 ? -22 : 6),
                `Ax(${ax.toFixed(1)}; ${ay.toFixed(1)})`,
                isEigen ? '#e11d48' : '#7c3aed',
                'pill-ax'
              )}
            </g>
          )}

          {/* Input vector x */}
          {drawArrow(0, 0, tx, ty, '#2563eb', undefined, 'lt-x')}
          {drawPillLabel(
            toX(tx) + (tx >= 0 ? 8 : -70),
            toY(ty) + (ty >= 0 ? 6 : -24),
            `x(${tx.toFixed(1)}; ${ty.toFixed(1)})`,
            '#2563eb',
            'pill-x'
          )}
        </g>
      );
    }

    if (scene.kind === '2d-conic-transform') {
      const rad = (scene.phiDeg * Math.PI) / 180;
      const cosP = Math.cos(rad);
      const sinP = Math.sin(rad);
      const [u0, v0] = scene.originInPrime;
      const ox = u0 * cosP - v0 * sinP;
      const oy = u0 * sinP + v0 * cosP;
      const hasShift = Math.hypot(ox, oy) > 0.08;
      const hasRot = Math.abs(scene.phiDeg % 360) > 0.5;

      const uvToXY = (u: number, v: number): [number, number] => [
        ox + u * cosP - v * sinP,
        oy + u * sinP + v * cosP,
      ];

      const viewSpan = Math.max(bounds.xmax - bounds.xmin, bounds.ymax - bounds.ymin) * 1.1;
      const axisLen = viewSpan * 0.42;

      const showInter = (scene.showIntermediateAxes ?? hasRot) && step >= 1 && hasRot;
      const showCanon = (scene.showCanonicalAxes ?? true) && step >= (hasShift ? 2 : 1);
      const showCurve = step >= (hasShift ? 3 : hasRot ? 2 : 1);
      const showFeat = (scene.showFeatures ?? true) && showCurve;

      const a = scene.a ?? 3;
      const b = scene.b ?? 2;
      const p = scene.p ?? 1;

      // Helper to render a rotated/shifted infinite axis with arrowhead & haloed label
      const drawAxisRay = (
        baseX: number,
        baseY: number,
        dx: number,
        dy: number,
        color: string,
        label: string,
        dashed: boolean,
        keyId: string
      ) => {
        const negX = baseX - dx * axisLen;
        const negY = baseY - dy * axisLen;
        const posX = baseX + dx * axisLen;
        const posY = baseY + dy * axisLen;
        // Pick a nicely visible point inside viewport along +direction for label & arrowhead
        const labelDist = Math.min(axisLen * 0.52, Math.max(2.6, viewSpan * 0.24));
        const tipX = toX(baseX + dx * labelDist);
        const tipY = toY(baseY + dy * labelDist);
        const ang = Math.atan2(toY(posY) - toY(baseY), toX(posX) - toX(baseX));
        const hl = 8;
        const h1x = tipX - hl * Math.cos(ang - 0.38);
        const h1y = tipY - hl * Math.sin(ang - 0.38);
        const h2x = tipX - hl * Math.cos(ang + 0.38);
        const h2y = tipY - hl * Math.sin(ang + 0.38);
        return (
          <g key={keyId}>
            <line
              x1={toX(negX)}
              y1={toY(negY)}
              x2={toX(posX)}
              y2={toY(posY)}
              stroke={color}
              strokeWidth={dashed ? 1.5 : 1.9}
              strokeDasharray={dashed ? '5 4' : undefined}
              opacity={dashed ? 0.85 : 0.95}
            />
            <polygon points={`${tipX},${tipY} ${h1x},${h1y} ${h2x},${h2y}`} fill={color} />
            <text
              x={Math.max(12, Math.min(W - 22, tipX + Math.cos(ang) * 12 - Math.sin(ang) * 8))}
              y={Math.max(16, Math.min(H - 10, tipY + Math.sin(ang) * 12 + Math.cos(ang) * 8))}
              fill={color}
              stroke="var(--surface)"
              strokeWidth={3.5}
              strokeLinejoin="round"
              paintOrder="stroke"
              fontSize={12}
              fontWeight={700}
              className="select-none"
            >
              {label}
            </text>
          </g>
        );
      };

      // Rotation arc φ from +Ox to +Ou'
      const arcR = 26;
      const normDeg = ((scene.phiDeg % 360) + 360) % 360;
      const arcRad = (normDeg * Math.PI) / 180;
      const largeArc = normDeg > 180 ? 1 : 0;
      const axStart = toX(0) + arcR;
      const ayStart = toY(0);
      const axEnd = toX(0) + arcR * Math.cos(arcRad);
      const ayEnd = toY(0) - arcR * Math.sin(arcRad);
      const midArc = arcRad / 2;
      const arcLabelX = toX(0) + (arcR + 12) * Math.cos(midArc);
      const arcLabelY = toY(0) - (arcR + 12) * Math.sin(midArc) + 4;

      const renderCurveGeometry = () => {
        if (!showCurve) return null;

        if (scene.curveType === 'ellipse') {
          const pts: string[] = [];
          const samples = 84;
          for (let i = 0; i <= samples; i++) {
            const t = (i / samples) * Math.PI * 2;
            const [x, y] = uvToXY(a * Math.cos(t), b * Math.sin(t));
            pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
          }
          const c = Math.sqrt(Math.max(0, Math.abs(a * a - b * b)));
          const horizontal = a >= b;
          const [f1x, f1y] = horizontal ? uvToXY(-c, 0) : uvToXY(0, -c);
          const [f2x, f2y] = horizontal ? uvToXY(c, 0) : uvToXY(0, c);
          const [v1x, v1y] = uvToXY(-a, 0);
          const [v2x, v2y] = uvToXY(a, 0);
          return (
            <g>
              <polygon
                points={pts.join(' ')}
                fill="rgba(79, 70, 229, 0.11)"
                stroke="#4f46e5"
                strokeWidth={2.6}
              />
              {showFeat && (
                <g>
                  <circle cx={toX(v1x)} cy={toY(v1y)} r={3.8} fill="#059669" />
                  <circle cx={toX(v2x)} cy={toY(v2y)} r={3.8} fill="#059669" />
                  {c > 0.1 && (
                    <>
                      {drawPoint(f1x, f1y, 'F₁', '#e11d48', -18, -8, 'ce-f1')}
                      {drawPoint(f2x, f2y, 'F₂', '#e11d48', 7, -8, 'ce-f2')}
                    </>
                  )}
                </g>
              )}
            </g>
          );
        }

        if (scene.curveType === 'hyperbola') {
          const c = Math.hypot(a, b);
          const tMax = Math.acosh(Math.max(1.5, (viewSpan * 0.65) / Math.max(0.4, a)));
          const buildBranch = (sign: 1 | -1) => {
            const pts: string[] = [];
            const samples = 56;
            for (let i = -samples; i <= samples; i++) {
              const t = (i / samples) * tMax;
              const u = sign * a * Math.cosh(t);
              const v = b * Math.sinh(t);
              const [x, y] = uvToXY(u, v);
              pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
            }
            return pts.join(' ');
          };

          const rectCorners = [
            uvToXY(-a, -b),
            uvToXY(a, -b),
            uvToXY(a, b),
            uvToXY(-a, b),
          ]
            .map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`)
            .join(' ');

          const asymSpan = viewSpan * 0.7;
          const [as1a, as1b] = [uvToXY(-asymSpan, (-b / a) * asymSpan), uvToXY(asymSpan, (b / a) * asymSpan)];
          const [as2a, as2b] = [uvToXY(-asymSpan, (b / a) * asymSpan), uvToXY(asymSpan, (-b / a) * asymSpan)];
          const [vaX, vaY] = uvToXY(-a, 0);
          const [vbX, vbY] = uvToXY(a, 0);
          const [f1x, f1y] = uvToXY(-c, 0);
          const [f2x, f2y] = uvToXY(c, 0);

          return (
            <g>
              {showFeat && (
                <g>
                  {/* Main rectangle (amber/yellow tinted like lecture diagram) */}
                  <polygon
                    points={rectCorners}
                    fill="rgba(245, 158, 11, 0.14)"
                    stroke="#d97706"
                    strokeWidth={1.4}
                    strokeDasharray="4 3"
                  />
                  {/* Circumscribed focal circle */}
                  <circle
                    cx={toX(ox)}
                    cy={toY(oy)}
                    r={c * scale}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth={1.15}
                    strokeDasharray="4 4"
                    opacity={0.75}
                  />
                  {/* Asymptotes */}
                  <line
                    x1={toX(as1a[0])}
                    y1={toY(as1a[1])}
                    x2={toX(as1b[0])}
                    y2={toY(as1b[1])}
                    stroke="#ea580c"
                    strokeWidth={1.6}
                    strokeDasharray="6 4"
                  />
                  <line
                    x1={toX(as2a[0])}
                    y1={toY(as2a[1])}
                    x2={toX(as2b[0])}
                    y2={toY(as2b[1])}
                    stroke="#ea580c"
                    strokeWidth={1.6}
                    strokeDasharray="6 4"
                  />
                </g>
              )}
              <polyline points={buildBranch(1)} fill="none" stroke="#4f46e5" strokeWidth={2.7} />
              <polyline points={buildBranch(-1)} fill="none" stroke="#4f46e5" strokeWidth={2.7} />
              {showFeat && (
                <g>
                  {drawPoint(vaX, vaY, 'A', '#059669', -15, -7, 'ch-va')}
                  {drawPoint(vbX, vbY, 'B', '#059669', 7, -7, 'ch-vb')}
                  {drawPoint(f1x, f1y, 'F₁', '#e11d48', 8, 4, 'ch-f1')}
                  {drawPoint(f2x, f2y, 'F₂', '#e11d48', 8, -6, 'ch-f2')}
                </g>
              )}
            </g>
          );
        }

        if (scene.curveType === 'parabola') {
          const vMax = Math.sqrt(2 * p * viewSpan * 0.75);
          const pts: string[] = [];
          const samples = 64;
          for (let i = -samples; i <= samples; i++) {
            const v = (i / samples) * vMax;
            const u = (v * v) / (2 * p);
            const [x, y] = uvToXY(u, v);
            pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
          }
          const [fx, fy] = uvToXY(p / 2, 0);
          const [d1x, d1y] = uvToXY(-p / 2, -viewSpan * 0.6);
          const [d2x, d2y] = uvToXY(-p / 2, viewSpan * 0.6);
          const [dlx, dly] = uvToXY(-p / 2, viewSpan * 0.22);
          return (
            <g>
              {showFeat && (
                <g>
                  <line
                    x1={toX(d1x)}
                    y1={toY(d1y)}
                    x2={toX(d2x)}
                    y2={toY(d2y)}
                    stroke="#ea580c"
                    strokeWidth={1.8}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={Math.max(10, Math.min(W - 26, toX(dlx) + 6))}
                    y={Math.max(16, Math.min(H - 10, toY(dly)))}
                    fill="#ea580c"
                    stroke="var(--surface)"
                    strokeWidth={3.5}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontSize={12}
                    fontWeight={700}
                  >
                    D
                  </text>
                </g>
              )}
              <polyline points={pts.join(' ')} fill="none" stroke="#4f46e5" strokeWidth={2.7} />
              {showFeat && drawPoint(fx, fy, 'F', '#e11d48', 8, 14, 'cp-f')}
            </g>
          );
        }

        if (scene.curveType === 'pair-intersecting') {
          const span = viewSpan * 0.7;
          const [l1a, l1b] = [uvToXY(-span, (-b / a) * span), uvToXY(span, (b / a) * span)];
          const [l2a, l2b] = [uvToXY(-span, (b / a) * span), uvToXY(span, (-b / a) * span)];
          return (
            <g>
              <line x1={toX(l1a[0])} y1={toY(l1a[1])} x2={toX(l1b[0])} y2={toY(l1b[1])} stroke="#4f46e5" strokeWidth={2.6} />
              <line x1={toX(l2a[0])} y1={toY(l2a[1])} x2={toX(l2b[0])} y2={toY(l2b[1])} stroke="#4f46e5" strokeWidth={2.6} />
            </g>
          );
        }

        if (scene.curveType === 'pair-parallel') {
          const span = viewSpan * 0.7;
          const [l1a, l1b] = [uvToXY(-span, a), uvToXY(span, a)];
          const [l2a, l2b] = [uvToXY(-span, -a), uvToXY(span, -a)];
          return (
            <g>
              <line x1={toX(l1a[0])} y1={toY(l1a[1])} x2={toX(l1b[0])} y2={toY(l1b[1])} stroke="#4f46e5" strokeWidth={2.6} />
              <line x1={toX(l2a[0])} y1={toY(l2a[1])} x2={toX(l2b[0])} y2={toY(l2b[1])} stroke="#4f46e5" strokeWidth={2.6} />
            </g>
          );
        }

        if (scene.curveType === 'single-line') {
          const span = viewSpan * 0.7;
          const [la, lb] = [uvToXY(-span, 0), uvToXY(span, 0)];
          return <line x1={toX(la[0])} y1={toY(la[1])} x2={toX(lb[0])} y2={toY(lb[1])} stroke="#4f46e5" strokeWidth={3} />;
        }

        // 'point'
        return drawPoint(ox, oy, `O'(${ox.toFixed(1)}; ${oy.toFixed(1)})`, '#4f46e5', 9, -9, 'cp-pt');
      };

      const oPrimeLabel = `O'(${Number.isInteger(ox) ? ox : ox.toFixed(1)}; ${
        Number.isInteger(oy) ? oy : oy.toFixed(1)
      })`;

      return (
        <g>
          {/* Intermediate rotated frame Ou'v' */}
          {showInter && (
            <g>
              {drawAxisRay(0, 0, cosP, sinP, '#b45309', "u'", true, 'ct-uprime')}
              {drawAxisRay(0, 0, -sinP, cosP, '#b45309', "v'", true, 'ct-vprime')}
              {normDeg > 2 && normDeg < 358 && (
                <g>
                  <path
                    d={`M ${axStart.toFixed(1)} ${ayStart.toFixed(1)} A ${arcR} ${arcR} 0 ${largeArc} 0 ${axEnd.toFixed(1)} ${ayEnd.toFixed(1)}`}
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth={1.9}
                  />
                  <text
                    x={Math.max(12, Math.min(W - 36, arcLabelX))}
                    y={Math.max(16, Math.min(H - 10, arcLabelY))}
                    fill="#e11d48"
                    stroke="var(--surface)"
                    strokeWidth={3.2}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontSize={11}
                    fontWeight={700}
                  >
                    φ={Math.round(normDeg)}°
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Shifted canonical frame O'uv */}
          {showCanon && (hasShift || hasRot) && (
            <g>
              {drawAxisRay(ox, oy, cosP, sinP, '#2563eb', 'u', false, 'ct-u')}
              {drawAxisRay(ox, oy, -sinP, cosP, '#2563eb', 'v', false, 'ct-v')}
            </g>
          )}

          {/* Curve + geometric features */}
          {renderCurveGeometry()}

          {/* Shifted origin O' */}
          {showCanon && hasShift && (
            <g>
              <circle cx={toX(ox)} cy={toY(oy)} r={5.2} fill="#059669" stroke="var(--surface)" strokeWidth={2} />
              {drawPillLabel(
                toX(ox) + (ox >= 0 ? 8 : -86),
                toY(oy) + (oy >= 0 ? -24 : 8),
                oPrimeLabel,
                '#059669',
                'ct-oprime-pill'
              )}
            </g>
          )}
        </g>
      );
    }

    return null;
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-surface-muted/60">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ height }}
        className="w-full block"
        role="img"
        aria-label="Інтерактивний двовимірний графік"
      >
        <defs>
          <clipPath id="plot2d-clip">
            <rect x={0} y={0} width={W} height={H} />
          </clipPath>
        </defs>
        {/* Grid */}
        <g clipPath="url(#plot2d-clip)">
          {gridLines.xs.map((x) => (
            <line
              key={`gx-${x}`}
              x1={toX(x)}
              y1={0}
              x2={toX(x)}
              y2={H}
              stroke="var(--border)"
              strokeWidth={x === 0 ? 0 : 1}
              opacity={0.7}
            />
          ))}
          {gridLines.ys.map((y) => (
            <line
              key={`gy-${y}`}
              x1={0}
              y1={toY(y)}
              x2={W}
              y2={toY(y)}
              stroke="var(--border)"
              strokeWidth={y === 0 ? 0 : 1}
              opacity={0.7}
            />
          ))}

          {/* Axes */}
          <line x1={8} y1={toY(0)} x2={W - 10} y2={toY(0)} stroke="var(--muted-foreground)" strokeWidth={1.6} />
          <polygon
            points={`${W - 6},${toY(0)} ${W - 14},${toY(0) - 4} ${W - 14},${toY(0) + 4}`}
            fill="var(--muted-foreground)"
          />
          <text x={W - 18} y={toY(0) - 8} fill="var(--muted-foreground)" fontSize={12} fontWeight={700}>
            x
          </text>

          <line x1={toX(0)} y1={H - 8} x2={toX(0)} y2={10} stroke="var(--muted-foreground)" strokeWidth={1.6} />
          <polygon
            points={`${toX(0)},6 ${toX(0) - 4},14 ${toX(0) + 4},14`}
            fill="var(--muted-foreground)"
          />
          <text x={toX(0) + 8} y={18} fill="var(--muted-foreground)" fontSize={12} fontWeight={700}>
            y
          </text>

          <text x={toX(0) - 13} y={toY(0) + 14} fill="var(--muted-foreground)" fontSize={11} fontWeight={600}>
            O
          </text>

          {/* Numeric tick labels */}
          {gridLines.xs
            .filter((x) => x !== 0 && toX(x) > 18 && toX(x) < W - 22)
            .map((x) => (
              <text
                key={`tx-${x}`}
                x={toX(x)}
                y={toY(0) + 13}
                textAnchor="middle"
                fill="var(--muted-foreground)"
                fontSize={10}
              >
                {x}
              </text>
            ))}
          {gridLines.ys
            .filter((y) => y !== 0 && toY(y) > 18 && toY(y) < H - 14)
            .map((y) => (
              <text
                key={`ty-${y}`}
                x={toX(0) - 7}
                y={toY(y) + 3.5}
                textAnchor="end"
                fill="var(--muted-foreground)"
                fontSize={10}
              >
                {y}
              </text>
            ))}

          {renderScene()}
        </g>
      </svg>
    </div>
  );
}
