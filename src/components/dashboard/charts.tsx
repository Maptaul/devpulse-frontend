"use client";

/**
 * Dependency-free SVG charts. If you'd rather use Recharts (installed), each of
 * these has a near-identical Recharts equivalent — swap freely. These keep the
 * bundle tiny and match the design system exactly.
 */

export function AreaChart({
  data,
  height = 220,
  color = "#FF5A1F",
}: {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
}) {
  if (!data.length) return null;
  const width = 600;
  const padL = 28, padR = 12, padT = 14, padB = 22;
  const W = width - padL - padR, H = height - padT - padB;
  const max = Math.max(...data.map((d) => d.value), 1);

  const x = (i: number) => padL + (i / (data.length - 1 || 1)) * W;
  const y = (v: number) => padT + H - (v / max) * H;

  let path = `M ${x(0)} ${y(data[0].value)}`;
  for (let i = 1; i < data.length; i++) {
    const cx = (x(i - 1) + x(i)) / 2;
    path += ` Q ${cx} ${y(data[i - 1].value)} ${x(i)} ${y(data[i].value)}`;
  }
  const fill = `${path} L ${x(data.length - 1)} ${padT + H} L ${padL} ${padT + H} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" className="block">
      <defs>
        <linearGradient id="dpArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((p, i) => (
        <line key={i} x1={padL} x2={width - padR} y1={padT + H - p * H} y2={padT + H - p * H} stroke="#EDEEF0" strokeDasharray="2 4" />
      ))}
      <path d={fill} fill="url(#dpArea)" />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((d, i) => <circle key={i} cx={x(i)} cy={y(d.value)} r="2.5" fill={color} />)}
      {data.map((d, i) => (
        <text key={`x${i}`} x={x(i)} y={height - 6} fontSize="10" fill="#6F7680" textAnchor="middle" className="font-mono">{d.label}</text>
      ))}
    </svg>
  );
}

export function BarChart({
  data,
  height = 180,
  color = "#D6334A",
}: {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
}) {
  if (!data.length) return null;
  const width = 600;
  const padL = 28, padR = 12, padT = 14, padB = 22;
  const W = width - padL - padR, H = height - padT - padB;
  const max = Math.max(...data.map((d) => d.value), 1);
  const bw = (W / data.length) * 0.6;
  const gap = (W / data.length) * 0.4;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" className="block">
      {[0.25, 0.5, 0.75, 1].map((p, i) => (
        <line key={i} x1={padL} x2={width - padR} y1={padT + H - p * H} y2={padT + H - p * H} stroke="#EDEEF0" strokeDasharray="2 4" />
      ))}
      {data.map((d, i) => {
        const h = (d.value / max) * H;
        const xPos = padL + i * (bw + gap) + gap / 2;
        return (
          <g key={i}>
            <rect x={xPos} y={padT + H - h} width={bw} height={h} rx="3" fill={color} fillOpacity="0.92" />
            <text x={xPos + bw / 2} y={height - 6} fontSize="10" fill="#6F7680" textAnchor="middle" className="font-mono">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function DonutChart({
  data,
  size = 150,
  thickness = 22,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex items-center gap-4.5 gap-[18px]">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={c} cy={c} r={r} fill="none" stroke="#EDEEF0" strokeWidth={thickness} />
        {data.map((d, i) => {
          const len = (d.value / total) * circ;
          const seg = (
            <circle
              key={i} cx={c} cy={c} r={r} fill="none"
              stroke={d.color} strokeWidth={thickness}
              strokeDasharray={`${len} ${circ - len}`} strokeDashoffset={-offset}
              transform={`rotate(-90 ${c} ${c})`}
            />
          );
          offset += len;
          return seg;
        })}
        <text x={c} y={c - 2} textAnchor="middle" fontSize="22" fontWeight="600" fill="#0B0D10">{total}</text>
        <text x={c} y={c + 16} textAnchor="middle" fontSize="10" fill="#6F7680" letterSpacing="1">TOTAL</text>
      </svg>
      <div className="grid gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-[12px]">
            <span className="size-2.5 rounded-[3px]" style={{ background: d.color }} />
            <span className="text-ink-3">{d.label}</span>
            <span className="ml-auto font-mono font-medium text-ink-1">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sparkline({
  data,
  width = 80,
  height = 24,
  color = "#FF5A1F",
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
}) {
  if (data.length < 2) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const x = (i: number) => (i / (data.length - 1)) * width;
  const y = (v: number) => height - ((v - min) / (max - min || 1)) * height;
  const pts = data.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
