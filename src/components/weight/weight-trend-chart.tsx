type WeightTrendChartProps = {
  values: Array<{ label: string; value: number }>;
};

export function WeightTrendChart({ values }: WeightTrendChartProps) {
  if (values.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-border/70 px-3 py-6 text-center text-sm text-muted-foreground">
        Add weight entries to see your trend chart.
      </p>
    );
  }

  const min = Math.min(...values.map((v) => v.value));
  const max = Math.max(...values.map((v) => v.value));
  const range = max - min || 1;
  const width = 320;
  const height = 140;
  const padding = 16;

  const points = values.map((entry, index) => {
    const x = padding + (index / Math.max(values.length - 1, 1)) * (width - padding * 2);
    const y = height - padding - ((entry.value - min) / range) * (height - padding * 2);
    return { x, y, ...entry };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-36 w-full">
        <path d={path} fill="none" stroke="currentColor" className="text-primary" strokeWidth="2" />
        {points.map((point) => (
          <circle key={point.label} cx={point.x} cy={point.y} r="3" className="fill-primary" />
        ))}
      </svg>
      <div className="flex flex-wrap gap-2">
        {points.map((point) => (
          <span
            key={point.label}
            className="rounded-md border border-border/60 bg-muted/20 px-2 py-1 text-xs"
          >
            {point.label}: {point.value} kg
          </span>
        ))}
      </div>
    </div>
  );
}
