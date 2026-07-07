import Chip from "@/components/ui/Chip";
import { GraphKind } from "@/types/revenue";

interface GraphKindToggleProps {
  active: GraphKind;
  onChange: (kind: GraphKind) => void;
}

const OPTIONS: { value: GraphKind; label: string }[] = [
  { value: "bars", label: "Bars" },
  { value: "trend", label: "Trend" },
  { value: "share", label: "Share" },
];

export default function GraphKindToggle({ active, onChange }: GraphKindToggleProps) {
  return (
    <div className="flex items-center gap-2">
      {OPTIONS.map((opt) => (
        <Chip key={opt.value} selected={active === opt.value} onClick={() => onChange(opt.value)}>
          {opt.label}
        </Chip>
      ))}
    </div>
  );
}
