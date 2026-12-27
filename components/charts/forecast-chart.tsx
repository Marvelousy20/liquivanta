"use client";

import { useMemo, useState } from "react";
import { formatCurrency, formatShortDate } from "@/lib/format";

export type ChartPoint = {
  date: string;
  actual?: number | null;
  projected?: number | null;
  alternative?: number | null;
  low?: number | null;
  high?: number | null;
};

type ForecastChartProps = {
  points: ChartPoint[];
  currency: string;
  summary: string;
  showUncertainty?: boolean;
  height?: number;
};

function scale(value: number, min: number, max: number, size: number) {
  if (max === min) return size / 2;
  return ((value - min) / (max - min)) * size;
}

export function ForecastChart({
  points,
  currency,
  summary,
  showUncertainty = true,
  height = 280,
}: ForecastChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const width = 720;
  const pad = { top: 18, right: 16, bottom: 36, left: 64 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const values = points.flatMap((point) =>
    [point.actual, point.projected, point.alternative, point.low, point.high].filter(
      (value): value is number => typeof value === "number" && Number.isFinite(value),
    ),
  );
  const minValue = Math.min(0, ...values);
  const maxValue = Math.max(0, ...values);
  const yMin = minValue - Math.abs(maxValue - minValue) * 0.08;
  const yMax = maxValue + Math.abs(maxValue - minValue) * 0.08;

  const coords = useMemo(
    () =>
      points.map((point, index) => {
        const x = pad.left + (points.length === 1 ? innerW / 2 : (index / (points.length - 1)) * innerW);
        const yFor = (value?: number | null) =>
          typeof value === "number" && Number.isFinite(value)
            ? pad.top + innerH - scale(value, yMin, yMax, innerH)
            : null;
        return {
          x,
          actualY: yFor(point.actual),
          projectedY: yFor(point.projected),
          alternativeY: yFor(point.alternative),
          lowY: yFor(point.low),
          highY: yFor(point.high),
          point,
        };
      }),
    [points, innerH, innerW, pad.left, pad.top, yMax, yMin],
  );

  const line = (key: "actualY" | "projectedY" | "alternativeY") =>
    coords
      .filter((coord) => coord[key] !== null)
      .map((coord, index) => `${index === 0 ? "M" : "L"} ${coord.x} ${coord[key]}`)
      .join(" ");

  const area =
    showUncertainty && coords.some((coord) => coord.lowY !== null && coord.highY !== null)
      ? `${coords
          .filter((coord) => coord.highY !== null)
          .map((coord, index) => `${index === 0 ? "M" : "L"} ${coord.x} ${coord.highY}`)
          .join(" ")} ${coords
          .filter((coord) => coord.lowY !== null)
          .slice()
          .reverse()
          .map((coord) => `L ${coord.x} ${coord.lowY}`)
          .join(" ")} Z`
      : "";

  const zeroY = pad.top + innerH - scale(0, yMin, yMax, innerH);
  const activePoint = active !== null ? coords[active] : null;
  const shortfall = coords.find((coord) => (coord.point.projected ?? 0) < 0);

  return (
    <figure className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={summary}
        onMouseLeave={() => setActive(null)}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
          const y = pad.top + innerH * tick;
          const value = yMax - (yMax - yMin) * tick;
          return (
            <g key={tick}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#26343E" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fill="#8496A2" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                {formatCurrency(value, currency, { compact: true })}
              </text>
            </g>
          );
        })}
        <line x1={pad.left} x2={width - pad.right} y1={zeroY} y2={zeroY} stroke="#FF8585" strokeDasharray="3 4" />
        {area ? <path d={area} fill="rgba(121,169,255,0.12)" /> : null}
        <path d={line("actualY")} fill="none" stroke="#70E6B2" strokeWidth="2.4" />
        <path d={line("projectedY")} fill="none" stroke="#70E6B2" strokeWidth="2.4" strokeDasharray="6 5" />
        <path d={line("alternativeY")} fill="none" stroke="#79A9FF" strokeWidth="2.2" strokeDasharray="5 4" />
        {shortfall?.projectedY != null ? (
          <g>
            <circle cx={shortfall.x} cy={shortfall.projectedY} r="5" fill="#FF8585" />
            <text x={shortfall.x + 8} y={shortfall.projectedY - 8} fill="#FF8585" fontSize="10">
              Liquidity risk
            </text>
          </g>
        ) : null}
        {coords.map((coord, index) => (
          <rect
            key={coord.point.date}
            x={coord.x - innerW / points.length / 2}
            y={pad.top}
            width={Math.max(12, innerW / points.length)}
            height={innerH}
            fill="transparent"
            onMouseEnter={() => setActive(index)}
          />
        ))}
        {activePoint ? (
          <g>
            <line x1={activePoint.x} x2={activePoint.x} y1={pad.top} y2={pad.top + innerH} stroke="#A7B6BF" strokeDasharray="2 3" />
            <circle
              cx={activePoint.x}
              cy={activePoint.projectedY ?? activePoint.actualY ?? pad.top}
              r="4"
              fill="#F2F6F5"
            />
          </g>
        ) : null}
        {coords.filter((_, index) => index === 0 || index === coords.length - 1 || index % Math.ceil(coords.length / 4) === 0).map((coord) => (
          <text key={coord.point.date} x={coord.x} y={height - 12} textAnchor="middle" fill="#8496A2" fontSize="10">
            {formatShortDate(coord.point.date)}
          </text>
        ))}
      </svg>
      {activePoint ? (
        <p className="mt-2 font-numeric text-xs text-secondary">
          {formatShortDate(activePoint.point.date)}
          {typeof activePoint.point.actual === "number" ? ` · Actual ${formatCurrency(activePoint.point.actual, currency)}` : ""}
          {typeof activePoint.point.projected === "number" ? ` · Projected ${formatCurrency(activePoint.point.projected, currency)}` : ""}
          {typeof activePoint.point.alternative === "number" ? ` · Scenario ${formatCurrency(activePoint.point.alternative, currency)}` : ""}
        </p>
      ) : (
        <p className="mt-2 text-xs text-muted">{summary}</p>
      )}
      <figcaption className="sr-only">{summary}</figcaption>
    </figure>
  );
}
