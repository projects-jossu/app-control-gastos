import type { PieSlice } from "../types"
import { money } from "../utils/money"

type PieChartProps = {
  slices: PieSlice[]
  size?: number
}

function polar(cx: number, cy: number, radius: number, angle: number) {
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  }
}

function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polar(cx, cy, radius, startAngle)
  const end = polar(cx, cy, radius, endAngle)
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`
}

export function PieChart({ slices, size = 168 }: PieChartProps) {
  const active = slices.filter((slice) => slice.value > 0)
  const total = active.reduce((sum, slice) => sum + slice.value, 0)
  const cx = size / 2
  const cy = size / 2
  const radius = size * 0.42

  if (total === 0) {
    return (
      <div className="pie-chart-empty">
        <div className="pie-chart-ring" style={{ width: size, height: size }} />
        <p>Sin gastos en este mes</p>
      </div>
    )
  }

  let cursor = -Math.PI / 2
  const arcs = active.map((slice) => {
    const sweep = (slice.value / total) * Math.PI * 2
    const start = cursor
    const end = cursor + sweep
    cursor = end
    return {
      ...slice,
      path: describeArc(cx, cy, radius, start, end),
      percent: Math.round((slice.value / total) * 100),
    }
  })

  return (
    <div className="pie-chart-wrap">
      <svg
        className="pie-chart-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="Gráfica de gastos por categoría"
      >
        {arcs.map((arc) => (
          <path key={arc.id} d={arc.path} fill={arc.color} />
        ))}
        <circle cx={cx} cy={cy} r={radius * 0.52} fill="#f8f8f3" />
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          className="pie-chart-center-label"
        >
          Total
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          className="pie-chart-center-value"
        >
          {money.format(total)}
        </text>
      </svg>
      <ul className="pie-chart-legend">
        {arcs.map((arc) => (
          <li key={arc.id}>
            <span style={{ background: arc.color }} />
            <div>
              <strong>{arc.label}</strong>
              <small>
                {money.format(arc.value)} · {arc.percent}%
              </small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
