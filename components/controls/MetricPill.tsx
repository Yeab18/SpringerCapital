import Panel from "@/components/ui/Panel";
import Eyebrow from "@/components/ui/Eyebrow";

interface MetricPillProps {
  label: string;
  value: string;
  hint?: string;
}

export default function MetricPill({ label, value, hint }: MetricPillProps) {
  return (
    <Panel className="flex flex-col gap-1">
      <Eyebrow>{label}</Eyebrow>
      <span className="text-2xl font-semibold text-white">{value}</span>
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </Panel>
  );
}
