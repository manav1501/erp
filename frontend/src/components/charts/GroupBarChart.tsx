import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { chartColors, prefersReducedMotion } from './chartTheme';

export type BarSeriesKey = {
  key: string;
  label: string;
  color?: string;
};

type Props = {
  data: Array<Record<string, string | number>>;
  series: BarSeriesKey[];
  xKey?: string;
  height?: number;
  ariaLabel: string;
  summary?: string;
  stacked?: boolean;
};

export function GroupBarChart({
  data,
  series,
  xKey = 'label',
  height = 260,
  ariaLabel,
  summary,
  stacked = false,
}: Props) {
  const animate = !prefersReducedMotion();
  return (
    <div role="img" aria-label={ariaLabel} className="w-full">
      {summary && <p className="sr-only">{summary}</p>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--sr-color-border-subtle)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey={xKey}
            tick={{ fill: 'var(--sr-color-foreground-muted)', fontSize: 11 }}
            axisLine={{ stroke: 'var(--sr-color-border-subtle)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--sr-color-foreground-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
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
          {series.map((item, index) => {
            const color: string = item.color ?? chartColors[index % chartColors.length]!;
            return (
              <Bar
                key={item.key}
                dataKey={item.key}
                name={item.label}
                fill={color}
                radius={[4, 4, 0, 0]}
                {...(stacked ? { stackId: 'stack' } : {})}
                isAnimationActive={animate}
              />
            );
          })}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
