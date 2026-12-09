import type { ReactNode } from 'react';

// Zypherpunk diagram kit: solid color blocks on the ink grid, right-angle lines,
// highlighter tags. Colors carry the same meaning in every figure.
export const C = {
  ink: '#131212',
  transparent: '#44c8f7',
  sapling: '#ff69f6',
  orchard: '#f44737',
  ironwood: '#10ff8c',
  focus: '#eaf81f',
  sprout: '#8a8a8a',
};

const fg = 'var(--color-fd-foreground)';
const muted = 'var(--color-fd-muted-foreground)';
const card = 'var(--color-fd-card)';
const sans = '-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif';
const mono = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace';

type Pt = [number, number];

export function Diagram({
  width,
  height,
  title,
  children,
}: {
  width: number;
  height: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className="zp-figure not-prose">
      <div>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={title}
          style={{ width: '100%', minWidth: width * 0.7, fontFamily: sans }}
        >
          {children}
        </svg>
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

function Lines({
  x,
  y,
  text,
  size,
  weight,
  color,
  family = sans,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  weight?: number;
  color: string;
  family?: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const lines = text.split('\n');
  const lh = size * 1.3;
  return (
    <text
      x={x}
      y={y - ((lines.length - 1) * lh) / 2}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fontWeight={weight}
      fill={color}
      fontFamily={family}
    >
      {lines.map((l, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lines are static and may repeat
        <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** A solid color block: the brand's main shape. Omit `fill` for an outlined block. */
export function Block({
  x,
  y,
  w,
  h,
  label,
  sub,
  fill,
  dashed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  fill?: string;
  dashed?: boolean;
}) {
  const text = fill ? C.ink : fg;
  const cx = x + w / 2;
  const subLines = sub ? sub.split('\n').length : 0;
  const labelY = sub ? y + h / 2 - (subLines * 14.5) / 2 : y + h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={fill ?? card}
        stroke={fill ? 'none' : dashed ? muted : fg}
        strokeWidth={1.5}
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      <Lines x={cx} y={labelY} text={label} size={15} weight={600} color={dashed ? muted : text} />
      {sub && (
        <Lines
          x={cx}
          y={labelY + 10 + (subLines * 14.5) / 2}
          text={sub}
          size={12}
          color={fill ? C.ink : muted}
        />
      )}
    </g>
  );
}

/** Highlighter tag, as in the brand sheet: mono text on a color block. */
export function Tag({
  x,
  y,
  text,
  fill = C.focus,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  text: string;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const lines = text.split('\n');
  const w = Math.max(...lines.map((l) => l.length)) * 6.7 + 12;
  const h = lines.length * 14 + 6;
  const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return (
    <g>
      <rect x={left} y={y - h / 2} width={w} height={h} fill={fill} />
      <Lines x={left + w / 2} y={y} text={text} size={11} color={C.ink} family={mono} />
    </g>
  );
}

/** Plain text, for annotations beside the drawing. */
export function Note({
  x,
  y,
  text,
  anchor = 'start',
  size = 12.5,
  strong,
}: {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  size?: number;
  strong?: boolean;
}) {
  return (
    <Lines
      x={x}
      y={y}
      text={text}
      size={size}
      anchor={anchor}
      weight={strong ? 600 : undefined}
      color={strong ? fg : muted}
    />
  );
}

/** Small mono label in caps, used for lane and column headings. */
export function Label({
  x,
  y,
  text,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={10.5}
      letterSpacing="0.18em"
      fill={muted}
      fontFamily={mono}
    >
      {text.toUpperCase()}
    </text>
  );
}

function head([x1, y1]: Pt, [x2, y2]: Pt, color: string) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const s = 8;
  const p = (da: number): Pt => [x2 - s * Math.cos(a + da), y2 - s * Math.sin(a + da)];
  const [l, r] = [p(0.45), p(-0.45)];
  return <polygon points={`${x2},${y2} ${l[0]},${l[1]} ${r[0]},${r[1]}`} fill={color} />;
}

/** A polyline through `pts`, with an arrowhead at the end (and the start if `both`). */
export function Arrow({
  pts,
  both,
  color = fg,
  dashed,
  width = 1.5,
}: {
  pts: Pt[];
  both?: boolean;
  color?: string;
  dashed?: boolean;
  width?: number;
}) {
  const n = pts.length;
  return (
    <g>
      <polyline
        points={pts.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      {head(pts[n - 2], pts[n - 1], color)}
      {both && head(pts[1], pts[0], color)}
    </g>
  );
}

/** A connector without arrowheads. */
export function Wire({ pts, color = fg, width = 1.5 }: { pts: Pt[]; color?: string; width?: number }) {
  return (
    <polyline
      points={pts.map((p) => p.join(',')).join(' ')}
      fill="none"
      stroke={color}
      strokeWidth={width}
    />
  );
}

/** Pixel step marker with a number. */
export function Step({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={20} height={20} fill={fg} />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={11}
        fontWeight={700}
        fill={card}
        fontFamily={mono}
      >
        {n}
      </text>
    </g>
  );
}
