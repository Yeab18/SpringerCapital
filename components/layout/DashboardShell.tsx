"use client";

import { useEffect, useMemo, useState } from "react";
import ControlsBar from "@/components/sections/ControlsBar";
import MetricsRow from "@/components/sections/MetricsRow";
import RevenueChart from "@/components/sections/RevenueChart";
import Panel from "@/components/ui/Panel";
import { fetchRevenue } from "@/lib/fetchRevenue";
import { FiscalYear, GraphKind, RevenueByYear } from "@/types/revenue";

const YEARS: FiscalYear[] = [2022, 2023, 2024];

export default function DashboardShell() {
  const [dataset, setDataset] = useState<RevenueByYear | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeYear, setActiveYear] = useState<FiscalYear>(2024);
  const [graphKind, setGraphKind] = useState<GraphKind>("bars");
  const [floor, setFloor] = useState<number>(0);

  useEffect(() => {
    fetchRevenue()
      .then(setDataset)
      .catch((err) => setError(err.message));
  }, []);

  const filtered = useMemo(() => {
    if (!dataset) return [];
    return dataset[activeYear].filter((item) => item.amount >= floor);
  }, [dataset, activeYear, floor]);

  if (error) {
    return (
      <Panel className="mx-auto mt-10 max-w-lg text-center text-sm text-red-400">
        Couldn&apos;t load revenue data: {error}
      </Panel>
    );
  }

  if (!dataset) {
    return (
      <Panel className="mx-auto mt-10 max-w-lg text-center text-sm text-slate-400">
        Loading revenue data…
      </Panel>
    );
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 p-6">
      <header>
        <h1 className="text-2xl font-bold text-white">Revenue Insights</h1>
        <p className="text-sm text-slate-400">
          Mocked e-commerce revenue for 2022–2024, served from a local API route
          (<code className="text-accent-400">/api/revenue</code>).
        </p>
      </header>

      <ControlsBar
        years={YEARS}
        activeYear={activeYear}
        onYearChange={setActiveYear}
        graphKind={graphKind}
        onGraphKindChange={setGraphKind}
        floor={floor}
        onFloorChange={setFloor}
      />

      <MetricsRow data={filtered} year={activeYear} />

      <RevenueChart data={filtered} graphKind={graphKind} year={activeYear} />
    </div>
  );
}
