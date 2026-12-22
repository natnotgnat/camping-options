import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Park } from '../types/park';
import { DURHAM_HOME, MONTHS } from '../data/parks';

interface TempChartProps {
  park: Park;
  maxH: number;
  minL: number;
  showBaseline: boolean;
  dark: boolean;
}

export function TempChart({ park, maxH, minL, showBaseline, dark }: TempChartProps) {
  const data = MONTHS.map((month, i) => ({
    month,
    high: park.t[i][0],
    low: park.t[i][1],
    homeHigh: DURHAM_HOME.t[i][0],
    homeLow: DURHAM_HOME.t[i][1],
  }));

  const gridColor = dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
  const tickColor = dark ? '#7c8da5' : '#64748b';
  const highColor = dark ? '#fb923c' : '#c2410c';
  const lowColor = dark ? '#60a5fa' : '#1d4ed8';

  return (
    <div className="h-[230px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 14, left: -12, bottom: 2 }}>
          <defs>
            <linearGradient id="highFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={highColor} stopOpacity={0.18} />
              <stop offset="100%" stopColor={highColor} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="lowFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lowColor} stopOpacity={0.16} />
              <stop offset="100%" stopColor={lowColor} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: tickColor }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[10, 105]}
            tick={{ fontSize: 11, fill: tickColor }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}°`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: dark ? '#111927' : '#ffffff',
              borderColor: dark ? '#233044' : '#dbe2ea',
              borderRadius: '8px',
              fontSize: '12px',
              color: dark ? '#f1f5f9' : '#0f172a',
            }}
            formatter={(value: number, name: string) => [`${value}°F`, name]}
          />
          <ReferenceLine
            y={maxH}
            stroke={highColor}
            strokeDasharray="5 4"
            strokeWidth={1.5}
            label={{
              value: `AC ${maxH}°`,
              position: 'insideTopRight',
              fill: highColor,
              fontSize: 10,
              fontWeight: 600,
            }}
          />
          <ReferenceLine
            y={minL}
            stroke={lowColor}
            strokeDasharray="5 4"
            strokeWidth={1.5}
            label={{
              value: `Heat ${minL}°`,
              position: 'insideBottomRight',
              fill: lowColor,
              fontSize: 10,
              fontWeight: 600,
            }}
          />
          <Area
            type="monotone"
            dataKey="high"
            name="Avg High"
            stroke={highColor}
            strokeWidth={2}
            fill="url(#highFill)"
            dot={{ r: 3, fill: highColor, strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
          <Area
            type="monotone"
            dataKey="low"
            name="Avg Low"
            stroke={lowColor}
            strokeWidth={2}
            fill="url(#lowFill)"
            dot={{ r: 3, fill: lowColor, strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
          {showBaseline && !park.isHome && (
            <>
              <Line
                type="monotone"
                dataKey="homeHigh"
                name="Durham High"
                stroke={highColor}
                strokeOpacity={0.45}
                strokeDasharray="2 3"
                strokeWidth={1.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="homeLow"
                name="Durham Low"
                stroke={lowColor}
                strokeOpacity={0.45}
                strokeDasharray="2 3"
                strokeWidth={1.5}
                dot={false}
              />
            </>
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
