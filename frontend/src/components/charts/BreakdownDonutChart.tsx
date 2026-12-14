import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { chartColors, prefersReducedMotion } from './chartTheme';

export type DonutSlice = {
  name: string;
  value: number;
  color?: string;
};

type Props = {
  data: DonutSlice[];
  height?: number;
  ariaLabel: string;
  summary?: string;
  innerRadius?: number;
  outerRadius?: number;
};

export function BreakdownDonutChart({
  data,
  height = 240,
  ariaLabel,
  summary,
  innerRadius = 58,
  outerRadius = 84,
}: Props) {
  const animate = !prefersReducedMotion();
  const filtered = data.filter((slice) => slice.value > 0);
  if (!filtered.length) {
    return (
      <p className="text-[length:var(--sr-type-small-size)] text-[var(--sr-color-foreground-muted)]">
        No values to chart.
      </p>
    );
  }
  return (
    <div role="img" aria-label={ariaLabel} className="w-full">
      {summary && <p className="sr-only">{summary}</p>}
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={filtered}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            isAnimationActive={animate}
          >
            {filtered.map((slice, index) => (
              <Cell
                key={slice.name}
                fill={slice.color ?? chartColors[index % chartColors.length]!}
                stroke="var(--sr-color-surface)"
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'var(--sr-color-surface-raised)',
              border: '1px solid var(--sr-color-border-subtle)',
              borderRadius: 'var(--sr-radius-md)',
              color: 'var(--sr-color-foreground)',
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
