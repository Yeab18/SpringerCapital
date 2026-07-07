"use client";

import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Panel from "@/components/ui/Panel";
import { GraphKind, MonthlyRevenue } from "@/types/revenue";

interface RevenueChartProps {
  data: MonthlyRevenue[];
  graphKind: GraphKind;
  year: number;
}

const SLICE_COLORS = [
  "#10b981",
  "#34d399",
  "#6ee7bd",
  "#a7f3d6",
  "#059669",
  "#047857",
  "#065f46",
  "#0d9488",
  "#14b8a6",
  "#2dd4bf",
  "#5eead4",
  "#99f6e4",
];

const AXIS_STYLE = { fontSize: 12, fill: "#94a3b8" };

export default function RevenueChart({ data, graphKind, year }: RevenueChartProps) {
  return (
    <Panel>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-200">Revenue by month — {year}</h3>
        <span className="text-xs text-slate-500">{data.length} of 12 months visible</span>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {graphKind === "bars" ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="label" tick={AXIS_STYLE} />
              <YAxis tick={AXIS_STYLE} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155" }} />
              <Legend />
              <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : graphKind === "trend" ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="label" tick={AXIS_STYLE} />
              <YAxis tick={AXIS_STYLE} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155" }} />
              <Legend />
              <Area type="monotone" dataKey="amount" stroke="#34d399" fill="url(#revenueFill)" strokeWidth={2} />
            </AreaChart>
          ) : (
            <PieChart>
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155" }} />
              <Legend />
              <Pie
                data={data}
                dataKey="amount"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ label }) => label}
              >
                {data.map((_, index) => (
                  <Cell key={`slice-${index}`} fill={SLICE_COLORS[index % SLICE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
      {data.length === 0 && (
        <p className="mt-3 text-center text-sm text-slate-500">
          No months clear the current floor. Try lowering it.
        </p>
      )}
    </Panel>
  );
}
