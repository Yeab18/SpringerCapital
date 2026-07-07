import MetricPill from "@/components/controls/MetricPill";
import { MonthlyRevenue } from "@/types/revenue";

interface MetricsRowProps {
  data: MonthlyRevenue[];
  year: number;
}

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

export default function MetricsRow({ data, year }: MetricsRowProps) {
  const total = data.reduce((sum, item) => sum + item.amount, 0);
  const average = data.length ? total / data.length : 0;
  const peak = data.reduce(
    (max, item) => (item.amount > max.amount ? item : max),
    { label: "-", amount: 0 }
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <MetricPill label={`Total revenue (${year})`} value={money(total)} />
      <MetricPill label="Monthly average" value={money(average)} />
      <MetricPill label="Strongest month" value={peak.label} hint={money(peak.amount)} />
    </div>
  );
}
